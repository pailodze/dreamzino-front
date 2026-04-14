import {IColumn} from "@/app/[locale]/(main)/profile/components-account/Table/types/interfaces/column.interface";
import {ITransaction} from "@/shared/types/interfaces/transaction.interface";
import {formatDate} from "@/shared/helpers/format-date";
import React from "react";
import Image from "next/image";
import {toKebabCase} from "@/shared/helpers/to-kebab-case.helper";
import {formatNumber} from "@/shared/helpers/format-number";
import CancelButton from "@/app/[locale]/(main)/profile/transactions/components/CancelButton/CancelButton";
import {TransactionStatusEnum} from "@/shared/types/enums/transaction-status.enum";
import {TransactionTypeEnum} from "@/shared/types/enums/transaction-type.enum";
import TransactionStatus
  from "@/app/[locale]/(main)/profile/transactions/components/TransactionStatus/TransactionStatus";

export const TRANSACTION_TABLE_COLUMNS_CONSTANT: IColumn<ITransaction>[] = [
  {
    key: "id",
    label: "ID",
    align: "start",
  },
  {
    key: "amount",
    label: "AMOUNT",
    align: "start",
    render: (transaction: ITransaction) => {
      const iconName = transaction.cryptoCurrency.name;
      const imageSrc = `/icons/crypto/${toKebabCase(iconName)}.svg`;
      const altText = `${iconName} Image`;
      return (
        <div className="flex items-center justify-start gap-2">
          <Image width={24} height={24} src={imageSrc} alt={altText} />
          {formatNumber(transaction.amount, '1.2-8', 'en-US')}
        </div>
      );
    },
  },
  {
    key: "transactionType",
    label: "TYPE",
    align: "center",
  },
  {
    key: "transactionStatus",
    label: "STATUS",
    align: "end",
    render: (transaction: ITransaction) => (
      <TransactionStatus transactionStatus={transaction.transactionStatus} />
    ),
  },
  {
    key: "createdAt",
    label: "DATE",
    align: "end",
    render: (transaction: ITransaction) =>
      formatDate(transaction.createdAt, "MM/DD/YYYY HH:mm"),
  },
  {
    key: "cancel",
    label: "Action",
    align: "end",
    render: (transaction: ITransaction) => (
      <>
        {(transaction.transactionStatus === TransactionStatusEnum.Pending && transaction.transactionType === TransactionTypeEnum.Withdrawal) && (
          <CancelButton transactionId={transaction.id} />
        )}
      </>
    ),
  },
];
