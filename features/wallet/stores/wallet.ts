import { create } from "zustand";
import type { WalletTab, FlowStep, FormField, CardDraft, BillingDraft } from "../types/flow";
import { EMPTY_CARD_DRAFT, EMPTY_BILLING_DRAFT } from "../types/flow";
import type { PaymentMethodId } from "../types/payment-method-id";

interface WalletState {
  isOpen: boolean;
  activeTab: WalletTab;
  step: FlowStep;

  selectedMethodId: PaymentMethodId | null;
  selectedCryptoSlug: string | null;
  selectedNetworkId: string | null;
  selectedSavedCardId: string | null;

  realBalanceUsd: number;
  kycVerified: boolean;

  addressInput: string;
  amountInput: string;
  tagInput: string;
  cardDraft: CardDraft;
  billingDraft: BillingDraft;

  isSubmitting: boolean;
  lastTxnRef: string | null;
  lastError: string | null;

  open: (opts?: { tab?: WalletTab; methodId?: PaymentMethodId }) => void;
  close: () => void;
  setTab: (tab: WalletTab) => void;
  selectMethod: (id: PaymentMethodId) => void;
  selectCrypto: (slug: string) => void;
  selectNetwork: (id: string) => void;
  selectSavedCard: (id: string) => void;
  setField: (field: FormField, value: string) => void;
  setCardField: (field: keyof CardDraft, value: string) => void;
  setBillingField: (field: keyof BillingDraft, value: string) => void;
  goTo: (step: FlowStep) => void;
  submit: () => Promise<void>;
  retry: () => void;
  reset: () => void;
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

const useWalletStore = create<WalletState>((set, get) => ({
  isOpen: false,
  activeTab: "deposit",
  step: "method-list",

  selectedMethodId: null,
  selectedCryptoSlug: null,
  selectedNetworkId: null,
  selectedSavedCardId: null,

  realBalanceUsd: 150,
  kycVerified: false,

  addressInput: "",
  amountInput: "",
  tagInput: "",
  cardDraft: { ...EMPTY_CARD_DRAFT },
  billingDraft: { ...EMPTY_BILLING_DRAFT },

  isSubmitting: false,
  lastTxnRef: null,
  lastError: null,

  open: (opts) => {
    const tab = opts?.tab ?? "deposit";
    const { kycVerified } = get();
    const defaultStep = opts?.methodId ? "method-form" : "method-list";
    const shouldGate = tab === "withdraw" && !kycVerified;
    set({
      isOpen: true,
      activeTab: tab,
      step: shouldGate ? "unverified" : defaultStep,
      selectedMethodId: opts?.methodId ?? null,
      selectedCryptoSlug: null,
      selectedNetworkId: null,
      selectedSavedCardId: null,
      addressInput: "",
      amountInput: "",
      tagInput: "",
      cardDraft: { ...EMPTY_CARD_DRAFT },
      billingDraft: { ...EMPTY_BILLING_DRAFT },
      isSubmitting: false,
      lastTxnRef: null,
      lastError: null,
    });
  },

  close: () => {
    set({ isOpen: false });
  },

  setTab: (tab) => {
    const { kycVerified } = get();
    const shouldGate = tab === "withdraw" && !kycVerified;
    set({
      activeTab: tab,
      step: shouldGate ? "unverified" : "method-list",
      selectedMethodId: null,
      selectedCryptoSlug: null,
      selectedNetworkId: null,
      selectedSavedCardId: null,
      addressInput: "",
      amountInput: "",
      tagInput: "",
      cardDraft: { ...EMPTY_CARD_DRAFT },
      billingDraft: { ...EMPTY_BILLING_DRAFT },
      lastError: null,
    });
  },

  selectMethod: (id) => {
    const { activeTab, kycVerified } = get();
    if (activeTab === "withdraw" && !kycVerified) {
      set({ step: "unverified", selectedMethodId: id });
      return;
    }
    set({
      selectedMethodId: id,
      step: "method-form",
      selectedCryptoSlug: null,
      selectedNetworkId: null,
      selectedSavedCardId: null,
      addressInput: "",
      amountInput: "",
      tagInput: "",
      cardDraft: { ...EMPTY_CARD_DRAFT },
      billingDraft: { ...EMPTY_BILLING_DRAFT },
    });
  },

  selectCrypto: (slug) => set({ selectedCryptoSlug: slug, selectedNetworkId: null }),
  selectNetwork: (id) => set({ selectedNetworkId: id }),
  selectSavedCard: (id) => set({ selectedSavedCardId: id }),

  setField: (field, value) => set({ [field]: value }),
  setCardField: (field, value) => set((s) => ({ cardDraft: { ...s.cardDraft, [field]: value } })),
  setBillingField: (field, value) => set((s) => ({ billingDraft: { ...s.billingDraft, [field]: value } })),

  goTo: (step) => set({ step }),

  submit: async () => {
    set({ isSubmitting: true, lastError: null });
    await sleep(800);
    set({
      isSubmitting: false,
      step: "success",
      lastTxnRef: `mock-${Date.now().toString(36)}`,
    });
  },

  retry: () => {
    set({ step: "method-form", lastError: null });
  },

  reset: () => {
    set({
      step: "method-list",
      selectedMethodId: null,
      selectedCryptoSlug: null,
      selectedNetworkId: null,
      selectedSavedCardId: null,
      addressInput: "",
      amountInput: "",
      tagInput: "",
      cardDraft: { ...EMPTY_CARD_DRAFT },
      billingDraft: { ...EMPTY_BILLING_DRAFT },
      isSubmitting: false,
      lastTxnRef: null,
      lastError: null,
    });
  },
}));

export default useWalletStore;
