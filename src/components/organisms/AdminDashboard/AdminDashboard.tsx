"use client";

import { useEffect, useMemo, useState } from "react";
import type { AdminData, AdminProject } from "@/lib/admin/data";

const KEY = "cd_admin_done_v1";
const DAYS = { days: "Days", weeks: "Weeks", months: "Months", unclear: "Unclear" } as const;
const WHO = { you: "You", claude: "Claude can do", external: "Someone else" } as const;
type Filter = "all" | "focus" | "fast";

export function AdminDashboard({ data, logoutAction }: { data: AdminData; logoutAction: () => Promise<void> }) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [open, setOpen] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("focus");

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDone(raw);
    } catch {}
  }, []);
  const toggle = (id: string) =>
    setDone((d) => {
      const n = { ...d, [id]: !d[id] };
      localStorage.setItem(KEY, JSON.stringify(n));
      return n;
    });

  const focusIds = useMemo(() => new Set(data.focus.map((f) => f.id)), [data.focus]);
  const byId = useMemo(() => new Map(data.projects.map((p) => [p.id, p])), [data.projects]);
  const list = useMemo(() => {
    const sorted = [...data.projects].sort((a, b) => a.rank - b.rank);
    if (filter === "focus") return data.focus.map((f) => byId.get(f.id)).filter(Boolean) as AdminProject[];
    if (filter === "fast") return sorted.filter((p) => p.firstDollar === "days" || p.firstDollar === "weeks");
    return sorted;
  }, [filter, data, byId]);

  const total = data.projects.reduce((n, p) => n + p.actions.length, 0);
  const finished = data.projects.reduce((n, p) => n + p.actions.filter((a) => done[a.id]).length, 0);
  const nextAction = (p: AdminProject) => p.actions.find((a) => !done[a.id]);

  return (
    <main className="min-h-screen px-4 sm:px-8 py-8 max-w-5xl mx-auto space-y-8">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Finish &amp; Monetize</h1>
          <p className="text-foreground-muted text-sm mt-1">{data.headline}</p>
          <p className="text-xs text-foreground-muted mt-1">Written {data.generatedOn}. Checkmarks save on this device only.</p>
        </div>
        <form action={logoutAction}>
          <button className="neo-pill px-4 py-2 text-sm">Lock</button>
        </form>
      </header>

      <section className="neo p-5 space-y-3">
        <div className="flex justify-between text-sm">
          <span>Steps finished</span>
          <span className="font-semibold">{finished} / {total}</span>
        </div>
        <div className="neo-inset h-3 overflow-hidden" role="progressbar" aria-valuenow={finished} aria-valuemax={total}>
          <div className="h-full bg-accent-cyan transition-all" style={{ width: `${total ? (finished / total) * 100 : 0}%` }} />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Do these first</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {data.focus.map((f, i) => {
            const p = byId.get(f.id);
            if (!p) return null;
            const a = nextAction(p);
            return (
              <button key={f.id} onClick={() => { setFilter("focus"); setOpen(p.id); }} className="neo p-4 text-left space-y-2">
                <div className="text-xs text-accent-cyan font-semibold">#{i + 1}</div>
                <div className="font-semibold">{p.title}</div>
                <p className="text-sm text-foreground-muted">{f.why}</p>
                <p className="text-sm"><span className="text-foreground-muted">Next: </span>{a ? a.text : "All steps done"}</p>
              </button>
            );
          })}
        </div>
      </section>

      {data.portfolio && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Business plan: all projects</h2>
          <div className="neo p-5 text-sm space-y-2">
            <p>{data.portfolio.thesis}</p>
            <p className="text-xs text-foreground-muted">{data.portfolio.note}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {data.portfolio.phases.map((ph) => (
              <div key={ph.name} className="neo p-4 space-y-2 text-sm">
                <h3 className="font-semibold">{ph.name}</h3>
                <p>{ph.goal}</p>
                <ul className="list-disc pl-5 space-y-1 text-foreground-muted">{ph.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="neo p-4 text-sm space-y-2"><h3 className="font-semibold">Money rules</h3><ul className="list-disc pl-5 space-y-1 text-foreground-muted">{data.portfolio.moneyRules.map((r) => <li key={r}>{r}</li>)}</ul></div>
            <div className="neo p-4 text-sm space-y-2"><h3 className="font-semibold">Decisions open</h3><ul className="list-disc pl-5 space-y-1 text-foreground-muted">{data.portfolio.openDecisions.map((r) => <li key={r}>{r}</li>)}</ul></div>
          </div>
        </section>
      )}

      <section className="neo p-5 space-y-2">
        <h2 className="text-lg font-semibold">Rules to stay finished</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm text-foreground-muted">
          {data.rules.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {([["focus", "Focus"], ["fast", "Fastest to money"], ["all", "All projects"]] as [Filter, string][]).map(([k, l]) => (
            <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)} className="neo-pill px-4 py-2 text-sm">{l}</button>
          ))}
        </div>

        {list.map((p) => {
          const isOpen = open === p.id;
          const doneCount = p.actions.filter((a) => done[a.id]).length;
          return (
            <article key={p.id} className="neo overflow-hidden">
              <button onClick={() => setOpen(isOpen ? null : p.id)} aria-expanded={isOpen} className="w-full text-left p-4 sm:p-5 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">{p.title}{focusIds.has(p.id) && <span className="ml-2 text-xs text-accent-cyan">focus</span>}</div>
                    <div className="text-xs text-foreground-muted">{p.kind}</div>
                  </div>
                  <div className="text-right text-xs shrink-0">
                    <div>First dollar: <b>{DAYS[p.firstDollar]}</b></div>
                    <div className="text-foreground-muted">{doneCount}/{p.actions.length} steps</div>
                  </div>
                </div>
                {p.readiness !== null && (
                  <div className="neo-inset h-2 overflow-hidden"><div className="h-full bg-accent-cyan" style={{ width: `${p.readiness}%` }} /></div>
                )}
                <p className="text-sm text-foreground-muted">{p.moneyPath}</p>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 space-y-5 text-sm">
                  {p.evidence === "unverified" && (
                    <p className="neo-inset p-3 text-accent-magenta">No project folder was found, so this is based on the public site only. Verify before spending time.</p>
                  )}
                  <div><h3 className="font-semibold mb-1">Current state</h3><p className="text-foreground-muted">{p.stage}</p>{p.readinessNote && <p className="text-xs text-foreground-muted mt-1">{p.readinessNote}</p>}</div>
                  {p.plan && (
                    <div className="neo-inset p-4 space-y-2">
                      <h3 className="font-semibold">Business plan</h3>
                      <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[8rem_1fr]">
                        {([["Customer", p.plan.customer], ["Offer", p.plan.offer], ["Pricing", p.plan.pricing], ["How to reach them", p.plan.channel], ["Costs", p.plan.costs], ["Success looks like", p.plan.metric]] as [string, string][]).map(([k, v]) => (
                          <div key={k} className="contents"><dt className="text-foreground-muted">{k}</dt><dd>{v}</dd></div>
                        ))}
                      </dl>
                      <div><div className="text-foreground-muted">Next 30 days</div><ol className="list-decimal pl-5 space-y-1">{p.plan.next30.map((n) => <li key={n}>{n}</li>)}</ol></div>
                    </div>
                  )}
                  <div><h3 className="font-semibold mb-1">Finish line</h3><p>{p.finishLine}</p></div>
                  <div><h3 className="font-semibold mb-1">What is blocking it</h3><ul className="list-disc pl-5 space-y-1 text-foreground-muted">{p.blockers.map((b) => <li key={b}>{b}</li>)}</ul></div>
                  <div>
                    <h3 className="font-semibold mb-2">Steps</h3>
                    <ul className="space-y-2">
                      {p.actions.map((a) => (
                        <li key={a.id}>
                          <label className="flex gap-3 items-start cursor-pointer min-h-11">
                            <input type="checkbox" checked={!!done[a.id]} onChange={() => toggle(a.id)} className="mt-1 size-5 accent-cyan-400" />
                            <span className={done[a.id] ? "line-through text-foreground-muted" : ""}>
                              {a.text}
                              <span className="block text-xs text-foreground-muted">Effort {a.effort} · {WHO[a.who]}</span>
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {p.watchOuts.length > 0 && (
                    <div><h3 className="font-semibold mb-1">Watch out</h3><ul className="list-disc pl-5 space-y-1 text-accent-magenta">{p.watchOuts.map((w) => <li key={w}>{w}</li>)}</ul></div>
                  )}
                  <p className="text-xs text-foreground-muted">Sources: {p.sources.join(", ")}</p>
                </div>
              )}
            </article>
          );
        })}
      </section>

      {data.siteWarnings.length > 0 && (
        <section className="neo p-5 space-y-2">
          <h2 className="text-lg font-semibold">Public site warnings</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm text-accent-magenta">{data.siteWarnings.map((w) => <li key={w}>{w}</li>)}</ul>
        </section>
      )}
    </main>
  );
}
