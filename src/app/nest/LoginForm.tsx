"use client";

import { useActionState } from "react";
import { login } from "./actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  const field = "neo-inset w-full px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-accent-cyan/40";
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <form action={action} className="neo w-full max-w-sm p-6 sm:p-8 space-y-5">
        <div>
          <h1 className="text-2xl font-bold">Welcome home</h1>
          <p className="text-sm text-foreground-muted mt-1">Sign in to continue.</p>
        </div>
        <input name="username" type="text" required autoFocus aria-label="Username" autoCapitalize="none" autoCorrect="off" autoComplete="username" className={field} />
        <input name="password" type="password" required aria-label="Password" autoComplete="current-password" className={field} />
        {state?.error && <p role="alert" className="text-sm text-accent-magenta">{state.error}</p>}
        <button type="submit" disabled={pending} className="neo-pill w-full py-3 font-semibold text-accent-cyan disabled:opacity-50">
          {pending ? "Checking..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}
