import { notificationsService } from "@/features/notifications/services/notifications";
import { userService } from "@/features/profile/services/user";
import { Link } from "@/i18n/navigation";
import { getCookieName } from "@/lib/get-cookie-name";
import { IData, IDataBase } from "@/types/api";
import { INotification } from "@/types/notification";
import { IUser } from "@/types/user";
import dynamic from "next/dynamic";
import { cookies } from "next/headers";
import BalanceDisplay from "./components/Balance/Balance";
import HeaderWrapper from "./components/HeaderWrapper";
import MenuButton from "./components/MenuButton";
import NavLinks from "./components/NavLinks";
import NotificationsButton from "./components/NotificationsButton";
import Profile from "./components/Profile";

const AuthButtons = dynamic(() => import("./components/AuthButtons"));
const Search = dynamic(() => import("./components/Search"));

const Header = async () => {
  const cookieStore = await cookies();
  const hasToken = !!cookieStore.get(getCookieName("accessToken"))?.value;

  let user: IData<IUser> = {
    status: 0,
    ok: false,
    data: null,
    message: "",
    errors: {},
    error: "",
  };
  let notifications: IData<INotification<never>[]> = {
    status: 0,
    ok: false,
    message: "",
    errors: {},
    error: "",
    data: [] as never[],
  };

  if (hasToken) {
    [user, notifications] = (await Promise.all([
      userService.getMe(),
      notificationsService.getNotifications({ viewed: "false" }),
    ])) as [typeof user, typeof notifications];
  }

  const isAuthorized = !!user.data;
  const unreadNotificationsCount = notifications.data?.length ?? 0;

  return (
    <HeaderWrapper>
      <div className="flex items-center gap-4 lg:gap-[18px] h-full">
        <div className="hidden lg:flex h-full">
          <MenuButton />
        </div>
        <div className="flex items-center gap-4 lg:gap-[64px] h-full">
          <div className="shrink-0 pt-[3px] pb-[9px]"> 
            <Link href="/" className="h-full w-auto">
              <img src="/logo.png" alt="Dreamzino" className="h-full w-auto" />
            </Link>
          </div>
          <div className="hidden lg:flex h-full">
            <NavLinks />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-[22px] lg:gap-6">
        <div className="hidden lg:block">
          <Search />
        </div>

        {isAuthorized ? (
          <div className="flex items-cetner gap-[16px] shrink-0">
            <div className="shrink-0">
              <BalanceDisplay />
            </div>
            <div className="shrink-0">
              <Profile
                unreadNotificationsCount={unreadNotificationsCount}
              />
            </div>
            <div className="hidden shrink-0 lg:block ">
              <NotificationsButton
                unreadNotificationsCount={unreadNotificationsCount}
              />
            </div>
          </div>
        ) : (
          <>
            <AuthButtons />
          </>
        )}
      </div>
    </HeaderWrapper>
  );
};

export default Header;
