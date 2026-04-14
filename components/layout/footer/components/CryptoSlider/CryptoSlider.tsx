"use client";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import Image from "next/image";
import { useCryptoCurrencies } from "@/features/wallet/hooks/use-crypto-currencies/use-crypto-currencies.hook";

const CryptoSlider = () => {
  const { cryptoIcons } = useCryptoCurrencies();
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      align: "start",
      slidesToScroll: 1,
    },
    [
      AutoScroll({
        playOnInit: true,
        speed: 1,
        direction: "backward",
        stopOnInteraction: false,
      }),
    ],
  );
  const icons = [...cryptoIcons, ...cryptoIcons];

  return (
    <div className="w-full border-y-1 footer-section-border py-4 lg:py-8 mb-12 lg:mb-12.5">
      <div className={"relative"}>
        <div
          className={`w-[64px] absolute top-0 left-0 z-20 h-[104px] crypto-slider-linear-gradient-left`}
        ></div>
        <div ref={emblaRef} className="overflow-hidden relative w-full">
          <div className="flex">
            {icons.map((crypto, idx) => (
              <Image
                className="mr-10"
                key={`${crypto.name}-${idx}`}
                src={crypto.iconSrc}
                alt={`Crypto icon: ${crypto.name}`}
                width={40}
                height={40}
                draggable={false}
              />
            ))}
          </div>
        </div>
        <div
          className={`w-[64px] absolute top-0 right-0 z-20 h-[64px] lg:h-[104px] crypto-slider-linear-gradient-right`}
        ></div>
      </div>
    </div>
  );
};

export default CryptoSlider;
