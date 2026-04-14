import type { Level, Prize, IconType } from "../types/cosmic-casino.types";
import type { IVerificationRewardStep, VerificationEventType } from "@/shared/types/interfaces/verification-reward-step.interface";
import type { IJourney, IJourneyStep } from "@/shared/types/interfaces/journey.interface";

export const CHARACTER_IMG: string | null = null;

/** Fallback levels used before API data arrives (or if API returns empty). Reversed order (highest id first for bottom-to-top rendering). */
export const INITIAL_LEVELS: Level[] = [
  { id: 6, name: "Next Journey", icon: "crown", r: 255, g: 210, b: 50, accent: "#ffd232", reward: "Unlock New World", rewardShort: "NEW WORLD", task: "Complete All Steps", unlocked: false, complete: false, completing: false, bonusState: "none", lockedButCompleted: false, pending: false },
  { id: 5, name: "Mega Spin", icon: "deposit", r: 255, g: 160, b: 40, accent: "#ffa028", reward: "Wheel Ticket $50 - $500", rewardShort: "$50 - $500", task: "Deposit min $50", unlocked: false, complete: false, completing: false, bonusState: "none", lockedButCompleted: false, pending: false },
  { id: 4, name: "Telegram Verify", icon: "telegram", r: 0, g: 180, b: 255, accent: "#00b4ff", reward: "+$20 Bonus", rewardShort: "+$20", task: "Join Telegram", unlocked: false, complete: false, completing: false, bonusState: "none", lockedButCompleted: false, pending: false },
  { id: 3, name: "Identity Verification", icon: "kyc", r: 120, g: 200, b: 255, accent: "#78c8ff", reward: "+50 Free Spins", rewardShort: "+50 FS", task: "Verify Identity", unlocked: false, complete: false, completing: false, bonusState: "none", lockedButCompleted: false, pending: false },
  { id: 2, name: "Phone Verification", icon: "phone", r: 255, g: 50, b: 120, accent: "#ff3278", reward: "100% Cashback", rewardShort: "100% CB", task: "Verify Phone", unlocked: false, complete: false, completing: false, bonusState: "none", lockedButCompleted: false, pending: false },
  { id: 1, name: "Welcome Spin", icon: "wheel", r: 255, g: 210, b: 50, accent: "#ffd232", reward: "UP TO 150% / +50 FS", rewardShort: "UP TO 150% / +50 FS", task: "Spin the Wheel", unlocked: true, complete: false, completing: false, bonusState: "none", lockedButCompleted: false, pending: false },
];

export const WHEEL_PRIZES: Prize[] = [
  { label: "150% DEP\n+50 FS", color: "#ffe8a0", bg1: "#7a3500", bg2: "#c45800", jackpot: true },
  { label: "20 Free\nSpins", color: "#c8e8ff", bg1: "#0a1848", bg2: "#1a3070" },
  { label: "75% DEP\nBonus", color: "#ffc8c8", bg1: "#6a0828", bg2: "#a01040" },
  { label: "10 Free\nSpins", color: "#c8e8ff", bg1: "#0a1848", bg2: "#1a3070" },
];

export const JACKPOT_INDEX: number = 0;

export const MEGA_WHEEL_PRIZES: Prize[] = [
  { label: "$100\nUSDT", color: "#c8e8ff", bg1: "#0a1848", bg2: "#1a3070", jackpot: true },
  { label: "$200\nBonus", color: "#ffc8c8", bg1: "#6a0828", bg2: "#a01040" },
  { label: "$500\nJackpot", color: "#ffe8a0", bg1: "#7a3500", bg2: "#c45800" },
  { label: "$50\nBonus", color: "#d4ffc8", bg1: "#0a4020", bg2: "#1a6838" },
];

export const SIDES: number[] = [0.5, 0.7, 0.3, 0.7, 0.3, 0.7];

/** Generate horizontal positions for any number of islands. First island centered, then alternating right/left. */
export function getSides(count: number): number[] {
  const sides: number[] = [];
  for (let i = 0; i < count; i++) {
    if (i === 0) sides.push(0.5);
    else sides.push(i % 2 === 0 ? 0.3 : 0.7);
  }
  return sides;
}
export const NODE_GAP: number = 170;
export const PAD_TOP: number = 200;

/* ── Island image preloading ── */
const islandImgNames: string[] = ["Islandio", "IS-CYAN", "IS-PURPLE", "IS-GREEN", "IS-RED", "KYC", "SP-1", "SP-2", "SP-3", "SP-4", "SP-5", "SP-6"];

export const islandImages: Record<string, HTMLImageElement> = {};
export let allIslandsReady = false;

if (typeof window !== "undefined") {
  let islandsLoadedCount = 0;
  for (const name of islandImgNames) {
    const img = new Image();
    img.src = `/cosmic-casino/${name}.png`;
    img.onload = () => {
      islandsLoadedCount++;
      if (islandsLoadedCount === islandImgNames.length) allIslandsReady = true;
    };
    islandImages[name] = img;
  }
}

export const EVENT_TYPE_TO_ISLAND_ID: Record<VerificationEventType, number> = {
  REGISTRATION: 1,
  PHONE_VERIFIED: 2,
  KYC_APPROVED: 3,
  TELEGRAM_LINKED: 4,
  FIRST_DEPOSIT: 5,
};

/** Default island image mapping (used as fallback). Overridden by API islandImageKey. */
export const ISLAND_MAP: Record<number, string> = {
  1: "Islandio",
  2: "IS-RED",
  3: "IS-CYAN",
  4: "IS-PURPLE",
  5: "IS-RED",
  6: "IS-CYAN",
};

/** Parse hex color to RGB */
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function truncateRewardShort(rewardName: string): string {
  return rewardName
    .replace(/Free Spins/gi, "FS")
    .replace(/Cashback/gi, "CB")
    .replace(/Bonus/gi, "")
    .replace(/Deposit/gi, "Dep")
    .trim();
}

/** Build Level[] from API steps. Adds the "Next Journey" (final) island. Returns reversed (highest position first). */
export function buildLevelsFromSteps(steps: IVerificationRewardStep[]): Level[] {
  const sorted = [...steps].sort((a, b) => a.position - b.position);

  const levels: Level[] = sorted.map((step, idx) => {
    const id = idx + 1;
    const accent = step.accentColor || "#ffffff";
    const rgb = hexToRgb(accent);
    return {
      id,
      name: step.displayName || step.eventType,
      icon: (step.iconKey || "wheel") as IconType,
      r: rgb.r,
      g: rgb.g,
      b: rgb.b,
      accent,
      reward: step.rewardNameUnauthorized || step.rewardName || "",
      rewardShort: (step.rewardNameUnauthorized || step.rewardName) ? truncateRewardShort(step.rewardNameUnauthorized || step.rewardName || "") : "",
      task: step.taskLabel || "",
      unlocked: id === 1,
      complete: false,
      completing: false,
      bonusState: "none",
      lockedButCompleted: false,
      pending: false,
    };
  });

  // Add final "Next Journey" island
  levels.push({
    id: levels.length + 1,
    name: "Next Journey",
    icon: "crown",
    r: 255, g: 210, b: 50,
    accent: "#ffd232",
    reward: "Unlock New World",
    rewardShort: "NEW WORLD",
    task: "Complete All Steps",
    unlocked: false,
    complete: false,
    completing: false,
    bonusState: "none",
    lockedButCompleted: false,
    pending: false,
  });

  // Reversed (highest id first) for bottom-to-top rendering
  return levels.reverse();
}

/** Build island image map from API steps. Keyed by island id (1-based position index). */
export function buildIslandMapFromSteps(steps: IVerificationRewardStep[]): Record<number, string> {
  const sorted = [...steps].sort((a, b) => a.position - b.position);
  const map: Record<number, string> = {};
  sorted.forEach((step, idx) => {
    map[idx + 1] = step.islandImageKey || ISLAND_MAP[idx + 1] || "Islandio";
  });
  // Final island fallback
  map[sorted.length + 1] = "IS-CYAN";
  return map;
}

/** Build EVENT_TYPE → island id mapping from API steps (1-based position index). */
export function buildEventTypeToIslandId(steps: IVerificationRewardStep[]): Record<VerificationEventType, number> {
  const sorted = [...steps].sort((a, b) => a.position - b.position);
  const map = {} as Record<VerificationEventType, number>;
  sorted.forEach((step, idx) => {
    map[step.eventType] = idx + 1;
  });
  return map;
}

/** Build ACTION_TYPE → island id mapping from API steps. */
export function buildActionTypeToIslandId(steps: IVerificationRewardStep[]): Record<string, number> {
  const sorted = [...steps].sort((a, b) => a.position - b.position);
  const map: Record<string, number> = {};
  sorted.forEach((step, idx) => {
    if (step.actionType) {
      map[step.actionType] = idx + 1;
    }
  });
  return map;
}

/* ── Journey-based builders (new API) ── */

/** Build Level[] from Journey API steps. Appends completion island from visualConfig. Returns reversed (highest position first). */
export function buildLevelsFromJourneySteps(steps: IJourneyStep[], visualConfig?: IJourney["visualConfig"]): Level[] {
  const sorted = [...steps].sort((a, b) => a.position - b.position);

  const levels: Level[] = sorted.map((step, idx) => {
    const id = idx + 1;
    const accent = step.accentColor || "#ffffff";
    const rgb = hexToRgb(accent);
    return {
      id,
      name: step.displayName || step.stepType,
      icon: (step.iconKey || "wheel") as IconType,
      r: rgb.r,
      g: rgb.g,
      b: rgb.b,
      accent,
      reward: step.rewardNameUnauthorized || step.rewardName || "",
      rewardShort: (step.rewardNameUnauthorized || step.rewardName) ? truncateRewardShort(step.rewardNameUnauthorized || step.rewardName || "") : "",
      task: step.taskLabel || "",
      unlocked: false,
      complete: false,
      completing: false,
      bonusState: "none",
      lockedButCompleted: false,
      pending: false,
    };
  });

  // Append completion island from visualConfig (or defaults)
  const ci = visualConfig?.completionIsland;
  const ciAccent = ci?.accentColor || "#ffd232";
  const ciRgb = hexToRgb(ciAccent);
  levels.push({
    id: levels.length + 1,
    name: ci?.name || "Next Journey",
    icon: (ci?.icon || "crown") as IconType,
    r: ciRgb.r, g: ciRgb.g, b: ciRgb.b,
    accent: ciAccent,
    reward: ci?.reward || "Unlock New World",
    rewardShort: ci?.reward ? truncateRewardShort(ci.reward) : "NEW WORLD",
    task: ci?.task || "Complete All Steps",
    unlocked: false,
    complete: false,
    completing: false,
    bonusState: "none",
    lockedButCompleted: false,
    pending: false,
  });

  return levels.reverse();
}

/** Build stepId → island id mapping from Journey steps. */
export function buildStepIdToIslandId(steps: IJourneyStep[]): Record<number, number> {
  const sorted = [...steps].sort((a, b) => a.position - b.position);
  const map: Record<number, number> = {};
  sorted.forEach((step, idx) => {
    map[step.stepId] = idx + 1;
  });
  return map;
}

/** Build island image map from Journey steps. */
export function buildIslandMapFromJourneySteps(steps: IJourneyStep[]): Record<number, string> {
  const sorted = [...steps].sort((a, b) => a.position - b.position);
  const map: Record<number, string> = {};
  sorted.forEach((step, idx) => {
    map[idx + 1] = step.islandImageKey || ISLAND_MAP[idx + 1] || "Islandio";
  });
  return map;
}

/** Build actionType → island id mapping from Journey steps. */
export function buildActionTypeToIslandIdFromJourney(steps: IJourneyStep[]): Record<string, number> {
  const sorted = [...steps].sort((a, b) => a.position - b.position);
  const map: Record<string, number> = {};
  sorted.forEach((step, idx) => {
    if (step.actionType) {
      map[step.actionType] = idx + 1;
    }
  });
  return map;
}
