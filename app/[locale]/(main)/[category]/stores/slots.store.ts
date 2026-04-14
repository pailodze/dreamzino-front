import { create } from 'zustand';
import { IGame } from '@/shared/types/interfaces/game.interface';

interface SlotsStore {
    games: IGame[];
    totalGamesCount: number;
    parentCategory: string;
    selectedProvider: string;
    selectedCategory: string;
    page: number;
    search: string;
    isPaginationLoading: boolean;
    isNavigating: boolean;
    preventScrollOnNav: boolean;
    setGames: (newGames: IGame[]) => void;
    setParentCategory: (category: string) => void;
    setSelectedProvider: (provider: string) => void;
    setSelectedCategory: (category: string) => void;
    setPage: (page: number) => void;
    setSearch: (search: string) => void;
    resetPage: () => void;
    setTotalGamesCount: (count: number) => void;
    setIsPaginationLoading: (loading: boolean) => void;
    setIsNavigating: (loading: boolean) => void;
    setPreventScrollOnNav: (prevent: boolean) => void;
}

export const useSlotsStore = create<SlotsStore>((set, get) => ({
    games: [],
    totalGamesCount: 0,
    parentCategory: 'slots',
    selectedProvider: 'all',
    selectedCategory: '',
    page: 0,
    search: '',
    isPaginationLoading: false,
    isNavigating: false,
    preventScrollOnNav: false,
    setGames: (newGames) => set((state) => ({
        games: state.page === 0 ? newGames : [...state.games, ...newGames]
    })),
    setParentCategory: (category) => set({ parentCategory: category }),
    setSelectedProvider: (provider) => set({ selectedProvider: provider, page: 0, games: [] }),
    setSelectedCategory: (category) => set({ selectedCategory: category, page: 0, games: [] }),
    setPage: (page) => set({ page }),
    setSearch: (search) => set({ search, page: 0, games: [] }),
    resetPage: () => set({ page: 0 }),
    setTotalGamesCount: (count) => set({ totalGamesCount: count }),
    setIsPaginationLoading: (loading: boolean) => set({ isPaginationLoading: loading }),
    setIsNavigating: (loading: boolean) => set({ isNavigating: loading }),
    setPreventScrollOnNav: (prevent: boolean) => set({ preventScrollOnNav: prevent }),
}));
