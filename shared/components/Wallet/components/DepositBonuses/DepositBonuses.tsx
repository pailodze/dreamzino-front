"use client";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import useEmblaCarousel from "embla-carousel-react";
import SliderNavButtons from "@/shared/components/SliderNavButtons/SliderNavButtons";
import DepositBonusItem from "@/shared/components/Wallet/components/DepositBonuses/components/DepositBonusItem/DepositBonusItem";
import useSWR from "swr";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { IUserDepositOffer } from "@/shared/types/interfaces/user-deposit-offer.interface";
import EmptyDepositBonuses from "@/shared/components/Wallet/components/EmptyDepositBonuses/EmptyDepositBonuses";
import { useEffect, useState } from "react";
import { userService } from "@/shared/services/user.service";
import {useTranslations} from "next-intl";

const DepositBonuses = () => {
  const t = useTranslations();
  const [depositBonuses, setDepositBonuses] = useState<IUserDepositOffer[]>([]);

  const { data } = useSWR(
    "user/deposit-offers",
    baseFetch<IUserDepositOffer[]>,
  );

  useEffect(() => {
    if (data) {
      setDepositBonuses(data.data ?? []);
    }
  }, [data]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    slidesToScroll: 1,
  });

  useEffect(() => {
    depositBonuses.forEach((bonus, idx) => {
      if (!bonus.activated) return;
      emblaApi?.scrollTo(idx);
    })
  }, [depositBonuses, emblaApi]);

  const onDepositBonusValueChange = (val: boolean, depositBonusId: number) => {
    setDepositBonuses((prevState) =>
      prevState.map((bonus) => {
        bonus.activated = depositBonusId === bonus.id && val;
        return bonus;
      }),
    );

    if (depositBonusId) {
      const action = val
        ? userService.activateDepositOffer
        : userService.deactivateDepositOffer;
      action(depositBonusId);
    }
  };

  if (!depositBonuses?.length) {
    return <EmptyDepositBonuses />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between">
        <Heading tag={"h2"} type={HeadingTypeEnum.HeadlineFour}>
          {t('wallet.depositBonus')}
        </Heading>
        <SliderNavButtons
          emblaApi={emblaApi}
          classNames={{ wrapper: "!gap-1", button: "w-[32px] h-[32px]" }}
        />
      </div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-3">
          {depositBonuses?.length > 0 &&
            depositBonuses.map((depositBonus) => (
              <DepositBonusItem
                key={depositBonus.id}
                depositBonusId={depositBonus.id}
                depositBonusImageSrc={depositBonus.image.fileUrl}
                depositBonusTitle={depositBonus.title}
                depositBonusProperties={depositBonus.properties}
                isDepositBonusActive={depositBonus.activated}
                onValueChange={onDepositBonusValueChange}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default DepositBonuses;
