import type { PartnerPlan } from "@/lib/admin/data";

export function PartnerPlanView({ plan, logoutAction }: { plan: PartnerPlan; logoutAction: () => Promise<void> }) {
  return (
    <main className="min-h-screen px-4 sm:px-8 py-8 max-w-3xl mx-auto space-y-8">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{plan.title}</h1>
          <p className="text-foreground-muted mt-1">{plan.tagline}</p>
          <p className="text-xs text-foreground-muted mt-2">Updated {plan.updated}. Confidential: for partners only.</p>
        </div>
        <form action={logoutAction}><button className="neo-pill px-4 py-2 text-sm">Lock</button></form>
      </header>

      <section className="neo p-5">
        <h2 className="text-lg font-semibold mb-1">Where it stands today</h2>
        <p className="text-sm text-foreground-muted">{plan.status}</p>
      </section>

      {plan.sections.map((s) => (
        <section key={s.heading} className="neo p-5 space-y-2">
          <h2 className="text-lg font-semibold">{s.heading}</h2>
          {s.body && <p className="text-sm text-foreground-muted">{s.body}</p>}
          {s.bullets && <ul className="list-disc pl-5 space-y-1 text-sm text-foreground-muted">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        </section>
      ))}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Roadmap</h2>
        {plan.phases.map((p, i) => (
          <div key={p.name} className="neo p-5 space-y-2">
            <div className="text-xs text-accent-cyan font-semibold">Phase {i + 1}</div>
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm">{p.goal}</p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-foreground-muted">{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        ))}
      </section>

      <section className="neo p-5 space-y-2">
        <h2 className="text-lg font-semibold">Decisions we need to make together</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm text-foreground-muted">{plan.decisions.map((d) => <li key={d}>{d}</li>)}</ul>
      </section>
    </main>
  );
}
