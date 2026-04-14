"use client";
import React, {FC} from "react";
import {TransactionStatusEnum} from "@/shared/types/enums/transaction-status.enum";

interface Props {
  transactionStatus: TransactionStatusEnum;
}

const TransactionStatus: FC<Props> = (props) => {
  return (
    <span
      className={`px-2 py-1 rounded-full text-sm ${
        props.transactionStatus === TransactionStatusEnum.Confirmed
          ? "bg-green-500/20 text-green-500"
          : props.transactionStatus === TransactionStatusEnum.Pending
          ? "bg-yellow-500/20 text-yellow-500"
          : props.transactionStatus === TransactionStatusEnum.Rejected
          ? "bg-gray-500/20 text-gray-500"
          : props.transactionStatus === TransactionStatusEnum.Processing
          ? "bg-blue-500/20 text-blue-500"
          : props.transactionStatus === TransactionStatusEnum.Declined
          ? "bg-orange-500/20 text-orange-500"
          : "bg-red-500/20 text-red-500"
      }`}
    >
        {props.transactionStatus}
      </span>
  )
}

export default TransactionStatus;
