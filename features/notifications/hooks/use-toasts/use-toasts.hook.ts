"use client";
import useToastsStore, { Toast } from "@/features/notifications/stores";
import { useCallback } from "react";
import { nanoid } from "nanoid";

export const useToasts = () => {
  const {
    addToast: addToastInStore,
    setIsOpenToFalse,
    removeToast: removeToastFromStore,
  } = useToastsStore();

  const addToast = useCallback(
    (data: Omit<Toast, "isOpen" | "id"> & Partial<Pick<Toast, "id">>) => {
      const id = data.id ?? nanoid();

      addToastInStore({
        id,
        isOpen: true,
        ...data,
      } as Toast);

      return id;
    },
    [addToastInStore],
  );

  const removeToast = useCallback(
    (toastId: string) => {
      setIsOpenToFalse(toastId);
      setTimeout(() => {
        removeToastFromStore(toastId);
      }, 500);
    },
    [removeToastFromStore, setIsOpenToFalse],
  );

  return { addToast, removeToast };
};
