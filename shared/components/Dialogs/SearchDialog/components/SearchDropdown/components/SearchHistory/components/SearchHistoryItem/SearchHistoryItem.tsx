import { FC } from "react";
import SearchHistoryItemRemoveIcon from "@/shared/components/Icons/SearchHistoryItemRemoveIcon";

interface Props {
  title: string;
  onClick: () => void;
  onXIconClick: () => void;
}

const SearchHistoryItem: FC<Props> = (props) => {
  return (
    <button
      className="px-2 py-1 rounded-lg bg-button-secondary w-fit flex items-center justify-center gap-1"
      onClick={props.onClick}
    >
      {props.title}
      <div
        onClick={(e) => {
          e.stopPropagation();
          props.onXIconClick();
        }}
      >
        <SearchHistoryItemRemoveIcon />
      </div>
    </button>
  );
};

export default SearchHistoryItem;
