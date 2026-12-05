#!/usr/bin/env node
/**
 * Encrypts admin-private/projects.json (gitignored plaintext) into
 * src/data/admin-data.enc.json (safe to commit, even to a public repo).
 *
 *   ADMIN_PASSWORD=your-long-passphrase node scripts/admin-encrypt.mjs
 *   (or put ADMIN_PASSWORD in .env.local and just run the script)
 *
 * The same password must be set as ADMIN_PASSWORD in your hosting environment.
 * If you change the password, re-run this script and commit the new file.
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
const password = process.env.ADMIN_PASSWORD;
if (!password || password.length < 12) {
  console.error("Set ADMIN_PASSWORD (at least 12 characters) in the environment or .env.local.");
  process.exit(1);
}
const plain = fs.readFileSync(path.join(root, "admin-private/projects.json"), "utf8");
JSON.parse(plain); // validate
const salt = randomBytes(16), iv = randomBytes(12);
const key = scryptSync(password, salt, 32, { N: 1 << 16, r: 8, p: 1, maxmem: 160 * 1024 * 1024 });
const c = createCipheriv("aes-256-gcm", key, iv);
const ct = Buffer.concat([c.update(plain, "utf8"), c.final()]);
const out = { v: 1, salt: salt.toString("base64"), iv: iv.toString("base64"), tag: c.getAuthTag().toString("base64"), ct: ct.toString("base64") };
fs.writeFileSync(path.join(root, "src/data/admin-data.enc.json"), JSON.stringify(out) + "\n");
console.log("Wrote src/data/admin-data.enc.json (", out.ct.length, "bytes of ciphertext )");
