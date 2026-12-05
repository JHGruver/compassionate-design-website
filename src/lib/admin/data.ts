// SERVER ONLY.
import fs from "node:fs";
import path from "node:path";
import { decryptJson, type EncryptedBlob } from "./crypto";
import { adminPassword } from "./auth";

export interface AdminAction { id: string; text: string; effort: "S" | "M" | "L"; who: "you" | "claude" | "external" }
export interface AdminProject {
  id: string; title: string; rank: number; kind: string;
  evidence: "verified" | "unverified"; sources: string[];
  stage: string; readiness: number | null; readinessNote: string;
  moneyPath: string; firstDollar: "days" | "weeks" | "months" | "unclear";
  finishLine: string; blockers: string[]; actions: AdminAction[]; watchOuts: string[];
}
export interface AdminData {
  generatedOn: string; headline: string;
  focus: { id: string; why: string }[]; rules: string[]; siteWarnings: string[];
  projects: AdminProject[];
}

export function loadAdminData(): AdminData | null {
  const pw = adminPassword();
  if (!pw) return null;
  try {
    const file = path.join(process.cwd(), "src/data/admin-data.enc.json");
    const blob = JSON.parse(fs.readFileSync(file, "utf8")) as EncryptedBlob;
    return decryptJson<AdminData>(blob, pw);
  } catch {
    return null;
  }
}
