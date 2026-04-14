"use client";

import { Drawer, DrawerBody, DrawerContent, DrawerHeader } from "@heroui/drawer";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import React, { FC, useMemo, useState, useCallback, useRef } from "react";
import { useSwipeDown } from "@/shared/hooks/use-swipe-down/use-swipe-down.hook";
import { useViewport } from "@/shared/hooks/use-viewport-hook";
import NotificationCard
  from "@/shared/components/Header/components/Notifications/components/NotificationCard/NotificationCard";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import useSWR from "swr";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { INotification } from "@/shared/types/interfaces/notification.interface";
import { useTranslations } from "next-intl";
import { NotificationTypeEnum } from "@/shared/types/enums/notification-type.enum";
import NotificationLevelUpCard
  from "@/shared/components/Header/components/Notifications/components/NotificationLevelUpCard/NotificationLevelUpCard";
import NotificationFreeSpinsCard
  from "@/shared/components/Header/components/Notifications/components/NotificationFreeSpinsCard/NotificationFreeSpinsCard";
import NotificationDeposit
  from "@/shared/components/Header/components/Notifications/components/NotificationDeposit/NotificationDeposit";
import NotificationTicket
  from "@/shared/components/Header/components/Notifications/components/NotificationTicket/NotificationTicket";
import NothingHere from "@/shared/components/NothingHere/NothingHere";
import {IVerificationRewardStep} from "@/shared/types/interfaces/verification-reward-step.interface";
import NotificationJourneyCard
  from "@/shared/components/Header/components/Notifications/components/NotificationJourneyCard/NotificationJourneyCard";


const NotificationsDrawer: FC<IDialogProps> = (props) => {
  const t = useTranslations();
  const { isMobile, isTablet } = useViewport();
  const { data } = useSWR(
      "user/notifications?size=20",
    baseFetch<INotification[]>,
  );
  const { data: journey } = useSWR("user/verification-rewards", baseFetch<IVerificationRewardStep[]>)
  const [shouldShowReadNotifications] =
    useState(false);
  const notifications = useMemo(() => data?.data ?? [], [data]);
  const { close } = useDialog();

  const handleClose = useCallback(() => close(props.id), [close, props.id]);
  const scrollableRef = useRef<HTMLDivElement>(null);
  const swipeHandlers = useSwipeDown({ onSwipeDown: handleClose, threshold: 120, scrollableRef });

  const filteredNotifications = useMemo(() => {
    if (shouldShowReadNotifications) return notifications;
    return notifications.filter((notification) => !notification.viewed);
  }, [notifications, shouldShowReadNotifications]);

  const notificationComponents = {
    [NotificationTypeEnum.FREESPIN_REWARD]: NotificationFreeSpinsCard,
    [NotificationTypeEnum.DEFAULT]: NotificationCard,
    [NotificationTypeEnum.LEVEL_UP]: NotificationLevelUpCard,
    [NotificationTypeEnum.BONUS]: NotificationCard,
    [NotificationTypeEnum.DEPOSIT]: NotificationDeposit,
    [NotificationTypeEnum.WAGER_TICKET]: NotificationTicket,
  } as const;
  const hasJourney = useMemo(() => !!(journey?.data?.length && journey.data?.length > 0), [journey]);

  return (
    <Drawer
      isKeyboardDismissDisabled={false}
      isOpen={props.isOpen}
      onClose={handleClose}
      size="full"
      placement={isMobile || isTablet ? "bottom" : "right"}
      hideCloseButton
      classNames={{
        base: isMobile || isTablet ? "" : "!max-w-[375px]",
        closeButton: "hidden",
      }}
    >
      <DrawerContent
        className="flex flex-col items-center p-[10px_16px_20px] gap-3 bg-elevation w-full rounded-none max-h-[80vh] lg:max-h-full lg:h-full"
        onTouchStart={swipeHandlers.onTouchStart}
        onTouchEnd={swipeHandlers.onTouchEnd}
      >
        <DrawerHeader className="flex flex-row items-center justify-between w-full px-0 py-0 ">
          <Heading tag={"h5"} type={HeadingTypeEnum.HeadlineFour}>
            {t('notifications.title')}
          </Heading>
          <button
            onClick={handleClose}
            className="w-8 h-8 flex items-center justify-center bg-elevation-dark hover:bg-elevation rounded-lg transition-colors text-white"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </DrawerHeader>
        <DrawerBody ref={scrollableRef} className="flex flex-1 py-2.5 flex-col w-full sm:items-center lg:items-start gap-3 px-0 no-scrollbar">
          {hasJourney && (<NotificationJourneyCard onClose={handleClose} />)}
          {filteredNotifications.length ? (
            filteredNotifications.map((notification) => {
              const Component = notificationComponents[notification.type];
              return Component ? (
                <Component onClose={handleClose} key={notification.id} notification={notification} />
              ) : null;
            })
          ) : !hasJourney && (
            <div className="flex flex-1 items-center justify-center min-h-full w-full self-center">
              <NothingHere />
            </div>
          )}
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default NotificationsDrawer;
