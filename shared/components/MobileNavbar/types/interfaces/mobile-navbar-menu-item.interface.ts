import { JSX } from "react";

export interface IMobileNavbarItem {
  href?: string;
  icon: JSX.Element;
  onClick?: () => void;
  title: string;
  isActive: boolean;
  titleClassName?: string;
  iconColor?: string;
  isAuthorized?: boolean;
  showBadge?: boolean;
}
