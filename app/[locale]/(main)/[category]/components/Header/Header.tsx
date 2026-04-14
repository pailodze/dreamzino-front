'use client'
import SearchIcon from '@/shared/components/Icons/SearchIcon'
import { Input } from '@heroui/input'
import React from 'react'
import { useTranslations } from 'next-intl'
import { useSlotsStore } from '../../stores/slots.store'

const Header = () => {
    const t = useTranslations();
    const { setSearch, resetPage, parentCategory } = useSlotsStore()
    const onChange = (value: string) => {
        setSearch(value);
        resetPage();
    }

    return (
        <div className='hidden md:flex flex-col gap-3'>
            <h1 className='font-gilroy font-semibold text-[40px] leading-[48px] text-white'>
                {parentCategory.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </h1>
            <Input
                placeholder={t('common.search')}
                onValueChange={onChange}
                startContent={<SearchIcon className='flex-shrink-0 text-white/60' width='20' height='20' />}
                classNames={{
                    base: "w-full",
                    mainWrapper: "h-full",
                    input: "text-white placeholder:text-white/60 font-gilroy text-[14px] leading-[18px] !outline-none !ring-0",
                    inputWrapper: "min-h-[48px] h-12 bg-elevation border-none rounded-lg px-4 py-3 hover:bg-elevation data-[hover=true]:bg-elevation !outline-none !ring-0 !shadow-none"
                }}
            />
        </div>
    )
}

export default Header