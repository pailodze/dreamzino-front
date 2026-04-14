import { TransactionTypeEnum } from "@/types/enums/transaction-type";

type TransactionType = "Deposit" | "Withdrawal" | "Bonus";

export const mapTransactionType = (type: TransactionTypeEnum | string): TransactionType => {
  const raw = String(type).toUpperCase();

  if (raw.includes("BONUS")) return "Bonus";
  if (raw.includes("DEPOSIT")) return "Deposit";
  if (raw.includes("WITHDRAW")) return "Withdrawal";

  return "Deposit";
};
