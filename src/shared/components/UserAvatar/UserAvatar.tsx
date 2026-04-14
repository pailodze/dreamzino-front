import { FC } from "react";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import clsx from "clsx";
import Image from "next/image";

export interface UserAvatarProps {
  nickname: string;
  className?: string;
  imageClassName?: string;
  shouldRenderTypography?: boolean;
  avatarUrl?: string;
}

const UserAvatar: FC<UserAvatarProps> = (props) => {
  const label = props.nickname
    ? props.nickname[0]?.toUpperCase() + props.nickname[2]?.toUpperCase()
    : "sfad";
  const shouldRenderTypography = props.shouldRenderTypography ?? true;

  return (
    <button
      className={clsx(
        "rounded-full cursor-auto flex-shrink-0 w-10 h-10 border-1 border-white bg-profile-gradient flex items-center justify-center overflow-hidden",
        props.className,
      )}
    >
      {props.avatarUrl ? (
        <Image
          src={props.avatarUrl}
          className={clsx("w-[39px] h-[39px]", props.imageClassName)}
          alt={"User avatar"}
          width={100}
          height={100}
          quality={100}
        />
      ) : shouldRenderTypography ? (
        <Typography
          type={TypographyTypeEnum.BodyThreeBold}
          htmlTag={TypographyHtmlTagEnum.Div}
        >
          {label}
        </Typography>
      ) : (
        label
      )}
    </button>
  );
};

export default UserAvatar;
