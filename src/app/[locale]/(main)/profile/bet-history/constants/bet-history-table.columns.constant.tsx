import { IColumn } from "@/app/[locale]/(main)/profile/components-account/Table/types/interfaces/column.interface";
import { IBetHistory } from "@/shared/types/interfaces/bet-history.interface";
import CurrencyWithIcon from "@/app/[locale]/(main)/profile/bet-history/components/CurrencyWithIcon/CurrencyWithIcon";
import { formatDate } from "@/shared/helpers/format-date";

export const BET_HISTORY_TABLE_COLUMNS_CONSTANT: IColumn<IBetHistory>[] = [
  {
    key: "gameName",
    label: "GAME",
  },
  {
    key: "betAmount",
    label: "BET",
    render: (item: IBetHistory) => (
      <CurrencyWithIcon
        currencyName={item.currencyName}
        amount={item.betAmount}
      />
    ),
  },
  {
    key: "winAmount",
    label: "WIN",
    render: (item: IBetHistory) => (
      <CurrencyWithIcon
        amount={item.winAmount}
        currencyName={item.currencyName}
      />
    ),
  },
  {
    key: "createdAt",
    label: "DATE",
    render: (item: IBetHistory) => {
      return formatDate(item.createdAt, "YYYY-MM-DD HH:mm");
    },
  },
];
