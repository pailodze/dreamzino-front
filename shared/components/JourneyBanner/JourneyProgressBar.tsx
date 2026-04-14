"use client";
import {FC, useMemo} from "react";
import Image from "next/image";
import type {IVerificationRewardStep} from "@/shared/types/interfaces/verification-reward-step.interface";

interface Props {
    steps: IVerificationRewardStep[];
    currentPosition: number; // 0-based position from backend data
}

// Island center X positions along the track (from Figma: left + width/2)
const ISLAND_X = [66, 206, 322.5, 438, 543];

// TranslateX to keep current step visible in the clipped container
const SCROLL_X = [16, 16, -69, -169, -267];

// Default island image when islandImageKey is not set
const DEFAULT_ISLAND_IMAGE = "/cosmic-casino/Islandio.png";

const TRACK_OUTER_WIDTH = 544;
const CONTENT_WIDTH = 600;

// Diagonal candy-stripe pattern style
const stripePattern = "repeating-linear-gradient(-60deg, transparent 0px, transparent 4px, rgba(0,0,0,0.2) 4px, rgba(0,0,0,0.2) 8px)";

// Shared component for a reward badge pill
const RewardBadge: FC<{rewardText: string; bg: string; border: string; color: string}> = ({rewardText, bg, border, color}) => (
    <div
        className="h-[25px] flex items-center justify-center px-[10px] rounded-full font-gilroy font-bold text-[12px] leading-normal whitespace-nowrap"
        style={{backgroundColor: bg, border, backdropFilter: "blur(2px)", color}}
    >
        {rewardText}
    </div>
);

// Shared component for an island image
const IslandImage: FC<{src: string}> = ({src}) => (
    <div style={{width: 32, height: 21}}>
        <Image src={src} alt="" width={32} height={21} className="object-cover pointer-events-none" />
    </div>
);

const JourneyProgressBar: FC<Props> = ({steps, currentPosition}) => {
    const tx = SCROLL_X[currentPosition] ?? 16;

    // Sort steps by position
    const sortedSteps = useMemo(() =>
        [...steps].sort((a, b) => a.position - b.position),
        [steps]
    );

    const currentStepCompleted = sortedSteps[currentPosition]?.eventCompleted ?? false;
    // Whether green fill exists on the track (from position 2+, or all completed)
    const hasGreenFill = currentPosition >= 2 || currentStepCompleted;

    // Fill computations
    const curX = ISLAND_X[currentPosition] ?? ISLAND_X[0];
    const greenEnd = currentStepCompleted
        ? curX
        : hasGreenFill ? (ISLAND_X[currentPosition - 1] ?? 0) : 0;
    const goldW = currentStepCompleted ? 0 : curX - greenEnd;

    // Get badge style props by state
    const getBadgeStyle = (idx: number) => {
        const step = sortedSteps[idx];
        const isCompleted = step?.eventCompleted ?? false;
        const isCurrent = idx === currentPosition && !isCompleted;

        if (isCompleted) return {bg: "rgba(14,204,104,0.4)", border: "1px solid #0ecc68", color: "white"};
        if (isCurrent) return {bg: "rgba(251,206,4,0.4)", border: "1px solid #fbce04", color: "white"};
        return {bg: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.35)", color: "rgba(255,255,255,0.7)"};
    };

    // Get label color by state
    const getLabelColor = (idx: number) => {
        const step = sortedSteps[idx];
        const isCompleted = step?.eventCompleted ?? false;
        if (isCompleted) return hasGreenFill ? "#3ed686" : "#fbce04";
        if (idx === currentPosition && !hasGreenFill) return "#fbce04";
        return "white";
    };

    return (
        <div className="absolute bottom-[14px] left-0 right-0 overflow-x-hidden overflow-y-visible md:relative md:bottom-auto md:pl-[24px] md:overflow-visible">
            <div
                className="relative transition-transform duration-500 ease-out md:!transform-none"
                style={{width: CONTENT_WIDTH, height: 82, transform: `translateX(${tx}px)`}}
            >
                {/* ── Per-step columns: badge + island + label ── */}
                {ISLAND_X.map((x, idx) => {
                    const step = sortedSteps[idx];
                    if (!step) return null;
                    const isCompleted = step.eventCompleted ?? false;
                    const rewardText = isCompleted
                        ? step.rewardName
                        : (step.rewardNameUnauthorized || step.rewardName);
                    const label = step.displayName || step.eventType;
                    const islandImage = step.islandImageKey
                        ? `/cosmic-casino/${step.islandImageKey}.png`
                        : DEFAULT_ISLAND_IMAGE;
                    const badgeStyle = getBadgeStyle(idx);

                    return (
                        <div
                            key={`step-${idx}`}
                            className="absolute -translate-x-1/2 flex flex-col items-center z-10"
                            style={{left: x, top: 0}}
                        >
                            {/* Reward badge */}
                            <RewardBadge rewardText={rewardText} {...badgeStyle} />

                            {/* Island image */}
                            <div className="mt-[11px]">
                                <IslandImage src={islandImage} />
                            </div>

                            {/* Step label */}
                            <p
                                className="mt-[10px] font-gilroy font-bold text-[12px] leading-normal whitespace-nowrap"
                                style={{color: getLabelColor(idx)}}
                            >
                                {label}
                            </p>
                        </div>
                    );
                })}

                {/* ── Track ── */}
                <div
                    className="absolute left-0 top-[39px] h-[16px] rounded-[49px]"
                    style={{
                        width: TRACK_OUTER_WIDTH,
                        backgroundColor: "rgba(0,0,0,0.2)",
                        backdropFilter: "blur(3.85px)",
                    }}
                >
                    {/* Track inner background with stripes */}
                    <div
                        className="absolute left-[4px] top-[4px] h-[8px] rounded-[22px] overflow-hidden"
                        style={{
                            width: TRACK_OUTER_WIDTH - 8,
                            background: `${stripePattern}, rgba(255,255,255,0.2)`,
                        }}
                    />

                    {/* Green fill (completed segments) */}
                    {greenEnd > 0 && (
                        <div
                            className="absolute left-[4px] top-[4px] h-[8px] rounded-[22px] overflow-hidden"
                            style={{
                                width: greenEnd,
                                background: `${stripePattern}, #0ecc68`,
                            }}
                        />
                    )}

                    {/* Gold fill (current segment) */}
                    {goldW > 0 && (
                        <div
                            className="absolute top-[4px] h-[8px] overflow-hidden"
                            style={{
                                left: 4 + greenEnd,
                                width: goldW,
                                background: `${stripePattern}, #fbce04`,
                                borderRadius: greenEnd === 0 ? "22px 0 0 22px" : "0",
                            }}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default JourneyProgressBar;
