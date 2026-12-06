// SERVER ONLY. Shared login logic with a small per-realm brute-force guard.
import { passwordMatches, realmPassword, startSession, type Realm } from "./auth";

const WINDOW = 15 * 60 * 1000;
const fails = new Map<string, { count: number; first: number }>();

/** Returns an error message, or null when the session was started. */
export async function attemptLogin(r: Realm, formData: FormData): Promise<string | null> {
  if (!realmPassword(r)) return "This area is not configured.";
  const now = Date.now();
  let f = fails.get(r.cookie);
  if (!f || now - f.first > WINDOW) { f = { count: 0, first: now }; fails.set(r.cookie, f); }
  if (f.count >= 5) return "Too many attempts. Try again in 15 minutes.";

  await new Promise((res) => setTimeout(res, 700)); // slow down guessing
  if (!passwordMatches(r, String(formData.get("password") ?? ""))) {
    f.count++;
    return "That password is not right.";
  }
  f.count = 0;
  await startSession(r);
  return null;
}
