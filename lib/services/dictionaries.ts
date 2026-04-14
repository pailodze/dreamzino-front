import { baseFetch } from "@/lib/base-fetch";
import { ICryptoCurrency } from "@/types/crypto-currency";

class DictionariesService {
  public async getCryptoCurrencies() {
    return await baseFetch<ICryptoCurrency[]>("dictionary/crypto-currencies");
  }
}

export const dictionariesService = new DictionariesService();
