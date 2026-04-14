"use client";

import Button from "@/shared/components/Button/Button";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import WelcomePackArrowIcon from "@/shared/components/Icons/WelcomePackArrowIcon";
import { FC } from "react";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { useWalletDialog } from "@/shared/components/Wallet/hooks/use-wallet-hook/use-wallet-dialog-hook";
import { useTranslations } from "next-intl";

export interface Props {
  isClaimed: boolean;
  isLocked: boolean;
  isClammable: boolean;
  percentageReward: number;
  isUserAuthorized: boolean;
  isUserSelfExcludedOrFrozen: boolean;
}

const WelcomePackCardButton: FC<Props> = (props) => {
  const t = useTranslations();

  const { open } = useDialog();
  const { onClick: onOpenWallet } = useWalletDialog(
    props.isUserSelfExcludedOrFrozen,
  );

  const onClick = () => {
    if (!props.isClammable) return;

    if (props.isUserAuthorized) {
      onOpenWallet();
      return;
    }
    open(DialogsEnum.AuthDialog, { authType: 'sign-up' });
  };

  return (
    <div className="w-[221px] lg:w-64">
      <Button
        onClick={onClick}
        variant={
          props.isClaimed || props.isLocked
            ? ButtonVariantEnum.Secondary
            : ButtonVariantEnum.Primary
        }
        size={ButtonSizeEnum.Lg}
        fullWidth
        rightIcon={props.isClaimed ? <WelcomePackArrowIcon /> : undefined}
      >
        <Typography
          type={TypographyTypeEnum.ButtonPrimarySecondBold}
          htmlTag={TypographyHtmlTagEnum.Span}
        >
          {props.isClaimed
            ? t('welcomePack.claimed')
            : props.isLocked
              ? t('welcomePack.locked')
              : props.isClammable
                ? t('wallet.depositNow')
                : ""}
        </Typography>
      </Button>
    </div>
  );
};

export default WelcomePackCardButton;
