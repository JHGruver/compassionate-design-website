#!/usr/bin/env node
/**
 * Builds the private &chill bundle (single-file prototype + business plan HTML) from the
 * gitignored andchill-private/ folder, encrypts it, and writes src/data/andchill.enc.json
 * (ciphertext only, safe to commit to a public repo).
 *
 *   ANDCHILL_PASSWORD=long-passphrase node scripts/andchill-encrypt.mjs
 *   (or put ANDCHILL_PASSWORD in .env.local)
 *
 * The same password must be set as ANDCHILL_PASSWORD in the hosting environment, together with
 * ANDCHILL_USER. If you change the password, re-run this script and commit the new file.
 */
import fs from "node:fs";
import path from "node:path";
import { createCipheriv, randomBytes, scryptSync } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envFile = path.join(root, ".env.local");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const password = process.env.ANDCHILL_PASSWORD;
if (!password || password.length < 12) {
  console.error("Set ANDCHILL_PASSWORD (at least 12 characters) in the environment or .env.local.");
  process.exit(1);
}

const src = path.join(root, "andchill-private");
const proto = path.join(src, "prototype");

// ---- prototype -> one self-contained HTML file
let html = fs.readFileSync(path.join(proto, "index.html"), "utf8");
const read = (rel) => (fs.existsSync(path.join(proto, rel)) ? fs.readFileSync(path.join(proto, rel), "utf8") : null);
const safe = (s) => s.replace(/<\/(script|style)/gi, "<\\/$1");
html = html.replace(/<link rel="stylesheet" href="(css\/[^"]+)">/g, (m, rel) => {
  const c = read(rel);
  return c === null ? "" : `<style>${safe(c)}</style>`;
});
const missing = [];
html = html.replace(/<script src="(js\/[^"]+)"><\/script>/g, (m, rel) => {
  const c = read(rel);
  if (c === null) { missing.push(rel); return ""; }
  return `<script>${safe(c)}</script>`;
});
// images: rewrite relative img/ paths to the authenticated image route and bundle the files
html = html.replace(/(["'(])img\//g, "$1/andchill/img/");
const imgDir = path.join(proto, "img");
const MIME = { svg: "image/svg+xml", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };
const images = {};
if (fs.existsSync(imgDir)) {
  for (const f of fs.readdirSync(imgDir)) {
    const ext = f.split(".").pop().toLowerCase();
    if (MIME[ext]) images[f] = { type: MIME[ext], b64: fs.readFileSync(path.join(imgDir, f)).toString("base64") };
  }
}
const banner = `<div style="position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#111;color:#fff;font:13px system-ui;padding:6px 12px;text-align:center;opacity:.92">&amp;chill clickable prototype &middot; demo data only &middot; sign-in accepts any email and password &middot; <a href="/andchill" style="color:#9cf">back to portal</a></div>`;
html = html.replace("</body>", `${banner}</body>`);

// ---- plan markdown -> HTML (headings, paragraphs, bullets, bold only)
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const out = []; let inList = false;
for (const raw of fs.readFileSync(path.join(src, "plan.md"), "utf8").split("\n")) {
  const line = raw.trimEnd();
  const li = line.match(/^- (.*)/);
  if (li) { if (!inList) { out.push("<ul>"); inList = true; } out.push(`<li>${inline(li[1])}</li>`); continue; }
  if (inList) { out.push("</ul>"); inList = false; }
  if (!line) continue;
  const h = line.match(/^(#{1,3}) (.*)/);
  out.push(h ? `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>` : `<p>${inline(line)}</p>`);
}
if (inList) out.push("</ul>");
const planHtml = out.join("\n");

const plain = JSON.stringify({ builtOn: new Date().toISOString().slice(0, 10), prototypeHtml: html, planHtml, images });
const salt = randomBytes(16), iv = randomBytes(12);
const key = scryptSync(password, salt, 32, { N: 1 << 16, r: 8, p: 1, maxmem: 160 * 1024 * 1024 });
const c = createCipheriv("aes-256-gcm", key, iv);
const ct = Buffer.concat([c.update(plain, "utf8"), c.final()]);
const blob = { v: 1, salt: salt.toString("base64"), iv: iv.toString("base64"), tag: c.getAuthTag().toString("base64"), ct: ct.toString("base64") };
fs.writeFileSync(path.join(root, "src/data/andchill.enc.json"), JSON.stringify(blob) + "\n");
console.log(`Wrote src/data/andchill.enc.json (${blob.ct.length} chars of ciphertext, ${Object.keys(images).length} images).`);
if (missing.length) console.log("Note: prototype references scripts that do not exist and were skipped:", missing.join(", "));
