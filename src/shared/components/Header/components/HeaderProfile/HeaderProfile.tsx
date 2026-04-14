'use client';
import { IUser } from '@/shared/types/interfaces/user.interface';
import { FC, useState } from 'react';
import { IVipLevel } from '@/shared/types/interfaces/vip-level.interface';
import { Popover, PopoverContent, PopoverTrigger } from '@heroui/popover';
import Image from 'next/image';
import LogoutButton from '@/shared/components/Header/components/HeaderProfile/components/LogoutButton/LogoutButton';
import { Link } from '@/i18n/navigation';
import { useDialog } from '@/shared/hooks/use-dialog/use-dialog.hook';
import { DialogsEnum } from '@/shared/utils/dialog-manager/types/enums/dialogs-enum';

interface Props {
  user: IUser;
  vip: IVipLevel;
}

const HeaderProfile: FC<Props> = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const { open } = useDialog();

  const onClick = () => {
    setIsOpen(false);
  };

  const onWalletOpen = () => {
    open(DialogsEnum.WalletDrawer, {});
  };

  return (
    <>
      <Popover
        isOpen={isOpen}
        onOpenChange={(val) => setIsOpen(val)}
        onClose={() => setIsOpen(false)}
        placement={'bottom-end'}
      >
        <PopoverTrigger>
          <div className="relative cursor-pointer">
            <Image
              className="rounded-full ring-2 ring-gray-300 dark:ring-gray-500"
              alt="Bordered avatar"
              width={32}
              height={32}
              src={props.user.avatar.fileUrl}
            />
            {props.vip.level?.number && (
              <div className="absolute inline-flex items-center justify-center w-5 h-5 text-[8px] font-bold text-white bg-violet-500 border-2 border-white rounded-full -bottom-2 -right-2 dark:border-gray-900">
                {props.vip.level.number}
              </div>
            )}
          </div>
        </PopoverTrigger>
        <PopoverContent className="p-0 shadow-lg shadow-purple-500/10 dark:shadow-lg dark:shadow-purple-800/20  bg-white rounded-xl w-64 md:w-72 dark:bg-gray-700 dark:divide-gray-600">
          <div className="p-3 text-sm text-gray-900 dark:text-white w-full">
            <div className="shadow-xl shadow-purple-500/10 dark:shadow-lg dark:shadow-purple-800/40 rounded-lg p-3 bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 flex items-center">
              <Image
                className="rounded-full"
                width={36}
                height={36}
                alt="Bordered avatar"
                src={props.user.avatar.fileUrl}
              />
              <div className="ml-2">
                <div className="font-medium ">{props.user.username}</div>
                <div className="truncate text-xs">{props.user.email}</div>
              </div>
            </div>
          </div>
          {props.vip && (
            <div className="p-3 w-full">
              <div className="flex text-white text-sm mb-1.5 justify-between">
                <div>Level {props.vip.level.number}</div>
                <div>{props.vip.progressPercentageToNextLevel} %</div>
                <div>Level {props.vip.level.number + 1}</div>
              </div>
              <div className="mb-1.5 h-3 overflow-hidden rounded-full bg-gray-300">
                <div
                  style={{
                    width: props.vip.progressPercentageToNextLevel + '%',
                  }}
                  className="h-3 animate-pulse rounded-full bg-gradient-to-bl from-indigo-300 via-violet-400 to-purple-700"
                ></div>
              </div>
            </div>
          )}
          <ul className="py-3 text-sm text-gray-700 dark:text-gray-200 w-full">
            <li>
              <a
                onClick={() => {
                  onClick()
                  onWalletOpen()
                }}
                className="px-4 py-2 m-2 cursor-pointer rounded-md bg-gray-600 hover:bg-gray-500 flex items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 mr-2 fill-white"
                  viewBox="0 0 512 512"
                >
                  <path d="M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V192c0-35.3-28.7-64-64-64H80c-8.8 0-16-7.2-16-16s7.2-16 16-16H448c17.7 0 32-14.3 32-32s-14.3-32-32-32H64zM416 272a32 32 0 1 1 0 64 32 32 0 1 1 0-64z" />
                </svg>
                Wallet
              </a>
            </li>
            <li>
              <Link
                onClick={onClick}
                href={'/account/account-details'}
                className="flex items-center px-4 py-2 m-2 rounded-md bg-gray-600 hover:bg-gray-500"
              >
                <svg
                  className="w-4 h-4 mr-2 fill-white"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                >
                  <path d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z" />
                </svg>
                Profile
              </Link>
            </li>
            <li>
              <Link
                onClick={onClick}
                href={'/images/bonus'}
                className="flex items-center px-4 py-2 m-2 rounded-md bg-gray-600 hover:bg-gray-500"
              >
                <svg
                  className="w-4 h-4 mr-2 fill-white"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <path d="M190.5 68.8L225.3 128H224 152c-22.1 0-40-17.9-40-40s17.9-40 40-40h2.2c14.9 0 28.8 7.9 36.3 20.8zM64 88c0 14.4 3.5 28 9.6 40H32c-17.7 0-32 14.3-32 32v64c0 17.7 14.3 32 32 32H480c17.7 0 32-14.3 32-32V160c0-17.7-14.3-32-32-32H438.4c6.1-12 9.6-25.6 9.6-40c0-48.6-39.4-88-88-88h-2.2c-31.9 0-61.5 16.9-77.7 44.4L256 85.5l-24.1-41C215.7 16.9 186.1 0 154.2 0H152C103.4 0 64 39.4 64 88zm336 0c0 22.1-17.9 40-40 40H288h-1.3l34.8-59.2C329.1 55.9 342.9 48 357.8 48H360c22.1 0 40 17.9 40 40zM32 288V464c0 26.5 21.5 48 48 48H224V288H32zM288 512H432c26.5 0 48-21.5 48-48V288H288V512z" />
                </svg>
                Bonus
              </Link>
            </li>
            <li>
              <Link
                href={'/level-up'}
                onClick={onClick}
                className="flex items-center px-4 py-2 m-2 rounded-md bg-gray-600 hover:bg-gray-500"
              >
                <svg
                  className="w-4 h-4 mr-2 fill-white"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <path d="M4.1 38.2C1.4 34.2 0 29.4 0 24.6C0 11 11 0 24.6 0H133.9c11.2 0 21.7 5.9 27.4 15.5l68.5 114.1c-48.2 6.1-91.3 28.6-123.4 61.9L4.1 38.2zm503.7 0L405.6 191.5c-32.1-33.3-75.2-55.8-123.4-61.9L350.7 15.5C356.5 5.9 366.9 0 378.1 0H487.4C501 0 512 11 512 24.6c0 4.8-1.4 9.6-4.1 13.6zM80 336a176 176 0 1 1 352 0A176 176 0 1 1 80 336zm184.4-94.9c-3.4-7-13.3-7-16.8 0l-22.4 45.4c-1.4 2.8-4 4.7-7 5.1L168 298.9c-7.7 1.1-10.7 10.5-5.2 16l36.3 35.4c2.2 2.2 3.2 5.2 2.7 8.3l-8.6 49.9c-1.3 7.6 6.7 13.5 13.6 9.9l44.8-23.6c2.7-1.4 6-1.4 8.7 0l44.8 23.6c6.9 3.6 14.9-2.2 13.6-9.9l-8.6-49.9c-.5-3 .5-6.1 2.7-8.3l36.3-35.4c5.6-5.4 2.5-14.8-5.2-16l-50.1-7.3c-3-.4-5.7-2.4-7-5.1l-22.4-45.4z" />
                </svg>
                Level Up
              </Link>
            </li>
          </ul>
          <LogoutButton />
        </PopoverContent>
      </Popover>
    </>
  );
};

export default HeaderProfile;
