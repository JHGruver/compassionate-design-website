// SERVER ONLY. Username + password gate for /nest. Credentials live only in the server environment.
import fs from "node:fs";
import path from "node:path";
import { cookies } from "next/headers";
import { decryptJson, safeEqual, signSession, verifySession, type EncryptedBlob } from "@/lib/admin/crypto";
import type { NestContent } from "./types";

export const COOKIE = "cd_nest";
export const SESSION_MS = 1000 * 60 * 60 * 24 * 30; // 30 days, so phones stay signed in

export const creds = () => {
  const u = process.env.NEST_USER;
  const p = process.env.NEST_PASSWORD;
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
    path: "/nest",
    maxAge: SESSION_MS / 1000,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/nest" });
}

export const credentialsMatch = (user: string, pass: string) => {
  const c = creds();
  const a = !!c && safeEqual(user.trim().toLowerCase(), c.u.toLowerCase());
  const b = !!c && safeEqual(pass, c.p);
  return a && b;
};

export function loadContent(): NestContent | null {
  const c = creds();
  if (!c) return null;
  try {
    const blob = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/nest.enc.json"), "utf8")) as EncryptedBlob;
    return decryptJson<NestContent>(blob, c.p);
  } catch {
    return null;
  }
}
