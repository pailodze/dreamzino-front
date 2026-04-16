"use client";
import { FC, ReactNode } from "react";

type Size = "mobile" | "desktop";

interface Props {
  onClick: () => void;
  children: ReactNode;
  size: Size;
}

const sizeClass: Record<Size, string> = {
  mobile: "px-16 py-2 text-[16px] leading-6",
  desktop: "px-20 py-3 text-[25px] leading-[35px]",
};

const baseClass =
  "relative flex items-center justify-center rounded-full border-2 border-[#49b5f5] font-alexandria font-semibold text-white whitespace-nowrap transition-transform active:scale-[0.98]";

const baseStyle = {
  backgroundImage: "linear-gradient(to right, #30397b, #5868e1)",
  boxShadow: "0 4px 4px rgba(0,0,0,0.25), 0 0 24px rgba(88,104,225,0.54)",
  textShadow: "0 0 12px rgba(0,0,0,0.7)",
};

const HeroPlayButton: FC<Props> = ({ onClick, children, size }) => (
  <button
    type="button"
    onClick={onClick}
    className={`${baseClass} ${sizeClass[size]}`}
    style={baseStyle}
  >
    {children}
    <span
      aria-hidden
      className="pointer-events-none absolute -inset-0.5 rounded-full shadow-[inset_0_5px_12px_rgba(73,181,245,0.7),inset_0_-5px_12px_rgba(73,181,245,0.7)]"
    />
  </button>
);

export default HeroPlayButton;
