"use client";

import { ReactNode, useState } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type";
import DescriptionItem from "@/components/common/info/components/DescriptionItem";
import Description from "@/components/common/info/components/Description";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag";
import ToggleInfoButton from "@/components/common/info/components/ToggleInfoButton";
import clsx from "clsx";

const Info = () => {
  const t = useTranslations();
  const [showFullDescription, setShowFullDescription] =
    useState<boolean>(false);

  const onClick = () => {
    setShowFullDescription((prevState) => !prevState);
  };

  return (
    <div className="text-white">
      <div className={"flex flex-col gap-2"}>
        <DescriptionItem title={""} description={"Description"}>
          <Description>
            <div
              className={clsx(
                "relative bg-surface-contrast-black-40 p-2 rounded-2xl",
                {
                  "pb-8": showFullDescription,
                },
              )}
            >
              <div
                className={`relative rounded-2xl p-4 h-[220px] ${showFullDescription ? `overflow-y-auto expand-info` : `overflow-y-hidden`}`}
              >
                <div>
                  <div className="flex justify-between text-text-primary mb-4">
                    <Heading tag={"h2"} type={HeadingTypeEnum.HeadlineOneBold}>
                      {t('casino.epicBitcoinEthereum')}
                    </Heading>
                    <ToggleInfoButton
                      isOpen={showFullDescription}
                      onClick={onClick}
                    />
                  </div>
                </div>
                <div className="mt-8">
                  <div>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "We offer an unparalleled online casino experience tailored for cryptocurrency enthusiasts As the leading site in the crypto-gaming world, highlighted by",
                      )}
                    </Typography>
                    <a
                      className="ml-1 underline text-text-primary mb-4"
                      href="https://coincu.com/216734-ready-for-gaming-experience-example.com"
                      target="_blank"
                    >
                      {" "}
                      {t('casino.coincu')}{" "}
                    </a>
                    {t(
                      "we provide a unique and thrilling adventure in the realm of crypto casinos_ Our platform supports a wide array of cryptocurrencies, including Bitcoin, Ethereum, Tether, Tron and USDC ensuring that all types of crypto users are catered to_",
                    )}
                  </div>
                  <Typography
                    color={"text-text-secondary-text"}
                    htmlTag={TypographyHtmlTagEnum.Span}
                    type={TypographyTypeEnum.BodyThreeSemiBold}
                  >
                    {t(
                      "What sets us apart is our commitment to providing a seamless gaming experience with rapid cashout processes and round-the-clock customer support_ Our website is not only secure but also user-friendly, making your gaming sessions enjoyable and hassle-free_ With a vast selection of games readily available, we are your premier destination for crypto casino gaming, offering an experience that is as diverse as it is exciting_",
                    )}{" "}
                    <a
                      className="text-text-primary mb-4 underline"
                      href="https://"
                      rel="dofollow"
                    >
                      {" "}
                      crypto casino gaming{" "}
                    </a>
                    {t(
                      "offering an experience that is as diverse as it is exciting_",
                    )}
                  </Typography>
                  <div className="mt-10">
                    <Heading
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      tag={"h2"}
                      className="text-text-primary mb-4"
                    >
                      {t('wheel.spinAndWinAtCasino')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t('casino.explorePremier')}{" "}
                      <Link
                        href={"/slots"}
                        className="underline text-text-primary mb-4"
                      >
                        Crypto Slots
                      </Link>{" "}
                      {t(
                        "Immerse yourself in the latest Bitcoin slot sensations and all-time favorites, all in one place_",
                      )}{" "}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t(
                        "Crypto-Casino's HD Live Blackjack, Roulette & Beyond!",
                      )}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "Experience USA - Crypto Gambling Style Thrills with Crypto - Casino's",
                      )}{" "}
                      <Link
                        href={"/live-casino"}
                        className="underline text-text-primary mb-4"
                      >
                        {t('games.liveCasino')}
                      </Link>{" "}
                      {t(
                        "Gaming! Dive into real-time favorites like Blackjack, Roulette, and Baccarat, plus the thrill of live game shows, all in stunning HD_ Our professional live dealers create an engaging atmosphere, complete with friendly interactions for that authentic casino vibe_ Perfect for both newcomers and experienced players, our live casino offers unparalleled transparency and a genuine gambling buzz with a crypto edge_ Embrace the excitement of live casino action, right from the comfort of your home!",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      <a
                        className="underline"
                        href="https:///en/live-casino"
                        rel="dofollow"
                      >
                        {" "}
                        {t('casino.liveBlackjack')}{" "}
                      </a>
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "Master the Thrill: Live Casino Blackjack! Engage in Real-Time Action, Perfect Your Strategy, and Aim for 21 with Other Enthusiasts_ Discover Authentic Casino Excitement and High-Stakes Potential at Our Premier Blackjack Tables",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('casino.liveRoulette')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {" "}
                      {t('casino.immerseYourselfIn')}{" "}
                      <a
                        href="https:///en/live-casino"
                        rel="dofollow"
                        className="ml-1 underline text-text-primary mb-4"
                      >
                        {" "}
                        Live Casino Roulette{" "}
                      </a>{" "}
                      {t(
                        "Experience the thrill of live roulette",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('casino.liveBaccarat')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "Step into the thrilling world of Live Casino Baccarat, where every card dealt offers a fresh opportunity for victory_ Experience the fusion of elegance and simplicity in this game that masterfully balances strategy and fortune_ Engage live as the dealer unveils each card, strategically playing your hand towards triumph_ The combination of straightforward rules and dynamic interaction is what makes Baccarat a favorite among players",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('casino.gameShows')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "Dive into the excitement of Casino Game Shows, where the entertainment of television game shows meets the thrill of real casino betting_ Place your wagers on the outcomes, engage with charismatic hosts, and seize the chance to score major wins, all in a live, real-time setting!",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('casino.cryptoCrashGames')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t('casino.enjoyGamingWithConfidence')}{" "}
                      <Link
                        href={"/provably-fair"}
                        className="underline text-text-primary mb-4"
                      >
                        {t('casino.provablyFair')}
                      </Link>{" "}
                      {t(
                        "Games arena_ Each dice roll, slot spin, or card draw is fully transparent and secure, ensuring an unquestionably fair gaming experience_ Test your fortune with our distinctive range of blockchain-enhanced games, providing not only excitement but also a level of fairness and trust that's unparalleled_",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('casino.casinoTournaments')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "Immerse yourself in the non-stop thrill of Crypto Tournaments! Engage in our action-packed monthly events, where your prowess in slot games could propel you to the summit of the leaderboard_ Whether it's based on your total betting amount or another metric, seize the opportunity to eclipse your rivals_ Participate, spin, and triumph in our exhilarating tournaments, tailor-made for those who relish the additional challenge and the enhanced rewards associated with crypto gaming_",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('casino.rakeback')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "Receive a 10% Rakeback Every Week! As a token of our appreciation for your loyalty, we are offering this exclusive benefit as a part of your casino experience_ This is our way of saying thank you and enhancing your gaming journey with us_",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('casino.freeSpins')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "In line with the popular adage, each deposit you make potentially unlocks free spins, thanks to our principle of randomization! Essentially, every time you deposit, it triggers our 'Reendomazer', offering you a significant opportunity to get free spins_",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('casino.cryptoDepositBonuses')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "Enjoy deposit bonuses on your first three deposits with us!",
                      )}
                    </Typography>
                    <h3 className="text-sm font-bold text-text-primary mb-4">
                      {t("1st Deposit Bonus")}
                    </h3>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t('casino.maximizeImpact')}{" "}
                      <a
                        className="ml-1 underline text-text-primary mb-4"
                        href="https://"
                        rel="dofollow"
                      >
                        {t('casino.ourCasino')}
                      </a>{" "}
                      {t(
                        "Claim our 1st Deposit Bonus_ When you make your first deposit, we'll match it with a 100% bonus, up to a remarkable 10,000 USDT, subject to a 40x wagering requirement_ This is your chance to double your playing power right from the start!",
                      )}
                    </Typography>
                    <h3 className="text-sm font-bold text-text-primary mb-4">
                      {t("2nd Deposit Bonus")}
                    </h3>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "Enhance your gaming adventure with a scintillating second deposit bonus_ We're offering a 50% match, up to an equivalent of 5,000 USDT in any cryptocurrency of your choice, accompanied by a stimulating 35x wagering requirement_ This is your golden opportunity to amplify your crypto holdings and ignite your gaming experience!",
                      )}
                    </Typography>
                    <h3 className="text-sm font-bold text-text-primary mb-4">
                      {t("3rd Deposit Bonus")}
                    </h3>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t(
                        "Ignite your third deposit with an exhilarating offer: a 50% match bonus, going up to a generous 5,000 USDT, now with a more accessible 25x wagering requirement_",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('games.gameProviders')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {" "}
                      {t(
                        "our platform is excited to partner with a select group of leading",
                      )}{" "}
                      <Link
                        href={"/providers"}
                        className="underline text-text-primary mb-4"
                      >
                        {t('games.gameProviders')}
                      </Link>{" "}
                      {t(
                        "ensuring a varied",
                      )}
                    </Typography>
                  </div>
                  <div className="mt-10">
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t('casino.cryptocurrencies')}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      {t.rich(
                        "We provide versatile",
                        {
                          link: (chunk: ReactNode) => (
                            <a
                              href="#"
                              rel="nofollow"
                              className="underline text-text-primary mb-4"
                              target="_blank"
                            >
                              {chunk}
                            </a>
                          ),
                        },
                      )}
                    </Typography>
                  </div>
                  <div
                    className={clsx("mt-10", {
                      "mb-8": showFullDescription,
                      "mb-2": !showFullDescription,
                    })}
                  >
                    <Heading
                      tag={"h2"}
                      type={HeadingTypeEnum.HeadlineTwoBold}
                      className="text-text-primary mb-4"
                    >
                      {t(
                        "Bitcoin - Powered Gaming at our platform: Secure & Private_",
                      )}
                    </Heading>
                    <Typography
                      color={"text-text-secondary-text"}
                      htmlTag={TypographyHtmlTagEnum.Span}
                      type={TypographyTypeEnum.BodyThreeSemiBold}
                    >
                      hi
                    </Typography>
                  </div>
                  <div
                    className={
                      !showFullDescription
                        ? "h-[220px] pointer-events-none absolute z-10 top-0 right-0 bg-gradient-to-b from-transparent via-surface-contrast-black-40/20 to-surface-contrast-black-40 w-full"
                        : ""
                    }
                  ></div>
                  <div
                    className={clsx(
                      "flex justify-center absolute bottom-0 z-20 text-text-primary right-0 w-full",
                      {
                        "mb-0": showFullDescription,
                        'mb-8': !showFullDescription,
                      },
                    )}
                  >
                    <Button
                      className={"px-6"}
                      size={ButtonSizeEnum.Md}
                      onClick={() => onClick()}
                    >
                      {showFullDescription ? t('common.close') : t('common.readMore')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Description>
        </DescriptionItem>
      </div>
    </div>
  );
};

export default Info;
