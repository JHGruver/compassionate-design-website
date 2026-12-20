"use client";

import { useState } from "react";
import type { NestContent } from "@/lib/nest/types";
import type { Store } from "./useNestStore";
import { inputCls, money, uid } from "./ui";

interface StepState { done?: boolean; owner?: string; when?: string; deleted?: boolean; goal?: string; text?: string }
interface Fund { items: { id: string; label: string; amount: number }[]; trips: number; saved: number }
const OWNERS = ["Both", "Jacob", "Partner"];

const nums = (s: string) => (s.match(/\d[\d,]*/g) ?? []).map((x) => Number(x.replace(/,/g, "")));

export function BuildTab({ content, store }: { content: NestContent; store: Store }) {
  const [draft, setDraft] = useState<Record<string, string>>({});
  const fund: Fund = store.get<Fund>("fund", "trip") ?? { items: content.tripItems.map((label, i) => ({ id: "f" + i, label, amount: 0 })), trips: 2, saved: 0 };
  const setFund = (f: Fund) => store.put("fund", "trip", f);
  const perTrip = fund.items.reduce((n, i) => n + (Number(i.amount) || 0), 0);
  const perYear = perTrip * fund.trips;
  const monthlyNeed = Math.max(0, perYear - fund.saved) / 12;

  const [pick, setPick] = useState("h1");
  const opt = content.housing.options.find((o) => o.id === pick)!;
  const sav = nums(opt.monthlySave);
  const lo = sav.length ? Math.min(...sav) : 0;
  const hi = sav.length ? Math.max(...sav) : 0;
  const [divert, setDivert] = useState(0);
  const avgDecade = content.wealth.projections.tenYear.reduce((n, p) => n + p.avg, 0);
  const lost = (divert / content.wealth.monthly) * avgDecade;

  const stepsFor = (gid: string) => {
    const base = content.goals.find((g) => g.id === gid)!.steps.map((s) => ({ ...s, st: store.get<StepState>("steps", s.id) ?? {}, custom: false }));
    const custom = Object.entries(store.state.steps as Record<string, StepState>)
      .filter(([, v]) => v.goal === gid && !v.deleted)
      .map(([id, v]) => ({ id, text: v.text ?? "", owner: v.owner ?? "Both", st: v, custom: true }));
    return [...base, ...custom].filter((s) => !s.st.deleted);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">What it takes</h2>
        <p className="text-sm text-foreground-muted max-w-2xl">Each goal broken into steps we can finish. Tick them off, say who owns each one, and give it a date.</p>
      </div>

      {content.goals.map((g) => {
        const steps = stepsFor(g.id);
        const done = steps.filter((s) => s.st.done).length;
        return (
          <section key={g.id} className="neo p-5 sm:p-6 space-y-4">
            <div>
              <div className="flex justify-between gap-3 items-baseline"><h3 className="text-lg font-semibold">{g.title}</h3><span className="text-xs text-foreground-muted shrink-0">{done}/{steps.length}</span></div>
              <p className="text-sm text-foreground-muted mt-1">{g.why}</p>
              <div className="neo-inset h-2 mt-3 overflow-hidden"><div className="h-full bg-accent-cyan transition-all" style={{ width: `${steps.length ? (done / steps.length) * 100 : 0}%` }} /></div>
            </div>
            <ul className="space-y-3">
              {steps.map((s) => (
                <li key={s.id} className="neo-inset p-3 space-y-2">
                  <label className="flex gap-3 items-start cursor-pointer">
                    <input type="checkbox" checked={!!s.st.done} onChange={() => store.put("steps", s.id, { ...s.st, ...(s.custom ? { goal: g.id, text: s.text } : {}), done: !s.st.done })} className="mt-1 size-5 shrink-0 accent-cyan-400" />
                    <span className={`text-sm leading-relaxed ${s.st.done ? "line-through text-foreground-muted" : ""}`}>{s.text}</span>
                  </label>
                  <div className="flex flex-wrap gap-2 pl-8">
                    <select value={s.st.owner ?? s.owner} aria-label="Owner" onChange={(e) => store.put("steps", s.id, { ...s.st, ...(s.custom ? { goal: g.id, text: s.text } : {}), owner: e.target.value })} className={inputCls + " !w-auto !py-1.5"}>{OWNERS.map((o) => <option key={o}>{o}</option>)}</select>
                    <input type="date" value={s.st.when ?? ""} aria-label="Due date" onChange={(e) => store.put("steps", s.id, { ...s.st, ...(s.custom ? { goal: g.id, text: s.text } : {}), when: e.target.value })} className={inputCls + " !w-auto !py-1.5"} />
                    <button onClick={() => store.put("steps", s.id, s.custom ? null : { ...s.st, deleted: true })} className="text-xs underline text-foreground-muted min-h-9 px-1">Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <input value={draft[g.id] ?? ""} onChange={(e) => setDraft({ ...draft, [g.id]: e.target.value })} placeholder="Add our own step" aria-label="New step" className={inputCls} />
              <button className="neo-pill px-4 text-sm shrink-0" onClick={() => { const t = (draft[g.id] ?? "").trim(); if (!t) return; store.put("steps", "c-" + uid(), { goal: g.id, text: t, owner: "Both" }); setDraft({ ...draft, [g.id]: "" }); }}>Add</button>
            </div>
          </section>
        );
      })}

      <section className="neo p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold">{content.copy.tripTitle}</h3>
          <p className="text-sm text-foreground-muted mt-1">{content.copy.tripIntro}</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {fund.items.map((it) => (
            <label key={it.id} className="flex items-center gap-3 text-sm">
              <span className="w-40 shrink-0">{it.label}</span>
              <input type="number" inputMode="decimal" min={0} value={it.amount || ""} placeholder="$0" aria-label={it.label} onChange={(e) => setFund({ ...fund, items: fund.items.map((x) => (x.id === it.id ? { ...x, amount: Number(e.target.value) } : x)) })} className={inputCls} />
            </label>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <label className="flex items-center gap-3 text-sm"><span className="w-40 shrink-0">Trips per year</span><input type="number" min={1} value={fund.trips} onChange={(e) => setFund({ ...fund, trips: Math.max(1, Number(e.target.value)) })} className={inputCls} aria-label="Trips per year" /></label>
          <label className="flex items-center gap-3 text-sm"><span className="w-40 shrink-0">Already saved</span><input type="number" min={0} value={fund.saved || ""} placeholder="$0" onChange={(e) => setFund({ ...fund, saved: Number(e.target.value) })} className={inputCls} aria-label="Already saved" /></label>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          {[["One trip", money(perTrip)], ["Per year", money(perYear)], ["Set aside monthly", money(monthlyNeed)]].map(([k, v]) => (
            <div key={k} className="neo-inset p-3"><div className="text-xl font-bold text-accent-cyan">{v}</div><div className="text-xs text-foreground-muted">{k}</div></div>
          ))}
        </div>
      </section>

      <section className="neo p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold">Where could it come from?</h3>
          <p className="text-sm text-foreground-muted mt-1">A look at how the two reports connect. This is arithmetic on your own numbers, not advice.</p>
        </div>
        <label className="text-sm block space-y-1.5">
          <span className="text-foreground-muted">If we choose this home option</span>
          <select value={pick} onChange={(e) => setPick(e.target.value)} className={inputCls}>{content.housing.options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select>
        </label>
        <p className="text-sm">The housing report says that saves about <b className="text-accent-cyan">{lo === hi ? money(lo) : `${money(lo)} to ${money(hi)}`}</b> a month versus {money(content.housing.baseline.monthly)} now. Our trip plan needs about <b className="text-accent-cyan">{money(monthlyNeed)}</b> a month.</p>
        {monthlyNeed > 0 && <p className="text-sm text-foreground-muted">{hi >= monthlyNeed ? "The housing savings could cover it." : `Housing savings cover ${Math.round((hi / monthlyNeed) * 100)}% of it at best. The rest would come from elsewhere.`}</p>}
        <label className="text-sm block space-y-1.5">
          <span className="text-foreground-muted">Or move this much each month out of the {money(content.wealth.monthly)} investing plan: <b className="text-foreground">{money(divert)}</b></span>
          <input type="range" min={0} max={content.wealth.monthly} step={50} value={divert} onChange={(e) => setDivert(Number(e.target.value))} className="w-full accent-cyan-400" aria-label="Amount moved from investing" />
        </label>
        {divert > 0 && <p className="text-sm text-foreground-muted">That leaves {money(content.wealth.monthly - divert)} a month invested. In the report&apos;s average historical case, ten years of investing {money(divert)} less each month ends up about <b className="text-foreground">{money(lost)}</b> lower, scaling its {money(avgDecade)} result in proportion. Past returns do not guarantee future ones.</p>}
      </section>
    </div>
  );
}
