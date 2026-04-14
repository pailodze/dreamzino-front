'use client'
import { cloneElement, FC, isValidElement } from "react";
import { Link } from "@/i18n/navigation";
import clsx from "clsx";
import { IMobileNavbarItem } from "@/components/layout/mobile-navbar/types/interfaces/mobile-navbar-menu-item.interface";

interface Props {
  item: IMobileNavbarItem;
}

const MenuItem: FC<Props> = (props) => {
  const className = "flex justify-center flex-col items-center gap-1.5 h-full flex-1";

  const innerContent = (
    <>
      <div className="relative">
        {isValidElement(props.item.icon) && cloneElement(props.item.icon, {
          color: props.item.iconColor ?? (props.item.isActive ? '#FBCE04' : '#FFFFFF')
        } as never)}
        {props.item.showBadge && (
          <div className="absolute top-0 right-1 w-2 h-2 bg-[#FF0000] rounded-full" />
        )}
      </div>
      <span className={clsx("font-gilroy font-medium text-[12px] leading-[16px]", {
        'text-primary': props.item.isActive && !props.item.titleClassName,
        [props.item.titleClassName ?? 'text-white']: props.item.titleClassName || !props.item.isActive,
      })}>{props.item.title}</span>
    </>
  );

  if (props.item.href) {
    return (
      <Link
        className={className}
        href={props.item.href}
        onClick={props.item.onClick}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <div onClick={props.item.onClick} className={className}>
      {innerContent}
    </div>
  );
};

export default MenuItem;
