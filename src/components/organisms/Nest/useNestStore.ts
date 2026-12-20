"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadState, saveItem } from "@/app/nest/actions";
import { emptyState, type Collection, type NestState } from "@/lib/nest/types";

const LOCAL_KEY = "nest-local-v1";

export interface Store {
  mode: "shared" | "local" | null;
  state: NestState;
  put: (c: Collection, id: string, value: unknown | null) => void;
  get: <T>(c: Collection, id: string) => T | undefined;
  ready: boolean;
}

export function useNestStore(): Store {
  const [mode, setMode] = useState<"shared" | "local" | null>(null);
  const [state, setState] = useState<NestState>(emptyState());
  const [ready, setReady] = useState(false);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const inflight = useRef(0);
  const modeRef = useRef<"shared" | "local" | null>(null);

  useEffect(() => {
    let alive = true;
    const apply = (m: "shared" | "local", s: NestState) => {
      if (!alive) return;
      modeRef.current = m;
      setMode(m);
      setState(s);
      setReady(true);
    };
    (async () => {
      const res = await loadState();
      if (!res) return;
      if (res.mode === "shared") return apply("shared", res.state);
      let local = emptyState();
      try { local = { ...emptyState(), ...JSON.parse(localStorage.getItem(LOCAL_KEY) || "{}") }; } catch { /* use empty */ }
      apply("local", local);
    })();

    // Pick up the other person's changes while the page is open.
    const poll = setInterval(async () => {
      if (modeRef.current !== "shared" || document.hidden || inflight.current > 0 || timers.current.size > 0) return;
      const res = await loadState();
      if (alive && res?.mode === "shared" && inflight.current === 0 && timers.current.size === 0) setState(res.state);
    }, 15000);
    return () => { alive = false; clearInterval(poll); };
  }, []);

  const put = useCallback((c: Collection, id: string, value: unknown | null) => {
    setState((prev) => {
      const next = { ...prev, [c]: { ...prev[c] } } as NestState;
      if (value === null) delete next[c][id]; else next[c][id] = value;
      if (modeRef.current === "local") {
        try { localStorage.setItem(LOCAL_KEY, JSON.stringify(next)); } catch { /* storage full */ }
      }
      return next;
    });
    if (modeRef.current !== "shared") return;
    const key = `${c}/${id}`;
    const old = timers.current.get(key);
    if (old) clearTimeout(old);
    timers.current.set(key, setTimeout(async () => {
      timers.current.delete(key);
      inflight.current++;
      try { await saveItem(c, id, value); } finally { inflight.current--; }
    }, 450));
  }, []);

  const get = useCallback(<T,>(c: Collection, id: string) => state[c][id] as T | undefined, [state]);
  return { mode, state, put, get, ready };
}
