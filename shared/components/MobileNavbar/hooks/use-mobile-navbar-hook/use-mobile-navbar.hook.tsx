"use client";
import { IMobileNavbarItem } from "@/shared/components/MobileNavbar/types/interfaces/mobile-navbar-menu-item.interface";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { usePathname } from "@/i18n/navigation";
import HomeIcon from "@/shared/components/Icons/HomeIcon";
import ProfileIcon from "@/shared/components/Icons/ProfileIcon";
import SupportIcon from "@/shared/components/Icons/SupportIcon";
import useSideMenuStore from "@/shared/stores/side-menu.store";
import NavbarMenuIcon from "@/shared/components/Icons/NavbarMenuIcon";
import { IUser } from "@/shared/types/interfaces/user.interface";
import useDialogsStore from "@/shared/stores/dialogs.store";
import { show as showIntercom } from "@intercom/messenger-js-sdk";

interface UseMobileNavbarProps {
  user: IUser | null;
}

export const useMobileNavbar = ({ user }: UseMobileNavbarProps) => {
  const { open } = useDialog();
  const { toggle, isOpen: isSideMenuOpen } = useSideMenuStore();
  const pathName = usePathname();
  const { activeDialogs } = useDialogsStore();

  const isDialogActive = (dialogType: DialogsEnum) => {
    return activeDialogs.some((dialog) => dialog.type === dialogType);
  };

  // Left side items (Home, Menu)
  const LEFT_NAVBAR_ITEMS: IMobileNavbarItem[] = [
    {
      title: "Home",
      icon: <HomeIcon />,
      href: '/',
      isActive: pathName === '/',
    },
    {
      title: "Menu",
      icon: <NavbarMenuIcon />,
      onClick: toggle,
      isActive: isSideMenuOpen,
    },
  ];

  // Right side items (Inbox, Profile)
  const RIGHT_NAVBAR_ITEMS: IMobileNavbarItem[] = [
    {
      title: 'Support',
      icon: <SupportIcon />,
      isActive: false,
      onClick: () => showIntercom(),
    },
    {
      title: 'Profile',
      icon: <ProfileIcon />,
      href: '/profile/dashboard',
      isActive: pathName.startsWith('/profile'),
    }
  ];

  const isDepositActive = isDialogActive(DialogsEnum.DepositDialog);
  const onDepositClick = () => open(DialogsEnum.DepositDialog, {});

  return { LEFT_NAVBAR_ITEMS, RIGHT_NAVBAR_ITEMS, isDepositActive, onDepositClick };
};
