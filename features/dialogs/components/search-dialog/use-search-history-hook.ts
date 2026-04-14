"use client";
import { useCallback, useEffect } from "react";
import useSearchStore from "@/features/search/stores";
import { KEY_FOR_SEARCH_HISTORY } from "@/config/storage-keys";

export const useSearchHistory = () => {
  const { searchHistory, setSearchHistory } = useSearchStore();

  const getCurrentSearchesFromLocalStorage = (): string[] => {
    if (typeof window === "undefined" || typeof localStorage?.getItem !== "function") return [];
    const currentSearchesString = localStorage.getItem(KEY_FOR_SEARCH_HISTORY);
    return currentSearchesString ? JSON.parse(currentSearchesString) : [];
  };
  useEffect(() => {
    setSearchHistory(getCurrentSearchesFromLocalStorage());
  }, [setSearchHistory]);

  const addNewTextToSearchHistory = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || typeof localStorage?.setItem !== "function") return;
      const currentSearches = getCurrentSearchesFromLocalStorage();
      const doesTextAlreadyExists = !!currentSearches.find(
        (str) => str === text,
      );
      if (doesTextAlreadyExists) return;

      currentSearches.push(text.trim());
      localStorage.setItem(
        KEY_FOR_SEARCH_HISTORY,
        JSON.stringify(currentSearches),
      );
      setSearchHistory(currentSearches);
    },
    [setSearchHistory],
  );

  const clearSearchHistory = useCallback(() => {
    if (typeof window === "undefined" || typeof localStorage?.removeItem !== "function") return;
    localStorage.removeItem(KEY_FOR_SEARCH_HISTORY);
    setSearchHistory([]);
  }, [setSearchHistory]);

  const removeTextFromSearchHistory = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || typeof localStorage?.setItem !== "function") return;
      const currentSearches = getCurrentSearchesFromLocalStorage();
      const newSearches = currentSearches.filter((str) => str !== text);
      setSearchHistory(newSearches);
      localStorage.setItem(KEY_FOR_SEARCH_HISTORY, JSON.stringify(newSearches));
    },
    [setSearchHistory],
  );

  return {
    addNewTextToSearchHistory,
    searchHistory,
    clearSearchHistory,
    removeTextFromSearchHistory,
  };
};
