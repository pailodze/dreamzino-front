import { TransactionTypeEnum } from "@/shared/types/enums/transaction-type.enum";
import { TransactionStatusEnum } from "@/shared/types/enums/transaction-status.enum";
import { getCryptoCurrencySelectItems } from "@/app/[locale]/(main)/profile/utils/get-crypto-currency-select-items";
import { getDateFilter } from "@/app/[locale]/(main)/profile/utils/get-date-filter";
import { getTranslations } from "next-intl/server";

export const getTransactionFilterItems = async () => {
  const t = await getTranslations();
  return [
    {
      label: t('transactions.type'),
      selectItems: [
        {
          value: "",
          label: t('common.all'),
        },
        {
          value: TransactionTypeEnum.Deposit,
          label: t('transactions.deposit'),
        },
        {
          value: TransactionTypeEnum.Withdrawal,
          label: t('transactions.withdrawal'),
        },
        {
          value: TransactionTypeEnum.Bonus,
          label: t('transactions.bonus'),
        },
      ],
      queryParamName: "transactionType",
    },
    {
      label: t('transactions.asset'),
      selectItems: await getCryptoCurrencySelectItems('id'),
      queryParamName: "cryptoCurrencyId",
    },
    await getDateFilter(),
    {
      label: t('transactions.status'),
      queryParamName: "transactionStatus",
      selectItems: [
        {
          value: "",
          label: t('common.all'),
        },
        {
          value: TransactionStatusEnum.Pending,
          label: t('transactions.pending'),
        },
        {
          label: t('transactions.processing'),
          value: TransactionStatusEnum.Processing,
        },
        {
          label: t('transactions.confirmed'),
          value: TransactionStatusEnum.Confirmed,
        },
        {
          label: t('transactions.declined'),
          value: TransactionStatusEnum.Declined,
        },
        {
          label: t('transactions.rejected'),
          value: TransactionStatusEnum.Rejected,
        },
        {
          label: t('transactions.cancelled'),
          value: TransactionStatusEnum.Cancelled,
        },
      ],
    },
  ];
};
