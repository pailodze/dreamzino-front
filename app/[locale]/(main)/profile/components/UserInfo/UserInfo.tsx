'use client'

import {IUser} from "@/shared/types/interfaces/user.interface";
import ChevronRight from "@/shared/components/Icons/ChevronRight";
import LvlIcon from "@/shared/components/Icons/LvlIcon";
import {Button} from "@heroui/button";
import Link from "next/link";
import {FC} from "react";
import Image from "next/image";
import {formatCurrency} from "@/shared/helpers/format-currency";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import ProfileDepositIcon from "@/shared/components/Icons/ProfileDepositIcon";
import ProfileWithdrawIcon from "@/shared/components/Icons/ProfileWithdrawIcon";
import {useTranslations} from "next-intl";

interface Props {
    user: IUser;
    totalBalanceAmount: number;
}

const UserInfo: FC<Props> = ({user, totalBalanceAmount}) => {
    const {open} = useDialog();
    const t = useTranslations();

    const onDepositClick = () => {
        open(DialogsEnum.DepositDialog, {})
    }

    const onWithdrawClick = () => {
        open(DialogsEnum.WithdrawDialog, {});
    }

    const onRenameClick = () => {
        open(DialogsEnum.UpdateNicknameDialog, {currentNickname: user.nickname});
    }
 
    return (
        <div className="flex flex-col gap-3 relative rounded-[12px] bg-elevation md:bg-transparent pt-5 p-4 md:p-0 overflow-hidden md:overflow-visible">
                    <div className="absolute w-full blur-[69px] h-full top-0 flex items-center justify-center z-1">
                      <Image
                                    src="/images/profile/profile-blur-image.png"
                                    alt={user.nickname}
                                    width={680}
                                    height={400}
                                    quality={100}
                                />  
                    </div>
            <div className="flex flex-col gap-3">
                <div className="flex justify-center z-10">
                    <div className="w-[100px] h-[100px] rounded-full bg-[#43242E] flex items-center justify-center">
                                <Image
                                    src="/images/avatar.png"
                                    alt={user.nickname}
                                    width={64}
                                    height={49}
                                    quality={100}
                                />
                        </div>
                </div>
                <div className="flex flex-col  gap-2 text-center z-10">
                    <div className="flex justify-center gap-[3px]">
                        <span className="font-gilroy font-semibold " >{user.nickname}</span>
                        <button
                            type="button"
                            onClick={onRenameClick}
                            className=" flex items-center justify-center rounded-lg   transition-colors"
                            aria-label="Rename nickname"
                        >
                            <Image src="/images/rename.png" alt="Rename nickname" width={22} height={22}/>
                        </button>
                    </div>
                    <div className="flex justify-center gap-2 text-lg font-bold">
                        
                        <span className="font-bold text-white font-gilroy text-[20px] leading-[24px]">
                        {formatCurrency(totalBalanceAmount)}
                    </span>
                    </div>
                </div>
            </div>
            <div className="relative z-[2] flex items-center justify-center w-full gap-2">
                {user.frozen || user.selfExcluded ? (
                    <div className="w-full h-[44px] px-3 py-2.5 rounded-[8px] bg-destructive/10 flex items-center justify-center font-gilroy font-semibold text-[14px] leading-[18px] text-destructive">
                        {t('auth.accountFrozen')}
                    </div>
                ) : (
                    <>
                        <Button onPress={onDepositClick} fullWidth
                                className="h-[44px] px-3 py-2.5 rounded-[8px] bg-primary flex items-center gap-2 font-gilroy font-semibold text-[14px] leading-[18px] text-black">
                            <ProfileDepositIcon/>
                            <span>{t('wallet.deposit')}</span>
                        </Button>
                        <Button onPress={onWithdrawClick} fullWidth
                                className="h-[44px] px-3 py-2.5 rounded-[8px] bg-primary/10 flex items-center gap-2 font-gilroy font-semibold text-[14px] leading-[18px] text-primary">
                            <ProfileWithdrawIcon/>
                            <span>{t('wallet.withdraw')}</span>
                        </Button>
                    </>
                )}
            </div>
        </div>
    )
}

export default UserInfo;