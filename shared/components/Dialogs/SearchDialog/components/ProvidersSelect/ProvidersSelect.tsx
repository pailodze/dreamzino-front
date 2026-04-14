import useSWR from "swr";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { IProvider } from "@/shared/types/interfaces/provider.interface";
import useSearchStore from "@/shared/stores/search.store";
import MultiSelect from "@/shared/components/MultiSelect/MultiSelect";
import { useMemo } from "react";

const ProvidersSelect = () => {
  const { data: providers } = useSWR("game-providers", baseFetch<IProvider[]>);
  const { setSelectedProviderIds, selectedProviderIds } = useSearchStore();

  const items = useMemo(
    () =>
      providers?.data.map((provider) => ({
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
