import useSWR from "swr";
import { dictionariesService } from "@/shared/services/dictionaries.service";
import { toKebabCase } from "@/shared/helpers/to-kebab-case.helper";

export interface CryptoIcon {
  name: string;
  shortName: string;
  iconSrc: string;
}

const fetcher = async (): Promise<CryptoIcon[]> => {
  const response = await dictionariesService.getCryptoCurrencies();
  return response.data.map((crypto) => ({
    name: crypto.name,
    shortName: crypto.shortName,
    iconSrc: `/icons/crypto/${toKebabCase(crypto.name)}.svg`,
  }));
};

export const useCryptoCurrencies = (limit?: number) => {
  const { data, error, isLoading } = useSWR<CryptoIcon[]>(
    "dictionary/crypto-currencies",
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      dedupingInterval: 60000,
    }
  );

  const cryptoIcons = limit && data ? data.slice(0, limit) : data;

  return {
    cryptoIcons: cryptoIcons ?? [],
    isLoading,
    error,
  };
};
