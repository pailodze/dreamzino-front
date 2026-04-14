type MappedStatus = "Pending" | "Success" | "Declined";

export const mapTransactionStatus = (status: string): MappedStatus => {
  const raw = status.toUpperCase();
  if (raw.includes("PENDING")) return "Pending";
  if (raw.includes("DECLINED") || raw.includes("FAILED")) return "Declined";
  return "Success";
};
