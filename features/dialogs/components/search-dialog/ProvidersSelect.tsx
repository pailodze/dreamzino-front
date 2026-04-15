import useSWR from "swr";
import { baseFetch } from "@/lib/base-fetch";
import { IProvider } from "@/types/provider";
import useSearchStore from "@/features/search/stores";
import MultiSelect from "@/components/ui/multi-select/MultiSelect";
import { useMemo } from "react";

const ProvidersSelect = () => {
  const { data: providers } = useSWR("game-providers", baseFetch<IProvider[]>);
  const { setSelectedProviderIds, selectedProviderIds } = useSearchStore();

  const items = useMemo(
    () =>
      providers?.data?.map((provider) => ({
        value: String(provider.id),
        label: provider.name,
      })),
    [providers?.data],
  );

  return (
    <MultiSelect
      itemsPlaceholderDisplayment={"numeric"}
      title={"Providers"}
      selectionMode={"multiple"}
      value={selectedProviderIds}
      items={items ?? []}
      onChange={setSelectedProviderIds}
    />
  );
};

export default ProvidersSelect;
