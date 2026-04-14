import { IBase } from "@/types/base";
import { BonusTypeEnum } from "@/types/enums/bonus-type";

export interface IBonus extends IBase {
  title: string;
  description: string;
  type: BonusTypeEnum;
  isClaimed: boolean;
  percentageReward: number;
  claimableOnDate: string;
  enabled: boolean;
  canToggle: boolean;
  canClaim: boolean;
  data: {
    availableTicketsCount: number;
  } | { t: number };
}
