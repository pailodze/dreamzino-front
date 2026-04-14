"use client";
import { FC, useEffect, useMemo, useState } from "react";
import { IDialogProps } from "@/types/dialog-props";
import { Modal, ModalContent } from "@heroui/modal";
import Header from "@/features/dialogs/components/dialogs/SearchDialog/components/Header/Header";
import SearchInput from "@/features/dialogs/components/dialogs/SearchDialog/components/SearchInput/SearchInput";
import useSWR from "swr";
import { baseFetch } from "@/lib/base-fetch";
import { IGame } from "@/types/game";
import GameCard from "@/features/game/components/game-card/GameCard";
import { useGamePlatform } from "@/features/game/hooks/use-game-platform/use-game-platform-hook";
import clsx from "clsx";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { useSearchHistory } from "@/features/dialogs/components/dialogs/SearchDialog/hooks/use-search-history-hook/use-search-history-hook";
import useSearchStore from "@/features/search/stores";
import LoadMoreGamesButton from "@/components/common/load-more-games-button/LoadMoreGamesButton";
import querystring from "query-string";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import EmptyContent from "@/components/common/empty-content/EmptyContent";
import ProvidersSelect from "@/features/dialogs/components/dialogs/SearchDialog/components/ProvidersSelect/ProvidersSelect";
import SortBySelect from "@/features/dialogs/components/dialogs/SearchDialog/components/SortBySelect/SortBySelect";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";
import { hasUtmParams } from "@/lib/utm";

const SearchDropdown = dynamic(
  () =>
    import(
      "@/features/dialogs/components/dialogs/SearchDialog/components/SearchDropdown/SearchDropdown"
    ),
  { ssr: false },
);

const SearchDialog: FC<IDialogProps> = (props) => {
  const {
    search,
    debouncedSearch,
    isSearchFocused,
    setDebouncedSearch,
    isDropdownHovered,
    setSearch,
    selectedTags,
    selectedProviderIds,
    setSelectedProviderIds,
    setSortBy,
    sortBy,
  } = useSearchStore();
  const [isTyping, setIsTyping] = useState(false);
  const [page, setPage] = useState(0);
  const [totalElementsCount, setTotalElementsCount] = useState(0);
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
  const [games, setGames] = useState<IGame[]>([]);
  const { addNewTextToSearchHistory } = useSearchHistory();
  const { platformSupport } = useGamePlatform();
  const { close } = useDialog();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsTyping(false);
      setSearch(debouncedSearch.trim());
    }, 1000);

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [debouncedSearch, setSearch]);

  useEffect(() => {
    setPage(0);
    setGames([]);
  }, [search, selectedProviderIds, sortBy]);

  useEffect(() => {
    const body = document.querySelector('body');
    if (!body?.style) return;

    if (props.isOpen) {
      body.style.overflow = 'hidden'
    } else {
      body.style.overflow = 'auto';
    }
  }, [props.isOpen]);

  useEffect(() => {
    if (!search) return;
    addNewTextToSearchHistory(search);
  }, [addNewTextToSearchHistory, search]);

  const query = useMemo(
    () =>
      querystring.stringify(
        {
          size: 24,
          name: search ?? undefined,
          page: page,
          platformSupport: platformSupport,
          gameProviderId: Array.from(selectedProviderIds),
          tags: selectedTags.map((tag) => tag.slug),
          sort: sortBy,
          hasUtm: hasUtmParams() || undefined,
        },
        {
          arrayFormat: "none",
        },
      ),
    [page, platformSupport, search, selectedProviderIds, selectedTags, sortBy],
  );

  const gameEndpoint = platformSupport ? `games?${query}` : null;

  const { data, isLoading } = useSWR(gameEndpoint, baseFetch<IGame[], true>);
  const shouldShowPagination = data ? data.totalPages - 1 !== page : false;

  useEffect(() => {
    if (!data) return;
    setGames((prevState) =>
      page ? [...(prevState ?? []), ...(data.data ?? [])] : data.data,
    );
    setTotalElementsCount(data.totalElements);
    setIsPaginationLoading(false);

    // Capture game search performed event (only on first page to avoid duplicates)
    if (page === 0 && search && search.length > 0) {
      gtag.capture('game_search_performed', {
        search_query: search,
        results_count: data.totalElements,
        has_results: data.data && data.data.length > 0,
        selected_providers_count: selectedProviderIds.size,
        sort_by: sortBy,
      });
      amp.capture('game_search_performed', {
        search_query: search,
        results_count: data.totalElements,
        has_results: data.data && data.data.length > 0,
        selected_providers_count: selectedProviderIds.size,
        sort_by: sortBy,
      });
    }
  }, [data, page]);

  const shouldDisplayLoading = (isLoading || isTyping) && !isPaginationLoading;
  const isSearchDropdownVisible =
    (isDropdownHovered || isSearchFocused) && search.length <= 3;

  const onClick = () => {
    setIsPaginationLoading(true);
    setPage((prevState) => prevState + 1);
  };

  useEffect(() => {
    if (!props.isOpen) {
      setGames([]);
      setSelectedProviderIds(new Set());
      setSortBy("POPULAR");
      setSearch("");
      setIsPaginationLoading(false);
      setPage(0);
      setIsTyping(false);
      setTotalElementsCount(0);
      setDebouncedSearch("");
    }
  }, [props.isOpen, setDebouncedSearch, setSearch, setSelectedProviderIds, setSortBy]);

  return (
    <Modal
      size={"full"}
      hideCloseButton={true}
      className="bg-search-background p-0"
      isOpen={props.isOpen}
      placement={"top-center"}
    >
      <ModalContent className="p-0">
        <div className="flex items-start justify-center px-4 md:px-10 pt-8 md:pt-12 lg:pt-14">
          <div className="max-w-content w-full flex flex-col items-center gap-6">
            <div className="flex flex-col gap-3 md:gap-4 w-full">
              <div className="flex flex-col gap-4">
                <Header dialogId={props.id} />
                <div className="relative">
                  <SearchInput />
                  <AnimatePresence>
                    {isSearchDropdownVisible && <SearchDropdown />}
                  </AnimatePresence>
                </div>
              </div>
              <div className="flex flex-col lg:flex-row gap-3 w-full">
                <div className="md:max-w-[341px] w-full">
                  <ProvidersSelect />
                </div>
                <div className="md:max-w-[341px] w-full">
                  <SortBySelect />
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-6 max-h-[calc(100dvh-280px)] w-full md:max-h-[calc(100dvh-232px)] lg:max-h-[calc(100dvh-240px)] overflow-y-auto no-scrollbar pb-4">
              <div
                className={clsx(
                  "grid gap-y-4 gap-x-2 md:gap-y-8 md:gap-x-3 lg:gap-y-10 lg:gap-x-[14.73px] w-full",
                  {
                    "grid-cols-3 md:grid-cols-5 lg:grid-cols-8":
                      !shouldDisplayLoading && games.length,
                    "items-center justify-center grid-cols-1":
                      shouldDisplayLoading ||
                      (!shouldDisplayLoading && !games.length),
                  },
                )}
              >
                {shouldDisplayLoading && (
                  <div className="mt-[200px] justify-self-center flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
                {!shouldDisplayLoading && !games.length && <EmptyContent />}
                {!shouldDisplayLoading &&
                  games &&
                  games.map((game) => (
                    <div key={game.slug} onClick={() => close(props.id)}>
                      <GameCard
                        slug={game.slug}
                        imageUrl={game.image}
                        isCountrySupported={game.countrySupported}
                      />
                    </div>
                  ))}
              </div>
              {!!games?.length && !(isLoading && !isPaginationLoading) && (
                <LoadMoreGamesButton
                  totalElementsCount={totalElementsCount}
                  currentElementsCount={games.length}
                  onClick={onClick}
                  isLoading={isPaginationLoading}
                  isDisabled={!shouldShowPagination}
                />
              )}
            </div>
          </div>
        </div>
      </ModalContent>
    </Modal>
  );
};

export default SearchDialog;
