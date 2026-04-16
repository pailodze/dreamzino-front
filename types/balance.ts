import { ICryptoNetworks } from "@/types/crypto-networks";
import { CryptoNamesEnum } from "@/types/enums/crypto-names";

export interface IBalance {
  balance: number;
  cryptoNetworks: ICryptoNetworks[];
  name: CryptoNamesEnum;
  shortName: string;
  hide: boolean;
  digitsInfo: string;
}
