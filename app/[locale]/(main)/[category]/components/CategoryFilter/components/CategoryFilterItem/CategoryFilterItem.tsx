'use client'
import { Button } from '@heroui/button';
import clsx from 'clsx';
import React, { FC, useMemo } from 'react'
import { useSlotsStore } from '../../../../stores/slots.store';
import { Link } from '@/i18n/navigation';

interface Props {
    icon: string;
    label: string;
    isActive: boolean;
    slug: string;
}

const CategoryFilterItem: FC<Props> = ({ icon, label, isActive, slug }) => {
    const { selectedProvider, parentCategory, setIsNavigating, setPreventScrollOnNav } = useSlotsStore();

    const handleClick = () => {
        setIsNavigating(true);
        setPreventScrollOnNav(true);
    };
    
    const color = isActive ? '#FBCE04' : '#FFFFFF';
    
    const coloredIcon = useMemo(() => {
        if (!icon) return '';
        return icon
            .replace(/fill="([^"]*)"/g, (_match, value) => {
                if (value === 'none' || value === 'transparent') return `fill="${value}"`;
                return `fill="${color}"`;
            })
            .replace(/stroke="([^"]*)"/g, (_match, value) => {
                if (value === 'none' || value === 'transparent') return `stroke="${value}"`;
                return `stroke="${color}"`;
            });
    }, [icon, color]);

    return (
        <Button
            as={Link}
            href={!isActive ?  `/${parentCategory}/${selectedProvider}/${slug}` : `/${parentCategory}/${selectedProvider}`}
            onClick={handleClick}
            className={clsx('min-h-10 md:min-h-12 flex-shrink-0 h-10 min-w-0 w-fit py-3 px-4 md:py-2.5 md:px-3 flex rounded-full items-center gap-1.5 transition-colors', {
                'md:bg-elevation bg-elevation-dark  data-[hover=true]:!bg-[#2E303B]': !isActive,
                'bg-primary/[0.08]': isActive,
            })}>
            <div 
                className="w-4 h-4 md:w-6 md:h-6 flex items-center justify-center"
                dangerouslySetInnerHTML={{ __html: coloredIcon }} 
            />
            <span className={clsx("font-gilroy font-medium text-[12px] leading-[16px] md:text-[14px] md:leading-[20px]", {
                'text-primary': isActive,
                'text-white': !isActive
            })}>{label}</span>
        </Button>
    )
}

export default CategoryFilterItem