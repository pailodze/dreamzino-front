import { IBonus } from "@/types/bonus";

export interface IUserBonus {
  depositBonuses: {
    enabled: boolean;
    canToggle: boolean;
    bonuses: IBonus[];
  };
  otherBonuses: IBonus[];
}
