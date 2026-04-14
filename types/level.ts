import { IFile } from "@/types/file";

export interface ILevel {
  number: number;
  name: string;
  rakebackPercentage: number;
  image: IFile;
  requiredWager: number;
  freespinRewardCount: number;
  unlocked: boolean;
  unlockedBenefits: string[];
  lockedBenefits: string[];
  myLevel: boolean;
  reward: {
    name: string;
  }
}
