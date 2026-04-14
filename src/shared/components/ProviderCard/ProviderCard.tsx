import {FC} from "react";
import {Link} from "@/i18n/navigation";
import Typography from "@/shared/components/Typography/Typography";
import {TypographyTypeEnum} from "@/shared/components/Typography/types/enums/typography-type.enum";
import {TypographyHtmlTagEnum} from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import GameCountIcon from "@/shared/components/Icons/GameCountIcon";
import PlayerAmountIcon from "@/shared/components/Icons/PlayerAmountIcon";
import UserImage from "@/shared/components/UserImage/UserImage";
import Image from "next/image";

interface Props {
  id: number;
  name: string;
  imageUrl: string;
  gameCount?: number;
  slug?: string;
  onlinePlayers?: number;
}

const ProviderCard: FC<Props> = (props) => {
  return (
      <Link
          href={`/providers/${props.slug}`}
          className="h-[88px] group relative w-full bg-elevation flex items-center justify-center cursor-pointer rounded-[9px] transition-all duration-100 md:hover:bg-[#2E303B]">
        {!props.onlinePlayers && props.gameCount && (
            <div className="absolute top-[6px] left-[7px] flex items-center gap-1 px-1 py-0 h-[16px] rounded-[5px] bg-white/8 ">
            <GameCountIcon/>
            <Typography type={TypographyTypeEnum.BodyFourMedium} htmlTag={TypographyHtmlTagEnum.Span}>{props.gameCount}</Typography>
          </div>
        )}
        {/* {
          props.onlinePlayers && 
            <div className="absolute top-[6px] backdrop-blur-[10px] left-[7px] flex items-center gap-1 px-1 py-0 h-[16px] rounded-[5px] bg-white/8 ">
              <PlayerAmountIcon />
              <p className="text-[10px] font-medium text-white leading-4">
                  {props.onlinePlayers}
              </p>
          </div>
        } */}
        <Image
          width={124}
          height={30}
          alt={props.name}
          src={props.imageUrl}
          className="w-[70%] object-contain"
        />
      </Link>
  )
}

export default ProviderCard;
