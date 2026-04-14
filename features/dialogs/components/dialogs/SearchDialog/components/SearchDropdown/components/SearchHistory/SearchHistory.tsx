"use client";
import SearchDropdownSection from "@/features/dialogs/components/dialogs/SearchDialog/components/SearchDropdown/components/SearchDropdownSection/SearchDropdownSection";
import { useSearchHistory } from "@/features/dialogs/components/dialogs/SearchDialog/hooks/use-search-history-hook/use-search-history-hook";
import SearchHistoryItem from "@/features/dialogs/components/dialogs/SearchDialog/components/SearchDropdown/components/SearchHistory/components/SearchHistoryItem/SearchHistoryItem";
import ClearSearch from "@/features/dialogs/components/dialogs/SearchDialog/components/SearchDropdown/components/SearchHistory/components/ClearSearch/ClearSearch";
import useSearchStore from "@/features/search/stores";

const SearchHistory = () => {
  const { searchHistory, clearSearchHistory, removeTextFromSearchHistory } = useSearchHistory();
  const { appendSearch } = useSearchStore();

  const onClick = (value: string) => {
    appendSearch(value);
  };

  return (
    <SearchDropdownSection
      heading={{
        title: "History",
        endContent: (
          <ClearSearch
            onClearSearchHistoryClick={clearSearchHistory}
            searchHistoryCount={searchHistory.length}
          />
        ),
      }}
    >
      <div className="flex gap-3 flex-wrap">
        {searchHistory.map((item, idx) => (
          <SearchHistoryItem
            key={idx}
            title={item}
            onClick={() => onClick(item)}
            onXIconClick={() => removeTextFromSearchHistory(item)}
          />
        ))}
      </div>
    </SearchDropdownSection>
  );
};

export default SearchHistory;
