// Playbook: the weekly planogram, pillar balance and production pipeline for
// accounts that run on a fixed weekly grid (currently @fitsandrips).
// Source docs live in docs/fitsandrips/; the agents in .claude/agents/.
import { BookOpen, CalendarDays, Workflow, ShieldCheck } from "lucide-react";
import { T, Card, Label, Pill, PageHeader } from "./ui";
import { PROFILE, BUCKET_COLORS, fmtDate } from "./data";

const DAY = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const TARGET = { "Café + Outfit":35, "Styling & Finds":35, "Getaways":15, "Trend":15, "Festive & Events":0 };

const cell = { padding:"8px 10px", borderBottom:`1px solid ${T.border}`, fontSize:12, color:T.text2, verticalAlign:"top" };
const head = { ...cell, color:T.text3, fontWeight:700, fontSize:11, textTransform:"uppercase", letterSpacing:".04em" };

function Table({ cols, rows }) {
  return (
    <div style={{overflowX:"auto"}}>
      <table style={{width:"100%",borderCollapse:"collapse",minWidth:560}}>
        <thead><tr>{cols.map(c => <th key={c} style={{...head,textAlign:"left"}}>{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j} style={cell}>{v}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function PlaybookSection({ calendar, go }) {
  const grid = PROFILE.planogram || [];
  const now = new Date(); now.setHours(0,0,0,0);
  const in14 = new Date(now); in14.setDate(in14.getDate() + 14);
  const upcoming = calendar.filter(d => { const t = new Date(d.date); return t >= now && t < in14; })
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const counts = {}; upcoming.forEach(d => { counts[d.bucket] = (counts[d.bucket] || 0) + 1; });
  const total = upcoming.length || 1;

  return (
    <div>
      <PageHeader icon={BookOpen} color={T.pink} title={`${PROFILE.handle} Playbook`}
        sub="The fixed weekly grid, pillar balance and who does what each week. The planner fills the slots every Sunday; you approve and post."/>

      <Card style={{marginBottom:14}}>
        <Label>Weekly planogram · 4 reels + 2 carousels + daily stories</Label>
        <Table cols={["Slot","Day","Time","Format","Pillar","Series","Purpose"]} rows={[
          ...grid.map(p => [
            <strong style={{color:T.text}}>{p.slot}</strong>, DAY[p.day], p.time, `${p.format} ${p.length}`,
            <span><Pill small label={p.bucket} color={BUCKET_COLORS[p.bucket]||T.accent}/>{p.altBucket && <> <Pill small label={p.altBucket} color={BUCKET_COLORS[p.altBucket]||T.accent}/></>}</span>,
            p.series, p.purpose]),
          [<strong style={{color:T.text}}>S</strong>, "Daily", "9 AM & 9 PM", "Stories 3–6 frames", "All", "Polls, “which fit?”, café Q&A, behind the scenes", "Engagement, DMs, community"],
          [<strong style={{color:T.text}}>Sun</strong>, "Sun", "—", "No feed post", "—", "Shoot day + weekly planning", "Rest the feed; batch-shoot"],
        ]}/>
      </Card>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(320px,100%),1fr))",gap:14,marginBottom:14}}>
        <Card>
          <Label>Pillar balance · next 14 days vs target</Label>
          {PROFILE.buckets.map(b => {
            const pct = Math.round(((counts[b] || 0) / total) * 100);
            const c = BUCKET_COLORS[b] || T.accent;
            return (
              <div key={b} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:T.text2,marginBottom:4}}>
                  <span>{b}</span><span>{counts[b] || 0} post{(counts[b]||0)===1?"":"s"} · {pct}% {TARGET[b] ? `(target ~${TARGET[b]}%)` : "(as needed)"}</span>
                </div>
                <div style={{height:6,background:T.card2,borderRadius:99}}><div style={{height:6,width:`${pct}%`,background:c,borderRadius:99}}/></div>
              </div>
            );
          })}
          <div style={{fontSize:11,color:T.text3,marginTop:8}}>Swap rules: R2 always takes the strongest 7-day breakout (2+ outliers from different creators). Festival or long-weekend week: R4 becomes the festive look or getaway. A paid café/fashion collab takes R1 or R3 and is marked #ad. A slot that misses the median 3 weeks running gets a new series at the monthly review.</div>
        </Card>

        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <Label>Next 14 days</Label>
            <button onClick={()=>go("calendar")} style={{background:"transparent",border:0,color:T.accent,fontSize:12,cursor:"pointer",display:"flex",gap:4,alignItems:"center"}}><CalendarDays size={13}/>Open calendar</button>
          </div>
          {upcoming.length ? upcoming.map(d => (
            <div key={d.id} style={{display:"flex",gap:10,padding:"7px 0",borderBottom:`1px solid ${T.border}`,fontSize:12}}>
              <span style={{color:T.text3,minWidth:92}}>{fmtDate(d.date)}</span>
              <strong style={{color:T.text,minWidth:26}}>{d.slot || "—"}</strong>
              <span style={{color:T.text2,flex:1}}>{d.title}</span>
              <span style={{color:BUCKET_COLORS[d.bucket]||T.text3,whiteSpace:"nowrap"}}>{d.format}</span>
            </div>
          )) : <div style={{fontSize:12,color:T.text3}}>Nothing planned yet. Use “Generate” on Home or Calendar to fill the next 2 weeks of slots.</div>}
        </Card>
      </div>

      <Card style={{marginBottom:14}}>
        <Label><Workflow size={12} style={{verticalAlign:"-2px"}}/> Weekly production pipeline</Label>
        <Table cols={["When","Step","Owner"]} rows={(PROFILE.pipeline || []).map(p => [p.when, p.step,
          p.owner.startsWith("fitsandrips-") ? <code style={{color:T.teal,fontSize:11}}>{p.owner}</code> : <strong style={{color:T.text}}>{p.owner}</strong>])}/>
        <div style={{fontSize:11,color:T.text3,marginTop:10,lineHeight:1.6}}>
          The <code>fitsandrips-*</code> agents run in Claude Code from this repository (<code>.claude/agents/</code>). Ask, for example: “use fitsandrips-content-planner to plan next week”.
          Agents plan, write, check and edit drafts; they never post. Full docs: <code>docs/fitsandrips/</code> (planogram, growth strategy, reel breakdowns).
        </div>
      </Card>

      <Card>
        <Label><ShieldCheck size={12} style={{verticalAlign:"-2px"}}/> QC gates</Label>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(280px,100%),1fr))",gap:12,fontSize:12,color:T.text2,lineHeight:1.6}}>
          <div><strong style={{color:T.text}}>Gate 1 · pre-shoot</strong><br/>Planogram fit · hook ≤ 6 words in 1s · 8–15s with a loop · every cut on a beat · complete shot list · ≤ 2 outings ≤ 2.5 h · caption with ≤ 5 specific hashtags · brand safety (#ad, AJIO conflicts) · originality · safe shots and café permission.</div>
          <div><strong style={{color:T.text}}>Gate 2 · pre-post</strong><br/>1080×1920 30fps · strong hook frame · cuts within ±80 ms · consistent colour (no washed-out HDR) · text in safe zones ≥ 1.5s · audio peak ≤ −1 dBFS or add sound in-app · continuity · cover frame · caption pack ready · fits the bio.</div>
        </div>
        <div style={{fontSize:11,color:T.text3,marginTop:10}}>Verdict: PASS ≥ 9 · FIX 6–8 · FAIL &lt; 6 or any safety/brand/copyright fail.</div>
      </Card>
    </div>
  );
}
