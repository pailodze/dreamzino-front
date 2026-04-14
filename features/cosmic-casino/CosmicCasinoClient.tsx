"use client";

import { useState, useEffect, useRef, useCallback, type ReactElement } from "react";
import type { Level, Dimensions } from "./types/cosmic-casino.types";
import { NODE_GAP, PAD_TOP, WHEEL_PRIZES, MEGA_WHEEL_PRIZES, JACKPOT_INDEX } from "./constants";
import { COSMIC_ANIMATIONS } from "./styles/cosmic-animations";
import { useCosmicJourney } from "./hooks/use-cosmic-journey";
import { useCountdown } from "./hooks/use-countdown";
import { useIntroScroll } from "./hooks/use-intro-scroll";
import { userService } from "@/features/profile/services/user";
import SceneCanvas from "@/features/cosmic-casino/components/SceneCanvas";
import IslandLabel from "@/features/cosmic-casino/components/IslandLabel";
import DesktopHUD from "@/features/cosmic-casino/components/DesktopHUD";
import MobileHUD from "@/features/cosmic-casino/components/MobileHUD";
import DetailModal from "@/features/cosmic-casino/components/DetailModal";
import WheelOfFortune from "@/features/cosmic-casino/components/WheelOfFortune";
import JourneyCompleteOverlay from "@/features/cosmic-casino/components/JourneyCompleteOverlay";
import ConfettiCanvas from "@/features/cosmic-casino/components/ConfettiCanvas";
import RewardPopOverlay from "@/features/cosmic-casino/components/RewardPopOverlay";
import CompletionFlash from "@/features/cosmic-casino/components/CompletionFlash";
import StageCompleteModal from "@/features/cosmic-casino/components/StageCompleteModal";

export default function CosmicCasinoClient(): ReactElement {
  const [dim, setDim] = useState<Dimensions>({ w: 400, h: 700 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const roRef = useRef<ResizeObserver | null>(null);

  const containerCallbackRef = useCallback((node: HTMLDivElement | null) => {
    if (roRef.current) {
      roRef.current.disconnect();
      roRef.current = null;
    }
    containerRef.current = node;
    if (node) {
      const ro = new ResizeObserver(() => {
        setDim({ w: node.clientWidth, h: node.clientHeight });
      });
      ro.observe(node);
      roRef.current = ro;
    }
  }, []);
  const islandElsRef = useRef<(HTMLDivElement | null)[]>([]);

  const {
    levels, freeSpins, selected, setSelected,
    showWheel, setShowWheel, showMegaWheel, setShowMegaWheel,
    showJourneyComplete, setShowJourneyComplete, showCompletionConfetti,
    showStageComplete, stageCompleteGameSlug, stageCompleteFreespinsUsed,
    completingId, completingStartRef, rewardPop, bonuses,
    scrollRef, islandMap, journeyData, journeySteps: jSteps,
    handleLevelClick, handleDetailAction, handleWheelWin,
    handleMegaWheelWin, handleComplete, handleStageCompleteClose, onNodePositions,
  } = useCosmicJourney();

  const countdownStr = useCountdown();

  // Build dynamic data for WheelOfFortune result screens
  const stepLevels = levels.filter((l: Level) => l.icon !== "crown").sort((a: Level, b: Level) => a.id - b.id);
  const stageCount = stepLevels.length;
  const megaStageNumber = stepLevels.find((l: Level) => l.icon === "deposit")?.id ?? stageCount;
  const journeySteps = stepLevels.map((l: Level) => ({ name: l.name, reward: l.rewardShort }));

  // Build wheel prizes — use API wheelPrizes if available, fall back to hardcoded
  const formatForWheel = (text: string): string => {
    const m = text.match(/^(.+?)\s*[+\/]\s*(.+)$/);
    return m ? `${m[1]}\n+${m[2].replace(/^\+/, "")}` : text;
  };

  const welcomeStep = jSteps.find(s => s.actionType === "SPIN_WHEEL");
  const megaStep = jSteps.find(s => s.actionType === "SPIN_MEGA_WHEEL");

  const welcomePrizes = welcomeStep?.wheelPrizes && welcomeStep.wheelPrizes.length > 0
    ? welcomeStep.wheelPrizes
    : (() => {
        const welcomeReward = stepLevels.find((l: Level) => l.icon === "wheel")?.rewardShort;
        return welcomeReward
          ? WHEEL_PRIZES.map((p, i) => i === JACKPOT_INDEX ? { ...p, label: formatForWheel(welcomeReward) } : p)
          : WHEEL_PRIZES;
      })();

  const megaPrizes = megaStep?.wheelPrizes && megaStep.wheelPrizes.length > 0
    ? megaStep.wheelPrizes
    : (() => {
        const megaReward = stepLevels.find((l: Level) => l.icon === "deposit")?.rewardShort;
        return megaReward
          ? MEGA_WHEEL_PRIZES.map((p, i) => i === JACKPOT_INDEX ? { ...p, label: formatForWheel(megaReward) } : p)
          : MEGA_WHEEL_PRIZES;
      })();

  const allComplete = levels.every((l: Level) => l.complete);
  const activeIndex = levels.findIndex((l: Level) => !l.complete && l.unlocked);
  useIntroScroll(scrollRef, containerRef, allComplete, activeIndex, levels.length);

  // When journey completes mid-session and user is scrolled down, smoothly scroll up
  useEffect(() => {
    const el = scrollRef.current;
    if (!allComplete || !el || el.scrollTop <= 0) return;

    const startScroll = el.scrollTop;
    const duration = 2200;
    const t0 = performance.now();
    const ease = (t: number): number => t < 0.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
    const animate = (now: number): void => {
      const p = Math.min(1, (now - t0) / duration);
      el.scrollTop = startScroll * (1 - ease(p));
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [allComplete, scrollRef]);

  const totalH = levels.length * NODE_GAP + PAD_TOP + 180;
  const sortedLevels = [...levels].sort((a: Level, b: Level) => a.id - b.id);

  return (
    <div style={{ position: "relative", width: "100%", height: "calc(100vh - 76px)", marginTop: -1, paddingTop: 1, background: journeyData?.visualConfig?.pageBackground || "#010010", overflow: "hidden", fontFamily: "'Exo 2', sans-serif" }}>
      <style>{COSMIC_ANIMATIONS}</style>
      <div ref={containerCallbackRef} style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
        <MobileHUD freeSpins={freeSpins} bonuses={bonuses} levels={levels} />

        {/* Scroll area */}
        <div ref={scrollRef} className="hideScroll" style={{
          position: "absolute", inset: 0, zIndex: 20, overflowY: "auto", overflowX: "hidden",
          WebkitOverflowScrolling: "touch", willChange: "scroll-position",
        }}>
          <SceneCanvas scrollElRef={scrollRef} width={dim.w} height={dim.h} onNodePositions={onNodePositions} levels={levels} islandElsRef={islandElsRef} completingId={completingId} completingStartRef={completingStartRef} allComplete={allComplete} islandMap={islandMap} backgroundGradient={journeyData?.visualConfig?.backgroundGradient} />
          <div style={{ height: totalH, position: "relative", marginTop: -dim.h }}>
            {levels.map((lv: Level, i: number) => (
              <IslandLabel key={lv.id} level={lv} index={i} canvasWidth={dim.w} islandElsRef={islandElsRef} onLevelClick={handleLevelClick} totalLevels={levels.length} isSpring={!!journeyData?.visualConfig?.backgroundGradient} />
            ))}
          </div>
        </div>

        {/* Desktop HUD */}
        <DesktopHUD sortedLevels={sortedLevels} levels={levels} freeSpins={freeSpins} countdownStr={countdownStr} isSpring={!!journeyData?.visualConfig?.backgroundGradient} />

        {/* Detail modal */}
        {selected && (() => {
          const sortedSteps = [...jSteps].sort((a, b) => a.position - b.position);
          const journeyStep = sortedSteps[selected.id - 1];
          const isSkippable = journeyStep?.skippable ?? false;
          return <DetailModal level={selected} totalLevels={levels.length} onClose={() => setSelected(null)} onAction={handleDetailAction}
            skippable={isSkippable}
            onSkip={() => {
              if (journeyStep) {
                userService.skipJourneyStep(journeyStep.stepId).then(() => {
                  setSelected(null);
                }).catch(() => {});
              }
            }}
          />;
        })()}

        {/* Wheel modals */}
        {showWheel && <WheelOfFortune onClose={() => setShowWheel(false)} onWin={handleWheelWin} prizes={welcomePrizes} countdownStr={countdownStr} stageNumber={1} journeySteps={journeySteps} />}
        {showMegaWheel && <WheelOfFortune onClose={() => setShowMegaWheel(false)} onWin={handleMegaWheelWin} prizes={megaPrizes} title="MEGA SPIN" isMegaWheel stageNumber={megaStageNumber} conditionsText="10x wager required in slots" />}

        {/* Journey complete overlay */}
        {showJourneyComplete && <JourneyCompleteOverlay freeSpins={freeSpins} bonuses={bonuses} levels={levels} onClose={() => setShowJourneyComplete(false)} />}

        {/* Completion confetti */}
        {showCompletionConfetti && <ConfettiCanvas />}

        {/* Stage complete modal */}
        {showStageComplete && <StageCompleteModal levelId={showStageComplete} levels={levels} freespinGameSlug={stageCompleteGameSlug} freespinsUsed={stageCompleteFreespinsUsed} onClose={() => handleStageCompleteClose(showStageComplete)} />}

        {/* Reward pop overlay */}
        {rewardPop && <RewardPopOverlay rewardPop={rewardPop} />}

        {/* Completion flash overlay */}
        {completingId && <CompletionFlash />}
      </div>
    </div>
  );
}
