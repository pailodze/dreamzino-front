import { create } from 'zustand/react';

interface PendingReward {
    dayNumber: number;
    freespinCount: number;
    gameName: string;
    gameSlug: string;
    gameImage: string;
}

interface PendingRewardsStore {
    pendingRewards: PendingReward[];
    addPendingReward: (reward: PendingReward) => void;
    clearPendingRewards: () => void;
    getPendingRewards: () => PendingReward[];
}

const usePendingRewardsStore = create<PendingRewardsStore>((set, get) => ({
    pendingRewards: [],
    addPendingReward: (reward) => set((state) => ({
        pendingRewards: [...state.pendingRewards, reward]
    })),
    clearPendingRewards: () => set({ pendingRewards: [] }),
    getPendingRewards: () => get().pendingRewards,
}));

export default usePendingRewardsStore;
