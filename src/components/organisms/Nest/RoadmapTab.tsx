"use client";

import { useState } from "react";
import type { NestContent } from "@/lib/nest/types";
import type { Store } from "./useNestStore";
import { inputCls, uid } from "./ui";

interface Ev { id: string; month: string; title: string; note: string; done?: boolean; custom?: boolean }
const label = (m: string) => { const [y, mo] = m.split("-").map(Number); return new Date(y, mo - 1, 1).toLocaleString("en-US", { month: "long", year: "numeric" }); };
const nowKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };

export function RoadmapTab({ content, store }: { content: NestContent; store: Store }) {
  const [t, setT] = useState(""); const [m, setM] = useState(nowKey());
  const saved = store.state.roadmap as Record<string, Partial<Ev>>;
  const events: Ev[] = [
    ...content.roadmap.map((e) => ({ ...e, ...(saved[e.id] ?? {}) } as Ev)),
    ...Object.entries(saved).filter(([id]) => id.startsWith("c-")).map(([id, v]) => ({ id, custom: true, ...v } as Ev)),
  ].sort((a, b) => a.month.localeCompare(b.month));
  const months = [...new Set(events.map((e) => e.month))];
  const now = nowKey();

  return (
    <div className="space-y-6">
      <div className="space-y-2"><h2 className="text-2xl font-bold">Our year ahead</h2><p className="text-sm text-foreground-muted max-w-2xl">{content.copy.roadmapSub}</p></div>
      <div className="neo p-4 flex flex-wrap gap-2 items-end">
        <label className="text-xs space-y-1 flex-1 min-w-48"><span className="text-foreground-muted">What</span><input value={t} onChange={(e) => setT(e.target.value)} placeholder="Add a date or milestone" className={inputCls} /></label>
        <label className="text-xs space-y-1"><span className="text-foreground-muted">When</span><input type="month" value={m} onChange={(e) => setM(e.target.value)} className={inputCls} /></label>
        <button className="neo-pill px-5 py-2.5 text-sm font-semibold text-accent-cyan" onClick={() => { if (!t.trim() || !m) return; store.put("roadmap", "c-" + uid(), { month: m, title: t.trim(), note: "" }); setT(""); }}>Add</button>
      </div>
      <ol className="space-y-6 border-l border-white/10 pl-5 ml-2">
        {months.map((mo) => (
          <li key={mo} className="space-y-3 relative">
            <span className={`absolute -left-[27px] top-1 size-3 rounded-full ${mo === now ? "bg-accent-cyan" : "bg-white/20"}`} />
            <h3 className="font-semibold">{label(mo)} {mo === now && <span className="text-xs text-accent-cyan ml-1">this month</span>}</h3>
            {events.filter((e) => e.month === mo).map((e) => (
              <div key={e.id} className="neo-inset p-3 flex gap-3 items-start">
                <input type="checkbox" checked={!!e.done} aria-label={`Done: ${e.title}`} onChange={() => store.put("roadmap", e.id, { ...(saved[e.id] ?? {}), ...(e.custom ? { month: e.month, title: e.title, note: e.note } : {}), done: !e.done })} className="mt-1 size-5 shrink-0 accent-cyan-400" />
                <div className="flex-1"><div className={`text-sm font-medium ${e.done ? "line-through text-foreground-muted" : ""}`}>{e.title}</div>{e.note && <div className="text-xs text-foreground-muted mt-0.5">{e.note}</div>}</div>
                {e.custom && <button onClick={() => store.put("roadmap", e.id, null)} className="text-xs underline text-foreground-muted min-h-9">Remove</button>}
              </div>
            ))}
          </li>
        ))}
      </ol>
    </div>
  );
}
