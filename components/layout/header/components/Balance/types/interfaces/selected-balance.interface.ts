import { CryptoNamesEnum } from "@/types/enums/crypto-names";

export interface ISelectedBalance {
  name: CryptoNamesEnum;
  amount: number;
  digitsInfo: string;
}
