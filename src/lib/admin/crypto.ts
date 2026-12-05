// SERVER ONLY. Never import this from a client component.
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

/** AES-256-GCM with a key derived from the admin password using scrypt. */
export interface EncryptedBlob {
  v: 1;
  salt: string;
  iv: string;
  tag: string;
  ct: string;
}

const SCRYPT = { N: 1 << 16, r: 8, p: 1, maxmem: 160 * 1024 * 1024 };

const deriveKey = (password: string, salt: Buffer) => scryptSync(password, salt, 32, SCRYPT);

export function encryptJson(plain: unknown, password: string): EncryptedBlob {
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", deriveKey(password, salt), iv);
  const ct = Buffer.concat([cipher.update(JSON.stringify(plain), "utf8"), cipher.final()]);
  return { v: 1, salt: salt.toString("base64"), iv: iv.toString("base64"), tag: cipher.getAuthTag().toString("base64"), ct: ct.toString("base64") };
}

export function decryptJson<T>(blob: EncryptedBlob, password: string): T {
  const decipher = createDecipheriv("aes-256-gcm", deriveKey(password, Buffer.from(blob.salt, "base64")), Buffer.from(blob.iv, "base64"));
  decipher.setAuthTag(Buffer.from(blob.tag, "base64"));
  const out = Buffer.concat([decipher.update(Buffer.from(blob.ct, "base64")), decipher.final()]);
  return JSON.parse(out.toString("utf8")) as T;
}

/** Constant-time string comparison (compares fixed-length digests). */
export function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

const sessionKey = (password: string) => createHash("sha256").update(`admin-session:${password}`).digest();

/** Signed, expiring session token: "<expiryMs>.<hmac>" */
export function signSession(password: string, ttlMs: number): string {
  const exp = String(Date.now() + ttlMs);
  const sig = createHmac("sha256", sessionKey(password)).update(exp).digest("base64url");
  return `${exp}.${sig}`;
}

export function verifySession(token: string | undefined, password: string): boolean {
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = createHmac("sha256", sessionKey(password)).update(exp).digest("base64url");
  return safeEqual(sig, expected);
}
