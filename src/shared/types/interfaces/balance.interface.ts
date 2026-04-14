import { ICryptoNetworks } from "@/shared/types/interfaces/crypto-networks.interface";
import { CryptoNamesEnum } from "@/shared/types/enums/crypto-names.enum";

export interface IBalance {
  balance: number;
  cryptoNetworks: ICryptoNetworks[];
  name: CryptoNamesEnum;
  shortName: string;
  usdEquivalent: number;
  hide: boolean;
  digitsInfo: string;
}
