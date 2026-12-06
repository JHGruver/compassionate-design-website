// SERVER ONLY.
import fs from "node:fs";
import path from "node:path";
import { decryptJson, type EncryptedBlob } from "./crypto";
import { ADMIN_REALM, ANDCHILL_REALM, realmPassword, type Realm } from "./auth";

export interface AdminAction { id: string; text: string; effort: "S" | "M" | "L"; who: "you" | "claude" | "external" }
export interface ProjectPlan {
  customer: string; offer: string; pricing: string; channel: string;
  costs: string; next30: string[]; metric: string;
}
export interface AdminProject {
  id: string; title: string; rank: number; kind: string;
  evidence: "verified" | "unverified"; sources: string[];
  stage: string; readiness: number | null; readinessNote: string;
  moneyPath: string; firstDollar: "days" | "weeks" | "months" | "unclear";
  finishLine: string; blockers: string[]; actions: AdminAction[]; watchOuts: string[];
  plan?: ProjectPlan;
}
export interface PortfolioPlan {
  thesis: string;
  phases: { name: string; goal: string; items: string[] }[];
  moneyRules: string[];
  openDecisions: string[];
  note: string;
}
export interface AdminData {
  generatedOn: string; headline: string;
  focus: { id: string; why: string }[]; rules: string[]; siteWarnings: string[];
  projects: AdminProject[];
  portfolio?: PortfolioPlan;
}

export interface PartnerPlan {
  title: string; tagline: string; updated: string; status: string;
  sections: { heading: string; body?: string; bullets?: string[] }[];
  phases: { name: string; goal: string; items: string[] }[];
  decisions: string[];
}

function load<T>(r: Realm): T | null {
  const pw = realmPassword(r);
  if (!pw) return null;
  try {
    const file = path.join(process.cwd(), "src/data", r.dataFile);
    return decryptJson<T>(JSON.parse(fs.readFileSync(file, "utf8")) as EncryptedBlob, pw);
  } catch {
    return null;
  }
}
export const loadAdminData = () => load<AdminData>(ADMIN_REALM);
export const loadPartnerPlan = () => load<PartnerPlan>(ANDCHILL_REALM);
