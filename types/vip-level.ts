import { IFile } from "@/types/file";

export interface IVipLevel {
  level: {
    number: number;
    name: string;
    image: IFile;
  };
  currentPoints: number;
  nextLevelPoints: number;
  nextLevel?: {
    name: string;
    number: string;
    image: IFile;
  };
  progressPercentageToNextLevel: number;
}
