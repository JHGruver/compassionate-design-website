"use client";

import type { NestContent } from "@/lib/nest/types";
import type { Store } from "./useNestStore";
import { Bullets, Check, DecisionRow, inputCls, Plain, Stepper, money } from "./ui";

interface HState { parking?: string; wd?: string; ev?: string; allin?: number; fit?: number; note?: string }
const YNQ = ["?", "Yes", "No"];

export function HomeTab({ content, store }: { content: NestContent; store: Store }) {
  const h = content.housing;
  const decide = (ids: string[]) => h.decisions.filter((d) => ids.includes(d.id)).map((d) => <DecisionRow key={d.id} store={store} d={d} />);

  const steps = [
    { title: "What matters to us", body: (
      <>
        <Plain>{content.copy.homePlain}</Plain>
        <p className="text-sm text-foreground-muted leading-relaxed">{h.criteria}</p>
        <div className="space-y-2">{h.weights.map((x) => (
          <div key={x.name} className="text-sm"><div className="flex justify-between"><span>{x.name}</span><b>{x.pts}</b></div><div className="h-2 rounded bg-white/5 overflow-hidden mt-1"><div className="h-full bg-accent-cyan" style={{ width: `${x.pts}%` }} /></div></div>
        ))}</div>
        <p className="text-xs text-foreground-muted">Baseline: {h.baseline.name}, {money(h.baseline.monthly)} a month. {h.baseline.note}</p>
      </>) },
    { title: "The six options, ranked", body: (
      <div className="space-y-3">{h.options.map((o) => (
        <div key={o.id} className="neo-inset p-4 space-y-2">
          <div className="flex justify-between gap-3 items-start"><div><div className="text-xs text-accent-cyan">#{o.rank} · {o.tag}</div><div className="font-semibold">{o.name}</div></div><div className="text-right shrink-0"><div className="text-xl font-bold">{o.score}</div><div className="text-[10px] text-foreground-muted">of 100</div></div></div>
          <div className="h-1.5 rounded bg-white/5 overflow-hidden"><div className="h-full bg-accent-cyan" style={{ width: `${o.score}%` }} /></div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-foreground-muted">
            <span>Monthly: <b className="text-foreground">{o.cost}</b></span><span>Saves: <b className="text-foreground">{o.savings}</b></span>
            <span className="col-span-2">Walk to work: {o.walk}</span>
          </div>
          <p className="text-sm text-foreground-muted leading-relaxed">{o.detail}</p>
        </div>
      ))}</div>) },
    { title: "Check each one", body: (
      <>
        <Plain>{content.copy.homeCheckPlain}</Plain>
        <div className="space-y-3">{h.options.map((o) => {
          const v = store.get<HState>("housing", o.id) ?? {};
          const set = (p: HState) => store.put("housing", o.id, { ...v, ...p });
          const bad = v.parking === "No";
          return (
            <div key={o.id} className={`neo-inset p-4 space-y-3 ${bad ? "ring-1 ring-accent-magenta/60" : ""}`}>
              <div className="flex justify-between gap-2"><b className="text-sm">{o.name}</b>{bad && <span className="text-xs text-accent-magenta">{content.copy.dealbreaker}</span>}</div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {h.checkFields.map(({ key: f, label: l }) => (
                  <label key={f} className="space-y-1"><span className="text-foreground-muted">{l}</span>
                    <select value={v[f] ?? "?"} onChange={(e) => set({ [f]: e.target.value })} className={inputCls}>{YNQ.map((x) => <option key={x}>{x}</option>)}</select></label>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <label className="space-y-1"><span className="text-foreground-muted">True all-in $ / month</span><input type="number" inputMode="decimal" min={0} value={v.allin || ""} placeholder="$" onChange={(e) => set({ allin: Number(e.target.value) })} className={inputCls} /></label>
                <label className="space-y-1"><span className="text-foreground-muted">Fit for our family: {v.fit ?? "-"} / 5</span><input type="range" min={1} max={5} value={v.fit ?? 3} onChange={(e) => set({ fit: Number(e.target.value) })} className="w-full accent-cyan-400" aria-label="Fit for our family" /></label>
              </div>
              <input value={v.note ?? ""} onChange={(e) => set({ note: e.target.value })} placeholder="What we heard, who we talked to" aria-label="Notes" className={inputCls} />
            </div>
          );
        })}</div>
        <p className="text-xs text-foreground-muted">{content.copy.homeTiming}</p>
      </>) },
    { title: "Through our family's eyes", body: (
      <>
        <Plain>{content.copy.familyPlain}</Plain>
        <div>{h.familyLens.map((r, i) => <Check key={r} store={store} id={`bl${i}`}>{r}</Check>)}</div>
        {decide(["dh1", "dh2", "dh3"])}
      </>) },
    { title: "Next steps", body: (
      <>
        <Bullets items={h.steps} />
        <div className="neo-inset p-3">{h.steps.map((r, i) => <Check key={r} store={store} id={`hs${i}`}>{r}</Check>)}</div>
        {decide(["dh4"])}
      </>) },
  ];
  return (
    <div className="space-y-5">
      <div className="space-y-2"><h2 className="text-2xl font-bold">Our next home</h2><p className="text-sm text-foreground-muted max-w-2xl">{content.copy.homeSub}</p></div>
      <Stepper steps={steps} />
    </div>
  );
}
