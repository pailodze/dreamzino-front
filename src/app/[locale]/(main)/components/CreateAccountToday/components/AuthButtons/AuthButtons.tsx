"use client";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import {useTranslations} from "next-intl";

const AuthButtons = () => {
  const t = useTranslations();
  const { open } = useDialog();

  const onSignInClick = () => {
    open(DialogsEnum.AuthDialog, { authType: 'sign-in' });
  };

  const onCreateAccountClick = () => {
    open(DialogsEnum.AuthDialog, { authType: 'sign-up' });
  };

  return (
    <div className="flex items-center gap-4 max-w-[436px]">
      <Button
        onClick={onCreateAccountClick}
        variant={ButtonVariantEnum.Primary}
        size={ButtonSizeEnum.Large}
        fullWidth={true}
      >
        {t('auth.createAccount')}
      </Button>
      <Button
        onClick={onSignInClick}
        variant={ButtonVariantEnum.Secondary}
        size={ButtonSizeEnum.Large}
        fullWidth={true}
      >
        {t('auth.signIn')}
      </Button>
    </div>
  );
};

export default AuthButtons;
