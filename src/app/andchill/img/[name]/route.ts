import { isAuthed, loadBundle } from "@/lib/andchill/auth";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  if (!(await isAuthed())) return new Response("Not signed in", { status: 401, headers: { "Cache-Control": "no-store" } });
  const { name } = await ctx.params;
  const img = loadBundle()?.images?.[name];
  if (!img) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  return new Response(Buffer.from(img.b64, "base64"), {
    headers: {
      "Content-Type": img.type,
      "Cache-Control": "private, no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
      // SVGs from the bundle must never run script if opened directly
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
