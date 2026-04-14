"use client";
import SearchHistoryItemRemoveIcon from "@/components/ui/icons/SearchHistoryItemRemoveIcon";
import React, { FC } from "react";
import useSearchStore from "@/features/search/stores";

interface Props {
  tagSlug: string;
}

const RemoveButton: FC<Props> = (props) => {
  const { removeTag } = useSearchStore();

  const onClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();
    removeTag(props.tagSlug);
  };

  return (
    <div onClick={onClick}>
      <SearchHistoryItemRemoveIcon width={"16"} height={"16"} />
    </div>
  );
};

export default RemoveButton;
