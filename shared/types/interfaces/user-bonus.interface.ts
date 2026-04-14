import { IBonus } from "@/shared/types/interfaces/bonus.interface";

export interface IUserBonus {
  depositBonuses: {
    enabled: boolean;
    canToggle: boolean;
    bonuses: IBonus[];
  };
  otherBonuses: IBonus[];
}
