'use client'
import React from 'react'
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@heroui/table'
import { IUserSession } from '@/shared/types/interfaces/user-session.interface'
import { formatDate } from '@/shared/helpers/format-date'
import NothingHere from '@/shared/components/NothingHere/NothingHere'
import { useTranslations } from 'next-intl'

interface SessionsTableProps {
    sessions: IUserSession[]
}

export const SessionsTable: React.FC<SessionsTableProps> = ({ sessions }) => {
    const t = useTranslations();

    return (
        <Table  className='scrollbar-hide' classNames={{
            wrapper: "p-0 scrollbar-hide",
            tbody: 'h-[56px]',
            thead: '[&>tr]:first:rounded-none [&>tr:last-child]:hidden',
            td: 'px-6 font-gilroy font-semibold text-[14px] leading-[24px]',
            tr: 'h-[56px] bg-[#ffffff0d] border-b border-[#ffffff26] last:border-b-0',
            th: 'h-[52px] bg-[#ffffff1a] !rounded-none px-6 font-gilroy font-medium text-[14px] leading-[24px] text-white'
        }} aria-label="Example static collection table">
            <TableHeader className='!rounded-none]'>
                <TableColumn>{t('security.device')}</TableColumn>
                <TableColumn>{t('security.location')}</TableColumn>
                <TableColumn className='hidden md:table-cell'>{t('security.lastUsed')}</TableColumn>
                <TableColumn className='hidden md:table-cell'>{t('security.ipAddress')}</TableColumn>
            </TableHeader>
            <TableBody emptyContent={<NothingHere />}>
                {sessions.map((session) => (<TableRow key={session.id}>
                    <TableCell>{session.userAgent?.split(' ')[0] || t('common.unknown')}</TableCell>
                    <TableCell>{session.country}</TableCell>
                    <TableCell className='hidden md:table-cell'>{formatDate(session.lastAccessedAt, 'DD.MM.YYYY HH:mm')}</TableCell>
                    <TableCell className='hidden md:table-cell'>{session.ipAddress}</TableCell>
                </TableRow>))}
            </TableBody>
        </Table>
    )
}
