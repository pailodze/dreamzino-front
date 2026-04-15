import { STORAGE_KEYS } from "@/config/storage-keys";
import { IAuthForm } from "@/features/dialogs/types/auth-dialog/auth-form";
import type { BonusOption } from "@/features/dialogs/components/auth-dialog/WelcomeBonusStep";

export interface RegistrationDraft {
    // Password is intentionally omitted — never persist plaintext credentials.
    values: Omit<IAuthForm, "password">;
    step: number;
    bonus: BonusOption;
    savedAt: number;
}

const KEY = STORAGE_KEYS.RegistrationDraft;
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export const saveRegistrationDraft = (draft: Omit<RegistrationDraft, "savedAt">) => {
    if (typeof window === "undefined") return;
    try {
        const payload: RegistrationDraft = { ...draft, savedAt: Date.now() };
        localStorage.setItem(KEY, JSON.stringify(payload));
    } catch { /* quota / privacy mode — ignore */ }
};

export const loadRegistrationDraft = (): RegistrationDraft | null => {
    if (typeof window === "undefined") return null;
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as RegistrationDraft;
        if (!parsed.savedAt || Date.now() - parsed.savedAt > MAX_AGE_MS) {
            localStorage.removeItem(KEY);
            return null;
        }
        return parsed;
    } catch {
        return null;
    }
};

export const clearRegistrationDraft = () => {
    if (typeof window === "undefined") return;
    try { localStorage.removeItem(KEY); } catch { /* ignore */ }
};
