// SERVER ONLY.
import { cookies } from "next/headers";
import { safeEqual, signSession, verifySession } from "./crypto";

export const COOKIE = "cd_admin";
export const SESSION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

/** The password lives only in the server environment. If it is missing, admin is locked for everyone. */
export const adminPassword = () => {
  const p = process.env.ADMIN_PASSWORD;
  return p && p.length >= 12 ? p : null;
};

export async function isAuthed(): Promise<boolean> {
  const pw = adminPassword();
  if (!pw) return false;
  const jar = await cookies();
  return verifySession(jar.get(COOKIE)?.value, pw);
}

export async function startSession() {
  const pw = adminPassword();
  if (!pw) return;
  const jar = await cookies();
  jar.set(COOKIE, signSession(pw, SESSION_MS), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_MS / 1000,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export const passwordMatches = (candidate: string) => {
  const pw = adminPassword();
  return !!pw && safeEqual(candidate, pw);
};
