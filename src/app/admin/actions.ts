"use server";

import { redirect } from "next/navigation";
import { ADMIN_REALM, endSession } from "@/lib/admin/auth";
import { attemptLogin } from "@/lib/admin/attempt";

export async function login(_prev: { error?: string } | undefined, formData: FormData) {
  const error = await attemptLogin(ADMIN_REALM, formData);
  if (error) return { error };
  redirect("/admin");
}

export async function logout() {
  await endSession(ADMIN_REALM);
  redirect("/admin");
}
