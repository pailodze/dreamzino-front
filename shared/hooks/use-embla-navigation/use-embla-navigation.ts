"use client";
import { EmblaCarouselType } from "embla-carousel";
import { useCallback, useEffect, useState } from "react";

export const useEmblaNavigation = (emblaApi: EmblaCarouselType | undefined) => {
  const [isNextButtonDisabled, setIsNextButtonDisabled] = useState(false);
  const [isPrevButtonDisabled, setIsPrevButtonDisabled] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setIsPrevButtonDisabled(!emblaApi.canScrollPrev());
    setIsNextButtonDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    setTimeout(() => {
      onSelect();
    }, 200)
  }, [onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const onNextClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);

  const onPreviousClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
  }, [emblaApi]);

  return {
    isNextButtonDisabled,
    isPrevButtonDisabled,
    onNextClick,
    onPreviousClick,
  };
};
