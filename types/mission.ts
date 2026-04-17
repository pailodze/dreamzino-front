export type MissionStatus = "available" | "locked" | "completed";

export type MissionCategory = "overview" | "available" | "locked" | "completed";

export interface IMission {
  id: string;
  title: string;
  reward: number;
  rewardLabel?: "reward" | "totalReward";
  bgImage: string;
  objectImage: string;
  objectPosition: { x: number; y: number; width: number; height: number };
  status: MissionStatus;
  progress?: number;
  progressCurrent?: number;
  progressTotal?: number;
  completedDate?: string;
}
