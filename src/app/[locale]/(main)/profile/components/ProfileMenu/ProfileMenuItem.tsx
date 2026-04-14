"use client";

import { FC, ReactNode, cloneElement, isValidElement } from "react";
import { Button } from "@heroui/button";
import Link from "next/link";
import clsx from "clsx";

interface ProfileMenuItemProps {
  icon?: ReactNode;
  children: ReactNode;
  href?: string;
  isActive: boolean;
  onClick?: () => void;
}

const ProfileMenuItem: FC<ProfileMenuItemProps> = ({ icon, children, href, isActive, onClick }) => {
  const as = !!href ? Link : 'button';

  return (
    <Button onPress={() => onClick?.()} as={as} href={href ? href : undefined} className={clsx("flex items-center justify-start gap-2 min-h-[44px] min-w-0 w-full h-[44px] px-3 py-2.5 rounded-[8px] bg-elevation-dark font-gilroy font-normal text-[14px] leading-[18px] data-[hover=true]:bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_24.28%,rgba(153,153,153,0)_84.71%)]", {
      'text-primary': isActive,
      'bg-[linear-gradient(90deg,rgba(251,206,4,0.12)_0%,rgba(149,122,2,0)_100%)]': isActive
    })}>
      {icon && <span className="flex-shrink-0">
        {isValidElement(icon)
          ? cloneElement(icon, { color: isActive ? '#FBCE04' : 'white' } as any)
          : icon
        }
      </span>}
      <span>{children}</span>
    </Button>
  );
};

export default ProfileMenuItem;
