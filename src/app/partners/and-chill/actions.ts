"use server";

import { redirect } from "next/navigation";
import { ANDCHILL_REALM, endSession } from "@/lib/admin/auth";
import { attemptLogin } from "@/lib/admin/attempt";

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  const error = await attemptLogin(ANDCHILL_REALM, formData);
  if (error) return { error };
  redirect("/partners/and-chill");
}

export async function logout() {
  await endSession(ANDCHILL_REALM);
  redirect("/partners/and-chill");
}
