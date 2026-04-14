"use client";
import SearchDropdownSection from "@/shared/components/Dialogs/SearchDialog/components/SearchDropdown/components/SearchDropdownSection/SearchDropdownSection";
import { useSearchHistory } from "@/shared/components/Dialogs/SearchDialog/hooks/use-search-history-hook/use-search-history-hook";
import SearchHistoryItem from "@/shared/components/Dialogs/SearchDialog/components/SearchDropdown/components/SearchHistory/components/SearchHistoryItem/SearchHistoryItem";
import ClearSearch from "@/shared/components/Dialogs/SearchDialog/components/SearchDropdown/components/SearchHistory/components/ClearSearch/ClearSearch";
import useSearchStore from "@/shared/stores/search.store";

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
