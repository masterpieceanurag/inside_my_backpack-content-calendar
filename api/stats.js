// GET /api/stats — live creator numbers for the dashboard (password-protected).
//
// YouTube (needs YOUTUBE_API_KEY + YOUTUBE_CHANNEL_ID): public channel stats
//   via the YouTube Data API v3 (~3 quota units per refresh; free quota is
//   10,000/day).
// Instagram, either of:
//   - WINDSOR_API_KEY: reads through Windsor.ai's Instagram connector (uses
//     Windsor's own Meta app, so it works even when your Meta profile can't
//     create developer apps). Free plan = last 30 days of post data.
//   - INSTAGRAM_ACCESS_TOKEN from a Meta app using "Instagram API with
//     Instagram Login". Used first when both are set.
//   Gives followers, recent Reel views and engagement.
//
// Accounts (?account=…): "backpack" (default) uses the variables above;
//   "fitsandrips" uses INSTAGRAM_ACCESS_TOKEN_FITSANDRIPS (Instagram only).
//
// Each platform is optional: a missing key just leaves those numbers manual.
// Results are cached in memory for 10 minutes per server instance.
const { passwordOk, failDelay, sendJson } = require("./_auth");

const CACHE_MS = 10 * 60 * 1000;
const cache = {}; // account -> { at, body }

async function getJson(url) {
  const r = await fetch(url);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) {
    const msg = j.error?.message || `HTTP ${r.status}`;
    const err = new Error(msg);
    err.code = j.error?.code;
    throw err;
  }
  return j;
}

async function youtube(key, channelId) {
  const base = "https://www.googleapis.com/youtube/v3";
  const ch = await getJson(`${base}/channels?part=statistics,snippet,contentDetails&id=${encodeURIComponent(channelId)}&key=${key}`);
  const c = ch.items?.[0];
  if (!c) throw new Error("Channel not found — check YOUTUBE_CHANNEL_ID");
  const s = c.statistics || {};
  const out = {
    ytSubscribers: s.hiddenSubscriberCount ? null : Number(s.subscriberCount || 0),
    ytTotalViews: Number(s.viewCount || 0),
    ytVideoCount: Number(s.videoCount || 0),
  };
  // Recent uploads (1 unit) + their view counts (1 unit).
  const uploads = c.contentDetails?.relatedPlaylists?.uploads;
  if (uploads) {
    const pl = await getJson(`${base}/playlistItems?part=contentDetails&maxResults=50&playlistId=${uploads}&key=${key}`);
    const items = (pl.items || []).map((i) => ({ id: i.contentDetails.videoId, at: new Date(i.contentDetails.videoPublishedAt || 0) }));
    const since = Date.now() - 90 * 864e5;
    out.ytUploads90d = items.filter((i) => i.at.getTime() >= since).length;
    const recent = items.slice(0, 10).map((i) => i.id);
    if (recent.length) {
      const v = await getJson(`${base}/videos?part=statistics&id=${recent.join(",")}&key=${key}`);
      const views = (v.items || []).map((x) => Number(x.statistics?.viewCount || 0));
      if (views.length) out.ytAvgViews = Math.round(views.reduce((a, b) => a + b, 0) / views.length);
    }
  }
  return { values: out, title: c.snippet?.title };
}

async function instagram(token) {
  const base = "https://graph.instagram.com";
  const me = await getJson(`${base}/me?fields=username,followers_count,media_count&access_token=${encodeURIComponent(token)}`);
  const out = { igFollowers: Number(me.followers_count || 0) };
  const media = await getJson(`${base}/me/media?fields=id,media_product_type,like_count,comments_count,timestamp&limit=24&access_token=${encodeURIComponent(token)}`);
  const posts = media.data || [];
  const recent = posts.slice(0, 12);
  if (recent.length && out.igFollowers) {
    const eng = recent.reduce((a, p) => a + (p.like_count || 0) + (p.comments_count || 0), 0) / recent.length;
    out.igEngagementRate = Math.round((eng / out.igFollowers) * 1000) / 10; // one decimal, %
  }
  const reels = posts.filter((p) => p.media_product_type === "REELS").slice(0, 12);
  const views = (await Promise.all(reels.map((r) =>
    getJson(`${base}/${r.id}/insights?metric=views&access_token=${encodeURIComponent(token)}`)
      .then((j) => Number(j.data?.[0]?.values?.[0]?.value ?? j.data?.[0]?.total_value?.value ?? NaN))
      .catch(() => NaN)))).filter((n) => Number.isFinite(n));
  if (views.length) out.igAvgReelViews = Math.round(views.reduce((a, b) => a + b, 0) / views.length);
  return { values: out, username: me.username };
}

// Windsor.ai REST API: https://connectors.windsor.ai/<connector>?api_key=…&fields=…
async function windsor(key, fields, preset) {
  const url = `https://connectors.windsor.ai/instagram?api_key=${encodeURIComponent(key)}&date_preset=${preset}&fields=${fields.join(",")}`;
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 50000);
  try {
    const r = await fetch(url, { signal: ctrl.signal });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) throw new Error(j.error?.message || j.error || j.detail || `Windsor HTTP ${r.status}`);
    return Array.isArray(j) ? j : (j.data || []);
  } catch (e) {
    throw new Error(e.name === "AbortError" ? "Windsor took too long to answer, try Refresh again" : String(e.message || e));
  } finally { clearTimeout(t); }
}

async function instagramViaWindsor(key, handle) {
  const [profileRows, mediaRows] = await Promise.all([
    windsor(key, ["account_name", "username", "followers_count"], "last_1dT"),
    windsor(key, ["account_name", "date", "media_id", "media_type", "media_product_type", "media_views", "media_like_count", "media_comments_count"], "last_30d"),
  ]);
  // One Windsor key can cover several Instagram accounts: keep only this one.
  const mine = (r) => !r.account_name && !r.username ? true : [r.account_name, r.username].some((n) => String(n || "").toLowerCase() === handle);
  const profile = profileRows.filter(mine), media = mediaRows.filter(mine);
  if (!profile.length) throw new Error(`@${handle} isn't connected in Windsor yet. Add it under Instagram in windsor.ai.`);
  const me = profile[0] || {};
  const followers = Number(me.followers_count || 0);
  const out = { igFollowers: followers };
  // One row per post; newest first.
  const posts = Object.values(media.reduce((m, p) => (p.media_id ? (m[p.media_id] = p, m) : m), {}))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const recent = posts.slice(0, 12);
  if (recent.length && followers) {
    const eng = recent.reduce((a, p) => a + Number(p.media_like_count || 0) + Number(p.media_comments_count || 0), 0) / recent.length;
    out.igEngagementRate = Math.round((eng / followers) * 1000) / 10;
  }
  const isReel = (p) => /REEL/i.test(p.media_product_type || "") || /REEL|VIDEO/i.test(p.media_type || "");
  const views = posts.filter(isReel).slice(0, 12).map((p) => Number(p.media_views)).filter((n) => Number.isFinite(n) && n > 0);
  if (views.length) out.igAvgReelViews = Math.round(views.reduce((a, b) => a + b, 0) / views.length);
  return { values: out, username: me.username };
}

module.exports = async (req, res) => {
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });
  if (!passwordOk(req)) { await failDelay(); return sendJson(res, 401, { error: "Wrong or missing app password" }); }

  const params = new URL(req.url, "http://localhost").searchParams;
  const fresh = params.get("fresh") === "1";
  const account = params.get("account") === "fitsandrips" ? "fitsandrips" : "backpack";
  const hit = cache[account];
  if (!fresh && hit && Date.now() - hit.at < CACHE_MS) return sendJson(res, 200, hit.body);

  const env = process.env;
  const isFr = account === "fitsandrips";
  const YOUTUBE_API_KEY = isFr ? "" : env.YOUTUBE_API_KEY;
  const YOUTUBE_CHANNEL_ID = isFr ? "" : env.YOUTUBE_CHANNEL_ID;
  const INSTAGRAM_ACCESS_TOKEN = isFr ? env.INSTAGRAM_ACCESS_TOKEN_FITSANDRIPS : env.INSTAGRAM_ACCESS_TOKEN;
  const tokenVar = isFr ? "INSTAGRAM_ACCESS_TOKEN_FITSANDRIPS" : "INSTAGRAM_ACCESS_TOKEN";
  const WINDSOR_API_KEY = env.WINDSOR_API_KEY;
  const igHandle = isFr ? "fitsandrips" : "inside_my_backpack";
  const body = { account, updatedAt: new Date().toISOString(), values: {}, sources: {}, errors: {}, configured: {
    youtube: !!(YOUTUBE_API_KEY && YOUTUBE_CHANNEL_ID), instagram: !!(INSTAGRAM_ACCESS_TOKEN || WINDSOR_API_KEY),
  } };

  const jobs = [];
  if (body.configured.youtube) jobs.push(youtube(YOUTUBE_API_KEY, YOUTUBE_CHANNEL_ID)
    .then((r) => { Object.assign(body.values, r.values); body.sources.youtube = r.title || "YouTube"; })
    .catch((e) => { body.errors.youtube = e.message; }));
  if (INSTAGRAM_ACCESS_TOKEN) jobs.push(instagram(INSTAGRAM_ACCESS_TOKEN)
    .then((r) => { Object.assign(body.values, r.values); body.sources.instagram = r.username ? `@${r.username}` : "Instagram"; })
    .catch((e) => {
      body.errors.instagram = /expired|Session has expired|code 190|Error validating access token/i.test(e.message) || e.code === 190
        ? `Instagram token expired — generate a new one in your Meta app and update ${tokenVar} in Vercel.`
        : e.message;
    }));
  else if (WINDSOR_API_KEY) jobs.push(instagramViaWindsor(WINDSOR_API_KEY, igHandle)
    .then((r) => { Object.assign(body.values, r.values); body.sources.instagram = `${r.username ? "@" + r.username : "Instagram"} via Windsor`; })
    .catch((e) => {
      body.errors.instagram = /api.?key|unauthori[sz]ed|401|403/i.test(e.message)
        ? "Windsor API key was rejected — copy it again from windsor.ai and update WINDSOR_API_KEY in Vercel."
        : `Windsor: ${e.message}`;
    }));
  await Promise.all(jobs);

  // Never cache null values over manual ones.
  Object.keys(body.values).forEach((k) => body.values[k] == null && delete body.values[k]);
  if (!Object.keys(body.errors).length) cache[account] = { at: Date.now(), body };
  return sendJson(res, 200, body);
};
