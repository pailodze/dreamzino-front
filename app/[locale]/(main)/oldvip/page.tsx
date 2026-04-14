import BonusTable from "@/features/vip-club-legacy/components/bonus-table";
import VipBonuses from "@/features/vip-club-legacy/components/vip-bonuses";
import { userService } from "@/features/profile/services/user";
import UserRank from "@/features/vip-club-legacy/components/user-rank/UserRank";
import clsx from "clsx";
import { levelsService } from "@/features/profile/services/levels";

const Vip = async () => {
  const [user, level, levels] = await Promise.all([
    userService.getMe(),
    userService.getUserLevel(),
    levelsService.getLevels(),
  ]);

  return (
    <div
      className={clsx("flex flex-col mt-6 md:mt-11 lg:mt-12 gap-8 lg:gap-12 py-8 lg:py-0", {
        "pt-6": user.data,
      })}
    >
      {/* {!user.data && <HeroSection />} */}
      <div className="flex items-center justify-center px-4 md:px-10">
        <div className="max-w-content w-full flex flex-col gap-3 lg:gap-16">
          {user.data && <UserRank userLevel={level.data} />}
          <BonusTable userLevel={level.data} />
          <VipBonuses />
        </div>
      </div>
    </div>
  );
};

export default Vip;
