"use client";

import { useState } from "react";
import { sportService } from "@/features/sportsbook/services/sports";

type Status = "idle" | "running" | "polling" | "done" | "error";

interface TestCase {
  case: string;
  status: number;
  details: TestCaseDetails | [];
}

interface TestCaseDetails {
  operation?: string;
  error_message?: string;
  balance_after_win_amount?: number;
  rollback_amount?: number;
  balance_after_rollback_amount?: number;
  log?: LogEntry[];
}

interface LogEntry {
  url: string;
  status: number;
  request: { body: string };
  response: Record<string, unknown>;
}

interface ValidationResult {
  ready?: boolean;
  result?: TestCase[];
}

const BetbySelfValidate = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [taskId, setTaskId] = useState<string | null>(null);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedCase, setExpandedCase] = useState<string | null>(null);

  const runValidation = async () => {
    setStatus("running");
    setError(null);
    setResult(null);
    setExpandedCase(null);

    try {
      const response = await sportService.runSelfValidate();
      const id = response.data?.task_id;

      if (!id) {
        setError("No task_id returned");
        setStatus("error");
        return;
      }

      setTaskId(id);
      setStatus("polling");

      let attempts = 0;
      const maxAttempts = 20;

      const poll = async () => {
        attempts++;
        try {
          const res = await sportService.getSelfValidateResult(id);
          if (res.data) {
            setResult(res.data as ValidationResult);
            if ((res.data as ValidationResult).ready) {
              setStatus("done");
              return;
            }
          }
        } catch {
          // still processing
        }

        if (attempts < maxAttempts) {
          setTimeout(poll, 3000);
        } else {
          setStatus("done");
        }
      };

      setTimeout(poll, 3000);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to start validation");
      setStatus("error");
    }
  };

  const fetchResult = async () => {
    if (!taskId) return;
    setStatus("polling");
    setError(null);

    try {
      const res = await sportService.getSelfValidateResult(taskId);
      if (res.data) {
        setResult(res.data as ValidationResult);
        setStatus("done");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch result");
      setStatus("error");
    }
  };

  const passed = result?.result?.filter((t) => t.status === 1) ?? [];
  const failed = result?.result?.filter((t) => t.status === 2) ?? [];
  const total = result?.result?.length ?? 0;

  const getAction = (url: string) => url.split("/").pop() ?? url;

  return (
    <div className="mx-4 my-3 p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center gap-3 flex-wrap">
        <h3 className="text-white font-semibold text-sm">BetBy Integration Test</h3>

        <button
          onClick={runValidation}
          disabled={status === "running" || status === "polling"}
          className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#FBCE04] text-black hover:bg-[#e5bc04] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "running"
            ? "Starting..."
            : status === "polling"
              ? "Validating..."
              : "Run Self-Validate"}
        </button>

        {taskId && status !== "polling" && (
          <button
            onClick={fetchResult}
            className="px-4 py-2 text-sm font-semibold rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            Refresh Result
          </button>
        )}
      </div>

      {error && (
        <div className="mt-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {result?.result && (
        <div className="mt-4 space-y-2">
          {/* Summary bar */}
          <div className="flex items-center gap-4 text-sm">
            <span className="text-white/60">{total} tests</span>
            <span className="text-green-400">{passed.length} passed</span>
            <span className={failed.length > 0 ? "text-red-400" : "text-white/40"}>
              {failed.length} failed
            </span>
          </div>

          {/* Test cases */}
          {result.result.map((tc) => {
            const isFailed = tc.status === 2;
            const isExpanded = expandedCase === tc.case;
            const details = isFailed && !Array.isArray(tc.details) ? tc.details : null;

            return (
              <div
                key={tc.case}
                className={`rounded-lg border ${
                  isFailed
                    ? "border-red-500/30 bg-red-500/5"
                    : "border-green-500/30 bg-green-500/5"
                }`}
              >
                <button
                  onClick={() => setExpandedCase(isExpanded ? null : tc.case)}
                  className="w-full flex items-center gap-3 p-3 text-left"
                >
                  <span className={`text-lg ${isFailed ? "text-red-400" : "text-green-400"}`}>
                    {isFailed ? "\u2716" : "\u2714"}
                  </span>
                  <span className="text-sm text-white font-mono flex-1">{tc.case}</span>
                  {details && (
                    <span className="text-xs text-white/40">
                      {isExpanded ? "\u25B2" : "\u25BC"}
                    </span>
                  )}
                </button>

                {isExpanded && details && (
                  <div className="px-3 pb-3 space-y-3">
                    {/* Error message */}
                    <div className="p-2 rounded bg-red-500/10 border border-red-500/20">
                      <p className="text-red-300 text-xs font-semibold">{details.error_message}</p>
                      {details.operation && (
                        <p className="text-red-300/60 text-xs mt-1">
                          Operation: {details.operation}
                        </p>
                      )}
                    </div>

                    {/* Balance mismatch */}
                    {details.balance_after_win_amount !== undefined && (
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="p-2 rounded bg-white/5">
                          <p className="text-white/40">After Win</p>
                          <p className="text-white font-mono">${details.balance_after_win_amount}</p>
                        </div>
                        <div className="p-2 rounded bg-white/5">
                          <p className="text-white/40">Rollback Amount</p>
                          <p className="text-white font-mono">${details.rollback_amount}</p>
                        </div>
                        <div className="p-2 rounded bg-white/5">
                          <p className="text-white/40">After Rollback</p>
                          <p className="text-red-400 font-mono">
                            ${details.balance_after_rollback_amount}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Request log */}
                    {details.log && details.log.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-xs text-white/40 font-semibold">Request Log</p>
                        <div className="space-y-1">
                          {details.log.map((entry, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2 p-2 rounded bg-black/30 text-xs font-mono"
                            >
                              <span
                                className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                  entry.status === 200
                                    ? "bg-green-500/20 text-green-400"
                                    : "bg-red-500/20 text-red-400"
                                }`}
                              >
                                {entry.status}
                              </span>
                              <span className="text-blue-300 shrink-0">
                                {getAction(entry.url)}
                              </span>
                              <span className="text-white/60 truncate flex-1">
                                {JSON.stringify(entry.response)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BetbySelfValidate;
