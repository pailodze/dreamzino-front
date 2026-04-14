"use client";

import { FC, PropsWithChildren } from "react";

const ErrorLayout: FC<PropsWithChildren> = (props) => {
  return (
    <div className="min-h-screen w-full bg-surface-bg flex justify-center px-4 pb-8 pt-8">
      <div className="w-full max-w-[461px] flex">
        {props.children}
      </div>
    </div>
  );
};

export default ErrorLayout;
