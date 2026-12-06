"use client";

import { useActionState } from "react";
type LoginAction = (prev: { error?: string } | undefined, fd: FormData) => Promise<{ error?: string } | undefined>;

export function LoginForm({ login, title = "Private", hint = "Enter the admin password to continue." }: { login: LoginAction; title?: string; hint?: string }) {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <form action={action} className="neo w-full max-w-sm p-6 sm:p-8 space-y-5" autoComplete="off">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-sm text-foreground-muted mt-1">{hint}</p>
        </div>
        <input
          name="password"
          type="password"
          required
          autoFocus
          aria-label="Admin password"
          autoComplete="current-password"
          className="neo-inset w-full px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-accent-cyan/40"
        />
        {state?.error && <p role="alert" className="text-sm text-accent-magenta">{state.error}</p>}
        <button type="submit" disabled={pending} className="neo-pill w-full py-3 font-semibold text-accent-cyan disabled:opacity-50">
          {pending ? "Checking..." : "Enter"}
        </button>
      </form>
    </main>
  );
}
