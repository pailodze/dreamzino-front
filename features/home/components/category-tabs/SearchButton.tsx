"use client";
import {FC} from "react";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {DialogsEnum} from "@/types/dialogs";
import {SearchIcon} from "./icons";

const SearchButton: FC = () => {
    const {open} = useDialog();

    return (
        <button
            type="button"
            onClick={() => open(DialogsEnum.SearchDialog, {})}
            aria-label="Search"
            className="flex-shrink-0 flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[#1F2432] hover:bg-[#FFFFFF14] transition-colors shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]"
        >
            <SearchIcon />
        </button>
    );
};

export default SearchButton;
