"use client";

import Image from "next/image";
import { FC } from "react";
import { IFilterItem } from "@/app/[locale]/(main)/profile/types/interfaces/filter-item.interface";
import { ITransaction } from "@/shared/types/interfaces/transaction.interface";
import { toKebabCase } from "@/shared/helpers/to-kebab-case.helper";
import { formatCurrency } from "@/shared/helpers/format-currency";
import clsx from "clsx";
import { TransactionStatusEnum } from "@/shared/types/enums/transaction-status.enum";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import DataTable from "../DataTable/DataTable";
import { mapTransactionStatus } from "@/shared/helpers/map-transaction-status";
import { mapTransactionType } from "@/shared/helpers/map-transaction-type";
import { useTranslations } from "next-intl";

dayjs.extend(relativeTime);

interface TransactionsProps {
  transactions: ITransaction[];
  filterItems: IFilterItem[];
}

const Transactions: FC<TransactionsProps> = ({ transactions, filterItems }) => {
  const t = useTranslations();

  const renderMobileCard = (transaction: ITransaction) => (
    <div className="flex items-center justify-between rounded-[8px] bg-elevation-dark p-3 pr-4">
      <div className="flex items-center gap-2">
        <Image
          src={`/icons/crypto/${toKebabCase(transaction.cryptoCurrency.name)}.svg`}
          alt={transaction.cryptoCurrency.name}
          width={40}
          height={40}
          className="rounded-full"
        />
        <div className="flex flex-col gap-1">
          <span className="font-gilroy font-medium text-[14px] leading-[16px] text-white">
            {transaction.cryptoCurrency.shortName}
          </span>
          <span className="text-[12px] leading-[18px] font-gilroy font-medium text-[#FFFFFFB2]">
            {transaction.transactionType} - {dayjs(transaction.createdAt).fromNow()}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1 items-end">
        <div className="flex items-center gap-1">
          <span className="text-white font-gilroy font-medium text-[14px] leading-[16px]">
            {transaction.amount}
          </span>
          <span className="font-gilroy font-medium text-[12px] leading-[18px] text-[##ffffffb3]">
            ~ {formatCurrency(transaction.usdEquivalent)}
          </span>
        </div>
        <div
          className={clsx(
            "rounded-[4px] py-1 px-2 font-gilroy font-medium text-[12px] leading-[16px] flex items-center gap-1 w-fit",
            {
              "bg-greens/10 text-greens": transaction.transactionStatus === TransactionStatusEnum.Confirmed,
              "bg-primary/10 text-primary": transaction.transactionStatus === TransactionStatusEnum.Pending,
              "bg-[#f85f5d1a] text-[#F85F5D]": transaction.transactionStatus === TransactionStatusEnum.Declined,
            }
          )}
        >
          <div
            className={clsx("w-[8px] h-[8px] rounded-full", {
              "bg-greens": transaction.transactionStatus === TransactionStatusEnum.Confirmed,
              "bg-primary": transaction.transactionStatus === TransactionStatusEnum.Pending,
              "bg-[#F85F5D]": transaction.transactionStatus === TransactionStatusEnum.Declined,
            })}
          ></div>
          <span>{mapTransactionStatus(transaction.transactionStatus)}</span>
        </div>
      </div>
    </div>
  );

  const renderDesktopRow = (transaction: ITransaction) => {
    const mappedType = mapTransactionType(transaction.transactionType);
    const cryptoShort = transaction.cryptoCurrency.shortName?.toUpperCase() ?? "";
    const iconSrc = `/icons/crypto/${toKebabCase(transaction.cryptoCurrency.name)}.svg`;

    return (
      <div className="grid grid-cols-5 bg-elevation-dark items-center py-5 pl-6 pr-3 rounded-[12px]">
        <div className="flex items-center gap-2.5">
          <Image
            src={iconSrc}
            alt={`${cryptoShort || "Crypto"} icon`}
            width={24}
            height={24}
            className="w-6 h-6 object-contain rounded-full"
          />
          <span className="font-gilroy font-semibold text-[14px] leading-[24px] text-white">
            {transaction.cryptoCurrency.name}
          </span>
        </div>

        <div className="font-gilroy font-semibold text-[14px] leading-[24px] text-white">{mappedType}</div>

        <div
          className={clsx(
            "rounded-[4px] py-1 px-2  font-gilroy font-medium text-[12px] leading-[16px] flex items-center gap-1 w-fit",
            {
              "bg-greens/10 text-greens": transaction.transactionStatus === TransactionStatusEnum.Confirmed,
              "bg-primary/10 text-primary": transaction.transactionStatus === TransactionStatusEnum.Pending,
              "bg-[#f85f5d1a] text-[#F85F5D]": transaction.transactionStatus === TransactionStatusEnum.Declined,
            }
          )}
        >
          <div
            className={clsx("w-[8px] h-[8px] rounded-full", {
              "bg-greens": transaction.transactionStatus === TransactionStatusEnum.Confirmed,
              "bg-primary": transaction.transactionStatus === TransactionStatusEnum.Pending,
              "bg-[#F85F5D]": transaction.transactionStatus === TransactionStatusEnum.Declined,
            })}
          ></div>
          <span>{mapTransactionStatus(transaction.transactionStatus)}</span>
        </div>

        <div className="font-gilroy font-medium flex items-center gap-1">
          <span className="text-white text-[14px] leading-[16px]">{transaction.amount}</span>
          <span className="text-[12px] leading-[18px] text-[#FFFFFFB2]">~ ${transaction.usdEquivalent?.toFixed(2)}</span>
        </div>

        <div className="font-gilroy font-medium text-[14px] leading-[24px] text-white">
          {dayjs(transaction.createdAt).fromNow()}
        </div>
      </div>
    );
  };

  return (
    <DataTable
      data={transactions}
      filterItems={filterItems}
      title={t('transactions.title')}
      columns={[t('transactions.cryptoCurrency'), t('transactions.type'), t('transactions.status'), t('transactions.amount'), t('transactions.date')]}
      gridColumns="grid-cols-5"
      renderDesktopRow={renderDesktopRow}
      renderMobileCard={renderMobileCard}
      getItemKey={(transaction) => transaction.id}
    />
  );
};

export default Transactions;
