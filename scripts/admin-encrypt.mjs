#!/usr/bin/env node
/**
 * Encrypts the gitignored plaintext in admin-private/ into files that are safe to commit,
 * even to a public repo. Each area has its OWN password:
 *
 *   admin-private/projects.json        -> src/data/admin-data.enc.json     (ADMIN_PASSWORD)
 *   admin-private/andchill-plan.json   -> src/data/andchill-data.enc.json  (ANDCHILL_PASSWORD)
 *
 *   node scripts/admin-encrypt.mjs            # both
 *   node scripts/admin-encrypt.mjs admin      # only the owner area
 *   node scripts/admin-encrypt.mjs andchill   # only the partner area
 *
 * Passwords come from .env.local (or the environment). The same values must be set in your hosting
 * environment. If you change a password, re-run this script and commit the new file.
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
const TARGETS = {
  admin: { env: "ADMIN_PASSWORD", src: "admin-private/projects.json", out: "src/data/admin-data.enc.json" },
  andchill: { env: "ANDCHILL_PASSWORD", src: "admin-private/andchill-plan.json", out: "src/data/andchill-data.enc.json" },
};
const which = process.argv[2];
const names = which ? [which] : Object.keys(TARGETS);
if (names.some((n) => !TARGETS[n])) { console.error("Unknown target. Use: admin | andchill"); process.exit(1); }
if (!which && process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD === process.env.ANDCHILL_PASSWORD) {
  console.error("ADMIN_PASSWORD and ANDCHILL_PASSWORD must be different."); process.exit(1);
}
for (const n of names) {
  const t = TARGETS[n];
  const password = process.env[t.env];
  if (!password || password.length < 12) { console.error(`Set ${t.env} (at least 12 characters) in .env.local or the environment.`); process.exit(1); }
  const plain = fs.readFileSync(path.join(root, t.src), "utf8");
  JSON.parse(plain); // validate
  const salt = randomBytes(16), iv = randomBytes(12);
  const key = scryptSync(password, salt, 32, { N: 1 << 16, r: 8, p: 1, maxmem: 160 * 1024 * 1024 });
  const c = createCipheriv("aes-256-gcm", key, iv);
  const ct = Buffer.concat([c.update(plain, "utf8"), c.final()]);
  const out = { v: 1, salt: salt.toString("base64"), iv: iv.toString("base64"), tag: c.getAuthTag().toString("base64"), ct: ct.toString("base64") };
  fs.writeFileSync(path.join(root, t.out), JSON.stringify(out) + "\n");
  console.log(`Wrote ${t.out}`);
}
