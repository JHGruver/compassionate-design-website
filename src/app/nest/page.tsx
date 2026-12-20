import type { Metadata } from "next";
import { creds, isAuthed, loadContent } from "@/lib/nest/auth";
import { LoginForm } from "./LoginForm";
import { logout } from "./actions";
import { NestApp } from "@/components/organisms/Nest";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Private", robots: { index: false, follow: false, nocache: true } };

const Notice = ({ t, d }: { t: string; d: string }) => (
  <main className="min-h-screen flex items-center justify-center px-4">
    <div className="neo p-8 max-w-md text-center"><h1 className="text-xl font-bold mb-2">{t}</h1><p className="text-foreground-muted text-sm">{d}</p></div>
  </main>
);

export default async function NestPage() {
  if (!creds()) return <Notice t="Locked" d="This area is not configured." />;
  if (!(await isAuthed())) return <LoginForm />;
  const content = loadContent();
  if (!content) return <Notice t="Content could not be opened" d="The data file is missing or was encrypted with a different password." />;
  return <NestApp content={content} logoutAction={logout} />;
}
