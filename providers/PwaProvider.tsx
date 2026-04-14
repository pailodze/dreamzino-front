"use client";
import { FC, PropsWithChildren, useEffect } from "react";
import usePwaStore from "@/store/pwa";
import { BEFORE_INSTALL_PROMPT_EVENT as EVENT_NAME } from "@/config/pwa";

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
