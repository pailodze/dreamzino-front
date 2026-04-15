import {FC, ReactNode} from "react";
import {Link} from "@/i18n/navigation";

interface Props {
    title: string;
    icon?: ReactNode;
    viewAllHref?: string;
    viewAllLabel?: string;
    count?: number;
    rightSlot?: ReactNode;
}

const SectionHeader: FC<Props> = ({title, icon, viewAllHref, viewAllLabel = "View All", count, rightSlot}) => (
    <div className="flex w-full items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
            {icon && <span className="flex items-center justify-center w-[18px] h-[18px]">{icon}</span>}
            <h2 className="font-gilroy font-bold text-[18px] leading-[27px] text-white">{title}</h2>
        </div>
        <div className="flex items-center gap-2">
            {viewAllHref && (
                <Link
                    href={viewAllHref}
                    className="font-gilroy font-medium text-[12px] leading-[16px] text-[#F9F9F9B2] hover:text-white transition-colors"
                >
                    {viewAllLabel}
                </Link>
            )}
            {typeof count === "number" && (
                <span className="flex items-center justify-center min-w-[31px] h-[30px] px-2 rounded-[8px] bg-[#FFFFFF14] font-gilroy font-semibold text-[12px] leading-[18px] text-white">
                    {count}
                </span>
            )}
            {rightSlot}
        </div>
    </div>
);

export default SectionHeader;
