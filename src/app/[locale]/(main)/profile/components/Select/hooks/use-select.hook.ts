"use client";

import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { SelectItemProps } from "@heroui/select";
import { ISelectItem } from "@/app/[locale]/(main)/profile/types/interfaces/select-item.interface";
import { Dispatch, SetStateAction } from "react";

export const useSelect = (
  queryParamName: string,
  shouldReflectChangesInQueryParams = true,
  setFilters?: Dispatch<SetStateAction<Record<string, string>>>,
  filters?: Record<string, string>,
) => {
  const params = useSearchParams();
  const pathName = usePathname();
  const router = useRouter();
  const value =
    filters && typeof shouldReflectChangesInQueryParams !== 'undefined'
      ? filters[queryParamName]
      : params.get(queryParamName);

  const onValueChange = (value: string) => {
    if (shouldReflectChangesInQueryParams) {
      const currentParams = new URLSearchParams(params);

      currentParams.delete("size");

      if (value) {
        currentParams.delete(queryParamName);
        currentParams.append(queryParamName, value);
      } else {
        currentParams.delete(queryParamName);
      }

      router.replace(`/${pathName}?${currentParams.toString()}`);
    } else if (!shouldReflectChangesInQueryParams && setFilters) {
      setFilters((prevState) => ({
        ...prevState,
        [queryParamName]: value,
      }));
    }
  };

  const getSelectedItem = (
    selectedItem: SelectItemProps,
    selectItems: ISelectItem[],
  ) => {
    const returnable = selectItems.find(
      (item) => String(item.value) === String(selectedItem.key),
    );

    if (!returnable) {
    }

    return returnable;
  };

  return { value, onValueChange, getSelectedItem };
};
