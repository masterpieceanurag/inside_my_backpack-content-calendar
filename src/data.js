export const FORMATS = {
  Reel:          { icon:"🎬", color:"#F59E0B" },
  Carousel:      { icon:"🎠", color:"#3B82F6" },
  "Talking Head":{ icon:"🎙️", color:"#8B5CF6" },
  Story:         { icon:"📱", color:"#22C55E" },
  Vlog:          { icon:"📹", color:"#14B8A6" },
};

const BACKPACK_BUCKET_COLORS = {
  "City Life & Cafés":   "#14B8A6",
  "Road Trips":          "#F59E0B",
  "Weekend Getaways":    "#3B82F6",
  "Food & Cooking":      "#EF4444",
  "Men's Style":         "#8B5CF6",
  "Working Pro + Travel":"#22C55E",
};

export const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function backpackSeedCalendar() {
  const start = new Date(2026, 4, 27);
  const seeds = [
    { format:"Reel",          bucket:"City Life & Cafés",    title:"A Day Off in HSR — My Favourite Spots",             hook:"It's Saturday, I live in HSR Layout, and I have nowhere to be.",     postTime:"7:30 AM", ready:true },
    { format:"Carousel",      bucket:"Men's Style",           title:"My Travel Outfit Formula (Works Every Time)",       hook:"I've worn this formula on every trip for 2 years.",                  postTime:"8:00 AM", ready:true },
    { format:"Talking Head",  bucket:"Working Pro + Travel",  title:"Full Time Job + Content Creator — How I Manage It", hook:"I work full-time. Don't travel every week. Still post consistently.", postTime:"7:30 AM", ready:true },
    { format:"Vlog",          bucket:"Road Trips",            title:"Solo Drive: Bangalore to Savandurga — 55km",        hook:"55km from HSR Layout. No plan. Just filled up the tank and drove.",  postTime:"8:00 AM", ready:true },
    { format:"Reel",          bucket:"Food & Cooking",        title:"I Made This at 9PM on a Wednesday",                 hook:"Wednesday night. Nothing in the fridge. This is what happened.",    postTime:"7:00 AM", ready:true },
    { format:"Reel",          bucket:"Road Trips",            title:"Left HSR at 6AM. No Plan. Here's Where I Ended Up.",hook:"Full tank, no destination. 3 hours later — this.",                   postTime:"7:30 AM" },
    { format:"Carousel",      bucket:"City Life & Cafés",     title:"5 Cafés in HSR/Koramangala Worth Filming In",       hook:"Not just good coffee — genuinely good for content.",                 postTime:"8:00 AM" },
    { format:"Story",         bucket:"Men's Style",           title:"Rate My Road Trip OOTD — You Pick",                 hook:"Heading out this weekend. Which outfit?",                           postTime:"9:00 AM" },
    { format:"Talking Head",  bucket:"Road Trips",            title:"What I Keep in My Car for Content Creation",        hook:"My car is basically a mobile production studio.",                   postTime:"7:30 AM" },
    { format:"Reel",          bucket:"Food & Cooking",        title:"Recreating a Café Dish at Home",                    hook:"Paid ₹450 at a café. Made it at home for ₹90.",                     postTime:"7:00 AM" },
    { format:"Reel",          bucket:"Weekend Getaways",      title:"Drove 60km at 4:30 AM for THIS View — Nandi Hills", hook:"Alarm: 3:45 AM. Car loaded. Destination: Nandi Hills.",             postTime:"7:00 AM" },
    { format:"Carousel",      bucket:"Weekend Getaways",      title:"Nandi Hills: Complete Guide from HSR Layout",       hook:"Everything you need — from someone who drove at 4:30 AM.",          postTime:"8:00 AM" },
    { format:"Vlog",          bucket:"Weekend Getaways",      title:"Solo Sunrise Vlog — Nandi Hills from Bangalore",    hook:"3:45 alarm. Solo drive. Drone at sunrise. The full thing.",          postTime:"8:00 AM" },
    { format:"Carousel",      bucket:"Men's Style",           title:"5 Outfits for Weekend Drives in Bangalore",         hook:"You don't need much. But you need the right fit.",                  postTime:"8:00 AM" },
    { format:"Story",         bucket:"Food & Cooking",        title:"What Should I Cook This Weekend? (Poll)",           hook:"I'm cooking Sunday. You're picking the dish.",                      postTime:"9:00 AM" },
    { format:"Reel",          bucket:"Road Trips",            title:"Bangalore to Mysore in 3 Hours — Road Trip Reel",   hook:"Friday 6PM. Left HSR. 3 hours later — Mysore Palace lit up.",       postTime:"7:30 AM" },
    { format:"Vlog",          bucket:"Weekend Getaways",      title:"Mysore in 36 Hours — The Honest Weekend Guide",     hook:"I gave Mysore a weekend. Everything I did, ate, filmed.",           postTime:"8:00 AM" },
    { format:"Talking Head",  bucket:"Working Pro + Travel",  title:"Why I Travel Alone Even When I Don't Have To",      hook:"I have friends. Could get a group. I still go alone.",              postTime:"7:30 AM" },
    { format:"Reel",          bucket:"Food & Cooking",        title:"Sunday Cook — Full Meal, Zero Delivery",            hook:"It's Sunday. No plans. Just me, the kitchen, and the A7III.",      postTime:"7:00 AM" },
    { format:"Carousel",      bucket:"Road Trips",            title:"5 Best Drives from Bangalore (Under 3 Hours)",      hook:"I've driven all of these from HSR Layout. Real ranking.",           postTime:"8:00 AM" },
    { format:"Reel",          bucket:"Weekend Getaways",      title:"The Waterfall 130km from Bangalore Nobody Talks About", hook:"Nandi Hills. Mysore. But this one surprised me most.",          postTime:"7:00 AM" },
    { format:"Carousel",      bucket:"Men's Style",           title:"Men's Packing Formula: 10 Items, 30 Outfits",       hook:"Pack light. Look good. Here's the exact formula.",                 postTime:"8:00 AM" },
    { format:"Story",         bucket:"City Life & Cafés",     title:"This or That: Bangalore Café Edition",              hook:"Two cafés. Same vibe. Which would you pick?",                      postTime:"9:00 AM" },
    { format:"Talking Head",  bucket:"Working Pro + Travel",  title:"How I Plan a Weekend Trip in 20 Minutes",           hook:"I never plan in advance. Here's how I make it work.",              postTime:"7:30 AM" },
    { format:"Vlog",          bucket:"City Life & Cafés",     title:"A Bangalore City Drive — No Destination, Just Vibes",hook:"Sunday evening. No destination. Just the car and a camera.",       postTime:"8:00 AM" },
    { format:"Reel",          bucket:"Food & Cooking",        title:"The One Dish I Make Every Single Week",             hook:"I've cooked this at least 50 times. Never gets old.",              postTime:"7:00 AM" },
    { format:"Carousel",      bucket:"Weekend Getaways",      title:"Chikmagalur: Is It Worth the 4.5 Hour Drive?",      hook:"245km from HSR Layout. Here's the honest answer.",                 postTime:"8:00 AM" },
    { format:"Talking Head",  bucket:"Men's Style",           title:"How I Dress When I'm Not Trying (But Look Good)",   hook:"Some days I have zero energy. This is the formula.",               postTime:"7:30 AM" },
    { format:"Story",         bucket:"Road Trips",            title:"Drop Your Drive Suggestion (I'll Film It)",         hook:"Tell me where to drive. I'll film the whole thing.",               postTime:"9:00 AM" },
    { format:"Carousel",      bucket:"City Life & Cafés",     title:"30 Days of Content — What Actually Worked",         hook:"Posted every day. Here's what performed, flopped, and next.",       postTime:"8:00 AM" },
  ];
  return seeds.map((s, i) => {
    const d = new Date(start); d.setDate(d.getDate() + i);
    return { id:i+1, date:d.toISOString(), ...s, caption:"", cta:"", hashtags:"", script:null, trendLocked:false, aiGenerated:false };
  });
}

export function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { weekday:"short", month:"short", day:"numeric" });
}
export function fmtDateObj(d) {
  return d.toLocaleDateString("en-IN", { weekday:"short", month:"short", day:"numeric" });
}

// ─── ACCOUNTS ─────────────────────────────────────────────────────────────────
// Backpack OS runs several Instagram accounts. Everything account-specific
// (profile, buckets, prompts context, storage keys, seed calendar, playbook)
// lives here. The active account is switched with setActiveAccount(); the app
// remounts on switch, so the live bindings below (PROFILE, BUCKET_COLORS) are
// always the active account's.

const FR_BUCKET_COLORS = {
  "Café + Outfit":    "#F59E0B",
  "Styling & Finds":  "#EC4899",
  "Getaways":         "#3B82F6",
  "Trend":            "#EF4444",
  "Festive & Events": "#8B5CF6",
};

// The fixed weekly grid for @fitsandrips (docs/fitsandrips/planogram.md).
// day: 0=Sun … 6=Sat
export const FR_PLANOGRAM = [
  { slot:"R1", day:1, time:"7:30 PM",  format:"Reel",     length:"8–15s",       bucket:"Café + Outfit",   series:"Fit Check @ <Café>",                               purpose:"Flagship. Local reach, café Collab post" },
  { slot:"C1", day:2, time:"1:00 PM",  format:"Carousel", length:"6–8 slides",  bucket:"Styling & Finds", series:"1 Piece, 3 Ways / outfit formula",                 purpose:"Saves; shows off the stylist expertise" },
  { slot:"R2", day:3, time:"8:00 PM",  format:"Reel",     length:"7–15s",       bucket:"Trend",           series:"TREND SLOT: this week's breakout format",          purpose:"Catches the weekly trend; any pillar" },
  { slot:"R3", day:4, time:"7:30 PM",  format:"Reel",     length:"8–15s",       bucket:"Styling & Finds", series:"Bangalore Finds under ₹999 / fit-check transition", purpose:"Shares and affiliate potential" },
  { slot:"C2", day:5, time:"6:00 PM",  format:"Carousel", length:"6–8 slides",  bucket:"Café + Outfit",   altBucket:"Getaways", series:"Café Map: <Area> / Weekend from BLR: <Place> (alternate weeks)", purpose:"Saves before the weekend" },
  { slot:"R4", day:6, time:"12:00 PM", format:"Reel",     length:"10–20s",      bucket:"Getaways",        altBucket:"Café + Outfit", series:"What I Wore in <Place> / New in <Area> (alternate weeks)", purpose:"Aspirational reach; travel and hospitality brands" },
];

export const FR_PIPELINE = [
  { when:"Sun morning",          step:"Review last week, scan 7-day breakout trends, fill the grid", owner:"fitsandrips-content-planner" },
  { when:"Sun",                  step:"Hooks, scripts, on-screen text, captions, hashtags",           owner:"fitsandrips-scriptwriter" },
  { when:"Sun",                  step:"Shot lists, beat maps, call sheets (max 2 outings)",          owner:"fitsandrips-shot-director" },
  { when:"Sun evening",          step:"QC Gate 1 (pre-shoot): scripts + shots",                      owner:"fitsandrips-qc-checker" },
  { when:"Sun / Wed evening",    step:"Shoot (batch 2–3 outfits per outing)",                         owner:"Twinkle + partner" },
  { when:"Within 24 h of shoot", step:"Edit drafts from the footage",                                 owner:"fitsandrips-reel-studio" },
  { when:"Before each post",     step:"QC Gate 2 (pre-post): final file + caption pack",              owner:"fitsandrips-qc-checker" },
  { when:"Post time",            step:"Final approval, add trending sound in-app, post",              owner:"You (always a person)" },
  { when:"Monthly",              step:"Deep-dive audit, competitors, monetization",                   owner:"fitsandrips-growth-analyst" },
];

const FR_IDEAS = {
  R1: [
    ["Fit Check @ Third Wave, Indiranagar", "Rate this café fit out of 10?"],
    ["Fit Check @ Dyu Art Café", "Dressed for the prettiest café in Koramangala"],
    ["Fit Check @ a new Church Street café", "New café, new fit. Worth it?"],
    ["Fit Check @ Lavonne", "Pastries + pastels: the café fit"],
  ],
  C1: [
    ["1 White Shirt, 3 Ways", "One shirt. Office, café, date."],
    ["1 Co-ord Set, 3 Ways", "Wear it together. Then split it."],
    ["1 Black Dress, 3 Ways", "The only dress you need this month"],
    ["The Café Outfit Formula", "Save this for your next café date 📌"],
  ],
  R2: [
    ["Trend slot (planner fills from this week's breakout)", "Use the week's breakout hook"],
    ["Trend slot (planner fills from this week's breakout)", "Use the week's breakout hook"],
    ["Trend slot (planner fills from this week's breakout)", "Use the week's breakout hook"],
    ["Trend slot (planner fills from this week's breakout)", "Use the week's breakout hook"],
  ],
  R3: [
    ["Commercial Street Finds under ₹999", "Everything here is under ₹999"],
    ["Fit-check transition: 3 looks, 1 beat", "Which look wins? 1, 2 or 3?"],
    ["Brigade Road finds under ₹999", "₹999 budget. Go."],
    ["Thrift haul from a Bengaluru flea market", "Flea market finds you can still buy"],
  ],
  C2: [
    ["Café Map: Indiranagar", "5 cafés worth the outfit change"],
    ["Weekend from BLR: Coorg", "The 2-day Coorg plan (with fits)"],
    ["Café Map: Koramangala", "Save this before Saturday 📌"],
    ["Weekend from BLR: Chikmagalur", "Coffee estates + what to pack"],
  ],
  R4: [
    ["What I Wore in Nandi Hills", "Sunrise fit, 60 km from Bengaluru"],
    ["New in Indiranagar: café opening", "This just opened. First look."],
    ["What I Wore in Mysore", "One weekend, three outfits"],
    ["New in Jayanagar: café opening", "New café alert, worth the trip?"],
  ],
};

function nextMonday(from = new Date()) {
  const d = new Date(from); d.setHours(9, 0, 0, 0);
  const add = ((8 - d.getDay()) % 7) || 7;
  d.setDate(d.getDate() + add);
  return d;
}

// Dates of the planogram slots for `weeks` weeks starting `start` (a Monday).
export function planogramDates(start, weeks = 4) {
  const out = [];
  for (let w = 0; w < weeks; w++) {
    FR_PLANOGRAM.forEach((p) => {
      const d = new Date(start); d.setDate(d.getDate() + w * 7 + (p.day === 0 ? 6 : p.day - 1));
      const bucket = p.altBucket && w % 2 === 1 ? p.altBucket : p.bucket;
      out.push({ date: d, week: w, ...p, bucket });
    });
  }
  return out;
}

function fitsandripsSeedCalendar() {
  return planogramDates(nextMonday(), 4).map((p, i) => {
    const [title, hook] = FR_IDEAS[p.slot][p.week % 4];
    return { id:i+1, date:p.date.toISOString(), slot:p.slot, format:p.format, bucket:p.bucket, title, hook, postTime:p.time,
      caption:"", cta:"", hashtags:"", script:null, trendLocked:p.slot==="R2", aiGenerated:false, ready:false };
  });
}

export const ACCOUNTS = {
  backpack: {
    id: "backpack",
    handle: "@inside_my_backpack",
    name: "Inside My Backpack",
    short: "Backpack",
    city: "Bangalore",
    base: "HSR Layout, Bangalore",
    gear: ["Sony A7III", "DJI Mini 5 Pro", "iPhone 15 Pro Max"],
    budget: "₹10,000/month",
    lifestyle: ["Weekend driver", "Home cook", "Full-time job", "Café explorer"],
    buckets: ["City Life & Cafés","Road Trips","Weekend Getaways","Food & Cooking","Men's Style","Working Pro + Travel"],
    bucketColors: BACKPACK_BUCKET_COLORS,
    tagline: "Weekend road trips, café corners and style on the road. Plan it, script it and grow it here.",
    bucketsBlurb: "Six themes built around your life: weekday professional, weekend driver, home cook and Bangalore local. Tap a bucket to see its posts.",
    formats: ["Reel","Carousel","Talking Head","Story","Vlog"],
    postTimes: ["7:00 AM","7:30 AM","8:00 AM","9:00 AM","7:00 PM","8:00 PM","9:00 PM"],
    platforms: ["Instagram","YouTube"],
    niche: "Bangalore travel / café / food / men's style creator",
    viralNiche: "Indian travel, lifestyle, food and men's fashion creators",
    about: "@inside_my_backpack — Bangalore (HSR Layout), full-time job, weekend road trips, café explorer, home cook, ex-fashion buyer. Gear: Sony A7III, DJI Mini 5 Pro drone, iPhone 15 Pro Max. Grew up in Bihar, lives in Bangalore.",
    whatWorks: "relatable millennial humour over their own travel footage, emotional \"missing home\" (Bihar → Bangalore) stories, useful road-trip tips, Bangalore weekend spots with the value in the first line",
    audience: "mostly 25-34 working professionals in India, so evenings (7-9 PM IST) are good posting times",
    schedule: "full-time job; shoots on weekends, edits weekday evenings",
    calendarRules: "mix all 6 buckets and all 5 formats; the creator shoots only on weekends, so weekday posts must use home/city content or footage from earlier trips; plan 4 weekend shoot days.",
    local: "Nearby: Nandi Hills (60km), Savandurga (55km), Kanakapura Road (80km), Mysore (150km), Chikmagalur (245km), Shivanasamudra (130km). Cafés near HSR: Beanlore, Third Wave Coffee, Hole in the Wall, Dialogues Café, Grapevine, Social Koramangala.",
    scriptStyle: "Conversational, direct, personal. No fluff. Strong hooks in first 3 seconds. Comment-trigger CTAs. Reels get a 45-60 sec punchy script. Talking Heads get 60-90 sec. Carousels get slide-by-slide copy. Stories get poll/sticker prompts. Vlogs get a loose narrative outline.",
    brandCategories: ["Travel / homestays","Cafés & restaurants","Men's fashion (D2C)","Camera & tech gear","Automobile / EV","Fintech / travel credit cards","Food & kitchen","Other"],
    monetizeNote: "brand deals (travel, auto, D2C fashion, cafés, gear, fintech/credit cards), affiliate (Amazon Associates India, gear links), YouTube Partner Program, Instagram creator tools, UGC, digital products (presets, itineraries), local partnerships (homestays, cafés)",
    goal: "Grow to 10K on Instagram and get YouTube monetized",
    baseline: {},
    storagePrefix: "imb_",
    githubDir: "data",
    seed: backpackSeedCalendar,
  },
  fitsandrips: {
    id: "fitsandrips",
    handle: "@fitsandrips",
    name: "Twinkle | Fits | Cafés | Getaways",
    short: "Fits & Drips",
    city: "Bengaluru",
    base: "Bengaluru",
    gear: ["iPhone (HDR video off, 9:16, 30fps)", "Tripod / phone stand"],
    budget: "Shoots fit around a day job: max 2 outings a week",
    lifestyle: ["NIFT-trained stylist", "Day job in fashion (AJIO)", "Café hopper", "Weekend getaways from Bengaluru"],
    buckets: Object.keys(FR_BUCKET_COLORS),
    bucketColors: FR_BUCKET_COLORS,
    tagline: "What to wear and where to go, Bengaluru first. Plan the week, script it, shoot it and grow it here.",
    bucketsBlurb: "Five pillars from the planogram: café + outfit (~35%), styling & finds (~35%), getaways (~15%), the weekly trend slot (~15%) and festive weeks as needed.",
    formats: ["Reel","Carousel","Story"],
    postTimes: ["12:00 PM","1:00 PM","6:00 PM","7:30 PM","8:00 PM","9:00 AM","9:00 PM"],
    platforms: ["Instagram"],
    niche: "Bengaluru women's fashion / café-hopping / weekend-getaway creator",
    viralNiche: "Indian women's fashion, outfit styling, café-hopping and weekend-getaway creators (women 18-35)",
    about: "@fitsandrips (display name \"Twinkle | Fits | Cafés | Getaways\", intended brand \"Fits & Drips\") — Twinkle, a NIFT-trained stylist in Bengaluru with a day job in fashion (AJIO, so flag any competing fashion-platform promotion). Niche: \"What to wear + where to go, Bengaluru first.\" Films on an iPhone, usually alone or with her partner. Voice: confident, warm, a little cheeky, Gen-Z-friendly English with light Hinglish.",
    whatWorks: "outfit + café pairings, fit-check transitions cut on the beat, 8-15s reels with a 1-second text hook (≤6 words), save-worthy styling carousels (\"1 piece, 3 ways\"), Bengaluru finds under ₹999, new café openings, what-I-wore on weekend getaways",
    audience: "women 18-35 in Bengaluru and India; baseline 7 Dec 2026: 1.2K followers, ~2.65K median reel views, ~8% engagement",
    schedule: "day job; shoots on Sundays and one weekday evening (max 2 outings a week, ≤2.5 h each)",
    calendarRules: "follow the weekly planogram exactly: R1 Mon 7:30 PM café fit check, C1 Tue 1 PM styling carousel, R2 Wed 8 PM trend slot (strongest breakout of the last 7 days, 2+ outliers from different creators), R3 Thu 7:30 PM Bangalore finds / fit-check transition, C2 Fri 6 PM café map or weekend-from-BLR carousel (alternate weeks), R4 Sat 12 PM what-I-wore getaway or new café opening (alternate weeks); no feed post on Sunday (shoot + planning). Reels 8-15s, hashtags ≤5 and specific (never #fyp/#viral/#explore).",
    local: "Café areas: Indiranagar, Koramangala, Church Street, Jayanagar, HSR, Sadashivanagar. Shopping: Commercial Street, Brigade Road, flea markets and pop-ups. Getaways: Nandi Hills (60km), Mysore (150km), Coorg (250km), Chikmagalur (245km), Sakleshpur, Kabini, Pondicherry by long weekend.",
    scriptStyle: "Confident, warm, a little cheeky, Gen-Z-friendly English with light Hinglish; never cringe or salesy. Reels 8-15s, beat-by-beat with on-screen text ≤6 words in the hook, cut on the beat, loopable ending. Carousels 6-8 slides: cover hook, value slides, CTA slide (save / which one?). Stories: polls, 'which fit?', café Q&A. Caption: hook first line, question or 'save this 📌', then a plain keyword line (place, area, outfit items, Bengaluru), 4-5 specific hashtags.",
    brandCategories: ["Cafés & restaurants","Women's fashion (D2C, non-AJIO-competing)","Beauty & skincare","Accessories & jewellery","Travel / homestays / hotels","Footwear & bags","Food & beverage","Other"],
    monetizeNote: "café and restaurant collabs (Collab posts, launch invites), women's fashion and accessories D2C brands (check conflicts with her AJIO job), beauty/skincare, homestays and hotels for getaways, affiliate (Amazon/Myntra-style links only if allowed by her employer), UGC, Bengaluru event and pop-up partnerships",
    goal: "Grow to 10K followers and land the first paid café/fashion collabs",
    baseline: { igFollowers: 1200, igAvgReelViews: 2650, igEngagementRate: 8 },
    storagePrefix: "fr_",
    githubDir: "data/fitsandrips",
    planogram: FR_PLANOGRAM,
    pipeline: FR_PIPELINE,
    seed: fitsandripsSeedCalendar,
  },
};
export const ACCOUNT_IDS = Object.keys(ACCOUNTS);

const ACTIVE_KEY = "bos_active_account";
export function savedAccountId() {
  try { const id = localStorage.getItem(ACTIVE_KEY); if (ACCOUNTS[id]) return id; } catch {}
  return "backpack";
}

export let PROFILE = ACCOUNTS.backpack;
export let BUCKET_COLORS = BACKPACK_BUCKET_COLORS;
export function setActiveAccount(id) {
  const a = ACCOUNTS[id] || ACCOUNTS.backpack;
  PROFILE = a; BUCKET_COLORS = a.bucketColors;
  try { localStorage.setItem(ACTIVE_KEY, a.id); } catch {}
  return a;
}
// Per-account localStorage key. Backpack keeps its original "imb_" keys.
export const skey = (base) => PROFILE.storagePrefix + base;
export const makeSeedCalendar = () => PROFILE.seed();
