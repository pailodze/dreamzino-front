"use client";

import { FC, ReactNode, useEffect } from "react";
import useAuthStore from "@/shared/stores/auth.store";
import useBalanceStore from "@/shared/stores/balance.store";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";
import { userService } from "@/shared/services/user.service";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";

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
