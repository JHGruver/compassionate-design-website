"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { NestContent } from "@/lib/nest/types";
import { money } from "./ui";

const COLORS = ["#00F5FF", "#A855F7", "#F59E0B"];
const short = (n: number) => (n >= 1000 ? `$${Math.round(n / 1000)}K` : `$${Math.round(n)}`);

function Icon({ kind, color }: { kind: "trend" | "cycle" | "bar"; color: string }) {
  const p = { fill: "none", stroke: color, strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden>
      {kind === "trend" && <><path {...p} d="M4 24 L12 16 L17 20 L28 8" /><path {...p} d="M21 8 H28 V15" /></>}
      {kind === "cycle" && <><path {...p} d="M25 12 A10 10 0 0 0 8 9" /><path {...p} d="M8 4 V9 H13" /><path {...p} d="M7 20 A10 10 0 0 0 24 23" /><path {...p} d="M24 28 V23 H19" /></>}
      {kind === "bar" && <><path {...p} d="M5 22 L9 12 H23 L27 22 Z" /><path {...p} d="M12 12 L14 7 H18 L20 12" /></>}
    </svg>
  );
}

const Panel = ({ n, title, lead, children }: { n: number; title: string; lead: string; children: React.ReactNode }) => (
  <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5 }} className="neo p-5 sm:p-6 space-y-4">
    <div className="flex items-center gap-3">
      <span className="grid place-items-center size-8 rounded-full bg-accent-cyan text-black text-sm font-bold shrink-0">{n}</span>
      <div><h3 className="text-lg font-bold leading-tight">{title}</h3><p className="text-sm text-foreground-muted">{lead}</p></div>
    </div>
    {children}
  </motion.section>
);

/* ---- 1. Follow the dollar ---- */
function Flow({ c }: { c: NestContent }) {
  const reduce = useReducedMotion();
  const w = c.wealth, f = c.infographic.flows;
  const xs = [60, 180, 300];
  return (
    <div className="space-y-4">
      <svg viewBox="0 0 360 230" className="w-full max-w-xl mx-auto" role="img" aria-label={`${money(w.monthly)} a month splits into ${w.pillars.map((p) => `${p.weight} percent to ${p.name}`).join(", ")}`}>
        <defs><filter id="glow"><feGaussianBlur stdDeviation="2.5" /></filter></defs>
        <circle cx="180" cy="36" r="30" fill="#0f1320" stroke="#00F5FF" strokeWidth="2" />
        <text x="180" y="34" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">{money(w.monthly)}</text>
        <text x="180" y="48" textAnchor="middle" fill="#9aa0b4" fontSize="8">a month</text>
        {w.pillars.map((p, i) => {
          const d = `M180 66 C180 120 ${xs[i]} 110 ${xs[i]} 168`;
          return (
            <g key={p.id}>
              <path d={d} fill="none" stroke={COLORS[i]} strokeOpacity={0.18} strokeWidth={Math.max(6, p.weight * 0.5)} filter="url(#glow)" />
              <motion.path d={d} fill="none" stroke={COLORS[i]} strokeWidth={Math.max(3, p.weight * 0.3)} strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2 + i * 0.2 }} />
              {!reduce && [0, 1, 2].map((k) => (
                <circle key={k} r="2.6" fill="#fff"><animateMotion dur={`${3 + i * 0.4}s`} begin={`${k * (1 + i * 0.13)}s`} repeatCount="indefinite" path={d} /></circle>
              ))}
              <rect x={xs[i] - 46} y="168" width="92" height="52" rx="12" fill="#0f1320" stroke={COLORS[i]} strokeOpacity={0.7} />
              <text x={xs[i]} y="188" textAnchor="middle" fill={COLORS[i]} fontSize="15" fontWeight="700">{money(p.monthly)}</text>
              <text x={xs[i]} y="203" textAnchor="middle" fill="#fff" fontSize="9">{p.weight}% of the month</text>
              <text x={xs[i]} y="214" textAnchor="middle" fill="#9aa0b4" fontSize="7.5">{money(p.monthly * 12)} a year</text>
            </g>
          );
        })}
      </svg>
      <div className="grid gap-3 md:grid-cols-3">
        {f.map((x, i) => {
          const p = w.pillars.find((q) => q.id === x.id)!;
          return (
            <div key={x.id} className="neo-inset p-4 space-y-2" style={{ borderTop: `3px solid ${COLORS[i]}` }}>
              <div className="flex items-center gap-2"><Icon kind={x.icon} color={COLORS[i]} /><b className="text-sm leading-tight">{p.name}</b></div>
              <p className="text-xs text-foreground-muted leading-relaxed">{x.does}</p>
              <div className="text-xs"><span className="text-foreground-muted">Lives in:</span> {x.dest}</div>
              <div className="text-xs"><span className="text-foreground-muted">Becomes:</span> {x.outcome}</div>
              <div className="text-xs flex items-center gap-2"><span className="text-foreground-muted">Attention:</span>
                <span className="flex gap-1" aria-hidden>{[1, 2, 3].map((n) => <i key={n} className="size-2 rounded-full" style={{ background: n <= x.level ? COLORS[i] : "rgba(255,255,255,0.12)" }} />)}</span>
                <span>{x.attention}</span></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---- 2. The monthly loop ---- */
function Loop({ c }: { c: NestContent }) {
  const steps = c.infographic.loop, R = 78, cx = 110, cy = 100;
  const pt = (i: number) => { const a = (-90 + (360 / steps.length) * i) * (Math.PI / 180); return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
  return (
    <div className="grid gap-5 md:grid-cols-[240px_1fr] items-center">
      <svg viewBox="0 0 220 200" className="w-full max-w-60 mx-auto" role="img" aria-label="A loop of five steps that repeats every month">
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="4 5" />
        <motion.circle cx={cx} cy={cy} r={R} fill="none" stroke="#00F5FF" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(-90 ${cx} ${cy})`} initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.98 }} viewport={{ once: true }} transition={{ duration: 2 }} />
        <text x={cx} y={cy - 2} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Every</text>
        <text x={cx} y={cy + 13} textAnchor="middle" fill="#00F5FF" fontSize="12" fontWeight="700">month</text>
        {steps.map((s, i) => { const [x, y] = pt(i); return (
          <g key={s.t}><circle cx={x} cy={y} r="13" fill="#0f1320" stroke={COLORS[i % 3]} strokeWidth="2" /><text x={x} y={y + 4} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">{i + 1}</text></g>
        ); })}
      </svg>
      <ol className="space-y-2">
        {steps.map((s, i) => (
          <li key={s.t} className="flex gap-3 items-start">
            <span className="grid place-items-center size-6 rounded-full text-xs font-bold text-black shrink-0 mt-0.5" style={{ background: COLORS[i % 3] }}>{i + 1}</span>
            <div><div className="text-sm font-semibold">{s.t}</div><div className="text-xs text-foreground-muted">{s.d}</div></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---- 3. Growth ---- */
const curve = (pts: [number, number][]) => pts.reduce((d, p, i, a) => {
  if (i === 0) return `M${p[0]} ${p[1]}`;
  const p0 = a[i - 2] ?? a[i - 1], p1 = a[i - 1], p2 = p, p3 = a[i + 1] ?? p;
  const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
  return d + ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`;
}, "");

function Growth({ c }: { c: NestContent }) {
  const w = c.wealth, pr = w.projections;
  const [monthly, setMonthly] = useState(w.monthly);
  const [strong, setStrong] = useState(false);
  const k = monthly / w.monthly;
  const avgTot = pr.tenYear.reduce((n, p) => n + p.avg, 0), strTot = pr.tenYear.reduce((n, p) => n + p.strong, 0);
  const ratio = strTot / avgTot;
  const ms = [{ year: 0, contributed: 0, balance: 0 }, ...pr.milestones];
  const bal = (m: { balance: number }) => m.balance * k;
  const maxY = Math.max(...ms.map((m) => bal(m) * (strong ? ratio : 1))) * 1.08 || 1;
  const X = (y: number) => 30 + (y / 10) * 310, Y = (v: number) => 180 - (v / maxY) * 160;
  const avgPts = ms.map((m) => [X(m.year), Y(bal(m))] as [number, number]);
  const inPts = ms.map((m) => [X(m.year), Y(m.contributed * k)] as [number, number]);
  const strPts = ms.map((m) => [X(m.year), Y(bal(m) * (m.year === 0 ? 1 : 1 + (ratio - 1) * (m.year / 10)))] as [number, number]);
  const last = ms[ms.length - 1];
  const final = bal(last) * (strong ? ratio : 1), put = last.contributed * k, growth = final - put;
  const area = `${curve(avgPts)} L${X(10)} ${Y(0)} L${X(0)} ${Y(0)} Z`;
  const gridY = [0.25, 0.5, 0.75, 1].map((f) => maxY / 1.08 * f);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 text-center">
        {[["We put in", money(put), "#9aa0b4"], ["It could become", money(final), "#00F5FF"], ["Growth did", `${money(growth)} (${put ? Math.round((growth / final) * 100) : 0}%)`, "#F59E0B"]].map(([a, b, col]) => (
          <div key={a} className="neo-inset p-2.5"><div className="text-sm sm:text-lg font-bold" style={{ color: col }}>{b}</div><div className="text-[10px] sm:text-xs text-foreground-muted">{a}</div></div>
        ))}
      </div>
      <svg viewBox="0 0 360 215" className="w-full" role="img" aria-label={`Chart of money put in versus balance over ten years, ending near ${money(final)}`}>
        {gridY.map((v) => <g key={v}><line x1="30" x2="345" y1={Y(v)} y2={Y(v)} stroke="rgba(255,255,255,0.07)" /><text x="26" y={Y(v) + 3} textAnchor="end" fill="#7d8398" fontSize="8">{short(v)}</text></g>)}
        {[0, 2, 4, 6, 8, 10].map((y) => <text key={y} x={X(y)} y="200" textAnchor="middle" fill="#7d8398" fontSize="8">{y === 0 ? "Start" : `Yr ${y}`}</text>)}
        <defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#00F5FF" stopOpacity="0.45" /><stop offset="1" stopColor="#00F5FF" stopOpacity="0" /></linearGradient></defs>
        <motion.path d={area} fill="url(#gA)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
        <path d={curve(inPts)} fill="none" stroke="#9aa0b4" strokeWidth="2" strokeDasharray="5 4" />
        {strong && <path d={curve(strPts)} fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="1 4" strokeLinecap="round" />}
        <motion.path key={monthly} d={curve(avgPts)} fill="none" stroke="#00F5FF" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
        {c.infographic.marks.map((m) => <g key={m.label}><line x1={X(m.year)} x2={X(m.year)} y1="14" y2="180" stroke="#A855F7" strokeDasharray="3 3" /><circle cx={X(m.year)} cy="14" r="4" fill="#A855F7" /></g>)}
        {ms.slice(1).map((m) => <circle key={m.year} cx={X(m.year)} cy={Y(bal(m))} r="3.5" fill="#0f1320" stroke="#00F5FF" strokeWidth="2" />)}
        <text x={X(10) - 4} y={Y(final < bal(last) ? bal(last) : bal(last)) - 8} textAnchor="end" fill="#fff" fontSize="9" fontWeight="700">{short(bal(last))}</text>
      </svg>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-foreground-muted">
        <span className="flex items-center gap-1.5"><i className="w-4 h-0.5 bg-accent-cyan" />Balance (average decade)</span>
        <span className="flex items-center gap-1.5"><i className="w-4 border-t-2 border-dashed border-foreground-muted" />Money we put in</span>
        {strong && <span className="flex items-center gap-1.5"><i className="w-4 border-t-2 border-dotted" style={{ borderColor: "#F59E0B" }} />Strong decade (rough)</span>}
      </div>
      {c.infographic.marks.map((m) => <p key={m.label} className="text-xs flex gap-2 items-start"><i className="size-2.5 rounded-full bg-purple-500 mt-0.5 shrink-0" />{m.label}.</p>)}
      <label className="text-sm block space-y-1.5"><span>If the monthly amount were <b className="text-accent-cyan">{money(monthly)}</b></span>
        <input type="range" min={100} max={2000} step={50} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="w-full accent-cyan-400" aria-label="Monthly amount" /></label>
      <button aria-pressed={strong} onClick={() => setStrong((s) => !s)} className="neo-pill px-4 py-2 text-sm">Show a strong decade</button>
      <p className="text-[11px] text-foreground-muted leading-relaxed">{pr.basis} Figures scale in proportion to the monthly amount. The strong-decade line is a rough shape between the report&apos;s start and its ten-year result. Past returns do not guarantee future ones, and taxes or bonus withdrawals would lower these numbers.</p>
    </div>
  );
}

/* ---- 4. Buying math ---- */
function GoldMath({ c }: { c: NestContent }) {
  const g = c.infographic.goldMath, base = g[0].amount, spot = c.infographic.goldSpot;
  return (
    <div className="space-y-3">
      {g.map((x, i) => {
        const pct = (Math.abs(x.amount) / base) * 100;
        const col = x.kind === "cut" ? "#10B981" : x.kind === "total" ? "#F59E0B" : "#9aa0b4";
        return (
          <div key={x.label} className="space-y-1">
            <div className="flex justify-between text-sm gap-3"><span className={x.kind === "total" ? "font-bold" : ""}>{x.label}</span><b style={{ color: col }}>{x.kind === "cut" ? "-" : ""}{Math.abs(x.amount).toLocaleString("en-US", { style: "currency", currency: "USD" })}</b></div>
            <div className="relative h-4 rounded bg-white/5 overflow-hidden">
              <motion.div className="h-full rounded" style={{ background: col }} initial={{ width: 0 }} whileInView={{ width: `${x.kind === "cut" ? Math.max(pct * 6, 4) : pct}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.15 }} />
              {x.kind === "total" && <span className="absolute top-0 bottom-0 w-0.5 bg-white/70" style={{ left: `${(spot / base) * 100}%` }} aria-hidden />}
            </div>
          </div>
        );
      })}
      <p className="text-xs text-foreground-muted">The thin white line is the spot price, {money(spot)}. {c.infographic.goldNote}</p>
    </div>
  );
}

/* ---- 5. Guardrails ---- */
function Guardrails({ c }: { c: NestContent }) {
  const [reds, setReds] = useState<Record<number, boolean>>({});
  const anyRed = Object.values(reds).some(Boolean);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-2">
        {c.infographic.guardrailShort.map((t, i) => (
          <button key={t} onClick={() => setReds({ ...reds, [i]: !reds[i] })} aria-pressed={!!reds[i]} aria-label={`${t}: ${reds[i] ? "red" : "green"}. Tap to switch.`} className="flex flex-col items-center gap-2 text-center">
            <span className="size-12 sm:size-14 rounded-full grid place-items-center text-lg transition-colors" style={{ background: reds[i] ? "#ff3b5c" : "#10B981", boxShadow: `0 0 18px ${reds[i] ? "#ff3b5c88" : "#10B98166"}` }}>{reds[i] ? "✕" : "✓"}</span>
            <span className="text-[10px] sm:text-xs leading-tight text-foreground-muted">{t}</span>
          </button>
        ))}
      </div>
      <div className="neo-inset p-3 text-center text-sm font-semibold" style={{ color: anyRed ? "#ff3b5c" : "#10B981" }}>{anyRed ? "A light is red: we sit in cash today." : "All green: we may trade today."}</div>
      <p className="text-xs text-foreground-muted text-center">Tap any light to try it. {c.infographic.guardrailRule}</p>
    </div>
  );
}

export function MoneyInfographic({ content }: { content: NestContent }) {
  return (
    <div className="space-y-5">
      <Panel n={1} title="Follow the dollar" lead="One monthly amount, three jobs."><Flow c={content} /></Panel>
      <Panel n={2} title="The monthly loop" lead="The same five beats, every month."><Loop c={content} /></Panel>
      <Panel n={3} title="What it could grow into" lead="Ten years of steady, reinvested months."><Growth c={content} /></Panel>
      <Panel n={4} title="Buying gold smartly" lead="Why a bar costs us less than the sticker."><GoldMath c={content} /></Panel>
      <Panel n={5} title="The safety lights" lead="Five checks before any daily trade."><Guardrails c={content} /></Panel>
    </div>
  );
}
