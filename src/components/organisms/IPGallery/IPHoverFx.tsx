"use client";

/**
 * One hover effect per IP, each drawn from that IP's own world.
 * Effects live over the card's image area (h-48) so text stays readable.
 * They only mount while the card is hovered with a mouse, and are skipped
 * entirely when the visitor prefers reduced motion.
 */

import { useEffect, useState, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const XS = [8, 22, 36, 50, 64, 78, 92]; // stable x positions (%)
const DELAYS = [0, 0.35, 0.7, 0.15, 0.55, 0.9, 0.25];

function Layer({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`absolute top-0 left-0 right-0 h-48 overflow-hidden pointer-events-none z-20 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.35 } }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
    >
      {children}
    </motion.div>
  );
}

const loop = (duration: number, delay = 0, ease: "linear" | "easeInOut" | "easeOut" = "easeOut") => ({
  duration, delay, ease, repeat: Infinity,
});

// ---------------------------------------------------------------- ORIGINAL IPs

// InCharacter: theatre curtains part, a spotlight finds the stage
const Curtain = () => (
  <Layer>
    <motion.div className="absolute inset-y-0 left-0 w-1/2" style={{ background: "linear-gradient(90deg,#7c2d2d,#b45346 70%,#8a3a30)" }}
      initial={{ x: 0 }} animate={{ x: "-100%" }} transition={{ duration: 0.9, ease: EASE_OUT }} />
    <motion.div className="absolute inset-y-0 right-0 w-1/2" style={{ background: "linear-gradient(270deg,#7c2d2d,#b45346 70%,#8a3a30)" }}
      initial={{ x: 0 }} animate={{ x: "100%" }} transition={{ duration: 0.9, ease: EASE_OUT }} />
    <motion.div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 45% 70% at 50% 0%, rgba(255,214,170,0.45), transparent 70%)" }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }} />
  </Layer>
);

// Proximus: radar pings and a sweeping beam
const Radar = () => (
  <Layer>
    {[0, 0.8, 1.6].map((d) => (
      <motion.div key={d} className="absolute left-1/2 top-1/2 w-24 h-24 -ml-12 -mt-12 rounded-full border"
        style={{ borderColor: "rgba(136,229,224,0.7)" }}
        initial={{ scale: 0.2, opacity: 0.9 }} animate={{ scale: 3.2, opacity: 0 }} transition={loop(2.4, d)} />
    ))}
    <motion.div className="absolute left-1/2 top-1/2 w-56 h-56 -ml-28 -mt-28 rounded-full"
      style={{ background: "conic-gradient(from 0deg, rgba(136,229,224,0.35), transparent 28%)" }}
      animate={{ rotate: 360 }} transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }} />
    <div className="absolute left-1/2 top-1/2 w-2 h-2 -ml-1 -mt-1 rounded-full" style={{ background: "#FF6B5B", boxShadow: "0 0 10px #FF6B5B" }} />
  </Layer>
);

// Paper Beats Rock: the three hands pop in turn
const Hands = () => (
  <Layer>
    {["✊", "✋", "✌️"].map((h, i) => (
      <motion.span key={h} className="absolute text-4xl" style={{ left: `${18 + i * 28}%`, top: "30%" }}
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: [0, 1.25, 1, 1, 0], rotate: [-30, 8, -4, 0, 12], y: [0, -8, 0, 0, 0] }}
        transition={loop(1.8, i * 0.6)}>{h}</motion.span>
    ))}
  </Layer>
);

// &chill: letterbox bars and a flickering projector beam
const Projector = () => (
  <Layer>
    <motion.div className="absolute top-0 inset-x-0 bg-black" initial={{ height: 0 }} animate={{ height: "14%" }} transition={{ duration: 0.6, ease: EASE_OUT }} />
    <motion.div className="absolute bottom-0 inset-x-0 bg-black" initial={{ height: 0 }} animate={{ height: "14%" }} transition={{ duration: 0.6, ease: EASE_OUT }} />
    <motion.div className="absolute inset-0" style={{ background: "linear-gradient(200deg, rgba(255,230,240,0.35) 0%, transparent 55%)", clipPath: "polygon(100% 0, 100% 0, 15% 100%, 70% 100%)" }}
      animate={{ opacity: [0.5, 0.9, 0.4, 0.8, 0.55] }} transition={{ duration: 0.9, repeat: Infinity }} />
  </Layer>
);

// RewarDING!: coins and stars rise with +points
const Ding = () => (
  <Layer>
    {XS.slice(0, 6).map((x, i) => (
      <motion.span key={x} className="absolute bottom-0 text-lg" style={{ left: `${x}%`, color: i % 2 ? "#FFD700" : "#FFFFFF" }}
        initial={{ y: 0, opacity: 0 }} animate={{ y: -170, opacity: [0, 1, 0], rotate: [0, 40] }} transition={loop(1.8, DELAYS[i])}>
        {i % 2 ? "★" : "●"}
      </motion.span>
    ))}
    {["+10", "+50", "+25"].map((t, i) => (
      <motion.span key={t} className="absolute font-bold text-sm" style={{ left: `${20 + i * 28}%`, top: "55%", color: "#FFD700" }}
        initial={{ y: 10, opacity: 0, scale: 0.6 }} animate={{ y: -40, opacity: [0, 1, 0], scale: [0.6, 1.2, 1] }} transition={loop(1.6, 0.3 + i * 0.5)}>{t}</motion.span>
    ))}
  </Layer>
);

// Space Surfing: starfield streaks rush past
const Warp = () => (
  <Layer>
    {Array.from({ length: 16 }).map((_, i) => (
      <motion.div key={i} className="absolute left-1/2 top-1/2 w-[2px] h-24 origin-top"
        style={{ background: "linear-gradient(180deg, transparent, #A5F3FC)", rotate: i * 22.5, translateY: 18 }}
        initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: [0, 1.4], opacity: [0, 1, 0] }} transition={loop(0.9, (i % 5) * 0.15)} />
    ))}
  </Layer>
);

// Darwin's Ark: rain on the flood
const Rain = () => (
  <Layer>
    {Array.from({ length: 18 }).map((_, i) => (
      <motion.div key={i} className="absolute -top-6 w-px h-6" style={{ left: `${(i * 37) % 100}%`, background: "linear-gradient(180deg, transparent, #7DD3FC)", rotate: 14 }}
        animate={{ y: 230, x: 30, opacity: [0, 0.9, 0] }} transition={loop(0.9, (i % 6) * 0.14, "linear")} />
    ))}
    <motion.div className="absolute bottom-0 inset-x-0 h-8" style={{ background: "linear-gradient(0deg, rgba(56,189,248,0.3), transparent)" }}
      animate={{ opacity: [0.4, 0.9, 0.4] }} transition={loop(1.6, 0, "easeInOut")} />
  </Layer>
);

// Dignity: slow golden rays
const Rays = () => (
  <Layer>
    <motion.div className="absolute left-1/2 top-[-60%] w-[220%] h-[260%] -ml-[110%]"
      style={{ background: "repeating-conic-gradient(from 0deg at 50% 30%, rgba(255,215,130,0.22) 0deg 6deg, transparent 6deg 24deg)" }}
      animate={{ rotate: 25 }} transition={{ duration: 6, ease: "linear", repeat: Infinity, repeatType: "reverse" }} />
    <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 0%, rgba(255,230,160,0.35), transparent 60%)" }} />
  </Layer>
);

// Masquerade Online: crimson mist and a glint across the mask
const Mist = () => (
  <Layer>
    {[0, 1, 2].map((i) => (
      <motion.div key={i} className="absolute rounded-full" style={{ width: 150, height: 90, top: `${20 + i * 24}%`, left: -60, background: "radial-gradient(closest-side, rgba(190,24,60,0.5), transparent)", filter: "blur(14px)" }}
        animate={{ x: [0, 260] }} transition={loop(3.2, i * 0.9, "linear")} />
    ))}
    <motion.div className="absolute inset-y-0 w-16" style={{ background: "linear-gradient(100deg, transparent, rgba(255,255,255,0.35), transparent)", skewX: -18 }}
      initial={{ x: -80 }} animate={{ x: 420 }} transition={loop(1.6, 0.2)} />
  </Layer>
);

// Smash the Police State: glitch bars and screen-tear flashes
const Glitch = () => (
  <Layer>
    {[18, 46, 72].map((t, i) => (
      <motion.div key={t} className="absolute inset-x-0 h-4" style={{ top: `${t}%`, background: i % 2 ? "rgba(0,255,255,0.28)" : "rgba(255,0,60,0.32)", mixBlendMode: "screen" }}
        animate={{ x: [0, -14, 10, -4, 0], opacity: [0, 1, 0.3, 1, 0] }} transition={loop(0.7, i * 0.22, "linear")} />
    ))}
    <motion.div className="absolute inset-0" style={{ backgroundImage: NOISE, opacity: 0.12 }}
      animate={{ opacity: [0.05, 0.25, 0.05, 0.18] }} transition={{ duration: 0.4, repeat: Infinity }} />
    <motion.div className="absolute inset-0 bg-white" animate={{ opacity: [0, 0.18, 0, 0, 0] }} transition={loop(1.4, 0.4, "linear")} />
  </Layer>
);

// Stuffed & Stitched: a stitched seam draws itself around the image
const Stitch = () => (
  <Layer>
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 48" preserveAspectRatio="none">
      <motion.rect x="4" y="4" width="92" height="40" rx="5" fill="none" stroke="#F5E6D3" strokeWidth="0.8" strokeDasharray="3 2.4" vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: EASE_OUT }} />
      <motion.path d="M10 40 C 30 10, 60 40, 90 8" fill="none" stroke="#C0392B" strokeWidth="0.9" strokeLinecap="round" vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, delay: 0.3, ease: EASE_OUT }} />
    </svg>
  </Layer>
);

// The Ninth Gate: the gate opens, embers rise
const Portal = () => (
  <Layer>
    <motion.div className="absolute left-1/2 bottom-0 -ml-[60px] w-[120px] border-2 border-b-0"
      style={{ borderColor: "#A78BFA", borderRadius: "60px 60px 0 0", boxShadow: "0 0 28px #7C3AED, inset 0 0 28px #7C3AED", background: "radial-gradient(circle at 50% 100%, rgba(45,212,191,0.5), rgba(109,40,217,0.15) 70%)" }}
      initial={{ height: 0 }} animate={{ height: 150 }} transition={{ duration: 0.9, ease: EASE_OUT }} />
    {[40, 50, 58, 46, 54].map((x, i) => (
      <motion.div key={i} className="absolute bottom-2 w-1 h-1 rounded-full" style={{ left: `${x}%`, background: i % 2 ? "#2DD4BF" : "#C4B5FD" }}
        animate={{ y: -150, x: (i - 2) * 16, opacity: [0, 1, 0] }} transition={loop(1.8, 0.5 + i * 0.25)} />
    ))}
  </Layer>
);

// ---------------------------------------------------------------- LAB PROJECTS

// Hold the Signal: enemies march the path toward the beacon
const Signal = () => (
  <Layer>
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 48" preserveAspectRatio="none">
      <path d="M0 34 H 70 Q 80 34 80 26 V 26" fill="none" stroke="rgba(224,242,254,0.35)" strokeWidth="1" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
    </svg>
    {[0, 0.7, 1.4].map((d) => (
      <motion.div key={d} className="absolute w-2.5 h-2.5 rounded-sm" style={{ top: "68%", background: "#F87171", boxShadow: "0 0 8px #F87171" }}
        initial={{ left: "-4%" }} animate={{ left: "70%" }} transition={loop(2.4, d, "linear")} />
    ))}
    {[0, 0.9].map((d) => (
      <motion.div key={d} className="absolute w-14 h-14 rounded-full border-2" style={{ right: "12%", top: "30%", borderColor: "#38BDF8" }}
        initial={{ scale: 0.3, opacity: 0.9 }} animate={{ scale: 2.2, opacity: 0 }} transition={loop(1.8, d)} />
    ))}
    <div className="absolute w-3 h-3 rounded-full" style={{ right: "calc(12% + 20px)", top: "calc(30% + 20px)", background: "#38BDF8", boxShadow: "0 0 14px #38BDF8" }} />
  </Layer>
);

// The Newer Dark Ages: tuning a radio through static to 88.1 FM
const Tune = () => (
  <Layer>
    <motion.div className="absolute inset-0" style={{ backgroundImage: NOISE, mixBlendMode: "screen" }}
      animate={{ opacity: [0.55, 0.15, 0.4, 0.05, 0.3] }} transition={{ duration: 1.2, repeat: Infinity }} />
    <motion.div className="absolute inset-y-0 w-px" style={{ background: "#F472B6", boxShadow: "0 0 10px #F472B6" }}
      animate={{ left: ["8%", "86%", "40%", "62%"] }} transition={loop(2.6, 0, "easeInOut")} />
    <div className="absolute top-3 left-3 px-2 py-1 text-[11px] font-bold tracking-widest" style={{ background: "rgba(10,8,14,0.85)", color: "#F472B6", border: "1px solid #F472B6", fontFamily: "var(--font-space-mono), monospace" }}>
      88.1 FM
    </div>
  </Layer>
);

// Fermi Chronicles: the story forks into four endings
const Branch = () => (
  <Layer>
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid meet" fill="none" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round">
      {[
        "M50 60 V 36", "M50 36 Q 50 28 30 24", "M50 36 Q 50 28 70 24",
        "M30 24 Q 24 18 16 10", "M30 24 Q 34 16 40 8", "M70 24 Q 66 16 60 8", "M70 24 Q 76 18 84 10",
      ].map((d, i) => (
        <motion.path key={d} d={d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: i < 1 ? 0 : i < 3 ? 0.4 : 0.8, ease: EASE_OUT }} />
      ))}
      {[[16, 10], [40, 8], [60, 8], [84, 10]].map(([cx, cy], i) => (
        <motion.circle key={i} cx={cx} cy={cy} r="2" fill="#FDE68A" stroke="none" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2 + i * 0.1, type: "spring" }} style={{ transformOrigin: `${cx}px ${cy}px` }} />
      ))}
    </svg>
  </Layer>
);

// Rift Pirates GG: neon grid floor, CRT sweep
const Arcade = () => (
  <Layer>
    <motion.div className="absolute inset-x-[-20%] bottom-0 h-3/5" style={{ transform: "perspective(180px) rotateX(58deg)", transformOrigin: "bottom",
      backgroundImage: "linear-gradient(rgba(168,85,247,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.6) 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      animate={{ backgroundPositionY: ["0px", "28px"] }} transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }} />
    <motion.div className="absolute inset-x-0 h-8" style={{ background: "linear-gradient(180deg, transparent, rgba(244,114,182,0.25), transparent)" }}
      initial={{ y: -40 }} animate={{ y: 200 }} transition={loop(1.4, 0, "linear")} />
    <div className="absolute inset-0" style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 1px, transparent 1px 3px)" }} />
  </Layer>
);

// SpaceFox: laser bolts fire upward through a starfield
const Lasers = () => (
  <Layer>
    {[18, 36, 50, 64, 82].map((x, i) => (
      <motion.div key={x} className="absolute bottom-0 w-[3px] h-10 rounded-full" style={{ left: `${x}%`, background: i % 2 ? "linear-gradient(0deg, transparent, #F43F5E)" : "linear-gradient(0deg, transparent, #22D3EE)", boxShadow: `0 0 8px ${i % 2 ? "#F43F5E" : "#22D3EE"}` }}
        initial={{ y: 0, opacity: 0 }} animate={{ y: -230, opacity: [0, 1, 1, 0] }} transition={loop(0.8, DELAYS[i], "linear")} />
    ))}
    {XS.map((x, i) => (
      <motion.div key={x} className="absolute w-[2px] h-[2px] bg-white rounded-full" style={{ left: `${x}%`, top: `${(i * 29) % 90}%` }}
        animate={{ opacity: [0.2, 1, 0.2] }} transition={loop(1.2, DELAYS[i], "easeInOut")} />
    ))}
  </Layer>
);

// Summoner's Workshop: comic POW burst with speed lines
const Pow = () => (
  <Layer>
    <motion.div className="absolute inset-0" style={{ background: "repeating-conic-gradient(from 0deg at 50% 50%, rgba(0,0,0,0.28) 0deg 4deg, transparent 4deg 18deg)" }}
      initial={{ scale: 1.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4, ease: EASE_OUT }} />
    <motion.div className="absolute left-1/2 top-1/2 w-28 h-28 -ml-14 -mt-14 flex items-center justify-center"
      style={{ background: "#FACC15", clipPath: "polygon(50% 0, 61% 20%, 85% 10%, 78% 34%, 100% 40%, 82% 56%, 96% 80%, 70% 76%, 62% 100%, 50% 80%, 38% 100%, 30% 76%, 4% 80%, 18% 56%, 0 40%, 22% 34%, 15% 10%, 39% 20%)" }}
      initial={{ scale: 0, rotate: -25 }} animate={{ scale: 1, rotate: -8 }} transition={{ type: "spring", stiffness: 380, damping: 14 }}>
      <span className="text-3xl -rotate-6" style={{ fontFamily: "var(--font-bangers), cursive", color: "#DC2626", WebkitTextStroke: "1.5px #111" }}>POW!</span>
    </motion.div>
  </Layer>
);

// HackOrNah: verdict stamps slam down one after another
const VERDICTS = [
  { t: "HACK ✓", c: "#16A34A" }, { t: "NAH ✗", c: "#DC2626" }, { t: "DEPENDS ~", c: "#D97706" }, { t: "DANGEROUS !", c: "#7F1D1D" },
];
const Stamp = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % VERDICTS.length), 1100);
    return () => clearInterval(id);
  }, []);
  const v = VERDICTS[i];
  return (
    <Layer>
      <AnimatePresence mode="wait">
        <motion.div key={i} className="absolute left-1/2 top-1/2 px-4 py-1.5 text-3xl whitespace-nowrap"
          style={{ x: "-50%", y: "-50%", color: v.c, border: `4px solid ${v.c}`, borderRadius: 8, fontFamily: "var(--font-anton), Impact, sans-serif", background: "rgba(245,240,230,0.82)", letterSpacing: "0.04em" }}
          initial={{ scale: 2.4, opacity: 0, rotate: -4 }} animate={{ scale: 1, opacity: 1, rotate: -9, transition: { type: "spring", stiffness: 520, damping: 22 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}>
          {v.t}
        </motion.div>
      </AnimatePresence>
    </Layer>
  );
};

// The Gurth Trilogy: storyboard panels fill in by status colour
const PANEL_COLORS = ["#6366F1", "#38BDF8", "#F59E0B", "#34D399", "#6366F1", "#F472B6"];
const Storyboard = () => (
  <Layer>
    <div className="absolute inset-[10%] grid grid-cols-3 grid-rows-2 gap-2">
      {PANEL_COLORS.map((c, i) => (
        <motion.div key={i} className="rounded-sm" style={{ border: `1px solid ${c}`, background: `${c}22` }}
          initial={{ opacity: 0, y: 14, scale: 0.9 }} animate={{ opacity: [0, 1], y: 0, scale: 1, backgroundColor: [`${c}22`, `${c}55`, `${c}22`] }}
          transition={{ opacity: { delay: i * 0.08, duration: 0.4 }, y: { delay: i * 0.08, duration: 0.4, ease: EASE_OUT }, scale: { delay: i * 0.08, duration: 0.4 }, backgroundColor: { ...loop(2.2, 0.6 + i * 0.25, "easeInOut") } }} />
      ))}
    </div>
  </Layer>
);

// Plotbound: lines of prose write themselves, cursor blinking
const LINES = [78, 92, 64, 86, 40];
const Ink = () => (
  <Layer>
    <div className="absolute left-[10%] right-[10%] top-[16%] flex flex-col gap-3">
      {LINES.map((w, i) => (
        <motion.div key={i} className="h-[3px] rounded-full" style={{ background: "linear-gradient(90deg, #D4A25A, rgba(212,162,90,0.35))" }}
          initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ delay: i * 0.28, duration: 0.55, ease: EASE_OUT }} />
      ))}
      <motion.div className="h-4 w-[3px]" style={{ background: "#F5E6D3" }} animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.9, repeat: Infinity }} />
    </div>
  </Layer>
);

const FX: Record<string, () => ReactNode> = {
  incharacter: () => <Curtain />,
  proximus: () => <Radar />,
  "paper-beats-rock": () => <Hands />,
  "and-chill": () => <Projector />,
  rewarding: () => <Ding />,
  "space-surfing": () => <Warp />,
  "darwins-ark": () => <Rain />,
  dignity: () => <Rays />,
  "masquerade-online": () => <Mist />,
  "smash-the-police-state": () => <Glitch />,
  "stuffed-and-stitched": () => <Stitch />,
  "ninth-gate": () => <Portal />,
  "hold-the-signal": () => <Signal />,
  "newer-dark-ages": () => <Tune />,
  "fermi-chronicles": () => <Branch />,
  "rift-pirates": () => <Arcade />,
  "space-fox": () => <Lasers />,
  "summoners-workshop": () => <Pow />,
  "hack-or-nah": () => <Stamp />,
  "gurth-trilogy": () => <Storyboard />,
  plotbound: () => <Ink />,
};

export const hasHoverFx = (id: string) => id in FX;

export function IPHoverFx({ id, isHovered }: { id: string; isHovered: boolean }) {
  const reduce = useReducedMotion();
  const render = FX[id];
  if (reduce || !render) return null;
  return <AnimatePresence>{isHovered && <div key={id}>{render()}</div>}</AnimatePresence>;
}

export default IPHoverFx;
