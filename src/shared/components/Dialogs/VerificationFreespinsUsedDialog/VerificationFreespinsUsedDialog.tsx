"use client";

import {FC, useCallback} from "react";
import Image from "next/image";
import {useRouter} from "@/i18n/navigation";
import Dialog from "@/shared/components/Dialogs/Dialog";
import {IDialogProps} from "@/shared/types/interfaces/dialog-props.interface";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {userService} from "@/shared/services/user.service";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";

interface VerificationFreespinsUsedDialogProps extends IDialogProps {
    freespinId?: number;
    totalWonAmountInUsd: number;
    freespinCount: number;
    source: string;
    gameImageUrl: string;
}

const VerificationFreespinsUsedDialog: FC<VerificationFreespinsUsedDialogProps> = (props) => {
    const {close, open} = useDialog();
    const router = useRouter();

    const acknowledge = useCallback(() => {
        if (props.freespinId) {
            userService.acknowledgeFreespin(props.freespinId).catch(() => {});
        }
    }, [props.freespinId]);

    const handleClose = useCallback(() => {
        acknowledge();
        close(props.id);
    }, [acknowledge, props.id, close]);

    const handleContinueJourney = useCallback(() => {
        acknowledge();
        close(props.id);
        router.push("/cosmic-casino");
    }, [acknowledge, props.id, close, router]);

    const handleWithdraw = useCallback(() => {
        acknowledge();
        close(props.id);
        open(DialogsEnum.WithdrawDialog, {});
    }, [acknowledge, props.id, close, open]);

    const handleContinuePlaying = useCallback(() => {
        acknowledge();
        close(props.id);
    }, [acknowledge, props.id, close]);

    const hasWon = props.totalWonAmountInUsd > 0;
    const formattedAmount = props.totalWonAmountInUsd.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return (
        <Dialog title="You Won" {...props} placement="center" className="max-w-[392px] !rounded-[12px]" onClose={handleClose}>
            <div className="flex flex-col items-center gap-[16px]">
                {/* Game image */}
                <div className="w-[124px] h-[124px] rounded-full overflow-hidden">
                    <Image
                        src={props.gameImageUrl}
                        alt=""
                        width={124}
                        height={124}
                        className="object-cover w-full h-full"
                    />
                </div>

                {/* Result text */}
                <div className="flex flex-col gap-[4px] items-center text-center capitalize">
                    <p className="font-gilroy font-semibold text-[20px] leading-[24px] text-white">
                        {hasWon ? "Congratulations, You Have Won" : "Unfortunately, You Have Won"}
                    </p>
                    <p className="font-gilroy font-bold text-[32px] leading-[36px] text-[#fbce04]">
                        ${formattedAmount}
                    </p>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-[8px] w-full">
                    <button
                        onClick={handleContinueJourney}
                        className="w-full py-[12px] px-[16px] bg-[#fbce04] rounded-[8px] font-gilroy font-semibold text-[14px] leading-[16px] text-[#000514]"
                    >
                        Continue Journey
                    </button>
                    <button
                        onClick={handleWithdraw}
                        className="w-full py-[12px] px-[16px] bg-[rgba(251,206,4,0.1)] rounded-[8px] font-gilroy font-semibold text-[14px] leading-[16px] text-[#fbce04]"
                    >
                        Withdraw Winnings
                    </button>
                    <button
                        onClick={handleContinuePlaying}
                        className="w-full py-[12px] px-[16px] bg-[#302e3b] rounded-[8px] font-gilroy font-semibold text-[14px] leading-[16px] text-white"
                    >
                        Continue Playing
                    </button>
                </div>
            </div>
        </Dialog>
    );
};

export default VerificationFreespinsUsedDialog;
