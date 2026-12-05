import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAuthed, loadBundle } from "@/lib/andchill/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "&chill plan", robots: { index: false, follow: false, nocache: true } };

export default async function PlanPage() {
  if (!(await isAuthed())) redirect("/andchill");
  const bundle = loadBundle();
  if (!bundle) {
    return <main className="min-h-screen flex items-center justify-center px-4"><p>The plan could not be opened.</p></main>;
  }
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <p className="mb-6"><a href="/andchill" className="text-sm underline text-foreground-muted">Back</a></p>
      <article
        className="space-y-4 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-10 [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_li]:leading-relaxed"
        dangerouslySetInnerHTML={{ __html: bundle.planHtml }}
      />
    </main>
  );
}
