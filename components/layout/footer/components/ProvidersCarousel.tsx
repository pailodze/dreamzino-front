"use client";
import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

interface Provider {
  id: number;
  name: string;
  slug: string;
  imageUrl: string;
  defaultCategorySlug?: string | null;
  gameCount?: number;
}

interface Props {
  providers: Provider[];
}

const ProvidersCarousel = ({ providers }: Props) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-alexandria font-semibold text-[18px] text-white">
          Providers
        </h3>
        <div className="flex items-center gap-3">
          <Link
            href="/providers"
            className="flex items-center gap-0.5 h-8 pl-3 pr-1 rounded-full bg-card-mid"
          >
            <span className="font-montserrat font-semibold text-[12.8px] text-text-primary">
              View All{" "}
            </span>
            <span className="flex items-center justify-center h-[21px] px-1 rounded-full bg-card-mid font-montserrat font-semibold text-[14px] text-white">
              {providers.length}
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={scrollPrev}
              className="w-8 h-8 rounded-full bg-card-mid flex items-center justify-center cursor-pointer"
            >
              <svg
                width="6"
                height="10"
                viewBox="0 0 6 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M-2.18803e-07 5.00564C-2.13582e-07 4.88619 0.0191968 4.77421 0.0575908 4.66969C0.0953758 4.56518 0.159975 4.46813 0.25139 4.37854L4.47932 0.235238C4.64691 0.0709992 4.85655 -0.00723839 5.10825 0.00052565C5.35933 0.00769246 5.56867 0.0933951 5.73627 0.257634C5.90386 0.421873 5.98766 0.630905 5.98766 0.884729C5.98766 1.13855 5.90386 1.34759 5.73627 1.51182L2.1711 5.00564L5.75912 8.52185C5.92671 8.68609 6.00685 8.89154 5.99954 9.13819C5.99162 9.38425 5.90386 9.5894 5.73627 9.75364C5.56867 9.91788 5.35537 10 5.09636 10C4.83736 10 4.62406 9.91788 4.45646 9.75364L0.25139 5.63273C0.159975 5.54315 0.0953758 5.4461 0.0575907 5.34158C0.0191968 5.23707 -2.24025e-07 5.12508 -2.18803e-07 5.00564Z"
                  fill="#C6D0FF"
                  fillOpacity="0.5"
                />
              </svg>
            </button>
            <button
              onClick={scrollNext}
              className="w-8 h-8 rounded-full bg-card-mid flex items-center justify-center cursor-pointer"
            >
              <svg
                width="6"
                height="10"
                viewBox="0 0 6 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="rotate-180"
              >
                <path
                  d="M-2.18803e-07 5.00564C-2.13582e-07 4.88619 0.0191968 4.77421 0.0575908 4.66969C0.0953758 4.56518 0.159975 4.46813 0.25139 4.37854L4.47932 0.235238C4.64691 0.0709992 4.85655 -0.00723839 5.10825 0.00052565C5.35933 0.00769246 5.56867 0.0933951 5.73627 0.257634C5.90386 0.421873 5.98766 0.630905 5.98766 0.884729C5.98766 1.13855 5.90386 1.34759 5.73627 1.51182L2.1711 5.00564L5.75912 8.52185C5.92671 8.68609 6.00685 8.89154 5.99954 9.13819C5.99162 9.38425 5.90386 9.5894 5.73627 9.75364C5.56867 9.91788 5.35537 10 5.09636 10C4.83736 10 4.62406 9.91788 4.45646 9.75364L0.25139 5.63273C0.159975 5.54315 0.0953758 5.4461 0.0575907 5.34158C0.0191968 5.23707 -2.24025e-07 5.12508 -2.18803e-07 5.00564Z"
                  fill="#C6D0FF"
                  fillOpacity="0.5"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-3">
          {providers.map((provider) => (
            <Link
              href={`/${provider.defaultCategorySlug ?? "slots"}/${provider.slug}`}
              key={provider.id}
              className="flex items-center justify-center min-w-[132px] h-[52px] px-4 rounded-xl bg-card-mid shrink-0"
            >
              {
                provider.imageUrl && (
                <Image
                  width={100}
                  height={52}
                  className="w-auto max-h-[28px] object-contain"
                  src={provider.imageUrl}
                  alt={provider.name}
                />
                )
              }
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProvidersCarousel;
