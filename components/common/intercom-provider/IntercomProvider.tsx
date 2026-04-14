"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const IntercomProvider = () => {
  const pathname = usePathname();
  const isGamePage = pathname.includes("/game/") || pathname.includes("/sportsbook");

  useEffect(() => {
    const appId = process.env.NEXT_PUBLIC_INTERCOM_APP_ID;
    if (!appId) return;

    let loaded = false;

    const loadIntercom = () => {
      if (loaded) return;
      loaded = true;

      // Clean up event listeners
      events.forEach((e) => window.removeEventListener(e, loadIntercom));

      import("@intercom/messenger-js-sdk").then((mod) => {
        const shouldHide = pathname.includes("/game/") || pathname.includes("/sportsbook");
        mod.default({ app_id: appId, hide_default_launcher: shouldHide });

        if (window.innerWidth < 1024) {
          window.Intercom?.("onHide", () => {
            requestAnimationFrame(() => {
              const messengerFrame = document.querySelector(".intercom-messenger-frame");
              const launcher = messengerFrame?.nextElementSibling as HTMLElement | null;
              if (launcher) {
                launcher.style.setProperty("bottom", "90px", "important");
              }
            });
          });
        }
      });
    };

    const events = ["scroll", "click", "touchstart", "mousemove"];
    events.forEach((e) =>
      window.addEventListener(e, loadIntercom, { once: true, passive: true })
    );
    const timer = setTimeout(loadIntercom, 8000);

    return () => {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, loadIntercom));
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.Intercom) return;
    window.Intercom("update", { hide_default_launcher: isGamePage });
  }, [isGamePage]);

  return null;
};

export default IntercomProvider;
