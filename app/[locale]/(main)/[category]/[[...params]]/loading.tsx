'use client';

import { useParams } from 'next/navigation';
import GameSkeleton from '@/features/game/components/game-skeleton/GameSkeleton';
import { Skeleton } from '@heroui/skeleton';

const Loading = () => {
    const params = useParams();
    const paramsArray = params.params as string[] | undefined;

    const provider = paramsArray?.[0] || 'all';
    const category = paramsArray?.[1] || '';

    const showSliderSkeleton = provider === 'all' && !category;

    if (showSliderSkeleton) {
        return (
            <div className="flex flex-col gap-8 md:gap-5 md:mt-3 px-4 md:px-0">
                {[1, 2, 3].map((section) => (
                    <div key={section} className="flex flex-col gap-3">
                        <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent h-6 w-32 rounded-lg" />
                        <div className="flex gap-2 overflow-hidden">
                            {Array.from({length: 10}).map((_, i) => (
                                <GameSkeleton key={i} variant="slider" />
                            ))}
                        </div>
                    </div>
                ))}
                <div className="flex flex-col gap-3">
                     <Skeleton className="!bg-
                    [#FFFFFF14] after:!bg-transparent h-6 w-28 rounded-lg" />
                    <div className="grid gap-2 grid-cols-3 md:grid-cols-5 lg:grid-cols-10 w-full">
                        {Array.from({length: 30}).map((_, i) => (
                            <GameSkeleton key={i} />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="grid gap-2 grid-cols-3 md:grid-cols-5 lg:grid-cols-10 w-full px-4 md:px-0">
            {Array.from({length: 30}).map((_, i) => (
                <GameSkeleton key={i} />
            ))}
        </div>
    );
};

export default Loading;
