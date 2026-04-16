"use client";
import { IMobileNavbarItem } from "@/components/layout/mobile-navbar/types/interfaces/mobile-navbar-menu-item";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet";
import { usePathname } from "@/i18n/navigation";
import HomeIcon from "@/components/ui/icons/HomeIcon";
import ProfileIcon from "@/components/ui/icons/ProfileIcon";
import SupportIcon from "@/components/ui/icons/SupportIcon";
import useSideMenuStore from "@/store/side-menu";
import NavbarMenuIcon from "@/components/ui/icons/NavbarMenuIcon";
import { IUser } from "@/types/user";
import useDialogsStore from "@/features/dialogs/stores";
import { show as showIntercom } from "@intercom/messenger-js-sdk";
import { PROFILE_ROUTES } from "@/config";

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
      href: PROFILE_ROUTES.Dashboard,
      isActive: pathName.startsWith('/profile'),
    }
  ];

  const openWallet = useOpenWallet();
  const isDepositActive = isDialogActive(DialogsEnum.WalletDialog);
  const onDepositClick = () => openWallet({ tab: "deposit" });
  const onWithdrawClick = () => openWallet({ tab: "withdraw" });

  return { LEFT_NAVBAR_ITEMS, RIGHT_NAVBAR_ITEMS, isDepositActive, onDepositClick, onWithdrawClick };
};
