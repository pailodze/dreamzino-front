import Image from "next/image";
import Typography from "@/components/ui/typography/Typography";
import {TypographyTypeEnum} from "@/components/ui/typography/types/enums/typography-type.enum";
import {TypographyHtmlTagEnum} from "@/components/ui/typography/types/enums/typography-html-tag.enum";

const CountryRestriction = () => {
    return (
        <div className={"flex flex-col justify-center items-center  gap-1"}>
            <Image
                width={"44"}
                height={"44"}
                src={"/images/gamecard/earth-globe.webp"}
                alt={"country restricted "}
            />
            <Typography type={TypographyTypeEnum.CaptionThreeSemiBold} htmlTag={TypographyHtmlTagEnum.Div}>
                Region Restricted
            </Typography>
            <Typography type={TypographyTypeEnum.BodyFourMedium} htmlTag={TypographyHtmlTagEnum.Div} className={"text-center"}>
                Not available in your region. Disable VPN to play
            </Typography>
        </div>
    );
}

export default CountryRestriction;