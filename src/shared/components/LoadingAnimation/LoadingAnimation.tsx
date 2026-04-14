"use client";

interface LoadingAnimationProps {
  loop?: boolean;
  className?: string;
  width?: number | string;
  height?: number | string;
}

export default function LoadingAnimation({
  loop = true,
  className = "",
  width = "100%",
  height = "100%",
}: LoadingAnimationProps) {
  return (
    <div
      className={`loading-container ${className}`}
      style={{ width, height }}
    >
      <div className="loading-logo-wrapper">
        <div className={loop ? "loading-line1-loop" : "loading-line1"}>
          <span className="inline-flex">
            <span className="text-white">MY</span>
            <span className="text-[#fbc700]">BC</span>
            <span className="text-white">.</span>
          </span>
        </div>
        <div className={loop ? "loading-line2-loop" : "loading-line2"}>
          <span className="text-white">GAME&nbsp;</span>
        </div>
      </div>
    </div>
  );
}
