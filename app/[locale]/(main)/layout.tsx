import React, { FC, ReactNode } from "react";
import SocketProvider from "@/shared/providers/SocketProvider";
import AffiliateDataProvider from "@/shared/providers/AffiliateDataProvider/AffiliateDataProvider";
import SideNav from "@/shared/components/SideNav/SideNav";
import Footer from "@/shared/components/Footer/Footer";
import MainLayoutProvider from "@/shared/providers/MainLayoutProvider/MainLayoutProvider";
import DialogsProvider from "@/shared/providers/DialogsProvider/DialogsProvider";
import MobileNavbar from "@/shared/components/MobileNavbar/MobileNavbar";
import { categoriesService } from "@/shared/services/categories.service";
import PwaProvider from "@/shared/providers/PwaProvider/PwaProvider";
import { transactionsService } from "@/shared/services/transactions.service";
import { TransactionStatusEnum } from "@/shared/types/enums/transaction-status.enum";
import { TransactionTypeEnum } from "@/shared/types/enums/transaction-type.enum";
import { notificationsService } from "@/shared/services/notifications.service";
import { userService } from "@/shared/services/user.service";
import { dailyWagerProgressService } from "@/shared/services/daily-wager-progress.service";
import Header from "@/shared/components/Header/Header";
import AuthProvider from "@/shared/providers/AuthProvider/AuthProvider";
import FingerprintProvider from "@/shared/providers/FingerprintProvider/FingerprintProvider";

import { getCachedUser } from "@/shared/api/cached-data";
import { cookies } from "next/headers";
import { getCookieName } from "@/shared/utils/get-cookie-name/get-cookie-name";

interface Props {
  children: ReactNode;
}

const MainLayout: FC<Props> = async (props) => {
  // Check cookie first to skip the user API call entirely for anonymous visitors
  const cookieStore = await cookies();
  const cookieName = getCookieName("accessToken");
  const hasToken = !!cookieStore.get(cookieName)?.value;

  // Batch 1: critical data for layout shell (2 concurrent connections)
  const [user, categories] = await Promise.all([
    hasToken ? getCachedUser() : { data: null },
    categoriesService.getCategories(undefined),
  ]);

  // Batch 2: secondary user data (4 concurrent connections, after batch 1 completes)
  // CF Workers allow max 6 simultaneous connections — batching prevents deadlock
  const [transactions, notifications, ticketStatus, dailyWagerProgress] = await Promise.all([
    hasToken ? transactionsService.getTransactions({
      page: 0,
      size: 5,
      transactionStatus: TransactionStatusEnum.Pending,
      transactionType: TransactionTypeEnum.Deposit,
    }) : { data: [] },
    hasToken ? notificationsService.getNotifications({ viewed: 'false' }) : { data: [] },
    hasToken ? userService.getTicketStatus() : { data: null },
    hasToken ? dailyWagerProgressService.getDailyWagerProgress().catch(() => []) : { data: [] },
  ]);

  const isUserSelfExcludedOrFrozen = user.data
    ? user.data.selfExcluded || user.data.frozen
    : false;

  const isAuthorized = !!user.data;

  return (
    <>
      <FingerprintProvider>
      <SocketProvider transactions={transactions.data}>
        <AffiliateDataProvider>
          <DialogsProvider>
            <AuthProvider isAuthorized={isAuthorized}>
              <PwaProvider>
                <Header />
                <div data-layout="sidenav">
                  <SideNav
                    isUserSelfExcludedOrFrozen={isUserSelfExcludedOrFrozen}
                    gameCategories={categories.data}
                    isUserLoggedIn={isAuthorized}
                  />
                </div>
                <MainLayoutProvider>
                  {props.children}
                  <div data-layout="footer"><Footer /></div>
                  <div data-layout="mobile-navbar"><MobileNavbar /></div>
                </MainLayoutProvider>
              </PwaProvider>
            </AuthProvider>
          </DialogsProvider>
        </AffiliateDataProvider>
      </SocketProvider>
      </FingerprintProvider>
    </>
  );
};

export default MainLayout;
