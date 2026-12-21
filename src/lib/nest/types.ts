// Shared (client + server) types. Contains no personal data.
export interface VisionCard { id: string; cat: string; title: string; note: string; status: string; star?: boolean }
export interface GoalStep { id: string; text: string; owner: string }
export interface Goal { id: string; title: string; why: string; steps: GoalStep[] }
export interface Pillar { id: string; name: string; weight: number; monthly: number; vehicle: string; plain: string; points: string[] }
export interface HousingOption {
  id: string; rank: number; name: string; cost: string; savings: string; monthlySave: string;
  walk: string; parking: string; ev: string; score: number; tag: string; detail: string;
}
export interface Decision { id: string; q: string }
export interface NestContent {
  builtOn: string;
  vision: VisionCard[];
  goals: Goal[];
  wealth: {
    summary: string; monthly: number; pillars: Pillar[]; redFlags: string[]; safekeeping: string[];
    kpis: { cat: string; metric: string; target: string }[];
    projections: {
      basis: string;
      tenYear: { name: string; monthly: number; avg: number; strong: number }[];
      milestones: { year: number; contributed: number; balance: number }[];
      notes: string[];
    };
    decisions: Decision[];
  };
  housing: {
    criteria: string; weights: { name: string; pts: number }[];
    baseline: { name: string; monthly: number; note: string };
    options: HousingOption[]; steps: string[]; familyLens: string[]; decisions: Decision[];
    checkFields: { key: "parking" | "wd" | "ev"; label: string }[];
  };
  roadmap: { id: string; month: string; title: string; note: string }[];
  copy: Record<string, string>;
  tripItems: string[];
  infographic: {
    sourceLabel: string;
    flows: { id: string; dest: string; does: string; outcome: string; attention: string; level: number; icon: "trend" | "cycle" | "bar" }[];
    loop: { t: string; d: string }[];
    goldSpot: number;
    goldMath: { label: string; amount: number; kind: "base" | "cut" | "total" }[];
    goldNote: string;
    marks: { year: number; label: string }[];
    guardrailRule: string;
    guardrailShort: string[];
  };
}

/** Collections of per-item records, so two people editing never overwrite each other's items. */
export type Collection = "cards" | "steps" | "checks" | "decisions" | "housing" | "fund" | "roadmap";
export type NestState = Record<Collection, Record<string, unknown>>;
export const COLLECTIONS: Collection[] = ["cards", "steps", "checks", "decisions", "housing", "fund", "roadmap"];
export const emptyState = (): NestState => ({ cards: {}, steps: {}, checks: {}, decisions: {}, housing: {}, fund: {}, roadmap: {} });
