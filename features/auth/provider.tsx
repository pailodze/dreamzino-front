"use client";

import { FC, ReactNode, useEffect } from "react";
import useAuthStore from "@/store/auth";
import useBalanceStore from "@/store/balance";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";
import { userService } from "@/features/profile/services/user";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";

interface Props {
  isAuthorized: boolean;
  children: ReactNode;
}

const AuthProvider: FC<Props> = ({ isAuthorized, children }) => {
  const setIsAuthorized = useAuthStore((state) => state.setIsAuthorized);
  const fetchUser = useAuthStore((state) => state.fetchUser);
  const fetchBalances = useBalanceStore((state) => state.fetchBalances);
  const { open } = useDialog();

  useEffect(() => {
    setIsAuthorized(isAuthorized);

    if (isAuthorized) {
      fetchUser().then(() => {
        const user = useAuthStore.getState().user;
        if (user) {
          gtag.identify(String(user.id));
          amp.identify(String(user.id), {
            email: user.email,
            username: user.username,
          });

          if (user.frozen) {
            open(DialogsEnum.FrozenAccountDialog, {});
          }
        }
      });
      fetchBalances();
    }
  }, [isAuthorized, setIsAuthorized, fetchUser, fetchBalances]);

  // Send GA client_id to backend when user returns with valid session
  useEffect(() => {
    if (isAuthorized) {
      const timer = setTimeout(() => {
        const gaClientId = gtag.getClientId();
        if (gaClientId) {
          userService.updateGaClientId(gaClientId).catch(() => {});
        }
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isAuthorized]);

  return <>{children}</>;
};

export default AuthProvider;
