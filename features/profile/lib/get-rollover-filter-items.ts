import { getTranslations } from "next-intl/server";
import { getCryptoCurrencySelectItems } from "@/features/profile/lib/get-crypto-currency-select-items";
import { getDateFilter } from "@/features/profile/lib/get-date-filter";
import { IFilterItem } from "@/features/profile/types/filter-item";

export const getRolloverFilterItems = async (): Promise<IFilterItem[]> => {
  const t = await getTranslations();

  return [
    {
      label: t("common.status"),
      selectItems: [
        { value: "", label: t("common.all") },
        { value: "ACTIVE", label: t("common.active") },
        { value: "SUCCESS", label: t("common.completed") },
        { value: "FORFEITED", label: t("common.forfeited") },
        { value: "CANCELED", label: t("common.canceled") },
        { value: "EXPIRED", label: t("common.expired") },
      ],
      queryParamName: "status",
    },
    {
      label: t("transactions.asset"),
      selectItems: await getCryptoCurrencySelectItems("id"),
      queryParamName: "cryptoCurrencyId",
    },
    await getDateFilter(),
  ];
};
