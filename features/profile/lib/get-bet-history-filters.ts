import { getCryptoCurrencySelectItems } from "@/features/profile/lib/get-crypto-currency-select-items";
import { getDateFilter } from "@/features/profile/lib/get-date-filter";
import { getTranslations } from "next-intl/server";

export const getBetHistoryFilters = async () => {
  const t = await getTranslations();
  return [
    {
      label: t('transactions.asset'),
      queryParamName: "currencyName",
      selectItems: await getCryptoCurrencySelectItems(),
    },
    await getDateFilter(),
  ];
};
