// SERVER ONLY.
import { cookies } from "next/headers";
import { safeEqual, signSession, verifySession } from "./crypto";

export const SESSION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

/**
 * Each realm has its OWN password, cookie, and encrypted data file. Knowing one
 * password gives no access to the other, and a cookie for one cannot be replayed on the other
 * because it is signed with that realm's password.
 */
export interface Realm {
  env: string;      // environment variable holding the password
  cookie: string;
  path: string;     // cookie is only sent to this path
  dataFile: string; // encrypted JSON under src/data
}
export const ADMIN_REALM: Realm = { env: "ADMIN_PASSWORD", cookie: "cd_admin", path: "/admin", dataFile: "admin-data.enc.json" };
export const ANDCHILL_REALM: Realm = { env: "ANDCHILL_PASSWORD", cookie: "cd_andchill", path: "/partners", dataFile: "andchill-data.enc.json" };

/** The password lives only in the server environment. If it is missing, the realm is locked for everyone. */
export const realmPassword = (r: Realm) => {
  const p = process.env[r.env];
  return p && p.length >= 12 ? p : null;
};

export async function isAuthed(r: Realm): Promise<boolean> {
  const pw = realmPassword(r);
  if (!pw) return false;
  return verifySession((await cookies()).get(r.cookie)?.value, pw);
}

export async function startSession(r: Realm) {
  const pw = realmPassword(r);
  if (!pw) return;
  (await cookies()).set(r.cookie, signSession(pw, SESSION_MS), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: r.path,
    maxAge: SESSION_MS / 1000,
  });
}

export async function endSession(r: Realm) {
  (await cookies()).delete({ name: r.cookie, path: r.path });
}

export const passwordMatches = (r: Realm, candidate: string) => {
  const pw = realmPassword(r);
  return !!pw && safeEqual(candidate, pw);
};
