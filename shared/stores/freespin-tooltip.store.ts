import { create } from 'zustand/react';

interface FreespinTooltipData {
    gameImage: string;
    gameSlug: string;
    freespinCount: number;
    notificationId: number;
}

interface FreespinTooltipStore {
    tooltip: FreespinTooltipData | null;
    spinning: boolean;
    setFreespinTooltip: (data: FreespinTooltipData) => void;
    clearFreespinTooltip: () => void;
    setSpinning: (val: boolean) => void;
}

let audioUnlocked = false;
let pendingPlay = false;
const audio = typeof window !== 'undefined' ? new Audio('/sounds/freespin-notification.mp3') : null;
if (audio) audio.volume = 0.5;

const unlockAndPlay = () => {
    if (!audio) return;
    audioUnlocked = true;
    if (pendingPlay) {
        pendingPlay = false;
        audio.currentTime = 0;
        audio.play().catch(() => {});
    }
    document.removeEventListener('click', unlockAndPlay);
    document.removeEventListener('touchstart', unlockAndPlay);
};

if (typeof window !== 'undefined') {
    document.addEventListener('click', unlockAndPlay);
    document.addEventListener('touchstart', unlockAndPlay);
}

const playFreespinSound = () => {
    if (!audio) return;
    if (audioUnlocked) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
    } else {
        pendingPlay = true;
    }
};

const useFreespinTooltipStore = create<FreespinTooltipStore>((set, get) => ({
    tooltip: null,
    spinning: false,
    setFreespinTooltip: (data) => {
        if (get().spinning) return;
        playFreespinSound();
        set({ tooltip: data });
    },
    clearFreespinTooltip: () => set({ tooltip: null }),
    setSpinning: (val) => set({ spinning: val }),
}));

export default useFreespinTooltipStore;
