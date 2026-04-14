"use client";
import {FC, useMemo} from "react";
import {useRouter} from "next/navigation";
import JourneyBannerContainer from "./JourneyBannerContainer";
import JourneyBannerHeader from "./JourneyBannerHeader";
import JourneyProgressBar from "./JourneyProgressBar";
import type {IVerificationRewardStep} from "@/shared/types/interfaces/verification-reward-step.interface";

const ACTION_BUTTON_TEXT: Record<string, string> = {
    PLAY: "Play Now",
    VERIFY: "Verify Now",
    JOIN: "Join Now",
    DEPOSIT: "Deposit Now",
};

const BACKGROUND_IMAGES: Record<string, { mobile: string; desktop: string }> = {
    REGISTRATION: {mobile: "/images/hero/welcome-spin.png", desktop: "/images/hero/welcome-spin-desktop.png"},
    KYC_APPROVED: {mobile: "/images/hero/verification-kyc.png", desktop: "/images/hero/welcome-spin-desktop.png"},
    PHONE_VERIFIED: {mobile: "/images/hero/phone-verification.png", desktop: "/images/hero/welcome-spin-desktop.png"},
    TELEGRAM_LINKED: {mobile: "/images/hero/telegram-verification.png", desktop: "/images/hero/welcome-spin-desktop.png"},
    FIRST_DEPOSIT: {mobile: "/images/hero/mega-spin.png", desktop: "/images/hero/welcome-spin-desktop.png"},
};

const DEFAULT_BG = {mobile: "/images/hero/welcome-spin.png", desktop: "/images/hero/welcome-spin-desktop.png"};

interface Props {
    steps: IVerificationRewardStep[];
}

const JourneyBanner: FC<Props> = ({steps}) => {
    const router = useRouter();

    const {currentPosition, currentStep, totalStages, isFinalStage} = useMemo(() => {
        const sorted = [...steps].sort((a, b) => a.position - b.position);
        const total = sorted.length;

        const activeStep = sorted.find(s => !s.eventCompleted);
        const current = activeStep
            ?? sorted.find(s => s.status === "CLAIMABLE")
            ?? sorted[sorted.length - 1];

        if (!current) return {currentPosition: 0, currentStep: null, totalStages: 0, isFinalStage: false};

        return {
            currentPosition: current.position,
            currentStep: current,
            totalStages: total,
            isFinalStage: current.position === sorted[sorted.length - 1]?.position,
        };
    }, [steps]);

    if (!currentStep || steps.length === 0) return null;

    const title = currentStep.displayName || currentStep.eventType;
    const description = currentStep.taskLabel || "";
    const buttonText = ACTION_BUTTON_TEXT[currentStep.actionType || ""] || "Play Now";
    const rewardDisplay = currentStep.status === "GRANTED"
        ? currentStep.rewardName
        : (currentStep.rewardNameUnauthorized || currentStep.rewardName);
    const bg = BACKGROUND_IMAGES[currentStep.eventType] || DEFAULT_BG;

    return (
        <JourneyBannerContainer
            backgroundImage={bg.mobile}
            desktopImage={bg.desktop}
            onClick={() => router.push("/cosmic-casino")}
        >
            <JourneyBannerHeader
                stageNumber={currentPosition + 1}
                totalStages={totalStages}
                title={title}
                description={description}
                rewardText={rewardDisplay}
                buttonText={buttonText}
                onButtonClick={() => router.push("/cosmic-casino")}
                isFinalStage={isFinalStage}
            />
            <JourneyProgressBar steps={steps} currentPosition={currentPosition} />
        </JourneyBannerContainer>
    );
};

export default JourneyBanner;
