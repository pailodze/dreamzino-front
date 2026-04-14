import { FC, useEffect, useState } from "react";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { useTranslations } from "next-intl";
import { ButtonVariantEnum } from "../Button/types/enums/button-variant.enum";
import { Button } from "@heroui/button";
import { Progress } from "@heroui/progress";

interface Props {
  totalElementsCount: number;
  currentElementsCount: number;
  onClick: () => void;
  isLoading: boolean;
  isDisabled: boolean;
}

const LoadMoreGamesButton: FC<Props> = (props) => {
  const t = useTranslations();

  const progressValue = (props.currentElementsCount / props.totalElementsCount) * 100;
  const [style, setStyle] = useState({});

  useEffect(() => {
    setTimeout(() => {
      let translateX: string;
      if (progressValue < 1) {
        translateX = "1px";
      } else if (progressValue > 99) {
        translateX = "calc(100% - 10px)";
      } else {
        translateX = `calc(${progressValue}% - 10px)`;
      }

      setStyle({ transform: `translateX(${translateX})` });
    }, 100);
  }, [progressValue]);

  return (
    <div className="flex flex-col  pb-[32px]  gap-3 items-center">
      <Button
        isLoading={props.isLoading}
        onPress={props.onClick}
        size={ButtonSizeEnum.Lg}
        isDisabled={props.isDisabled}
        className="min-h-[56px] min-w-[232px] rounded-[12px] font-gilroy font-semibold text-[14px] md:text-[16px] md:leading-[24px] text-black leading-[24px]  py-2.5 px-4 bg-primary ">
        {t('games.loadMoreGames')}
      </Button>
      <div className="relative w-full h-[12px] flex items-center justify-center">
        <Progress
          classNames={{
            base: "h-[3px] rounded-[4px] bg-[#ffffff1a] w-full",
            indicator: "rounded-[4px] bg-primary h-full",
          }}
          value={progressValue}
        />
        <div
          style={style}
          className="w-full bg-transparent transition-all duration-500 absolute left-0 flex items-start justify-start"
        >
          <div className="rounded-full relative bg-components-white-20% flex items-center justify-center w-[12px] h-[12px]">
            <div className="rounded-full w-2 h-2 bg-white"></div>
          </div>
        </div>
      </div>
      <div
        className={"font-gilroy  font-bold text-[16px] leading-[20px] text-white [&_span]:text-[#ffffff99] [&_span]:font-semibold"}
      >
        <span>{props.currentElementsCount}</span> {t('common.of')}{" "}
        <span>{props.totalElementsCount}</span> {t('navigation.games')}
      </div>

    </div>
  );
};

export default LoadMoreGamesButton;
