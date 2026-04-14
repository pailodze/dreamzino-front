import React, { FC, ReactNode } from "react";
import clsx from "clsx";

interface ComponentContainerProps {
  children: ReactNode;
  className?: string;
  justifyContent?: "center" | "start" | "end" | "between" | "around" | "evenly";
  alignItems?: "center" | "start" | "end" | "stretch" | "baseline";
  height?: string;
  padding?: string;
  margin?: string;
  gap?: string;
  borderRadius?: string;
  blur?: string;
}

const ComponentContainer: FC<ComponentContainerProps> = ({
  children,
  className,
  justifyContent = "center",
  alignItems = "end",
  padding = "p-12",
  margin = " ",
  gap = "gap-4",
  borderRadius = "rounded-2xl",
  blur = "backdrop-blur-[16px]",
  height = null,
}) => {
  const justifyClasses = {
    center: "justify-center",
    start: "justify-start",
    end: "justify-end",
    between: "justify-between",
    around: "justify-around",
    evenly: "justify-evenly",
  };

  const alignClasses = {
    center: "items-center",
    start: "items-start",
    end: "items-end",
    stretch: "items-stretch",
    baseline: "items-baseline",
  };

  return (
    <div
      className={clsx(
        "flex flex-col",
        justifyClasses[justifyContent],
        alignClasses[alignItems],
        padding,
        margin,
        gap,
        blur,
        borderRadius,
        className,
        height
      )}
    >
      {children}
    </div>
  );
};

export default ComponentContainer;
