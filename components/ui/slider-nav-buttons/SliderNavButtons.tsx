"use client";

import { FC, ReactNode } from "react";
import { EmblaCarouselType } from "embla-carousel";
import SliderNavigationButton from "@/components/ui/slider-nav-buttons/components/SliderNavigationButton/SliderNavigationButton";
import ArrowLeftIcon from "@/components/ui/icons/ArrowLeftIcon";
import ArrowRightIcon from "@/components/ui/icons/ArrowRightIcon";
import { useEmblaNavigation } from "@/features/game/hooks/use-embla-navigation/use-embla-navigation";
import clsx from "clsx";

interface Props {
  emblaApi: EmblaCarouselType | undefined;
  classNames?: {
    wrapper: string;
    button: string;
  };
  prevButtonIcon?: ReactNode;
  nextButtonIcon?: ReactNode;
}

const SliderNavButtons: FC<Props> = (props) => {
  const {
    isNextButtonDisabled,
    isPrevButtonDisabled,
    onNextClick,
    onPreviousClick,
  } = useEmblaNavigation(props.emblaApi);

  const baseButtonProps = {
    className: props.classNames?.button,
  };

  return (
    <div
      className={clsx(
        "flex items-center justify-center gap-[10px]",
        props.classNames?.wrapper,
      )}
    >
      <SliderNavigationButton
        {...baseButtonProps}
        aria-label="Previous slide"
        onClick={onPreviousClick}
        isDisabled={isPrevButtonDisabled}
        icon={props.prevButtonIcon ?? <ArrowLeftIcon />}
      />
      <SliderNavigationButton
        {...baseButtonProps}
        aria-label="Next slide"
        onClick={onNextClick}
        isDisabled={isNextButtonDisabled}
        icon={props.nextButtonIcon ?? <ArrowRightIcon />}
      />
    </div>
  );
};

export default SliderNavButtons;
