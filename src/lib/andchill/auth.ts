// SERVER ONLY. Username + password gate for /andchill. Credentials live only in the server environment.
import fs from "node:fs";
import path from "node:path";
import { cookies } from "next/headers";
import { decryptJson, safeEqual, signSession, verifySession, type EncryptedBlob } from "@/lib/admin/crypto";

export const COOKIE = "cd_andchill";
export const SESSION_MS = 1000 * 60 * 60 * 24 * 7;

export const creds = () => {
  const u = process.env.ANDCHILL_USER;
  const p = process.env.ANDCHILL_PASSWORD;
  return u && u.length >= 3 && p && p.length >= 12 ? { u, p } : null;
};

export async function isAuthed(): Promise<boolean> {
  const c = creds();
  if (!c) return false;
  return verifySession((await cookies()).get(COOKIE)?.value, c.p + "|" + c.u);
}

export async function startSession() {
  const c = creds();
  if (!c) return;
  (await cookies()).set(COOKIE, signSession(c.p + "|" + c.u, SESSION_MS), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/andchill",
    maxAge: SESSION_MS / 1000,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/andchill" });
}

export const credentialsMatch = (user: string, pass: string) => {
  const c = creds();
  // Evaluate both comparisons so timing does not reveal which field was wrong.
  const a = !!c && safeEqual(user, c.u);
  const b = !!c && safeEqual(pass, c.p);
  return a && b;
};

export interface AndChillBundle {
  builtOn: string; prototypeHtml: string; planHtml: string;
  images?: Record<string, { type: string; b64: string }>;
}

export function loadBundle(): AndChillBundle | null {
  const c = creds();
  if (!c) return null;
  try {
    const blob = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/andchill.enc.json"), "utf8")) as EncryptedBlob;
    return decryptJson<AndChillBundle>(blob, c.p);
  } catch {
    return null;
  }
}
