import { ReactNode } from "react";
import { create } from "zustand/react";

export enum ToastTypeEnum {
  Deposit,
  Success,
  Error,
  Warning,
}

export type ToastPlacement =
  | "top-right"
  | "top-left"
  | "top-center"
  | "bottom-right"
  | "bottom-left"
  | "center";

type ToastBase = {
  id: string;
  placement: ToastPlacement;
  isOpen: boolean;
  onClose?: () => void;
};

export type BasicToast = {
  title: string;
  description: string;
  type: ToastTypeEnum;
};

type ToastWithComponent = {
  component: ReactNode;
  title?: never;
  description?: never;
  type?: never;
};

export type Toast = (BasicToast | ToastWithComponent) & ToastBase;

interface ToastsStore {
  toasts: Toast[];
  addToast: (toast: Toast) => void;
  removeToast: (toastId: string) => void;
  setIsOpenToFalse: (toastId: string) => void;
}

const useToastsStore = create<ToastsStore>((set) => ({
  toasts: [],
  addToast: (toast: Toast) =>
    set((prevState) => ({
      toasts: [toast, ...prevState.toasts],
    })),
  removeToast: (toastId: string) =>
    set((prevState) => {
      const toast = prevState.toasts.find((toast) => toast.id === toastId);
      toast?.onClose?.();
      return {
        toasts: prevState.toasts.filter((toast) => toast.id !== toastId),
      };
    }),
  setIsOpenToFalse: (toastId: string) =>
    set((prevState) => {
      const toasts = prevState.toasts;
      const newToasts = toasts.map((toast) => {
        if (toast.id === toastId) toast.isOpen = false;
        return toast;
      });

      return {
        toasts: newToasts,
      };
    }),
}));

export default useToastsStore;
