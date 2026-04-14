import { IBase } from "@/shared/types/interfaces/base.interface";
import { BonusStatusEnum } from "@/shared/types/enums/bonus-status.enum";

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
