"use client";

import { FC, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const MethodFormShell: FC<Props> = ({ children }) => (
  <div className="flex flex-col gap-4 mx-4 p-4 rounded-xl bg-card-mid">
    {children}
  </div>
);

export default MethodFormShell;
