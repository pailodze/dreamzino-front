import type { BonusOption } from "@/features/dialogs/components/auth-dialog/WelcomeBonusStep";

export const BONUS_OFFER: Record<BonusOption, string | null> = {
    casino: "100% up to $500 + 200 FS",
    sport: "100% up to $500",
    none: null,
};

export const BONUS_LABEL: Record<BonusOption, string | null> = {
    casino: "Casino",
    sport: "Sport",
    none: null,
};
