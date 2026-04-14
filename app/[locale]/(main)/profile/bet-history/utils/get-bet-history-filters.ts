import { getCryptoCurrencySelectItems } from "@/app/[locale]/(main)/profile/utils/get-crypto-currency-select-items";
import { getDateFilter } from "@/app/[locale]/(main)/profile/utils/get-date-filter";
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
