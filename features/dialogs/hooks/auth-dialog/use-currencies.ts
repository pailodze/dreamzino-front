import useSWR from "swr";
import { dictionariesService } from "@/lib/services/dictionaries";

export const useCurrencies = () => {
    const { data, isLoading, error } = useSWR("dictionary/crypto-currencies", async () => {
        const res = await dictionariesService.getCryptoCurrencies();
        return res.ok ? res.data ?? [] : [];
    }, { revalidateOnFocus: false });

    return { currencies: data ?? [], isLoading, error };
};
