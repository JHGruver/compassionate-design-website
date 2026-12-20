"use server";

import { redirect } from "next/navigation";
import { credentialsMatch, creds, endSession, isAuthed, startSession } from "@/lib/nest/auth";
import { loadAll, saveImage as storeImage, saveItem as storeItem, storageMode } from "@/lib/nest/store";
import { COLLECTIONS, emptyState, type Collection, type NestState } from "@/lib/nest/types";

const fails = { count: 0, first: 0 };
const WINDOW = 15 * 60 * 1000;

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  if (!creds()) return { error: "This area is not configured." };
  const now = Date.now();
  if (now - fails.first > WINDOW) { fails.count = 0; fails.first = now; }
  if (fails.count >= 5) return { error: "Too many attempts. Try again in 15 minutes." };
  await new Promise((r) => setTimeout(r, 700));
  if (!credentialsMatch(String(formData.get("username") ?? ""), String(formData.get("password") ?? ""))) {
    if (fails.count === 0) fails.first = now;
    fails.count++;
    return { error: "Username or password is not right." };
  }
  fails.count = 0;
  await startSession();
  redirect("/nest");
}

export async function logout() {
  await endSession();
  redirect("/nest");
}

export async function loadState(): Promise<{ mode: "shared" | "local"; state: NestState } | null> {
  if (!(await isAuthed())) return null;
  if (storageMode() === "local") return { mode: "local", state: emptyState() };
  try { return { mode: "shared", state: await loadAll() }; } catch { return { mode: "local", state: emptyState() }; }
}

export async function saveItem(collection: Collection, id: string, value: unknown | null): Promise<boolean> {
  if (!(await isAuthed()) || storageMode() !== "shared") return false;
  if (!COLLECTIONS.includes(collection) || !/^[\w-]{1,64}$/.test(id)) return false;
  if (value !== null && JSON.stringify(value).length > 20000) return false;
  try { await storeItem(collection, id, value); return true; } catch { return false; }
}

export async function saveImage(id: string, dataUrl: string): Promise<boolean> {
  if (!(await isAuthed()) || storageMode() !== "shared") return false;
  if (!/^[\w-]{1,64}$/.test(id) || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(dataUrl) || dataUrl.length > 400_000) return false;
  try { await storeImage(id, dataUrl); return true; } catch { return false; }
}
