"use server";

import { redirect } from "next/navigation";
import { endSession, passwordMatches, startSession, adminPassword } from "@/lib/admin/auth";

// Simple per-instance brute-force guard. The password itself is long and random,
// so this is a second layer, not the only one.
const fails: { count: number; first: number } = { count: 0, first: 0 };
const WINDOW = 15 * 60 * 1000;

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  if (!adminPassword()) return { error: "Admin is not configured." };
  const now = Date.now();
  if (now - fails.first > WINDOW) { fails.count = 0; fails.first = now; }
  if (fails.count >= 5) return { error: "Too many attempts. Try again in 15 minutes." };

  await new Promise((r) => setTimeout(r, 700)); // slow down guessing
  const pw = String(formData.get("password") ?? "");
  if (!passwordMatches(pw)) {
    if (fails.count === 0) fails.first = now;
    fails.count++;
    return { error: "That password is not right." };
  }
  fails.count = 0;
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}
