"use client";

import { useState, type ReactNode } from "react";
import type { Store } from "./useNestStore";
import type { Decision } from "@/lib/nest/types";

export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
export const uid = () => Math.random().toString(36).slice(2, 10);
export const inputCls = "neo-inset w-full px-3 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent-cyan/40 bg-transparent";

export function Check({ store, id, children }: { store: Store; id: string; children: ReactNode }) {
  const on = !!store.get<boolean>("checks", id);
  return (
    <label className="flex gap-3 items-start cursor-pointer min-h-11 py-1">
      <input type="checkbox" checked={on} onChange={() => store.put("checks", id, on ? null : true)} className="mt-1 size-5 shrink-0 accent-cyan-400" />
      <span className={`text-sm leading-relaxed ${on ? "line-through text-foreground-muted" : ""}`}>{children}</span>
    </label>
  );
}

type DState = { status?: "agree" | "talk"; note?: string };
export function DecisionRow({ store, d }: { store: Store; d: Decision }) {
  const v = store.get<DState>("decisions", d.id) ?? {};
  const set = (patch: DState) => store.put("decisions", d.id, { ...v, ...patch });
  return (
    <div className="neo-inset p-4 space-y-3">
      <p className="text-sm font-medium">{d.q}</p>
      <div className="flex gap-2">
        {([["agree", "We agree"], ["talk", "Let's talk"]] as const).map(([k, l]) => (
          <button key={k} aria-pressed={v.status === k} onClick={() => set({ status: v.status === k ? undefined : k })} className="neo-pill px-4 py-2 text-sm">{l}</button>
        ))}
      </div>
      <textarea value={v.note ?? ""} onChange={(e) => set({ note: e.target.value })} rows={2} placeholder="Our answer or notes" aria-label="Notes" className={inputCls} />
    </div>
  );
}

export function Stepper({ steps }: { steps: { title: string; body: ReactNode }[] }) {
  const [i, setI] = useState(0);
  const s = steps[i];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs text-foreground-muted">Step {i + 1} of {steps.length}</div>
        <div className="flex gap-1.5" role="tablist" aria-label="Walkthrough steps">
          {steps.map((x, k) => (
            <button key={x.title} role="tab" aria-selected={k === i} aria-label={`Step ${k + 1}: ${x.title}`} onClick={() => setI(k)}
              className={`size-6 rounded-full text-[10px] font-semibold ${k === i ? "bg-accent-cyan text-black" : "neo-inset text-foreground-muted"}`}>{k + 1}</button>
          ))}
        </div>
      </div>
      <div className="neo p-5 sm:p-6 space-y-4">
        <h3 className="text-xl font-bold">{s.title}</h3>
        {s.body}
      </div>
      <div className="flex justify-between gap-3">
        <button disabled={i === 0} onClick={() => setI(i - 1)} className="neo-pill px-5 py-3 text-sm disabled:opacity-40">Back</button>
        <button disabled={i === steps.length - 1} onClick={() => setI(i + 1)} className="neo-pill px-5 py-3 text-sm font-semibold text-accent-cyan disabled:opacity-40">Next</button>
      </div>
    </div>
  );
}

export const Plain = ({ children }: { children: ReactNode }) => (
  <div className="neo-inset p-4"><div className="text-[11px] uppercase tracking-wider text-accent-cyan mb-1">In plain words</div><p className="text-sm leading-relaxed">{children}</p></div>
);
export const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground-muted leading-relaxed">{items.map((x) => <li key={x}>{x}</li>)}</ul>
);
