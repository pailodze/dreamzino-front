"use client";

import { FC, ReactNode } from "react";
import { EmblaCarouselType } from "embla-carousel";
import SliderNavigationButton from "@/shared/components/SliderNavButtons/components/SliderNavigationButton/SliderNavigationButton";
import ArrowLeftIcon from "@/shared/components/Icons/ArrowLeftIcon";
import ArrowRightIcon from "@/shared/components/Icons/ArrowRightIcon";
import { useEmblaNavigation } from "@/shared/hooks/use-embla-navigation/use-embla-navigation";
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
