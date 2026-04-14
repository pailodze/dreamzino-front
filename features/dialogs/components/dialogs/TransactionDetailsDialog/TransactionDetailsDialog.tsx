"use client";
import { IDialogProps } from "@/types/dialog-props";
import { FC } from "react";
import Dialog from "@/features/dialogs/components/dialogs/Dialog";
import {
  useTransactionDetails
} from "@/features/dialogs/components/dialogs/TransactionDetailsDialog/hooks/user-transaction-details-hook/use-transaction-details-hook";
import TransactionDetailsHeader
  from "@/features/dialogs/components/dialogs/TransactionDetailsDialog/components/TransactionDetailsHeader/TransactionDetailsHeader";
import TransactionDetailsProgress
  from "@/features/dialogs/components/dialogs/TransactionDetailsDialog/components/TransactionDetailsProgress/TransactionDetailsProgress";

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
