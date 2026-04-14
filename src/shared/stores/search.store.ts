import { create } from "zustand/react";
import { GameSortByType } from "@/shared/types/game-sort-by.type";

interface SelectedTag {
  name: string;
  slug: string;
}

interface SearchStore {
  search: string;
  setSearch: (value: string) => void;
  appendSearch: (value: string) => void;
  debouncedSearch: string;
  setDebouncedSearch: (value: string) => void;
  searchHistory: string[];
  setSearchHistory: (value: string[]) => void;
  isDropdownHovered: boolean;
  setIsDropdownHovered: (value: boolean) => void;
  isSearchFocused: boolean;
  setIsSearchFocused: (value: boolean) => void;
  selectedTags: SelectedTag[];
  addTag: (value: SelectedTag) => void;
  removeLatestTag: () => void;
  removeTag: (value: string) => void;
  selectedProviderIds: Set<string>;
  setSelectedProviderIds: (providerIds: Set<string>) => void;
  sortBy: GameSortByType;
  setSortBy: (sortBy: GameSortByType) => void;
}

const useSearchStore = create<SearchStore>((set) => ({
  search: "",
  setSearch: (value: string) =>
    set((prevState) => ({ ...prevState, search: value })),
  debouncedSearch: "",
  setDebouncedSearch: (value: string) =>
    set((prevState) => ({ ...prevState, debouncedSearch: value })),
  searchHistory: [],
  selectedProviderIds: new Set(),
  setSearchHistory: (value: string[]) =>
    set((prevState) => ({ ...prevState, searchHistory: value })),
  appendSearch: (value: string) =>
    set((prevState) => ({
      ...prevState,
      debouncedSearch: prevState.debouncedSearch
        ? prevState.debouncedSearch + " " + value
        : value,
    })),
  isDropdownHovered: false,
  setIsDropdownHovered: (value: boolean) =>
    set((prevState) => ({ ...prevState, isDropdownHovered: value })),
  isSearchFocused: false,
  setIsSearchFocused: (value: boolean) =>
    set((prevState) => ({ ...prevState, isSearchFocused: value })),
  selectedTags: [],
  sortBy: "POPULAR",
  addTag: (value: SelectedTag) =>
    set((prevState) => {
      if (prevState.selectedTags.length >= 3) return prevState;

      const doesTagAlreadyExists = prevState.selectedTags.find(
        (tag) => tag.slug === value.slug,
      );
      if (doesTagAlreadyExists) return prevState;
      return {
        ...prevState,
        selectedTags: [...prevState.selectedTags, value],
      };
    }),
  removeLatestTag: () =>
    set((prevState) => {
      const tags = [...prevState.selectedTags];
      tags.pop();
      return {
        ...prevState,
        selectedTags: tags,
      };
    }),
  removeTag: (slug: string) =>
    set((prevState) => ({
      ...prevState,
      selectedTags: prevState.selectedTags.filter((tag) => tag.slug !== slug),
    })),
  setSelectedProviderIds: (providerIds: Set<string>) =>
    set((prevState) => ({ ...prevState, selectedProviderIds: providerIds })),
  setSortBy: (sortBy: GameSortByType) =>
    set((prevState) => ({ ...prevState, sortBy })),
}));

export default useSearchStore;
