import { STORAGE_KEYS } from "@/config/storage-keys";
import { IAuthForm } from "@/features/dialogs/types/auth-dialog/auth-form";
import type { BonusOption } from "@/features/dialogs/components/auth-dialog/WelcomeBonusStep";

/**
 * Shape of a persisted sign-up draft in localStorage.
 *
 * `values` includes the entire form state — including `password`. The product
 * requirement is that a user can leave mid-flow and resume with nothing to
 * retype. Any threat model assumes the origin isn't compromised by XSS; if
 * that changes, this should move to a server-side keyed draft.
 */
export interface RegistrationDraft {
    values: IAuthForm;
    step: number;
    bonus: BonusOption;
    savedAt: number;
}

const KEY = STORAGE_KEYS.RegistrationDraft;
/** Drafts older than this are evicted on load. */
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 7;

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
