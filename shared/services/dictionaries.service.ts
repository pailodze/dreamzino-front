import { baseFetch } from "@/shared/api/base/base-fetch";
import { ICryptoCurrency } from "@/shared/types/interfaces/crypto-currency.interface";

class DictionariesService {
  public async getCryptoCurrencies() {
    return await baseFetch<ICryptoCurrency[]>("dictionary/crypto-currencies");
  }
}

export const dictionariesService = new DictionariesService();
