'use client'
import { Button } from "@heroui/button";
import { FC } from "react";
import { useRouter } from "@/i18n/navigation";
import HeaderProfileIcon from "@/components/ui/icons/HeaderProfileIcon";
import useHeaderStore from "@/store/header";
import clsx from "clsx";
import { PROFILE_ROUTES } from "@/config";

const ProfileButton: FC = () => {
    const router = useRouter();
    const { isScrolled } = useHeaderStore();

    const onClick = () => {
        router.push(PROFILE_ROUTES.Dashboard);
    }

    return (
        <Button onPress={onClick} className={clsx("flex items-center gap-2 p-2 min-w-0 min-h-0 w-11 rounded-[8px] h-11 transition-colors duration-300", isScrolled ? "bg-elevation-dark" : "bg-elevation md:bg-elevation-dark")}>
            <HeaderProfileIcon className="flex-shrink-0" />
        </Button>
    )
}

export default ProfileButton;