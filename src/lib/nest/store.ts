// SERVER ONLY. Shared storage for the two of you, via a Redis REST API (Upstash / Vercel KV).
// If no Redis is configured, mode is "local" and the browser keeps data on that device only.
import { COLLECTIONS, emptyState, type Collection, type NestState } from "./types";

const base = () => process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const token = () => process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
export const storageMode = (): "shared" | "local" => (base() && token() ? "shared" : "local");

async function cmd(args: (string | number)[]): Promise<unknown> {
  const res = await fetch(base(), {
    method: "POST",
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`store ${res.status}`);
  const j = (await res.json()) as { result?: unknown; error?: string };
  if (j.error) throw new Error(j.error);
  return j.result;
}

export async function loadAll(): Promise<NestState> {
  const state = emptyState();
  const results = await Promise.all(COLLECTIONS.map((c) => cmd(["HGETALL", `nest:${c}`])));
  results.forEach((r, i) => {
    const flat = (r as string[]) || [];
    for (let k = 0; k < flat.length; k += 2) {
      try { state[COLLECTIONS[i]][flat[k]] = JSON.parse(flat[k + 1]); } catch { /* skip bad item */ }
    }
  });
  return state;
}

export async function saveItem(collection: Collection, id: string, value: unknown | null) {
  if (value === null) await cmd(["HDEL", `nest:${collection}`, id]);
  else await cmd(["HSET", `nest:${collection}`, id, JSON.stringify(value)]);
}

export async function saveImage(id: string, dataUrl: string) { await cmd(["SET", `nest:img:${id}`, dataUrl]); }
export async function loadImage(id: string): Promise<string | null> { return ((await cmd(["GET", `nest:img:${id}`])) as string | null) ?? null; }
