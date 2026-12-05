#!/usr/bin/env node
/**
 * Generates concept art for the Labs / product detail pages with the OpenAI
 * Images API, then records the results in src/data/generated-images.json,
 * which src/data/products.ts merges into each project automatically.
 *
 * Setup:   add  OPENAI_API_KEY=sk-...  to  .env.local  (gitignored) or your shell.
 * Run:     node scripts/generate-images.mjs                 # every project, skips existing
 *          node scripts/generate-images.mjs --only ditchy   # one project (comma list ok)
 *          node scripts/generate-images.mjs --force         # regenerate existing
 *          node scripts/generate-images.mjs --dry           # print prompts, no API calls
 *          node scripts/generate-images.mjs --quality high  # low | medium (default) | high
 *
 * Only project titles, taglines and public descriptions are sent as prompts.
 * Nothing personal is included. The key is never printed or written to disk.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => (args.includes(`--${n}`) ? args[args.indexOf(`--${n}`) + 1] : d);

// --- Load the key from .env.local if it is not already in the environment
function loadEnvLocal() {
  const f = path.join(root, ".env.local");
  if (!fs.existsSync(f)) return;
  for (const line of fs.readFileSync(f, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
loadEnvLocal();

const dry = flag("dry");
const key = process.env.OPENAI_API_KEY;
if (!key && !dry) {
  console.error("OPENAI_API_KEY is not set. Add it to .env.local (see the header of this file).");
  process.exit(1);
}

const MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1";
const QUALITY = opt("quality", "medium");
const only = opt("only", "")?.split(",").filter(Boolean);
const force = flag("force");

// --- Read project data straight from products.ts (no build step needed)
const src = fs.readFileSync(path.join(root, "src/data/products.ts"), "utf8");
const blocks = [...src.matchAll(/\{\s*\n\s*id: "([^"]+)",\s*\n\s*title: "((?:[^"\\]|\\.)*)",\s*\n\s*tagline: "((?:[^"\\]|\\.)*)",\s*\n\s*description:\s*\n?\s*"((?:[^"\\]|\\.)*)"[\s\S]*?color: "(#[0-9A-Fa-f]{6})"/g)];
const projects = blocks.map((m) => ({
  id: m[1], title: m[2], tagline: m[3], description: m[4], color: m[5],
}));

const SHOTS = [
  { key: "hero", suffix: "A wide cinematic hero banner, dramatic lighting, strong focal subject, room for a title overlay on the left." },
  { key: "scene", suffix: "A second, different scene from inside this world that shows its atmosphere and detail." },
];

const BASE_STYLE =
  "Polished, high-end digital illustration. Moody, soft studio lighting, subtle depth of field, rich but restrained color. " +
  "No text, no letters, no logos, no watermarks, no UI chrome.";

const outDir = path.join(root, "public/images/generated");
fs.mkdirSync(outDir, { recursive: true });
const manifestPath = path.join(root, "src/data/generated-images.json");
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};

async function generate(prompt) {
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: MODEL, prompt, size: "1536x1024", quality: QUALITY, n: 1,
      output_format: "jpeg", output_compression: 85,
    }),
  });
  if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 300)}`);
  const json = await res.json();
  return Buffer.from(json.data[0].b64_json, "base64");
}

let made = 0, skipped = 0, failed = 0;
for (const p of projects) {
  if (only?.length && !only.includes(p.id)) continue;
  for (const shot of SHOTS) {
    const file = `${p.id}-${shot.key}.jpg`;
    const dest = path.join(outDir, file);
    if (fs.existsSync(dest) && !force) { skipped++; (manifest[p.id] ||= {})[shot.key] = `/images/generated/${file}`; continue; }
    const prompt = `Key art for "${p.title}", ${p.tagline}. ${p.description} Dominant accent color ${p.color}. ${shot.suffix} ${BASE_STYLE}`;
    if (dry) { console.log(`\n[${p.id}/${shot.key}]\n${prompt}`); continue; }
    try {
      process.stdout.write(`Generating ${file} ... `);
      fs.writeFileSync(dest, await generate(prompt));
      (manifest[p.id] ||= {})[shot.key] = `/images/generated/${file}`;
      fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
      made++; console.log("done");
    } catch (e) { failed++; console.log(`FAILED (${e.message})`); }
  }
}
if (!dry) fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n${made} generated, ${skipped} already existed, ${failed} failed.`);
