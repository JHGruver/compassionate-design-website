"use server";

import { redirect } from "next/navigation";
import { creds, credentialsMatch, endSession, startSession } from "@/lib/andchill/auth";

const fails = { count: 0, first: 0 };
const WINDOW = 15 * 60 * 1000;

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  if (!creds()) return { error: "This area is not configured." };
  const now = Date.now();
  if (now - fails.first > WINDOW) { fails.count = 0; fails.first = now; }
  if (fails.count >= 5) return { error: "Too many attempts. Try again in 15 minutes." };

  await new Promise((r) => setTimeout(r, 700));
  const user = String(formData.get("username") ?? "");
  const pass = String(formData.get("password") ?? "");
  if (!credentialsMatch(user, pass)) {
    if (fails.count === 0) fails.first = now;
    fails.count++;
    return { error: "Username or password is not right." };
  }
  fails.count = 0;
  await startSession();
  redirect("/andchill");
}

export async function logout() {
  await endSession();
  redirect("/andchill");
}
