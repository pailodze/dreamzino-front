"use client";

import { FC, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const MethodFormShell: FC<Props> = ({ children, className }) => (
  <div className="flex flex-col gap-4 rounded-xl bg-card">
    {children}
  </div>
);

export default MethodFormShell;
