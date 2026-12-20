#!/usr/bin/env node
/**
 * Encrypts nest-private/content.json (gitignored plaintext) into src/data/nest.enc.json (safe to commit).
 * Needs NEST_PASSWORD (12+ chars) in .env.local or the environment. The same value must be set in hosting.
 * If you change the password, re-run this and commit the new file.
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
const password = process.env.NEST_PASSWORD;
if (!password || password.length < 12) { console.error("Set NEST_PASSWORD (12+ characters) in .env.local or the environment."); process.exit(1); }
const plain = fs.readFileSync(path.join(root, "nest-private/content.json"), "utf8");
JSON.stringify(JSON.parse(plain)); // validate
const salt = randomBytes(16), iv = randomBytes(12);
const key = scryptSync(password, salt, 32, { N: 1 << 16, r: 8, p: 1, maxmem: 160 * 1024 * 1024 });
const c = createCipheriv("aes-256-gcm", key, iv);
const ct = Buffer.concat([c.update(JSON.stringify(JSON.parse(plain)), "utf8"), c.final()]);
fs.writeFileSync(path.join(root, "src/data/nest.enc.json"), JSON.stringify({ v: 1, salt: salt.toString("base64"), iv: iv.toString("base64"), tag: c.getAuthTag().toString("base64"), ct: ct.toString("base64") }) + "\n");
console.log("Wrote src/data/nest.enc.json");
