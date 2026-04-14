import useSearchStore from "@/features/search/stores";
import MultiSelect from "@/components/ui/multi-select/MultiSelect";
import { GameSortByType } from "@/types/game-sort-by";
import { GAME_SORT_ITEMS_CONSTANT } from "@/features/game/constants/game-sort-items";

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
