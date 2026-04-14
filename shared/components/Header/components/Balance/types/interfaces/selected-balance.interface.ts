import { CryptoNamesEnum } from "@/shared/types/enums/crypto-names.enum";

export interface ISelectedBalance {
  name: CryptoNamesEnum;
  amount: number;
  digitsInfo: string;
}
