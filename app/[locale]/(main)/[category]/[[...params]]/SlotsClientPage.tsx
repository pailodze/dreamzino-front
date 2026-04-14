'use client';
import { useEffect, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import GameView from '@/shared/components/GameView/GameView';
import GameViewSlots from '../components/GameView/GameView'
import { useSlotsStore } from '../stores/slots.store';
import { IGameCategory } from '@/shared/types/interfaces/game-category.interface';
import GameCategorySlider from '@/shared/components/GameCategorySlider/GameCategorySlider';
import GameSlider from '@/shared/components/GameSlider/GameSlider';
import useAuthStore from '@/shared/stores/auth.store';

interface Props {
    parentCategory: string;
    initialProvider: string;
    initialCategory: string;
    categories: IGameCategory[];
    hasLastPlayedGames?: boolean;
    hasFavoriteGames?: boolean;
}

const SlotsClientPage = ({ parentCategory, initialProvider, initialCategory, categories, hasLastPlayedGames, hasFavoriteGames }: Props) => {
    const t = useTranslations();
    const { setParentCategory, setSelectedProvider, setSelectedCategory, selectedProvider, selectedCategory, search, parentCategory: storeParentCategory, setIsNavigating } = useSlotsStore();
    const isAuthorized = useAuthStore((state) => state.isAuthorized);

    useEffect(() => {
        setParentCategory(parentCategory);
        setSelectedProvider(initialProvider);
        setSelectedCategory(initialCategory);
        // Reset navigation loading state after page is initialized
        setIsNavigating(false);
    }, [parentCategory, initialProvider, initialCategory, setParentCategory, setSelectedProvider, setSelectedCategory, setIsNavigating]);

    const shouldDisplaySliders = useMemo(() =>
        selectedProvider === 'all' && !selectedCategory && !search,
        [selectedProvider, selectedCategory, search]
    );

    return shouldDisplaySliders ? <div className='flex flex-col gap-8 md:gap-5 md:mt-3 px-4 md:px-0'>
        {hasLastPlayedGames && (
            <GameSlider
                title={t('games.lastPlayed')}
                endPoint="games/last-played"
                shouldDisplayViewAllButton={false}
                queryParams={{ size: 24 }}
            />
        )}
        {hasFavoriteGames && (
            <GameSlider
                title={t('games.favouriteGames')}
                endPoint="games/favorites"
                shouldDisplayViewAllButton={true}
                viewAllButtonHref="/favorites"
                queryParams={{ size: 24 }}
                areAllGamesFavorite={true}
            />
        )}
        {categories.filter((c) => c.slug !== 'last-played' && (isAuthorized || c.slug !== 'favorite')).map((category) => (
            <GameCategorySlider
                key={category.slug}
                seeMoreHref={`/${storeParentCategory}/${selectedProvider}/${category.slug}`}
                categoryName={category.name}
                categorySlug={category.slug}
                categoryImageUrl={category.image?.fileUrl ?? undefined}
            />
        ))}
        <GameView title={t('games.allGames')} query={{
            gameCategorySlug: [parentCategory],
        }} />
    </div> : (
        <GameViewSlots categories={categories} />
    )
};

export default SlotsClientPage;
