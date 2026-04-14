import { Popover, PopoverContent, PopoverTrigger } from '@heroui/popover';
import React, { FC } from 'react';
import { INotification } from '@/shared/types/interfaces/notification.interface';
import NotificationCard from '@/shared/components/Header/components/Notifications/components/NotificationCard/NotificationCard';
import {getTranslations} from "next-intl/server";

interface Props {
  notifications: INotification[];
}

const Notifications: FC<Props> = async (props) => {
  const t = await getTranslations();
  return (
    <Popover>
      <PopoverTrigger>
        <button
          type="button"
          className="relative transition-all duration-100 hover:shadow-lg hover:shadow-purple-500/50 hover:bg-gradient-to-r hover:from-purple-500 hover:via-purple-600 hover:to-purple-700 p-2.5 md:mr-1 text-gray-500 rounded-lg hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-violet-700"
        >
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 14 20"
          >
            <path d="M12.133 10.632v-1.8A5.406 5.406 0 0 0 7.979 3.57.946.946 0 0 0 8 3.464V1.1a1 1 0 0 0-2 0v2.364a.946.946 0 0 0 .021.106 5.406 5.406 0 0 0-4.154 5.262v1.8C1.867 13.018 0 13.614 0 14.807 0 15.4 0 16 .538 16h12.924C14 16 14 15.4 14 14.807c0-1.193-1.867-1.789-1.867-4.175ZM3.823 17a3.453 3.453 0 0 0 6.354 0H3.823Z" />
          </svg>
          {!!props.notifications.length && (
            <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-2 -end-2 dark:border-gray-900">{props.notifications.length}</div>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent className="p-0 text-sm shadow-lg shadow-purple-500/10 dark:shadow-lg dark:shadow-purple-800/20 bg-gray-800 mt-4 text-white rounded-xl top-8 right-0 overflow-hidden my-4 w-64 max-w-sm md:w-72">
        <div className="w-full block py-2 px-4 text-base font-medium text-center bg-gray-50 dark:bg-gray-900 text-white">
          {t('notifications.title')}
        </div>
        <div className="p-2 bg-gray-800 max-h-80 overflow-scroll no-scrollbar">
          {props.notifications.length ? (
            props.notifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
              />
            ))
          ) : (
            <div>
              <div className="flex flex-col items-center justify-center py-10">
                <div className="text-gray-500 font-normal text-sm mt-2 dark:text-gray-400">
                  {t('notifications.noNotifications')}
                </div>
              </div>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default Notifications;
