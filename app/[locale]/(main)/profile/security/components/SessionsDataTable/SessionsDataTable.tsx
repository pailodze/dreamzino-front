"use client";

import { FC } from "react";
import DataTable from "@/shared/components/DataTable/DataTable";
import { IUserSession } from "@/shared/types/interfaces/user-session.interface";
import { formatDate } from "@/shared/helpers/format-date";
import { useTranslations } from "next-intl";

interface SessionsDataTableProps {
    sessions: IUserSession[];
}

const SessionsDataTable: FC<SessionsDataTableProps> = ({ sessions }) => {
    const t = useTranslations();

    return (
        <DataTable
            shouldHaveBlur={false}
            data={sessions}
            filterItems={[]}
            className="bg-transparent !p-0"
            headingClassName="text-[20px] leading-[24px]"
            title={t('security.sessions')}
            columns={[t('security.device'), t('security.location'), t('security.lastUsed'), t('security.ipAddress')]}
            gridColumns="grid-cols-4"
            renderDesktopRow={(session: IUserSession) => (
                <div className="grid grid-cols-4 items-center py-5 pl-6 pr-3 rounded-[12px] bg-elevation-dark">
                    <span className="font-gilroy font-semibold text-[14px] leading-[24px] text-white">
                        {session.userAgent?.split(' ')[0] || t('common.unknown')}
                    </span>
                    <span className="font-gilroy font-semibold text-[14px] leading-[24px] text-white">
                        {session.country}
                    </span>
                    <span className="font-gilroy font-semibold text-[14px] leading-[24px] text-white">
                        {formatDate(session.lastAccessedAt, 'DD.MM.YYYY HH:mm')}
                    </span>
                    <span className="font-gilroy font-semibold text-[14px] leading-[24px] text-white">
                        {session.ipAddress}
                    </span>
                </div>
            )}
            renderMobileCard={(session: IUserSession) => {
                const status = (session.status || "").toLowerCase();
                const isCurrentSession = status === "current";
                const isOnline = isCurrentSession;
                return (
                    <div className="flex items-center justify-between gap-4 rounded-[16px] bg-elevation-dark px-4 py-3">
                        <div className="flex flex-col font-gilroy font-semibold text-[14px] leading-[24px] text-white">
                            <span>{session.userAgent?.split(" ")[0] || t('common.unknown')}</span>
                            <div className="flex items-center gap-2 text-[13px] font-normal opacity-80">
                                <span>{session.ipAddress}</span>
                                <span>{session.country}</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-1 text-right text-[14px] leading-[18px]">
                            <span className={`font-gilroy font-semibold ${isOnline ? "text-[#00FF85]" : "text-white/70"}`}>
                                {isOnline ? t('security.online') : t('security.offline')}
                            </span>
                            {isCurrentSession && (
                                <span className="font-gilroy font-semibold text-white">{t('security.inUse')}</span>
                            )}
                        </div>
                    </div>
                );
            }}
            getItemKey={(session) => session.id}
        />
    );
};

export default SessionsDataTable;
