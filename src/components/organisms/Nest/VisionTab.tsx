"use client";

import { useEffect, useRef, useState } from "react";
import { saveImage } from "@/app/nest/actions";
import type { NestContent } from "@/lib/nest/types";
import type { Store } from "./useNestStore";
import { inputCls, uid } from "./ui";

interface Card { id: string; cat: string; title: string; note: string; status: string; star?: boolean; img?: string }
const CATS = ["Family", "Travel", "Home", "Wealth", "Us"];
const STATUS = ["dreaming", "planning", "doing", "done"];
const TONE: Record<string, string> = { Family: "#FF006E", Travel: "#00F5FF", Home: "#A855F7", Wealth: "#F59E0B", Us: "#10B981" };

async function shrink(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 640 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.72);
}
const src = (img: string) => (img.startsWith("data:") ? img : `/nest/img/${img}`);

export function VisionTab({ content, store }: { content: NestContent; store: Store }) {
  const [cat, setCat] = useState("All");
  const [editing, setEditing] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [draft, setDraft] = useState<Card>({ id: "", cat: "Family", title: "", note: "", status: "dreaming" });
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Seed the starter cards once, so both of you can edit or delete them.
  useEffect(() => {
    if (!store.ready || store.state.fund["_seeded"]) return;
    for (const v of content.vision) store.put("cards", v.id, v);
    store.put("fund", "_seeded", true);
  }, [store, content.vision]);

  const cards = (Object.values(store.state.cards) as Card[])
    .filter((c) => cat === "All" || c.cat === cat)
    .sort((a, b) => Number(!!b.star) - Number(!!a.star) || a.title.localeCompare(b.title));

  async function attach(file: File | undefined, card: Card) {
    if (!file) return;
    setBusy(true);
    try {
      const data = await shrink(file);
      if (store.mode === "shared") {
        const id = "i" + uid() + uid();
        if (await saveImage(id, data)) store.put("cards", card.id, { ...card, img: id });
      } else store.put("cards", card.id, { ...card, img: data });
    } finally { setBusy(false); }
  }

  async function add() {
    if (!draft.title.trim()) return;
    const card: Card = { ...draft, id: "c-" + uid(), title: draft.title.trim() };
    store.put("cards", card.id, card);
    setDraft({ id: "", cat: "Family", title: "", note: "", status: "dreaming" });
    setAdding(false);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Our vision</h2>
        <p className="text-sm text-foreground-muted max-w-2xl">Everything we are building toward, in one place. Add a card for anything that matters, attach a picture, and star what comes first. Both of us see the same board.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", ...CATS].map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className="neo-pill px-4 py-2 text-sm">{c}</button>
        ))}
        <button onClick={() => setAdding((a) => !a)} className="neo-pill px-4 py-2 text-sm font-semibold text-accent-cyan ml-auto">{adding ? "Close" : "+ Add a card"}</button>
      </div>

      {adding && (
        <div className="neo p-5 space-y-3">
          <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="What do we want?" aria-label="Title" className={inputCls} />
          <textarea value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} rows={3} placeholder="Why it matters, or what it looks like" aria-label="Note" className={inputCls} />
          <div className="flex gap-3 flex-wrap">
            <select value={draft.cat} onChange={(e) => setDraft({ ...draft, cat: e.target.value })} aria-label="Category" className={inputCls + " !w-auto"}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
            <select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })} aria-label="Status" className={inputCls + " !w-auto"}>{STATUS.map((c) => <option key={c}>{c}</option>)}</select>
          </div>
          <p className="text-xs text-foreground-muted">Save the card first, then add a picture from the card itself.</p>
          <button onClick={add} className="neo-pill px-5 py-3 font-semibold text-accent-cyan">Save card</button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => {
          const tone = TONE[c.cat] ?? "#00F5FF";
          const isEdit = editing === c.id;
          return (
            <article key={c.id} className="neo overflow-hidden flex flex-col" style={{ borderTop: `3px solid ${tone}` }}>
              {c.img && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src(c.img)} alt="" className="w-full h-40 object-cover" />
              )}
              <div className="p-4 space-y-3 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-wider" style={{ color: tone }}>{c.cat}</span>
                  <button aria-label={c.star ? "Remove star" : "Star this"} aria-pressed={!!c.star} onClick={() => store.put("cards", c.id, { ...c, star: !c.star })} className="text-xl leading-none min-w-8 min-h-8" style={{ color: c.star ? "#F59E0B" : "#666" }}>{c.star ? "★" : "☆"}</button>
                </div>
                {isEdit ? (
                  <>
                    <input value={c.title} onChange={(e) => store.put("cards", c.id, { ...c, title: e.target.value })} aria-label="Title" className={inputCls} />
                    <textarea value={c.note} onChange={(e) => store.put("cards", c.id, { ...c, note: e.target.value })} rows={4} aria-label="Note" className={inputCls} />
                    <select value={c.cat} onChange={(e) => store.put("cards", c.id, { ...c, cat: e.target.value })} aria-label="Category" className={inputCls}>{CATS.map((x) => <option key={x}>{x}</option>)}</select>
                    <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => attach(e.target.files?.[0], c)} />
                    <button onClick={() => fileRef.current?.click()} disabled={busy} className="neo-pill px-4 py-2 text-sm">{busy ? "Adding..." : c.img ? "Change picture" : "Add a picture"}</button>
                  </>
                ) : (
                  <>
                    <h3 className="font-semibold text-lg leading-snug">{c.title}</h3>
                    {c.note && <p className="text-sm text-foreground-muted leading-relaxed">{c.note}</p>}
                  </>
                )}
                <div className="mt-auto flex items-center gap-2 pt-2 flex-wrap">
                  <select value={c.status} onChange={(e) => store.put("cards", c.id, { ...c, status: e.target.value })} aria-label="Status" className={inputCls + " !w-auto !py-1.5"}>{STATUS.map((x) => <option key={x}>{x}</option>)}</select>
                  <button onClick={() => setEditing(isEdit ? null : c.id)} className="text-sm underline text-foreground-muted min-h-9 px-1">{isEdit ? "Done" : "Edit"}</button>
                  <button onClick={() => { if (confirm === c.id) { store.put("cards", c.id, null); setConfirm(null); } else setConfirm(c.id); }} className="text-sm underline text-accent-magenta min-h-9 px-1 ml-auto">{confirm === c.id ? "Really delete?" : "Delete"}</button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {store.ready && cards.length === 0 && <p className="text-sm text-foreground-muted">Nothing here yet. Add the first card.</p>}
    </div>
  );
}
