import { IBase } from "@/types/base";
import { BonusStatusEnum } from "@/types/enums/bonus-status";

export interface IActiveBonus extends IBase {
  title: string;
  startDate: string;
  expireDate: string;
  wagerMultiplier: number;
  amount: number;
  amountInUsd: number;
  cryptoCurrencyName: string;
  wageringLeftInUsd: number;
  wagerPercentage: number;
  status: BonusStatusEnum;
}
