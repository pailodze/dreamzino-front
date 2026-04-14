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
    <div
      className={"relative max-w-[664px] w-full flex items-center h-6 md:h-[72px]"}
    >
      <div className="md:w-[63px] lg:w-[271px] hidden md:block absolute top-0 left-0 z-20 h-[72px] bg-[linear-gradient(270deg,_rgba(21,21,40,0)_0%,_#17172B_100%)]" />
      <div ref={emblaRef} className="overflow-hidden relative w-full">
        <div className="flex">
          {icons.map((crypto, idx) => (
            <Image
              className="mr-4 w-6 h-6 md:w-[28px] md:h-[28px]"
              key={`${crypto.name}-${idx}`}
              src={crypto.iconSrc}
              alt={`Crypto icon: ${crypto.name}`}
              width={28}
              height={28}
              draggable={false}
            />
          ))}
        </div>
      </div>
      <div className="md:w-[54px] lg:w-[174px] absolute top-0 right-0 z-20 h-[72px] bg-[linear-gradient(270deg,_#161629_0%,_rgba(21,21,40,0)_100%)] hidden md:block" />
    </div>
  );
};

export default CryptoSlider;
