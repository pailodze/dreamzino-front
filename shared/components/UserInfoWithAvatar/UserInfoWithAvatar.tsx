"use client";
import UserAvatar from "@/shared/components/UserAvatar/UserAvatar";
import { FC } from "react";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { useTranslations } from "next-intl";

interface Props {
  userId: number;
  nickname: string;
  userNameTypographyType?: TypographyTypeEnum;
  idTypographyType?: TypographyTypeEnum;
  avatarClassName?: string;
  avatarImageClassName?: string;
  avatarUrl: string;
  shouldRenderAvatarTypography?: boolean;
}

const UserInfoWithAvatar: FC<Props> = (props) => {
  const t = useTranslations();

  return (
    <div className="flex items-center justify-center gap-3 flex-shrink-0">
      <UserAvatar
        avatarUrl={props.avatarUrl}
        nickname={props.nickname}
        className={props.avatarClassName}
        imageClassName={props.avatarImageClassName}
        shouldRenderTypography={props.shouldRenderAvatarTypography}
      />
      <div className="flex items-start justify-center gap-1 flex-col">
        <Typography
          type={
            props.userNameTypographyType ?? TypographyTypeEnum.BodySecondMedium
          }
          htmlTag={TypographyHtmlTagEnum.Div}
        >
          {props.nickname}
        </Typography>
        <Typography
          type={props.idTypographyType ?? TypographyTypeEnum.BodyThreeMedium}
          htmlTag={TypographyHtmlTagEnum.Div}
          className={"text-text-secondary"}
        >
          {t('profile.userId')}: {props.userId}
        </Typography>
      </div>
    </div>
  );
};

export default UserInfoWithAvatar;
