import VipHero from "../VipHero/VipHero";
import VipMe from "../VipMe/VipMe";
import VipInfo from "../VipInfo/VipInfo";
import VipCards from "../VipCards/VipCards";
import BonusTable from "../BonusTable/BonusTable";
import {IUser} from "@/shared/types/interfaces/user.interface";
import {IVipLevel} from "@/shared/types/interfaces/vip-level.interface";
import {ILevel} from "@/shared/types/interfaces/level.interface";
import {IData} from "@/shared/api/types/interfaces/data.interface";

interface VipPageProps {
    user: IData<IUser>;
    userLevel: IData<IVipLevel>;
    levels: IData<ILevel[]>;
}

const VipPage = ({user, userLevel, levels}: VipPageProps) => {
    const isLoggedIn = user?.data;

    return (
        <div className="flex flex-col justify-center items-center md:px-10 relative z-10 py-5">
            <div className="max-w-[1276px] flex flex-col gap-5 w-full">
                <div className="flex flex-col w-full">
                    <VipHero isLoggedIn={!!isLoggedIn}/>
                </div>

                {isLoggedIn ? (
                    <>
                        <div className="flex flex-col md:flex-row gap-4 w-full md:items-stretch">
                            <div className="w-full md:flex-1 flex">
                                <VipMe user={user} userLevel={userLevel}/>
                            </div>
                            <div className="w-full md:flex-1 flex">
                                <VipInfo levels={levels} isLoggedIn={!!isLoggedIn}/>
                            </div>
                        </div>
                        <div className="flex flex-col w-full">
                            <BonusTable userLevel={userLevel.data} isLoggedIn={true}/>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="flex flex-col w-full">
                            <BonusTable userLevel={userLevel.data} isLoggedIn={false}/>
                        </div>
                        <div className="flex flex-col w-full">
                            <VipInfo levels={levels} isLoggedIn={false}/>
                        </div>
                    </>
                )}

                {/* VIP Cards */}
                <div className="flex flex-col w-full">
                    <VipCards/>
                </div>
            </div>
        </div>
    );
}
export default VipPage;