import { create } from 'zustand';

interface FavoritesState {
    favoriteSlugs: Set<string>;
    setInitialFavorites: (slugs: string[]) => void;
    addFavorite: (slug: string) => void;
    removeFavorite: (slug: string) => void;
    isFavorite: (slug: string) => boolean;
}

const useFavoritesStore = create<FavoritesState>((set, get) => ({
    favoriteSlugs: new Set<string>(),

    setInitialFavorites: (slugs: string[]) => {
        set({ favoriteSlugs: new Set(slugs) });
    },

    addFavorite: (slug: string) => {
        set((state) => {
            const newSet = new Set(state.favoriteSlugs);
            newSet.add(slug);
            return { favoriteSlugs: newSet };
        });
    },

    removeFavorite: (slug: string) => {
        set((state) => {
            const newSet = new Set(state.favoriteSlugs);
            newSet.delete(slug);
            return { favoriteSlugs: newSet };
        });
    },

    isFavorite: (slug: string) => {
        return get().favoriteSlugs.has(slug);
    },
}));

export default useFavoritesStore;