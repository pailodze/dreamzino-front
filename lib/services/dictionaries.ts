import { baseFetch } from "@/lib/base-fetch";
import { ICryptoCurrency } from "@/types/crypto-currency";
import { ICountry } from "@/types/country";

class DictionariesService {
  public async getCryptoCurrencies() {
    return await baseFetch<ICryptoCurrency[]>("dictionary/crypto-currencies");
  }

  public async getCurrencies() {
    return await baseFetch<ICryptoCurrency[]>("dictionary/currencies");
  }

  public async getCountries() {
    return await baseFetch<ICountry[]>("dictionary/countries");
  }
}

export const dictionariesService = new DictionariesService();
