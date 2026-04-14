import { IBase } from "@/shared/types/interfaces/base.interface";
import { BonusTypeEnum } from "@/shared/types/enums/bonus-type.enum";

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
