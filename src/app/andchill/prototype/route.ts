import { isAuthed, loadBundle } from "@/lib/andchill/auth";

export const dynamic = "force-dynamic";

const headers = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};

export async function GET() {
  if (!(await isAuthed())) return new Response("Not signed in", { status: 401, headers: { "Cache-Control": "no-store" } });
  const bundle = loadBundle();
  if (!bundle) return new Response("Unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
  return new Response(bundle.prototypeHtml, { headers });
}
