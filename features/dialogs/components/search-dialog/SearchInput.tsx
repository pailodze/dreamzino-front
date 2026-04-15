"use client";
import {KeyboardEvent, useRef} from "react";
import {useTranslations} from "next-intl";
import SearchIcon from "@/components/ui/icons/SearchIcon";
import useSearchStore from "@/features/search/stores";
import TagItem from "@/features/dialogs/components/search-dialog/TagItem";

const SearchInput = () => {
    const t = useTranslations();
    const inputRef = useRef<HTMLInputElement>(null);
    const {
        setIsSearchFocused,
        debouncedSearch,
        setDebouncedSearch,
        selectedTags,
        search,
        removeLatestTag,
    } = useSearchStore();

    const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && !debouncedSearch && !search && selectedTags.length) {
            removeLatestTag();
        }
    };

    const onClear = () => {
        setDebouncedSearch("");
        inputRef.current?.focus();
    };

    return (
        <div className="relative flex items-center h-[42px] w-full rounded-full bg-[#1F2432] px-4 gap-2 focus-within:ring-1 focus-within:ring-[#4666FF] transition-shadow">
            <SearchIcon className="w-4 h-4 text-[#C6D0FF] flex-shrink-0" />
            {selectedTags.length > 0 && (
                <div className="flex items-center gap-1.5 flex-shrink-0">
                    {selectedTags.map((tag) => (
                        <TagItem key={tag.slug} slug={tag.slug} title={tag.name} showRemoveIcon />
                    ))}
                </div>
            )}
            <input
                ref={inputRef}
                type="text"
                value={debouncedSearch}
                onChange={(e) => setDebouncedSearch(e.target.value)}
                onKeyDown={onKeyDown}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder={selectedTags.length ? "" : t("common.search")}
                className="flex-1 min-w-0 bg-transparent border-0 outline-none text-white placeholder:text-[rgba(198,208,255,0.5)] font-montserrat text-[14px] leading-[21px]"
            />
            {debouncedSearch.length > 0 && (
                <button
                    type="button"
                    onClick={onClear}
                    className="flex items-center justify-center w-5 h-5 rounded-full text-[#C6D0FF] hover:text-white transition-colors flex-shrink-0"
                    aria-label="Clear search"
                >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                </button>
            )}
        </div>
    );
};

export default SearchInput;
