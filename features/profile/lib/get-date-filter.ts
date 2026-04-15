import { getTranslations } from "next-intl/server";

export const getDateFilter = async () => {
  const t = await getTranslations();
  return {
    label: t('transactions.time'),
    selectItems: [
      {
        label: t('transactions.past24Hours'),
        value: "1",
      },
      {
        label: t('transactions.past7Days'),
        value: "7",
      },
      {
        label: t('transactions.past14Days'),
        value: "14",
      },
      {
        label: t('transactions.past30Days'),
        value: "30",
      },
    ],
    queryParamName: "days",
  };
};
