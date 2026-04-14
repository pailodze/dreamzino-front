"use client";

import { useState, useEffect, useRef, useCallback, type MutableRefObject } from "react";
import type { Level, Prize, NodePosition, RewardPop, Bonuses, BonusStateType } from "../types/cosmic-casino.types";
import { INITIAL_LEVELS, EVENT_TYPE_TO_ISLAND_ID, buildLevelsFromSteps, buildEventTypeToIslandId, buildIslandMapFromSteps, buildLevelsFromJourneySteps, buildStepIdToIslandId, buildIslandMapFromJourneySteps, buildActionTypeToIslandIdFromJourney, ISLAND_MAP } from "../constants/cosmic-casino.constants";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import useAuthStore from "@/shared/stores/auth.store";
import { userService } from "@/shared/services/user.service";
import type { IVerificationRewardStep, VerificationEventType } from "@/shared/types/interfaces/verification-reward-step.interface";
import type { IJourney, IJourneyStep } from "@/shared/types/interfaces/journey.interface";

export interface CosmicJourneyState {
  levels: Level[];
  freeSpins: number;
  hasAccess: boolean | null; // null = loading, true = in group, false = not in group
  selected: Level | null;
  setSelected: (lv: Level | null) => void;
  showWheel: boolean;
  setShowWheel: (v: boolean) => void;
  showMegaWheel: boolean;
  setShowMegaWheel: (v: boolean) => void;
  showJourneyComplete: boolean;
  setShowJourneyComplete: (v: boolean) => void;
  showCompletionConfetti: boolean;
  showStageComplete: number | null;
  setShowStageComplete: (v: number | null) => void;
  stageCompleteGameSlug: string | null;
  stageCompleteFreespinsUsed: boolean;
  completingId: number | null;
  completingStartRef: MutableRefObject<number | null>;
  rewardPop: RewardPop | null;
  bonuses: Bonuses;
  labelsRef: MutableRefObject<NodePosition[]>;
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  islandMap: Record<number, string>;
  journeyData: IJourney | null;
  journeySteps: IJourneyStep[];
  handleLevelClick: (lv: Level) => void;
  handleDetailAction: (lv: Level) => void;
  handleWheelWin: (prize: Prize & { registerBonus: boolean }) => void;
  handleMegaWheelWin: (prize: Prize & { registerBonus: boolean }) => void;
  handleComplete: (lvId: number) => void;
  handleStageCompleteClose: (levelId: number) => void;
  onNodePositions: (pos: NodePosition[]) => void;
}

function truncateRewardShort(rewardName: string): string {
  return rewardName
    .replace(/Free Spins/gi, "FS")
    .replace(/Cashback/gi, "CB")
    .replace(/Bonus/gi, "")
    .replace(/Deposit/gi, "Dep")
    .trim();
}

export function useCosmicJourney(): CosmicJourneyState {
  const [levels, setLevels] = useState<Level[]>(INITIAL_LEVELS);
  const [freeSpins, setFreeSpins] = useState<number>(0);
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [selected, setSelected] = useState<Level | null>(null);
  const [showWheel, setShowWheel] = useState<boolean>(false);
  const [showMegaWheel, setShowMegaWheel] = useState<boolean>(false);
  const [showJourneyComplete, setShowJourneyComplete] = useState<boolean>(false);
  const [showCompletionConfetti, setShowCompletionConfetti] = useState<boolean>(false);
  const [showStageComplete, setShowStageComplete] = useState<number | null>(null);
  const labelsRef = useRef<NodePosition[]>([]);
  const [completingId, setCompletingId] = useState<number | null>(null);
  const completingStartRef = useRef<number | null>(null);
  const [rewardPop, setRewardPop] = useState<RewardPop | null>(null);
  const [bonuses, setBonuses] = useState<Bonuses>({
    depositBonus: null,
    freeSpins: 0,
    cashback: null,
    telegramBonus: null,
    megaSpinPrize: null,
    referralBonus: null,
    reloadBonus: null,
  });
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { open: openDialog, close: closeDialog } = useDialog();
  const isAuthorized = useAuthStore(s => s.isAuthorized);
  const pendingWheelPrizeRef = useRef<(Prize & { registerBonus: boolean }) | null>(null);
  const hydrationDoneRef = useRef(false);
  const skipStageCompleteRef = useRef(false);
  const prevCompletedRef = useRef<Set<number>>(new Set());
  const prevMegaWheelClaimableRef = useRef(false);
  const triggerCompleteRef = useRef<(lvId: number, extra?: Partial<Level>) => void>(() => {});
  const journeyCompleteTimeRef = useRef<number | null>(null);
  const pendingMegaWheelRef = useRef(false);
  const freespinGameSlugMapRef = useRef<Map<number, string>>(new Map());
  const freespinsUsedMapRef = useRef<Map<number, boolean>>(new Map());
  const eventTypeToIslandIdRef = useRef<Record<VerificationEventType, number>>(EVENT_TYPE_TO_ISLAND_ID);
  const islandMapRef = useRef<Record<number, string>>(ISLAND_MAP);
  const journeyRef = useRef<IJourney | null>(null);
  const stepIdToIslandIdRef = useRef<Record<number, number>>({});
  const actionTypeToIslandIdRef = useRef<Record<string, number>>({});
  const journeyStepsRef = useRef<IJourneyStep[]>([]);

  // Sync island states + FS count from backend
  const hydrateFromBackend = useCallback((isFirstRun: boolean) => {
    // Try new Journey API first, fall back to old verification rewards API
    Promise.all([
      userService.getActiveJourney().catch(() => null),
      userService.getKycStatus(),
    ]).then(([journeyRes, kycRes]) => {
      const journey = journeyRes?.data as IJourney | undefined;
      const kycStatus = kycRes?.data?.status as string | undefined;

      // If new Journey API returned data, use it
      if (journey && journey.steps && journey.steps.length > 0) {
        hydrateFromJourneyApi(journey, kycStatus, isFirstRun);
        return;
      }

      // Fall back to old verification rewards API
      userService.getVerificationRewards().then(res => {
        const steps = res?.data as IVerificationRewardStep[] | undefined;
        if (!steps || steps.length === 0) {
          setHasAccess(false);
          return;
        }
        setHasAccess(true);
        hydrateFromLegacyApi(steps, kycStatus, isFirstRun);
      }).catch(() => {});
    }).catch(() => {});
  }, []);

  const hydrateFromJourneyApi = useCallback((journey: IJourney, kycStatus: string | undefined, isFirstRun: boolean) => {
    setHasAccess(true);
    journeyRef.current = journey;
    const steps = journey.steps;
    journeyStepsRef.current = steps;

    // On first run, build levels from journey steps (pass visualConfig for completion island)
    if (isFirstRun) {
      const dynamicLevels = buildLevelsFromJourneySteps(steps, journey.visualConfig);
      setLevels(dynamicLevels);
      stepIdToIslandIdRef.current = buildStepIdToIslandId(steps);
      islandMapRef.current = buildIslandMapFromJourneySteps(steps);
      actionTypeToIslandIdRef.current = buildActionTypeToIslandIdFromJourney(steps);
      // Build legacy event type map for backward compat
      const sorted = [...steps].sort((a, b) => a.position - b.position);
      const eMap = {} as Record<string, number>;
      sorted.forEach((s, idx) => { eMap[s.stepType] = idx + 1; });
      eventTypeToIslandIdRef.current = eMap as any;
      // Also set completion island image
      const ci = journey.visualConfig?.completionIsland;
      if (ci?.islandImageKey) {
        islandMapRef.current[sorted.length + 1] = ci.islandImageKey;
      }
    }

    const stepIdMap = stepIdToIslandIdRef.current;
    const completedIslands = new Set<number>();
    const skippedIslands = new Set<number>();
    const claimableIslands = new Set<number>();
    const rewardMap = new Map<number, { reward: string; rewardShort: string }>();
    let totalFs = 0;
    const maxStepIslandId = steps.length;
    const finalIslandId = maxStepIslandId + 1;

    // Check if all steps are mandatory (sequential journey like Level 1)
    const allMandatory = steps.every(s => s.mandatory);

    for (const step of steps) {
      const islandId = stepIdMap[step.stepId];
      if (!islandId) continue;

      if (step.status === "GRANTED") completedIslands.add(islandId);
      if (step.status === "SKIPPED") skippedIslands.add(islandId);
      if (step.status === "CLAIMABLE") claimableIslands.add(islandId);

      const displayReward = step.status === "GRANTED"
        ? step.rewardName
        : (step.rewardNameUnauthorized || step.rewardName);
      if (displayReward) {
        rewardMap.set(islandId, {
          reward: displayReward,
          rewardShort: truncateRewardShort(displayReward),
        });
      }

      if (step.status === "GRANTED" && step.grantedData?.freespinCount) {
        totalFs += step.grantedData.freespinCount;
      }

      if (step.grantedData?.freespinGameSlug && islandId) {
        freespinGameSlugMapRef.current.set(islandId, step.grantedData.freespinGameSlug);
        freespinsUsedMapRef.current.set(islandId, !!step.grantedData.freespinsUsed);
      }
    }

    // Check if all steps are done → complete the final island
    const allStepsDone = steps.every(s => {
      const id = stepIdMap[s.stepId];
      return id ? completedIslands.has(id) || skippedIslands.has(id) : true;
    });
    if (allStepsDone) completedIslands.add(finalIslandId);

    setFreeSpins(totalFs);

    setLevels(prev => prev.map(level => {
      const step = steps.find(s => stepIdMap[s.stepId] === level.id);
      const isComplete = completedIslands.has(level.id) || skippedIslands.has(level.id);
      const isClaimable = claimableIslands.has(level.id);
      const rewardInfo = rewardMap.get(level.id);

      // Unlock logic: sequential (all mandatory) vs independent
      let isUnlocked: boolean;
      if (level.id === finalIslandId) {
        // Final island: unlocked when all steps done
        isUnlocked = allStepsDone;
      } else if (allMandatory) {
        // Sequential: unlock if previous island is complete, or this is the first island
        const prevIsComplete = level.id === 1 || completedIslands.has(level.id - 1);
        isUnlocked = isComplete || prevIsComplete || isClaimable;
      } else {
        // Non-sequential: all steps unlocked
        isUnlocked = true;
      }

      return {
        ...level,
        complete: isComplete,
        unlocked: isUnlocked,
        lockedButCompleted: (step?.stepCompleted ?? false) && !isComplete && !isUnlocked,
        pending: false,
        bonusState: isComplete && level.id !== finalIslandId ? "active" as BonusStateType : (isComplete ? "none" as BonusStateType : level.bonusState),
        ...(rewardInfo || {}),
        kycStatus: step?.stepType === "KYC_APPROVED" && !isComplete
          ? (kycStatus === "PENDING" ? "PENDING" as const
            : kycStatus === "REJECTED" ? "REJECTED" as const
            : null)
          : null,
      };
    }));

    // Detect newly completed islands and trigger animations
    if (!isFirstRun) {
      for (const id of completedIslands) {
        if (id === finalIslandId) continue;
        if (!prevCompletedRef.current.has(id)) {
          setTimeout(() => triggerCompleteRef.current(id), 400);
        }
      }
    }
    prevCompletedRef.current = new Set([...prevCompletedRef.current, ...completedIslands]);

    // Auto-open wheels for CLAIMABLE steps with wheel action types
    for (const step of steps) {
      const islandId = stepIdMap[step.stepId];
      if (step.status === "CLAIMABLE" && islandId && !prevMegaWheelClaimableRef.current) {
        if (step.actionType === "SPIN_MEGA_WHEEL") {
          setTimeout(() => setShowMegaWheel(true), isFirstRun ? 800 : 400);
          prevMegaWheelClaimableRef.current = true;
        }
      }
    }

    // Hydrate bonuses from step rewards
    const newBonuses: Partial<Bonuses> = {};
    for (const step of steps) {
      if (step.status !== "GRANTED" && step.status !== "CLAIMABLE") continue;
      if (step.rewardName) {
        const pctMatch = step.rewardName.match(/\d+%/);
        if (pctMatch && !newBonuses.depositBonus) newBonuses.depositBonus = pctMatch[0];
        if (/cashback/i.test(step.rewardName)) newBonuses.cashback = step.rewardName;
        if (/bonus/i.test(step.rewardName) && !newBonuses.telegramBonus) newBonuses.telegramBonus = step.rewardName;
      }
    }
    setBonuses(prev => ({ ...prev, ...newBonuses, freeSpins: totalFs }));
  }, []);

  // Legacy hydration (old verification rewards API)
  const hydrateFromLegacyApi = useCallback((steps: IVerificationRewardStep[], kycStatus: string | undefined, isFirstRun: boolean) => {
      // On first run, build levels dynamically from API presentation data
      if (isFirstRun && steps[0]?.displayName) {
        const dynamicLevels = buildLevelsFromSteps(steps);
        setLevels(dynamicLevels);
        eventTypeToIslandIdRef.current = buildEventTypeToIslandId(steps);
        islandMapRef.current = buildIslandMapFromSteps(steps);
      }

      const eventTypeToIslandId = eventTypeToIslandIdRef.current;

      const completedIslands = new Set<number>();
      const pendingIslands = new Set<number>();
      const eventCompletedIslands = new Set<number>();
      const prerequisiteMap = new Map<number, VerificationEventType[]>();
      const rewardMap = new Map<number, { reward: string; rewardShort: string }>();
      let shouldAutoOpenMegaWheel = false;
      let totalFs = 0;

      const megaWheelIslandId = eventTypeToIslandId["FIRST_DEPOSIT"] || 5;
      const maxStepIslandId = Math.max(...Object.values(eventTypeToIslandId));

      for (const step of steps) {
        const islandId = eventTypeToIslandId[step.eventType];
        if (!islandId) continue;

        if (step.eventCompleted && step.status !== "CLAIMABLE") eventCompletedIslands.add(islandId);
        if (step.prerequisiteEvents?.length) {
          prerequisiteMap.set(islandId, step.prerequisiteEvents);
        }

        if (islandId === megaWheelIslandId) {
          if (step.status === "GRANTED") completedIslands.add(islandId);
          else if (step.status === "CLAIMABLE") shouldAutoOpenMegaWheel = true;
          else if (step.status === "PENDING") pendingIslands.add(islandId);
        } else {
          if (step.status === "GRANTED") completedIslands.add(islandId);
          else if (step.status === "PENDING") pendingIslands.add(islandId);
        }

        const displayReward = step.status === "GRANTED"
          ? step.rewardName
          : (step.rewardNameUnauthorized || step.rewardName);
        if (displayReward) {
          rewardMap.set(islandId, {
            reward: displayReward,
            rewardShort: truncateRewardShort(displayReward),
          });
        }

        if (step.status === "GRANTED" && step.grantedData?.freespinCount) {
          totalFs += step.grantedData.freespinCount;
        }

        if (step.grantedData?.freespinGameSlug && islandId) {
          freespinGameSlugMapRef.current.set(islandId, step.grantedData.freespinGameSlug);
          freespinsUsedMapRef.current.set(islandId, !!step.grantedData.freespinsUsed);
        }
      }

      for (const islandId of eventCompletedIslands) {
        if (completedIslands.has(islandId)) continue;
        const prereqs = prerequisiteMap.get(islandId) || [];
        const prereqsMet = prereqs.every(prereqEvent => {
          const prereqIslandId = eventTypeToIslandId[prereqEvent];
          return prereqIslandId ? eventCompletedIslands.has(prereqIslandId) || completedIslands.has(prereqIslandId) : true;
        });
        if (islandId === megaWheelIslandId) {
          if (prereqsMet) shouldAutoOpenMegaWheel = true;
          else pendingIslands.add(islandId);
        } else if (prereqsMet) {
          completedIslands.add(islandId);
        } else {
          pendingIslands.add(islandId);
        }
      }

      const allStepsComplete = steps.every(step => {
        const id = eventTypeToIslandId[step.eventType];
        return id ? completedIslands.has(id) : true;
      });
      if (allStepsComplete) completedIslands.add(maxStepIslandId + 1);

      setFreeSpins(totalFs);

      setLevels(prev => prev.map(level => {
        const isComplete = completedIslands.has(level.id);
        const isPending = pendingIslands.has(level.id);
        const prevIsComplete = level.id === 1 || completedIslands.has(level.id - 1);
        const rewardInfo = rewardMap.get(level.id);
        const forceUnlock = level.id === megaWheelIslandId && shouldAutoOpenMegaWheel && prevIsComplete;
        const isFinalIsland = level.id === finalIslandId;
        return {
          ...level,
          complete: isComplete,
          unlocked: isFinalIsland ? allStepsComplete : (isComplete || prevIsComplete || forceUnlock),
          lockedButCompleted: isPending,
          pending: false,
          bonusState: isComplete
            ? (level.id === (eventTypeToIslandId["REGISTRATION"] || 1) && !completedIslands.has(level.id + 1) ? "pending" as BonusStateType : "active" as BonusStateType)
            : level.bonusState,
          ...(rewardInfo || {}),
          kycStatus: level.id === (eventTypeToIslandId["KYC_APPROVED"] || 3) && !isComplete
            ? (kycStatus === "PENDING" ? "PENDING" as const
              : kycStatus === "REJECTED" ? "REJECTED" as const
              : null)
            : null,
        };
      }));

      const finalIslandId = maxStepIslandId + 1;
      const preMegaIslandId = megaWheelIslandId - 1;
      const preMegaJustCompleted = !isFirstRun && completedIslands.has(preMegaIslandId) && !prevCompletedRef.current.has(preMegaIslandId);
      if (!isFirstRun) {
        for (const id of completedIslands) {
          if (id === finalIslandId) continue;
          if (!prevCompletedRef.current.has(id)) {
            if (id === eventTypeToIslandId["PHONE_VERIFIED"]) closeDialog(DialogsEnum.ClaimBonusByPhoneOtpDialog, false);
            if (id === eventTypeToIslandId["KYC_APPROVED"]) closeDialog(DialogsEnum.KycVerificationDialog, false);
            if (id === eventTypeToIslandId["TELEGRAM_LINKED"]) closeDialog(DialogsEnum.TelegramPromoDialog, false);
            setTimeout(() => triggerCompleteRef.current(id), 400);
          }
        }
      }
      prevCompletedRef.current = new Set([...prevCompletedRef.current, ...completedIslands]);

      if (shouldAutoOpenMegaWheel && !prevMegaWheelClaimableRef.current) {
        const allPrevComplete = Array.from({ length: megaWheelIslandId - 1 }, (_, i) => i + 1).every(id => completedIslands.has(id));
        if (allPrevComplete) {
          if (preMegaJustCompleted) pendingMegaWheelRef.current = true;
          else {
            if (!isFirstRun) closeDialog(DialogsEnum.DepositDialog, false);
            setTimeout(() => setShowMegaWheel(true), isFirstRun ? 800 : 400);
          }
        }
      }
      prevMegaWheelClaimableRef.current = shouldAutoOpenMegaWheel;

      const newBonuses: Partial<Bonuses> = {};
      for (const step of steps) {
        if (step.status !== "GRANTED" && step.status !== "CLAIMABLE") continue;
        if (step.eventType === "REGISTRATION" && step.rewardName) {
          newBonuses.depositBonus = step.rewardName.match(/\d+%/)?.[0] ?? null;
        } else if (step.eventType === "PHONE_VERIFIED") {
          newBonuses.cashback = step.rewardName?.match(/\d+%\s*Cashback/i)?.[0] ?? step.rewardName ?? null;
        } else if (step.eventType === "TELEGRAM_LINKED") {
          newBonuses.telegramBonus = step.rewardName ?? null;
        } else if (step.eventType === "FIRST_DEPOSIT") {
          newBonuses.megaSpinPrize = step.rewardName ?? null;
        }
      }
      setBonuses(prev => ({ ...prev, ...newBonuses, freeSpins: totalFs }));
  }, [closeDialog]);

  // Initial hydration + poll every 3s
  useEffect(() => {
    if (!isAuthorized) return;

    if (!hydrationDoneRef.current) {
      hydrationDoneRef.current = true;
      hydrateFromBackend(true);
    }

    const interval = setInterval(() => hydrateFromBackend(false), 3000);
    return () => clearInterval(interval);
  }, [isAuthorized, hydrateFromBackend]);

  // pre-verified URL param effect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preVerified = (params.get("preVerified") || "").split(",").map(Number).filter(Boolean);
    if (preVerified.length > 0) {
      setLevels(prev => prev.map(l =>
        preVerified.includes(l.id) && !l.unlocked ? { ...l, lockedButCompleted: true } : l
      ));
    }
  }, []);

  // Countdown for the final "Next Journey" island — date from visualConfig or fallback
  const finalIslandId = Math.max(...levels.map(l => l.id));
  const finalIslandComplete = levels.find(l => l.id === finalIslandId)?.complete ?? false;
  useEffect(() => {
    if (!finalIslandComplete) return;

    const countdownDate = journeyRef.current?.visualConfig?.completionIsland?.countdownDate;
    const TARGET = countdownDate ? new Date(countdownDate).getTime() : Date.UTC(2026, 2, 9, 8, 0, 0);
    const formatCountdown = (): string => {
      const remaining = Math.max(0, TARGET - Date.now());
      const d = Math.floor(remaining / 86400000);
      const h = Math.floor((remaining % 86400000) / 3600000);
      const m = Math.floor((remaining % 3600000) / 60000);
      const s = Math.floor((remaining % 60000) / 1000);
      return `${d}D:${String(h).padStart(2, "0")}H:${String(m).padStart(2, "0")}M:${String(s).padStart(2, "0")}S`;
    };

    const tick = (): void => {
      const str = formatCountdown();
      const fid = finalIslandId;
      setLevels(prev => {
        const cur = prev.find(l => l.id === fid);
        if (cur && cur.rewardShort !== str) {
          return prev.map(l => l.id === fid ? { ...l, rewardShort: str, reward: str } : l);
        }
        return prev;
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [finalIslandComplete, finalIslandId]);

  // keep selected synced with levels state
  useEffect(() => {
    if (selected) {
      const fresh = levels.find(l => l.id === selected.id);
      if (fresh && (fresh.complete !== selected.complete || fresh.unlocked !== selected.unlocked)) {
        setSelected(fresh);
      }
    }
  }, [levels]);

  const triggerComplete = useCallback((lvId: number, extraUpdates: Partial<Level> = {}): void => {
    setCompletingId(lvId);
    completingStartRef.current = performance.now();
    const idx = levels.findIndex(l => l.id === lvId);
    const lv = levels[idx];
    if (lv && labelsRef.current[idx]) {
      setRewardPop({ text: lv.rewardShort, x: labelsRef.current[idx].x, y: labelsRef.current[idx].y });
      setTimeout(() => setRewardPop(null), 2000);
    }
    const eMap = eventTypeToIslandIdRef.current;
    const maxStepId = Math.max(...Object.values(eMap));
    if (lvId === eMap["REGISTRATION"]) {
      extraUpdates = { ...extraUpdates, bonusState: "pending" };
    }
    // Bonus summary will be refreshed by backend hydration on next poll
    setShowCompletionConfetti(true);
    setTimeout(() => setShowCompletionConfetti(false), 3000);
    setTimeout(() => {
      setCompletingId(null);
      setLevels(prev => {
        const next = prev.map(l =>
          l.id === lvId ? { ...l, complete: true, completing: false, bonusState: "active" as BonusStateType, ...extraUpdates }
          : l.id === lvId + 1 ? { ...l, unlocked: true }
          : l
        );
        // Show stage complete dialog for step islands (chaining handled in handleStageCompleteClose)
        if (lvId <= maxStepId && !skipStageCompleteRef.current) {
          setTimeout(() => setShowStageComplete(lvId), 200);
        }
        skipStageCompleteRef.current = false;
        if (next.every(l => l.complete) && !journeyCompleteTimeRef.current) {
          journeyCompleteTimeRef.current = Date.now();
          if (lvId > maxStepId) {
            setTimeout(() => setShowJourneyComplete(true), 500);
          }
        }
        return next;
      });
    }, 2000);
    setLevels(prev => prev.map(l =>
      l.id === lvId ? { ...l, completing: true } : l
    ));
  }, [levels]);

  // Keep ref in sync so hydration can call triggerComplete
  triggerCompleteRef.current = triggerComplete;

  const handleLevelClick = useCallback((lv: Level): void => {
    if (lv.completing) return;
    if (lv.complete) { setShowStageComplete(lv.id); return; }
    if (lv.kycStatus === "PENDING") return;
    const eMap = eventTypeToIslandIdRef.current;
    if (lv.id === eMap["REGISTRATION"] && lv.unlocked) { setShowWheel(true); return; }
    if (lv.id === eMap["FIRST_DEPOSIT"] && lv.unlocked && prevMegaWheelClaimableRef.current) { setShowMegaWheel(true); return; }
    setSelected(lv);
  }, []);

  const handleDetailAction = useCallback((lv: Level): void => {
    setSelected(null);
    if (!lv.unlocked || lv.complete) return;

    // Try journey API actionType-based routing first
    const journeyStep = journeyStepsRef.current.find(s => {
      const islandId = stepIdToIslandIdRef.current[s.stepId];
      return islandId === lv.id;
    });

    if (journeyStep?.actionType) {
      switch (journeyStep.actionType) {
        case "SPIN_WHEEL": setShowWheel(true); return;
        case "SPIN_MEGA_WHEEL": setShowMegaWheel(true); return;
        case "OPEN_PHONE_DIALOG":
          openDialog(DialogsEnum.ClaimBonusByPhoneOtpDialog, { claimBonus: false, onSuccess: () => triggerComplete(lv.id) });
          return;
        case "OPEN_KYC_DIALOG": {
          userService.getKycStatus().then(res => {
            const isPending = res?.data?.status === "PENDING";
            openDialog(DialogsEnum.KycVerificationDialog, {
              ...(isPending ? { initialStep: "pending" } : {}),
            });
          }).catch(() => {
            openDialog(DialogsEnum.KycVerificationDialog, {});
          });
          return;
        }
        case "OPEN_TELEGRAM_DIALOG":
          userService.generateTelegramVerificationToken().then(res => {
            const token = res?.data?.token || "";
            openDialog(DialogsEnum.TelegramPromoDialog, { promoCode: token, hidePhoneVerification: true });
          }).catch(() => {
            openDialog(DialogsEnum.TelegramPromoDialog, { promoCode: "", hidePhoneVerification: true });
          });
          return;
        case "OPEN_DEPOSIT_DIALOG":
          if (lv.lockedButCompleted) setShowMegaWheel(true);
          else openDialog(DialogsEnum.DepositDialog, {});
          return;
      }
    }

    // Fallback: legacy event-type-based routing
    const eMap = eventTypeToIslandIdRef.current;
    if (lv.id === eMap["REGISTRATION"]) setShowWheel(true);
    else if (lv.id === eMap["PHONE_VERIFIED"]) openDialog(DialogsEnum.ClaimBonusByPhoneOtpDialog, { claimBonus: false, onSuccess: () => triggerComplete(lv.id) });
    else if (lv.id === eMap["KYC_APPROVED"]) {
      userService.getKycStatus().then(res => {
        const isPending = res?.data?.status === "PENDING";
        openDialog(DialogsEnum.KycVerificationDialog, {
          ...(isPending ? { initialStep: "pending" } : {}),
        });
      }).catch(() => {
        openDialog(DialogsEnum.KycVerificationDialog, {});
      });
    }
    else if (lv.id === eMap["TELEGRAM_LINKED"]) {
      userService.generateTelegramVerificationToken().then(res => {
        const token = res?.data?.token || "";
        openDialog(DialogsEnum.TelegramPromoDialog, { promoCode: token, hidePhoneVerification: true });
      }).catch(() => {
        openDialog(DialogsEnum.TelegramPromoDialog, { promoCode: "", hidePhoneVerification: true });
      });
    }
    else if (lv.id === eMap["FIRST_DEPOSIT"]) {
      if (lv.lockedButCompleted) setShowMegaWheel(true);
      else openDialog(DialogsEnum.DepositDialog, {});
    }
  }, [triggerComplete, openDialog]);

  const handleWheelWin = useCallback((prize: Prize & { registerBonus: boolean }): void => {
    setShowWheel(false);
    const regIslandId = eventTypeToIslandIdRef.current["REGISTRATION"] || 1;
    if (isAuthorized) {
      // Try journey API claim, fall back to legacy
      const journeyStep = journeyStepsRef.current.find(s => stepIdToIslandIdRef.current[s.stepId] === regIslandId);
      if (journeyStep) {
        userService.claimJourneyStep(journeyStep.stepId).catch(() => {});
      } else {
        userService.claimVerificationReward("REGISTRATION").catch(() => {});
      }
      prevCompletedRef.current = new Set([...prevCompletedRef.current, regIslandId]);
      triggerComplete(regIslandId, { reward: prize.label.replace("\n", " "), rewardShort: prize.label.replace("\n", " ") });
    } else {
      pendingWheelPrizeRef.current = prize;
      setTimeout(() => openDialog(DialogsEnum.AuthDialog, { authType: "sign-up", registrationSource: "cosmic-casino" }), 400);
    }
  }, [triggerComplete, isAuthorized, openDialog]);

  // complete registration island after successful registration
  useEffect(() => {
    if (isAuthorized && pendingWheelPrizeRef.current) {
      const prize = pendingWheelPrizeRef.current;
      pendingWheelPrizeRef.current = null;
      const regIslandId = eventTypeToIslandIdRef.current["REGISTRATION"] || 1;
      const journeyStep = journeyStepsRef.current.find(s => stepIdToIslandIdRef.current[s.stepId] === regIslandId);
      if (journeyStep) {
        userService.claimJourneyStep(journeyStep.stepId).catch(() => {});
      } else {
        userService.claimVerificationReward("REGISTRATION").catch(() => {});
      }
      prevCompletedRef.current = new Set([...prevCompletedRef.current, regIslandId]);
      triggerComplete(regIslandId, { reward: prize.label.replace("\n", " "), rewardShort: prize.label.replace("\n", " ") });
    }
  }, [isAuthorized, triggerComplete]);

  const handleMegaWheelWin = useCallback((prize: Prize & { registerBonus: boolean }): void => {
    setShowMegaWheel(false);
    const megaIslandId = eventTypeToIslandIdRef.current["FIRST_DEPOSIT"] || 5;
    // Try journey API claim, fall back to legacy
    const journeyStep = journeyStepsRef.current.find(s => stepIdToIslandIdRef.current[s.stepId] === megaIslandId);
    if (journeyStep) {
      userService.claimJourneyStep(journeyStep.stepId).catch(() => {});
    } else {
      userService.claimVerificationReward("FIRST_DEPOSIT").catch(() => {});
    }
    const prizeText = prize.label.replace("\n", " ");
    setBonuses(prev => ({ ...prev, megaSpinPrize: prizeText }));
    prevCompletedRef.current = new Set([...prevCompletedRef.current, megaIslandId]);
    triggerComplete(megaIslandId, { reward: prizeText, rewardShort: prizeText });
  }, [triggerComplete]);

  const handleComplete = useCallback((lvId: number): void => {
    setSelected(null);
    triggerComplete(lvId);
  }, [triggerComplete]);

  const onNodePositions = useCallback((pos: NodePosition[]): void => {
    labelsRef.current = pos;
  }, []);

  const handleStageCompleteClose = useCallback((levelId: number): void => {
    setShowStageComplete(null);
    const megaIslandId = eventTypeToIslandIdRef.current["FIRST_DEPOSIT"] || 5;
    const finalIslandId = Math.max(...Object.values(eventTypeToIslandIdRef.current)) + 1;
    // After closing modal, check if mega wheel was deferred or next island should chain
    if (pendingMegaWheelRef.current) {
      pendingMegaWheelRef.current = false;
      setTimeout(() => setShowMegaWheel(true), 300);
      return;
    }
    setLevels(prev => {
      const nextLv = prev.find(l => l.id === levelId + 1);
      if (nextLv && nextLv.lockedButCompleted && nextLv.unlocked && !nextLv.complete) {
        if (nextLv.id === megaIslandId) {
          setTimeout(() => setShowMegaWheel(true), 300);
        } else {
          setTimeout(() => triggerComplete(nextLv.id), 300);
        }
      } else if (levelId === megaIslandId) {
        setTimeout(() => {
          setLevels(p => p.map(l => l.id === finalIslandId ? { ...l, complete: true, unlocked: true } : l));
          setShowJourneyComplete(true);
        }, 300);
      }
      return prev;
    });
  }, [triggerComplete]);

  const stageCompleteGameSlug = showStageComplete
    ? freespinGameSlugMapRef.current.get(showStageComplete) ?? null
    : null;

  const stageCompleteFreespinsUsed = showStageComplete
    ? freespinsUsedMapRef.current.get(showStageComplete) ?? false
    : false;

  return {
    levels, freeSpins, hasAccess, selected, setSelected,
    showWheel, setShowWheel, showMegaWheel, setShowMegaWheel,
    showJourneyComplete, setShowJourneyComplete, showCompletionConfetti,
    showStageComplete, setShowStageComplete, stageCompleteGameSlug, stageCompleteFreespinsUsed,
    completingId, completingStartRef, rewardPop, bonuses,
    labelsRef, scrollRef,
    islandMap: islandMapRef.current,
    journeyData: journeyRef.current,
    journeySteps: journeyStepsRef.current,
    handleLevelClick, handleDetailAction, handleWheelWin,
    handleMegaWheelWin, handleComplete, handleStageCompleteClose, onNodePositions,
  };
}
