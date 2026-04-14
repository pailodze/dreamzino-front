import type { MutableRefObject, CSSProperties } from "react";

export type IconType = "wheel" | "kyc" | "email" | "phone" | "telegram" | "deposit" | "crown" | "wallet" | "play" | "refer" | "trophy";
export type BonusStateType = "none" | "pending" | "active";
export type WheelPhase = "spin" | "celebrating" | "result";

export interface Level {
  id: number;
  name: string;
  icon: IconType;
  r: number;
  g: number;
  b: number;
  accent: string;
  reward: string;
  rewardShort: string;
  task: string;
  unlocked: boolean;
  complete: boolean;
  completing: boolean;
  bonusState: BonusStateType;
  lockedButCompleted: boolean;
  pending: boolean;
  kycStatus?: "PENDING" | "REJECTED" | null;
}

export interface Prize {
  label: string;
  color: string;
  bg1: string;
  bg2: string;
  jackpot?: boolean;
}

export interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  sz: number;
  col: string;
  life: number;
  d: number;
  t: "c" | "coin" | "s";
  rot?: number;
  rs?: number;
  sh?: "r" | "o";
  wb?: number;
  ws?: number;
}

export interface Star {
  x: number;
  y: number;
  r: number;
  a: number;
  p: number;
  s: number;
}

export interface DustParticle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  p: number;
  col: Level;
}

export interface AnimColor {
  r: number;
  g: number;
  b: number;
  alpha: number;
}

export interface NodePosition {
  x: number;
  y: number;
  id?: number;
}

export interface RewardPop {
  text: string;
  x: number;
  y: number;
}

export interface Bonuses {
  depositBonus: string | null;
  freeSpins: number;
  cashback: string | null;
  telegramBonus: string | null;
  megaSpinPrize: string | null;
  referralBonus: string | null;
  reloadBonus: string | null;
}

export interface Dimensions {
  w: number;
  h: number;
}

export interface JourneyRewardRow {
  step: number;
  name: string;
  reward: string;
  color: string;
  unlocked: boolean;
}

export interface BonusDisplay {
  label: string;
  value: string;
  color: string;
  rgb: string;
}

export interface NavItem {
  icon: string;
  label: string;
  active?: boolean;
}

export interface CharacterPlaceholderProps {
  size?: number;
  style?: CSSProperties;
}

export interface WheelOfFortuneProps {
  onClose: () => void;
  onWin: (prize: Prize & { registerBonus: boolean }) => void;
  prizes?: Prize[];
  title?: string;
  countdownStr?: string;
  stageNumber?: number;
  isMegaWheel?: boolean;
  journeySteps?: { name: string; reward: string }[];
  conditionsText?: string;
}

export interface SceneCanvasProps {
  scrollElRef: MutableRefObject<HTMLDivElement | null>;
  width: number;
  height: number;
  onNodePositions: (pos: NodePosition[]) => void;
  levels: Level[];
  islandElsRef: MutableRefObject<(HTMLDivElement | null)[]>;
  completingId: number | null;
  completingStartRef: MutableRefObject<number | null>;
  allComplete: boolean;
  islandMap?: Record<number, string>;
  backgroundGradient?: string[];
}

export interface SceneState {
  stars: Star[] | null;
  dust: DustParticle[] | null;
  t: number;
  imgReady: boolean;
}

export interface StageCompleteModalProps {
  levelId: number;
  levels: Level[];
  freespinGameSlug?: string | null;
  freespinsUsed?: boolean;
  onClose: () => void;
}
