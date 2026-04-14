import clsx from "clsx";
import {Button} from "@heroui/button";
import useSideMenuStore from "@/shared/stores/side-menu.store";
import {FC} from "react";
import {Link} from "@/i18n/navigation";
import {usePathname} from "next/navigation";
import {IMenuItem} from "../Menu";
import {useViewport} from "@/shared/hooks/use-viewport-hook";

interface Props {
    item: IMenuItem;
}

const MenuItem: FC<Props> = ({
                                 item: {
                                     icon,
                                     label,
                                     href,
                                     onClick: itemOnClick,
                                     newsCount,
                                     variant = "default",
                                 }
                             }) => {
    const {isOpen, close} = useSideMenuStore();
    const pathname = usePathname();
    const isActive = href ? pathname.endsWith(href) : false;
    const {isDesktop} = useViewport();

    const isOutline = variant === "outline";

    const handleClick = () => {
        if (itemOnClick) {
            itemOnClick();
        }
        if (!isDesktop) {
            close();
        }
    }

    const buttonContent = (
        <>
            <div className="flex items-center">
                <div className={clsx(
                    "flex items-center justify-center shrink-0",
                    isOpen && isOutline ? "w-auto h-auto mr-2" : "w-[42px] h-[42px]"
                )}>
                    {icon}
                </div>
                {isOpen && (
                    <span className={clsx(
                        "font-montserrat font-semibold text-[12.8px] leading-[18px] whitespace-nowrap flex items-center gap-1",
                        isOutline ? "text-secondary" : "text-white"
                    )}>
                        {label}
                        {isOutline && (
                            <span className="w-1 h-1 rounded-full bg-[#2AFF7C] shrink-0" />
                        )}
                    </span>
                )}
            </div>
            {newsCount && isOpen && (
                <span className="flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-primary text-white font-montserrat font-semibold text-[10px]">
                    {newsCount}
                </span>
            )}
        </>
    );

    const buttonClassName = clsx(
        "min-h-[42px] h-[42px] min-w-0 rounded-2xl flex items-center justify-between data-[hover=true]:!opacity-100 transition-colors",
        isOutline
            ? "bg-transparent border border-secondary-stroke"
            : "bg-card-mid data-[hover=true]:bg-card-light",
        isOpen ? clsx("w-full px-0", isOutline && "justify-center") : "w-[42px] px-0 justify-center",
        isActive && !isOutline && "bg-card-light"
    );

    if (href) {
        return (
            <Button
                onPress={handleClick}
                prefetch={true}
                as={Link}
                href={href}
                scroll={true}
                className={buttonClassName}
            >
                {buttonContent}
            </Button>
        );
    }

    return (
        <Button
            onPress={handleClick}
            className={buttonClassName}
        >
            {buttonContent}
        </Button>
    );
}

export default MenuItem;
