import dynamic from "next/dynamic";
import ProfileButton from "./components/ProfileButton/ProfileButton";
import BalanceDisplay from "./components/Balance/Balance";
import NotificationsButton from "@/shared/components/Header/components/NotificationsButton/NotificationsButton";
import HeaderWrapper from "./components/HeaderWrapper/HeaderWrapper";
import MenuButton from "./components/MenuButton/MenuButton";
import NavLinks from "./components/NavLinks/NavLinks";
import {Link} from "@/i18n/navigation";
import {cookies} from "next/headers";
import {getCookieName} from "@/shared/utils/get-cookie-name/get-cookie-name";
import {userService} from "@/shared/services/user.service";
import {notificationsService} from "@/shared/services/notifications.service";
import RewardIcon from "@/shared/components/Icons/RewardIcon";

const AuthButtons = dynamic(() => import("./components/AuthButtons/AuthButtons"));
const Search = dynamic(() => import("./components/Search/Search"));

const Header = async () => {
    const cookieStore = await cookies();
    const hasToken = !!cookieStore.get(getCookieName("accessToken"))?.value;

    let user = {ok: false, data: null as null};
    let balances = {ok: false, data: [] as never[]};
    let notifications = {ok: false, data: [] as never[]};

    if (hasToken) {
        [user, balances, notifications] = await Promise.all(
            [userService.getMe(),
                userService.getBalances(),
                notificationsService.getNotifications({viewed: 'false'}),
            ]
        ) as [typeof user, typeof balances, typeof notifications];
    }

    const isAuthorized = !!user.data;
    const activeCryptoCurrency = user.data?.activeCryptoCurrency;
    const unreadNotificationsCount = notifications.data?.length ?? 0;

    return (
        <HeaderWrapper>
            {/* Left section */}
            <div className="flex items-center h-full">
                <div className="flex items-center">
                    <div className="hidden lg:flex">
                        <MenuButton />
                    </div>
                    <div className="hidden lg:block w-[18px]" />
                    <Link href='/'>
                        <img
                            src="/logo.png"
                            alt="Dreamzino"
                            className="h-9 lg:h-8 w-auto"
                        />
                    </Link>
                </div>
                <div className="lg:ml-[69px]">
                    <NavLinks />
                </div>
            </div>

            {/* Right section */}
            <div className="flex items-center gap-4">
                {isAuthorized ? (
                    <>
                        <Search />
                        <div className='lg:hidden'>
                            <NotificationsButton icon={<RewardIcon />} unreadNotificationsCount={unreadNotificationsCount}/>
                        </div>
                        <BalanceDisplay
                            activeCryptoCurrency={activeCryptoCurrency!}
                            balances={balances.data}
                        />
                        <div className="hidden lg:flex items-center gap-2">
                            <NotificationsButton unreadNotificationsCount={unreadNotificationsCount}/>
                            <ProfileButton/>
                        </div>
                    </>
                ) : (
                    <>
                        <Search />
                        <AuthButtons />
                    </>
                )}
            </div>
        </HeaderWrapper>
    );
}

export default Header;
