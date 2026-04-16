"use client";
import {FC} from "react";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {DialogsEnum} from "@/types/dialogs";

const Search: FC = () => {
    const {open} = useDialog();

    return (
        <button
            type="button"
            onClick={() => open(DialogsEnum.SearchDialog, {})}
            className="hidden lg:flex items-center w-full max-w-[296px] h-8 px-4 gap-2 rounded-full bg-[#1F2432] hover:bg-[#FFFFFF14] transition-colors cursor-pointer text-[rgba(198,208,255,0.7)]"
            aria-label="Open search"
        >
            <svg
                className="w-3.5 h-3.5 shrink-0"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
            >
                <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                />
            </svg>
            <span className="font-montserrat font-medium text-[12.8px] text-[rgba(198,208,255,0.7)] truncate">
                Search for Games, Events, and More...
            </span>
        </button>
    );
};

export default Search;
