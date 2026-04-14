'use client'
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import Button from "@/shared/components/Button/Button";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { AuthActionType } from "@/shared/components/Dialogs/AuthDialog/types/auth-action.type";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

const AuthButtons = () => {
    const { open } = useDialog();
    const t = useTranslations('auth');
    const pathname = usePathname();
    const isCosmicCasino = pathname.includes("/cosmic-casino");

    if (pathname.includes('/instant50')) return null;

    const onClick = (type: AuthActionType) => {
        open(DialogsEnum.AuthDialog, {
            authType: type,
            ...(isCosmicCasino ? { registrationSource: "cosmic-casino" } : {}),
        });
    }

    return (
        <div className="flex items-center gap-4">
            <button
                onClick={() => onClick("sign-in")}
                className="font-montserrat font-semibold text-[14px] leading-[21px] text-white hover:text-text-primary transition-colors"
            >
                {t('signIn')}
            </button>
            <Button
                size={ButtonSizeEnum.Medium}
                variant={ButtonVariantEnum.Primary}
                onClick={() => onClick("sign-up")}
            >
                {t('signUp')}
            </Button>
        </div>
    )
}

export default AuthButtons;
