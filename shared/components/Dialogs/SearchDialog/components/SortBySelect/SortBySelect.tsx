import useSearchStore from "@/shared/stores/search.store";
import MultiSelect from "@/shared/components/MultiSelect/MultiSelect";
import { GameSortByType } from "@/shared/types/game-sort-by.type";
import { GAME_SORT_ITEMS_CONSTANT } from "@/shared/constants/game-sort-items.constant";

const SortBySelect = () => {
  const { sortBy, setSortBy } = useSearchStore();

  const onChange = (value: Set<string>) => {
    if (!value.size) return;
    setSortBy(Array.from(value)[0] as GameSortByType);
  };

  return (
    <MultiSelect
      onChange={onChange}
      value={new Set([sortBy])}
      items={GAME_SORT_ITEMS_CONSTANT}
      title={"Sort By"}
      itemsPlaceholderDisplayment={"label"}
      selectionMode={"single"}
    />
  );
};
export default SortBySelect;
