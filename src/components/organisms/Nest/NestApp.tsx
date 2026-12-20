"use client";

import { useState } from "react";
import type { NestContent } from "@/lib/nest/types";
import { useNestStore } from "./useNestStore";
import { VisionTab } from "./VisionTab";
import { BuildTab } from "./BuildTab";
import { WealthTab } from "./WealthTab";
import { HomeTab } from "./HomeTab";
import { RoadmapTab } from "./RoadmapTab";

const TABS = [["vision", "Vision"], ["build", "What it takes"], ["wealth", "Money"], ["home", "Home"], ["roadmap", "Year ahead"]] as const;

export function NestApp({ content, logoutAction }: { content: NestContent; logoutAction: () => Promise<void> }) {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("vision");
  const store = useNestStore();
  return (
    <main className="min-h-screen pb-24">
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-background/80 border-b border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div>
            <div className="font-bold">Our Nest</div>
            <div className="text-[11px] text-foreground-muted">
              {store.mode === "shared" && "Shared: saved for both of us"}
              {store.mode === "local" && "This device only: not shared yet"}
              {store.mode === null && "Loading..."}
            </div>
          </div>
          <form action={logoutAction}><button className="neo-pill px-4 py-2 text-sm">Lock</button></form>
        </div>
        <nav className="max-w-5xl mx-auto px-4 sm:px-6 pb-3 flex gap-2 overflow-x-auto" aria-label="Sections">
          {TABS.map(([k, l]) => <button key={k} aria-pressed={tab === k} onClick={() => setTab(k)} className="neo-pill px-4 py-2 text-sm whitespace-nowrap">{l}</button>)}
        </nav>
      </header>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        {store.mode === "local" && (
          <p className="neo-inset p-3 mb-6 text-xs text-foreground-muted">Right now everything you add stays on this one device. To share one board between your phones, shared storage needs to be connected to the site. Ask Claude to walk you through it.</p>
        )}
        {tab === "vision" && <VisionTab content={content} store={store} />}
        {tab === "build" && <BuildTab content={content} store={store} />}
        {tab === "wealth" && <WealthTab content={content} store={store} />}
        {tab === "home" && <HomeTab content={content} store={store} />}
        {tab === "roadmap" && <RoadmapTab content={content} store={store} />}
        <p className="text-xs text-foreground-muted mt-12 max-w-2xl">Planning notes from our own reports, written {content.builtOn}. Not financial, legal or medical advice. Check anything important with the right professional.</p>
      </div>
    </main>
  );
}
