import { isAuthed } from "@/lib/nest/auth";
import { loadImage, storageMode } from "@/lib/nest/store";

export const dynamic = "force-dynamic";
const NO = { "Cache-Control": "no-store" };

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed())) return new Response("Not signed in", { status: 401, headers: NO });
  const { id } = await ctx.params;
  if (storageMode() !== "shared" || !/^[\w-]{1,64}$/.test(id)) return new Response("Not found", { status: 404, headers: NO });
  const data = await loadImage(id);
  const m = data?.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
  if (!m) return new Response("Not found", { status: 404, headers: NO });
  return new Response(Buffer.from(m[2], "base64"), {
    headers: { "Content-Type": m[1], "Cache-Control": "private, max-age=3600", "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff" },
  });
}
