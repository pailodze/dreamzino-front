"use client";

import clsx from "clsx";
import { FC, ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

const MethodFormShell: FC<Props> = ({ children, className }) => (
  <div className={clsx("flex flex-col gap-4 rounded-xl bg-card", className)}>
    {children}
  </div>
);

export default MethodFormShell;
