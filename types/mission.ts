export { MissionStatusEnum } from "./enums/mission-status";
export { MissionCategoryEnum } from "./enums/mission-category";
export type MissionStatus = `${import("./enums/mission-status").MissionStatusEnum}`;
export type MissionCategory = `${import("./enums/mission-category").MissionCategoryEnum}`;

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
