import React, { memo, useMemo } from 'react'
import CategoryFilterItem from './components/CategoryFilterItem/CategoryFilterItem'
import { IGameCategory } from '@/shared/types/interfaces/game-category.interface';
import { useSlotsStore } from '../../stores/slots.store';
import useAuthStore from '@/shared/stores/auth.store';

interface Props {
    categories: IGameCategory[];
}

const CategoryFilter = memo(({ categories }: Props) => {
    const { selectedCategory } = useSlotsStore();
    const isAuthorized = useAuthStore((state) => state.isAuthorized);

    console.log(isAuthorized, 'isAuth');

    const filteredCategories = useMemo(() =>
        categories.filter((category) =>
            category.slug !== 'last-played' &&
            (isAuthorized || category.slug !== 'favorite')
        ),
        [categories, isAuthorized]
    );

    console.log(filteredCategories, 'filter');

    return (
        <div className='flex items-center gap-[6px] md:gap-2 pl-4 md:pl-0 overflow-x-auto scrollbar-hide'>
            {filteredCategories.map((category) => (
                <CategoryFilterItem
                    key={category.id}
                    icon={category.icon}
                    label={category.name}
                    slug={category.slug}
                    isActive={category.slug === selectedCategory}
                />
            ))}
        </div>
    )
});

CategoryFilter.displayName = 'CategoryFilter';

export default CategoryFilter