"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useSlotsStore } from "@/app/[locale]/(main)/[category]/stores/slots.store";

const ScrollRestoration = () => {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const { preventScrollOnNav, setPreventScrollOnNav } = useSlotsStore();

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      // If preventScrollOnNav flag is set, skip scrolling and reset the flag
      if (preventScrollOnNav) {
        setPreventScrollOnNav(false);
      } else {
        window.scrollTo(0, 0);
      }

      prevPathname.current = pathname;
    }
  }, [pathname, preventScrollOnNav, setPreventScrollOnNav]);

  return null;
};

export default ScrollRestoration;
