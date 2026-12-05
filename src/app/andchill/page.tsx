import type { Metadata } from "next";
import { creds, isAuthed } from "@/lib/andchill/auth";
import { LoginForm } from "./LoginForm";
import { logout } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Private", robots: { index: false, follow: false, nocache: true } };

export default async function AndChillPortal() {
  if (!creds()) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="neo p-8 max-w-md text-center">
          <h1 className="text-xl font-bold mb-2">Locked</h1>
          <p className="text-foreground-muted text-sm">This area is not configured.</p>
        </div>
      </main>
    );
  }
  if (!(await isAuthed())) return <LoginForm />;

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="neo w-full max-w-lg p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold">&amp;chill</h1>
          <p className="text-sm text-foreground-muted mt-1">Private preview. Work in progress.</p>
        </div>
        <div className="space-y-3">
          <a href="/andchill/prototype" target="_blank" rel="noopener" className="neo-pill block w-full py-3 text-center font-semibold text-accent-cyan">
            Open the clickable interface
          </a>
          <a href="/andchill/plan" className="neo-pill block w-full py-3 text-center font-semibold text-accent-cyan">
            Read the lean business plan
          </a>
        </div>
        <p className="text-xs text-foreground-muted">
          The interface is a demo with fake data. Its sign-in accepts any email and password.
        </p>
        <form action={logout}>
          <button type="submit" className="text-sm text-foreground-muted underline">Sign out</button>
        </form>
      </div>
    </main>
  );
}
