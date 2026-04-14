"use client";

import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant.enum";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import WelcomePackArrowIcon from "@/components/ui/icons/WelcomePackArrowIcon";
import { FC } from "react";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { useWalletDialog } from "@/features/wallet/components/wallet/hooks/use-wallet-hook/use-wallet-dialog-hook";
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
