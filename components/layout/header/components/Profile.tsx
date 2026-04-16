"use client";
import {FC} from "react";
import {Popover, PopoverContent, PopoverTrigger} from "@heroui/popover";
import {useRouter} from "@/i18n/navigation";
import HeaderProfileIcon from "@/components/ui/icons/HeaderProfileIcon";
import {PROFILE_ROUTES} from "@/config";

interface Props {
    unreadNotificationsCount?: number;
}

const Profile: FC<Props> = ({unreadNotificationsCount = 0}) => {
    const router = useRouter();

    return (
        <div className="relative inline-flex">
            <button
                type="button"
                onClick={() => router.push(PROFILE_ROUTES.Dashboard)}
                className="relative flex items-center justify-center w-8 h-8 rounded-full border-2 border-primary bg-[#1F2432] overflow-hidden cursor-pointer"
                aria-label="Profile"
            >
                <HeaderProfileIcon className="flex-shrink-0 w-5 h-5" />
            </button>
            {unreadNotificationsCount > 0 && (
                <Popover placement="bottom-end">
                    <PopoverTrigger>
                        <button
                            type="button"
                            aria-label={`${unreadNotificationsCount} unread notification${unreadNotificationsCount === 1 ? "" : "s"}`}
                            className="lg:hidden absolute -top-1 -right-1 min-w-[14px] h-[14px] px-1 inline-flex items-center justify-center rounded-full bg-[#FF173E] text-[10px] font-bold text-white leading-none cursor-pointer"
                        >
                            {unreadNotificationsCount}
                        </button>
                    </PopoverTrigger>
                    <PopoverContent>
                        <div className="px-3 py-2 text-sm">
                            {unreadNotificationsCount} unread notification{unreadNotificationsCount === 1 ? "" : "s"}
                        </div>
                    </PopoverContent>
                </Popover>
            )}
        </div>
    );
};

export default Profile;
