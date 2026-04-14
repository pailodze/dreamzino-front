"use client";
import { FC, PropsWithChildren, useEffect } from "react";
import usePwaStore from "@/shared/stores/pwa.store";

const EVENT_NAME = "beforeinstallprompt";

const PwaProvider: FC<PropsWithChildren> = (props) => {
  const { setBeforeInstallPrompt } = usePwaStore();

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      setBeforeInstallPrompt(e);
    };

    window.addEventListener(EVENT_NAME, handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener(EVENT_NAME, handleBeforeInstallPrompt);
    };
  }, [setBeforeInstallPrompt]);

  return props.children;
};

export default PwaProvider;
