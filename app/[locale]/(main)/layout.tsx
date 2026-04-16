import React, { FC, ReactNode } from "react";
import SideNav from "@/components/layout/side-nav/SideNav";
import Footer from "@/components/layout/footer/Footer";
import MainLayoutProvider from "@/providers/MainLayoutProvider";
import MobileNavbar from "@/components/layout/mobile-navbar/MobileNavbar";
import { categoriesService } from "@/features/game/services/categories";
import { transactionsService } from "@/features/transactions/services/transactions";
import { TransactionStatusEnum } from "@/types/enums/transaction-status";
import { TransactionTypeEnum } from "@/types/enums/transaction-type";
import { notificationsService } from "@/features/notifications/services/notifications";
import { userService } from "@/features/profile/services/user";
import { dailyWagerProgressService } from "@/features/profile/services/daily-wager-progress";
import Header from "@/components/layout/header/Header";
import Providers from "@/providers";

import { getCachedUser } from "@/lib/cached-data";
import { cookies } from "next/headers";
import { getCookieName } from "@/lib/get-cookie-name";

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
    <Providers transactions={transactions.data ?? []} isAuthorized={isAuthorized}>
      <Header />
      <div data-layout="sidenav">
        <SideNav
          isUserSelfExcludedOrFrozen={isUserSelfExcludedOrFrozen}
          gameCategories={categories.data ?? []}
          isUserLoggedIn={isAuthorized}
        />
      </div>
      <MainLayoutProvider>
        {props.children}
        <div data-layout="footer"><Footer /></div>
        <div data-layout="mobile-navbar"><MobileNavbar /></div>
      </MainLayoutProvider>
    </Providers>
  );
};

export default MainLayout;
