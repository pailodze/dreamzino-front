'use client';

import React, { memo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { IProvider } from '@/shared/types/interfaces/provider.interface';
import { Input } from '@heroui/input';
import SearchIcon from '@/shared/components/Icons/SearchIcon';
import ProvidersFilter from '../ProvidersFilter/ProvidersFilter';
import CategoryFilter from '../CategoryFilter/CategoryFilter';
import { usePathname } from '@/i18n/navigation';
import { IGameCategory } from '@/shared/types/interfaces/game-category.interface';
import { useSlotsStore } from '../../stores/slots.store';

interface Props {
    providers: IProvider[];
    categories: IGameCategory[];
}

const SlotsFilters = memo(({ providers, categories }: Props) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { search, setSearch, parentCategory, setIsNavigating, setPreventScrollOnNav } = useSlotsStore();
    
    const pathParts = pathname.split('/');
    const initialProvider = pathParts[2] || 'all';
    const selectedProvider = initialProvider === 'all' ? '' : initialProvider;

    const handleProviderChange = (value: string) => {
        const newProvider = value === 'all' ? 'all' : value;
        const pathParts = pathname.split('/');

        const categoryPart = pathParts[3];


        let newPath = `/${parentCategory}/${newProvider}`;
        if (categoryPart && categoryPart !== 'all') {
            newPath += `/${categoryPart}`;
        }

        const params = new URLSearchParams(searchParams.toString());
        params.delete('page');

        // Set loading state and prevent scroll before navigation
        setIsNavigating(true);
        setPreventScrollOnNav(true);

        const queryString = params.toString();
        router.replace(queryString ? `${newPath}?${queryString}` : newPath, { scroll: false });
    };

    return (
        <div className='flex flex-col gap-2'>
            <div className='flex items-center md:hidden justify-between gap-2 p-4 pb-0 md:gap-3 md:flex-col'>
                <h1 className='text-white font-gilroy font-bold text-[18px] leading-[24px]'>
                    {parentCategory.charAt(0).toUpperCase() + parentCategory.slice(1)}
                </h1>
                <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    startContent={<SearchIcon width='20' height='20' />}
                    classNames={{
                        base: "max-w-[157px]",
                        inputWrapper: "bg-elevation-dark rounded-[8px] h-auto min-h-0 px-2 py-2 !outline-none !ring-0 !shadow-none",
                        input: "text-white text-sm !outline-none !ring-0"
                    }}
                />
            </div>
            <div className='flex flex-col gap-2'>
                <ProvidersFilter 
                    selectedProvider={selectedProvider} 
                    handleProviderChange={handleProviderChange} 
                    providers={providers} 
                />
                <CategoryFilter categories={categories} />
            </div>
        </div>
    );
});

SlotsFilters.displayName = 'SlotsFilters';

export default SlotsFilters;
