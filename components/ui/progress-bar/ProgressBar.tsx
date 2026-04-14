"use client";
import { FC, useEffect, useState } from "react";
import { Progress } from "@heroui/progress";
import { ProgressProps } from "@heroui/progress";
import clsx from "clsx";

interface Props extends ProgressProps {
  value?: number;
}

const ProgressBar: FC<Props> = (props) => {
  const progressValue = props.value ?? 20;
  const [style, setStyle] = useState({});

  useEffect(() => {
    setTimeout(() => {
      let translateX: string;
      if (progressValue < 1) {
        translateX = "1px";
      } else if (progressValue > 99) {
        translateX = "calc(100% - 18px)";
      } else {
        translateX = `calc(${progressValue}% - 9px)`;
      }

      setStyle({ transform: `translateX(${translateX})` });
    }, 100);
  }, [progressValue]);

  return (
    <div className="relative w-full h-[18px] flex items-center justify-center overflow-hidden">
      <Progress
        classNames={{
          base: clsx(
            "bg-surface-contrast-black-50 [&_div]:!bg-surface-contrast-black-50 [&_div]:!h-[5px] rounded-lg h-[5px]",
            props.classNames?.base,
          ),
          value: clsx("bg-surface-contrast-black-50", props.classNames?.value),
          indicator: clsx(
            "bg-primary-gradient h-[5px]",
            props.classNames?.indicator,
          ),
        }}
        size="sm"
        value={progressValue}
      />
      <div
        style={style}
        className="w-full bg-transparent transition-all duration-500 absolute left-0 flex items-start justify-start"
      >
        <div className="rounded-full relative bg-components-white-20% flex items-center justify-center w-[18px] h-[18px]">
          <div className="rounded-full w-3 h-3 bg-white"></div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
