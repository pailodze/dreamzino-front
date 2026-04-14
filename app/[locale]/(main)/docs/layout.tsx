import { ReactNode } from "react";
import DocsHeader from "@/features/docs/components/docs-header";
import DocsMenu from "@/features/docs/components/docs-menu/DocsMenu";

interface DocsLayoutProps {
  children: ReactNode;
}

export default function DocsLayout({ children }: DocsLayoutProps) {
  return (
    <div className="flex justify-center px-4 md:px-5 pt-6 md:pt-8">
      <div className="max-w-content w-full flex flex-col gap-2 md:gap-3">
        <DocsHeader />
        <div className="grid grid-cols-1 md:grid-cols-[266px_1fr] gap-2">
          <DocsMenu />
          <div className="w-full">{children}</div>
        </div>
      </div>
    </div>
  );
}
