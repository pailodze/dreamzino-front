import { FC } from "react";
import Button from "@/components/ui/button/Button";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { CasinoIcon, SportIcon, CheckIcon, type BonusOption } from "./WelcomeBonusStep";
import { BONUS_OFFER, BONUS_LABEL } from "@/features/dialogs/constants/auth-dialog/bonuses";

interface Props {
    bonus: BonusOption;
    onContinue: () => void;
    onSaveAndFinish: () => void;
}

const BONUS_ICONS: Record<Exclude<BonusOption, "none">, FC> = {
    casino: CasinoIcon,
    sport: SportIcon,
};

const LeaveConfirmStep: FC<Props> = ({ bonus, onContinue, onSaveAndFinish }) => {
    const meta = bonus !== "none" && BONUS_OFFER[bonus] && BONUS_LABEL[bonus]
        ? { label: BONUS_LABEL[bonus]!, offer: BONUS_OFFER[bonus]!, Icon: BONUS_ICONS[bonus] }
        : null;

    return (
        <div className="flex flex-col gap-[72px]">
            {meta && (
                <div className="flex flex-col gap-[18px]">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-card-mid border-2 border-primary">
                            <div className="flex items-center gap-3">
                                <meta.Icon/>
                                <div className="flex flex-col">
                                    <span className="font-montserrat font-semibold text-[14px] text-secondary">{meta.label}</span>
                                    <span className="font-alexandria font-semibold text-[16px] text-white">{meta.offer}</span>
                                </div>
                            </div>
                            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0">
                                <CheckIcon/>
                            </div>
                        </div>
                        <p className="font-montserrat font-semibold text-[12.8px] text-secondary">
                            You&rsquo;ve picked a bonus! Let&rsquo;s make sure you don&rsquo;t lose it.
                        </p>
                    </div>
                </div>
            )}

            <div className="flex flex-col gap-7">
                <div className="flex flex-col gap-3">
                    <Button
                        variant={ButtonVariantEnum.Secondary}
                        size={ButtonSizeEnum.Medium}
                        onClick={onContinue}
                        fullWidth
                    >
                        Continue Registration
                    </Button>
                    <button
                        type="button"
                        onClick={onSaveAndFinish}
                        className="w-full h-12 rounded-full border border-secondary-divider font-montserrat font-semibold text-[14px] text-text-secondary hover:bg-card-mid transition-colors"
                    >
                        Save & Finish Later
                    </button>
                </div>
                <p className="font-montserrat font-semibold text-[12.8px] text-secondary text-center">
                    We&rsquo;ll save your progress so you can pick up right where you left off.
                </p>
            </div>
        </div>
    );
};

export default LeaveConfirmStep;
