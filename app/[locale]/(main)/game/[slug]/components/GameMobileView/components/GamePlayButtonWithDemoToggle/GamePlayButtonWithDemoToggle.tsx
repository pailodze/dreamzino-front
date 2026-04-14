"use client";
import GameDemoToggle from "@/app/[locale]/(main)/game/[slug]/components/GameDemoToggle/GameDemoToggle";
import { FC, useState } from "react";
import { Link } from "@/i18n/navigation";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import {useTranslations} from "next-intl";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {DialogsEnum} from "@/types/dialogs";

interface Props {
  isUserAuthorized: boolean;
  gameSlug: string;
}

const GamePlayButtonWithDemoToggle: FC<Props> = (props) => {
  const [isDemo, setIsDemo] = useState(!props.isUserAuthorized);
  const { open } = useDialog();

  const onSwitch = (value: boolean) => {
      if (!props.isUserAuthorized) {
          open(DialogsEnum.AuthDialog, { authType: 'sign-up' });
          return;
      }
      setIsDemo(value)
  }
  const t = useTranslations();

  return (
    <div className="flex flex-col gap-6">
      <GameDemoToggle value={isDemo} onSwitch={onSwitch} />
      <Link
        href={`/game/${props.gameSlug}/play?isDemo=${isDemo}`}
        className={"py-4 px-6 rounded-xl bg-button-primary"}
      >
        <Typography
          type={TypographyTypeEnum.ButtonPrimarySecondSemiBold}
          htmlTag={TypographyHtmlTagEnum.Div}
          className={"text-center"}
        >
          {t('games.clickToPlay')}
        </Typography>
      </Link>
    </div>
  );
};

export default GamePlayButtonWithDemoToggle;
