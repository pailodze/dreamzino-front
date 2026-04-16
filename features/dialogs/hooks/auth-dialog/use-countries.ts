import useSWR from "swr";
import { dictionariesService } from "@/lib/services/dictionaries";

export const useCountries = () => {
    const { data, isLoading, error } = useSWR("dictionary/countries", async () => {
        const res = await dictionariesService.getCountries();
        return res.ok ? res.data ?? [] : [];
    }, { revalidateOnFocus: false });

    return { countries: data ?? [], isLoading, error };
};
