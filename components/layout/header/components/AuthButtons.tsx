'use client'
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";
import { AuthActionType } from "@/features/dialogs/types/auth-dialog/auth-action";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

const AuthButtons = () => {
    const { open } = useDialog();
    const t = useTranslations('auth');
    const pathname = usePathname();

    if (pathname.includes('/instant50')) return null;

    const onClick = (type: AuthActionType) => {
        open(DialogsEnum.AuthDialog, {
            authType: type,
        });
    }

    return (
        <div className="flex items-center gap-4">
            <Button
                size={ButtonSizeEnum.MediumTransparent}
                variant={ButtonVariantEnum.Transparent}
                onClick={() => open(DialogsEnum.WalletDialog) }
            >
                Widthrawal
            </Button>
            <Button
                size={ButtonSizeEnum.MediumTransparent}
                variant={ButtonVariantEnum.Transparent}
                onClick={() => onClick("sign-in")}
            >
                {t('signIn')}
            </Button>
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
