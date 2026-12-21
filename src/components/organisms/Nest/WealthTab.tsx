"use client";

import { useState } from "react";
import type { NestContent } from "@/lib/nest/types";
import type { Store } from "./useNestStore";
import { MoneyInfographic } from "./MoneyInfographic";
import { Bullets, Check, DecisionRow, Plain, Stepper, money } from "./ui";

export function WealthTab({ content, store }: { content: NestContent; store: Store }) {
  const [view, setView] = useState<"picture" | "walk">("picture");
  const w = content.wealth;
  const [monthly, setMonthly] = useState(w.monthly);
  const [strong, setStrong] = useState(false);
  const k = monthly / w.monthly;
  const avgTotal = w.projections.tenYear.reduce((n, p) => n + p.avg, 0);
  const pillar = (id: string) => w.pillars.find((p) => p.id === id)!;
  const decide = (ids: string[]) => w.decisions.filter((d) => ids.includes(d.id)).map((d) => <DecisionRow key={d.id} store={store} d={d} />);

  const steps = [
    { title: "The big picture", body: (
      <>
        <Plain>{content.copy.wealthIntro}</Plain>
        <p className="text-sm text-foreground-muted leading-relaxed">{w.summary}</p>
        <div className="flex h-10 overflow-hidden rounded-xl text-xs font-semibold text-black" role="img" aria-label={w.pillars.map((p) => `${p.weight} percent ${p.name}`).join(", ")}>
          {w.pillars.map((p, i) => <div key={p.id} className="grid place-items-center" style={{ width: `${p.weight}%`, background: ["#00F5FF", "#A855F7", "#F59E0B"][i % 3] }}>{p.weight}%</div>)}
        </div>
        <ul className="text-sm space-y-1">{w.pillars.map((p) => <li key={p.id} className="flex justify-between"><span>{p.name}</span><b>{money(p.monthly)}/mo</b></li>)}</ul>
        {decide(["dw1"])}
      </>) },
    { title: pillar("p1").name, body: (<><Plain>{pillar("p1").plain}</Plain><Bullets items={pillar("p1").points} /><p className="text-xs text-foreground-muted">{pillar("p1").vehicle}. {money(pillar("p1").monthly)} a month, {money(pillar("p1").monthly * 12)} a year.</p></>) },
    { title: pillar("p2").name, body: (<><Plain>{pillar("p2").plain}</Plain><Bullets items={pillar("p2").points} /><p className="text-xs text-foreground-muted">{pillar("p2").vehicle}. {money(pillar("p2").monthly)} a month. The win-rate numbers are targets, not promises, and options can lose money.</p>{decide(["dw3"])}</>) },
    { title: "The veto checklist", body: (
      <>
        <Plain>{content.copy.vetoPlain}</Plain>
        <div>{w.redFlags.map((r, i) => <Check key={r} store={store} id={`rf${i}`}>{r}</Check>)}</div>
      </>) },
    { title: pillar("p3").name, body: (
      <>
        <Plain>{pillar("p3").plain}</Plain>
        <Bullets items={pillar("p3").points} />
        <div className="neo-inset p-4"><div className="text-sm font-semibold mb-1">Safekeeping checklist</div>{w.safekeeping.map((r, i) => <Check key={r} store={store} id={`gc${i}`}>{r}</Check>)}</div>
      </>) },
    { title: "The monthly scorecard", body: (
      <>
        <Plain>{content.copy.scorecardPlain}</Plain>
        <div className="space-y-2">{w.kpis.map((x) => (
          <div key={x.cat} className="neo-inset p-3 text-sm"><div className="font-semibold">{x.cat}</div><div className="text-foreground-muted">{x.metric}</div><div className="text-xs text-accent-cyan mt-0.5">Target: {x.target}</div></div>
        ))}</div>
        {decide(["dw4", "dw5"])}
      </>) },
    { title: "What it could become", body: (
      <>
        <Plain>{content.copy.projPlain}</Plain>
        <label className="text-sm block space-y-1.5"><span>Monthly amount: <b className="text-accent-cyan">{money(monthly)}</b></span>
          <input type="range" min={100} max={2000} step={50} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="w-full accent-cyan-400" aria-label="Monthly amount" /></label>
        <div className="flex gap-2">
          <button aria-pressed={!strong} onClick={() => setStrong(false)} className="neo-pill px-4 py-2 text-sm">Average decade</button>
          <button aria-pressed={strong} onClick={() => setStrong(true)} className="neo-pill px-4 py-2 text-sm">Strong decade</button>
        </div>
        <div className="space-y-2">{w.projections.milestones.map((m) => {
          const bal = m.balance * k * (strong ? w.projections.tenYear.reduce((n, p) => n + p.strong, 0) / w.projections.tenYear.reduce((n, p) => n + p.avg, 0) : 1);
          const contributed = m.contributed * k;
          return (
            <div key={m.year} className="neo-inset p-3 text-sm space-y-1.5">
              <div className="flex justify-between"><span>Year {m.year}</span><b>{money(bal)}</b></div>
              <div className="h-2 rounded bg-white/5 overflow-hidden"><div className="h-full bg-accent-cyan" style={{ width: `${Math.min(100, (bal / (avgTotal * 1.4 * (monthly / w.monthly || 1))) * 100)}%` }} /></div>
              <div className="text-xs text-foreground-muted">We put in {money(contributed)}</div>
            </div>
          );
        })}</div>
        <p className="text-xs text-foreground-muted leading-relaxed">{w.projections.basis} Changing the slider scales the report&apos;s figures in proportion. The strong-decade view applies the report&apos;s own strong-versus-average ratio at the ten-year mark to every year, so treat it as a rough picture. Past returns do not guarantee future ones, and any December bonus withdrawals or taxes would lower these numbers.</p>
        <Bullets items={w.projections.notes} />
        {decide(["dw2"])}
      </>) },
  ];
  return (
    <div className="space-y-5">
      <div className="space-y-2"><h2 className="text-2xl font-bold">Our money plan</h2><p className="text-sm text-foreground-muted max-w-2xl">{content.copy.wealthSub}</p></div>
      <div className="flex gap-2">
        <button aria-pressed={view === "picture"} onClick={() => setView("picture")} className="neo-pill px-5 py-2.5 text-sm">Picture it</button>
        <button aria-pressed={view === "walk"} onClick={() => setView("walk")} className="neo-pill px-5 py-2.5 text-sm">Walk through it</button>
      </div>
      {view === "picture" ? <MoneyInfographic content={content} /> : <Stepper steps={steps} />}
    </div>
  );
}
