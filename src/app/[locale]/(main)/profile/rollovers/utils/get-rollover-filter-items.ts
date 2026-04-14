import { getTranslations } from "next-intl/server";
import { getCryptoCurrencySelectItems } from "@/app/[locale]/(main)/profile/utils/get-crypto-currency-select-items";
import { getDateFilter } from "@/app/[locale]/(main)/profile/utils/get-date-filter";
import { IFilterItem } from "@/app/[locale]/(main)/profile/types/interfaces/filter-item.interface";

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
