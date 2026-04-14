"use client";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import { FC } from "react";
import Dialog from "@/shared/components/Dialogs/Dialog";
import {
  useTransactionDetails
} from "@/shared/components/Dialogs/TransactionDetailsDialog/hooks/user-transaction-details-hook/use-transaction-details-hook";
import TransactionDetailsHeader
  from "@/shared/components/Dialogs/TransactionDetailsDialog/components/TransactionDetailsHeader/TransactionDetailsHeader";
import TransactionDetailsProgress
  from "@/shared/components/Dialogs/TransactionDetailsDialog/components/TransactionDetailsProgress/TransactionDetailsProgress";

interface Props extends IDialogProps {
  orderId: string;
}

const TransactionDetailsDialog: FC<Props> = (props) => {
  const { transaction } = useTransactionDetails(props.orderId);

  return (
    <Dialog
      id={props.id}
      isOpen={props.isOpen}
      heading={"Transaction Details"}
      classNames={{
        content: "bg-surface-contrast-black gap-[36px] md:gap-8 p-4 md:p-6 z-[9999999]",
        body: "gap-8",
      }}
    >
      {transaction && (
        <>
          <TransactionDetailsHeader transaction={transaction} />
          <TransactionDetailsProgress transaction={transaction} />
        </>
      )}
    </Dialog>
  );
};

export default TransactionDetailsDialog;
