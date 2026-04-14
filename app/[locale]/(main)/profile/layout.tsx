import { userService } from "@/features/profile/services/user";
import { ReactNode } from "react";
import UserInfo from "@/features/profile/components/UserInfo";
import ProfileMenu from "@/features/profile/components/profile-menu/ProfileMenu";
import ProfileMenuMobile from "@/features/profile/components/profile-menu/ProfileMenuMobile";
import Image from "next/image";

interface ProfileLayoutProps {
  children: ReactNode;
}

export default async function ProfileLayout({ children }: ProfileLayoutProps) {
  const [user, balances] = await Promise.all([
    userService.getMe(),
    userService.getBalances(),
  ]);

  const totalBalanceAmount = (balances.data ?? []).reduce((acc, balance) => acc + balance.usdEquivalent, 0);
  const avatarBackground = user?.data?.avatar?.fileUrl;

  return (
    <div className="flex items-center justify-center px-4 md:px-5 pt-4 md:pt-[36px]">
      <div className="max-w-[1280px] w-full grid grid-cols-1 md:grid-cols-[295px_1fr] gap-2 md:gap-2">
        <ProfileMenuMobile />
        <div className="md:flex hidden flex-col gap-2 px-4 pb-4 rounded-[20px] bg-elevation">
          <div className="relative rounded-[20px] overflow-hidden -mx-4">
            <div className="relative px-4 py-4">
              <UserInfo user={user?.data} totalBalanceAmount={totalBalanceAmount} />
            </div>
          </div>
          <ProfileMenu />
        </div>
        <div className="w-full">{children}</div>
      </div>
    </div>
  );
}
