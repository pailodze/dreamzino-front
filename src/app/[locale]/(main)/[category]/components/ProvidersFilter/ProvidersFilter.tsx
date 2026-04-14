import { Tabs, Tab } from '@heroui/tabs'
import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { IProvider } from '@/shared/types/interfaces/provider.interface';

interface Props {
    selectedProvider: string;
    handleProviderChange: (provider: string) => void;
    providers: IProvider[];
}

const ProvidersFilter = memo(({ selectedProvider, handleProviderChange, providers }: Props) => {
    const t = useTranslations();
    const tabsRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const cachedTabInfo = useRef({ width: 0, contentLeft: 0 });
    const [isHoverable, setIsHoverable] = useState(true);

    // Drag state using refs to avoid stale closures
    const isDragging = useRef(false);
    const hasDragged = useRef(false);
    const startX = useRef(0);
    const scrollLeftRef = useRef(0);

    const tabHoverResetClasses =
        'data-[hover=true]:!bg-transparent data-[hover=true]:!opacity-100 data-[hover-unselected=true]:!bg-transparent data-[hover-unselected=true]:!opacity-100';
    const tabHoverGradientClasses =
        'md:data-[hover=true]:!bg-[linear-gradient(180deg,_rgba(251,206,4,0)_0%,_rgba(251,206,4,0.2)_100%)] md:data-[hover=true]:!opacity-100';
    const tabClasses = [
        'max-w-fit py-4 px-5 md:px-8 md:py-5 h-12 md:h-[60px] flex-shrink-0 min-w-[60px]',
        tabHoverResetClasses,
        isHoverable ? tabHoverGradientClasses : '',
        'data-[selected=true]:bg-[linear-gradient(180deg,_rgba(251,206,4,0)_0%,_rgba(251,206,4,0.2)_100%)]',
    ]
        .filter(Boolean)
        .join(' ');

    const rafRef = useRef<number | null>(null);

    // Updates cursor by writing directly to the DOM, avoiding React re-renders
    // that would dirty layout and cause forced reflows on subsequent reads.
    const updateCursorPosition = useCallback(() => {
        if (rafRef.current) {
            cancelAnimationFrame(rafRef.current);
        }

        rafRef.current = requestAnimationFrame(() => {
            if (!tabsRef.current || !cursorRef.current) return;

            const selectedTab = tabsRef.current.querySelector('[data-selected="true"]') as HTMLElement;
            if (!selectedTab) return;

            const container = tabsRef.current;
            const containerRect = container.getBoundingClientRect();
            const tabRect = selectedTab.getBoundingClientRect();
            const contentLeft = tabRect.left - containerRect.left + container.scrollLeft;

            cachedTabInfo.current = { width: tabRect.width, contentLeft };
            cursorRef.current.style.width = `${tabRect.width}px`;
            cursorRef.current.style.transform = `translateX(${contentLeft}px)`;
        });
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) return;

        const mediaQuery = window.matchMedia('(hover: hover)');
        const handleChange = (event: MediaQueryListEvent) => {
            setIsHoverable(event.matches);
        };

        setIsHoverable(mediaQuery.matches);

        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener('change', handleChange);
            return () => mediaQuery.removeEventListener('change', handleChange);
        }

        mediaQuery.addListener(handleChange);
        return () => mediaQuery.removeListener(handleChange);
    }, []);

    useEffect(() => {
        if (!tabsRef.current) return;

        requestAnimationFrame(() => {
            if (!tabsRef.current) return;

            const selectedTab = tabsRef.current.querySelector('[data-selected="true"]') as HTMLElement;
            if (!selectedTab) return;

            const container = tabsRef.current;
            const containerRect = container.getBoundingClientRect();
            const tabRect = selectedTab.getBoundingClientRect();

            const isOutOfView =
                tabRect.left < containerRect.left ||
                tabRect.right > containerRect.right;

            if (isOutOfView) {
                selectedTab.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }

            updateCursorPosition();
        });
    }, [selectedProvider, updateCursorPosition]);

    const scrollRafRef = useRef<number | null>(null);

    useEffect(() => {
        updateCursorPosition();

        const container = tabsRef.current;
        if (!container) return;

        // Lightweight scroll handler: only writes transform (compositing-only),
        // avoiding getBoundingClientRect reads that cause forced reflows.
        const handleScroll = () => {
            if (scrollRafRef.current) return;
            scrollRafRef.current = requestAnimationFrame(() => {
                scrollRafRef.current = null;
                if (!cursorRef.current || !container) return;
                const { contentLeft } = cachedTabInfo.current;
                cursorRef.current.style.transform = `translateX(${contentLeft}px)`;
            });
        };

        container.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            container.removeEventListener('scroll', handleScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
        };
    }, [selectedProvider, updateCursorPosition]);

    const dragRafRef = useRef<number | null>(null);

    useEffect(() => {
        const container = tabsRef.current;
        if (!container) return;

        const handleMouseDown = (e: MouseEvent) => {
            isDragging.current = true;
            hasDragged.current = false;
            startX.current = e.pageX;
            scrollLeftRef.current = container.scrollLeft;
            container.style.cursor = 'grabbing';
            container.style.userSelect = 'none';
        };

        const handleMouseMove = (e: MouseEvent) => {
            if (!isDragging.current) return;
            e.preventDefault();
            const walk = (e.pageX - startX.current) * 1.5;
            if (Math.abs(walk) > 5) {
                hasDragged.current = true;
            }
            // Batch scroll updates with RAF
            if (dragRafRef.current) cancelAnimationFrame(dragRafRef.current);
            dragRafRef.current = requestAnimationFrame(() => {
                container.scrollLeft = scrollLeftRef.current - walk;
            });
        };

        const handleMouseUp = () => {
            isDragging.current = false;
            container.style.cursor = 'grab';
            container.style.userSelect = '';
        };

        container.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            container.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
            if (dragRafRef.current) cancelAnimationFrame(dragRafRef.current);
        };
    }, []);

    const handleSelectionChange = useCallback((key: React.Key) => {
        // Prevent selection if user was dragging
        if (hasDragged.current) {
            hasDragged.current = false;
            return;
        }
        handleProviderChange(key as string);
    }, [handleProviderChange]);

    return (
        <div
            ref={tabsRef}
            className="relative max-w-full overflow-x-auto scrollbar-hide md:bg-elevation md:pl-4 md:rounded-[16px] cursor-grab"
        >
            <Tabs
                aria-label="Options"
                selectedKey={selectedProvider || 'all'}
                onSelectionChange={handleSelectionChange}
                className="providers-filter-tabs"
                classNames={{
                    tabList: "gap-0 w-full relative rounded-none pl-4 md:p-0 py-0 pr-0  !bg-elevation-dark md:!bg-transparent ",
                    cursor: "!opacity-0",
                    tab: tabClasses,
                    tabContent: "font-gilroy font-semibold text-[14px] leading-[18px] md:text-[16px] md:leading-[24px] text-white group-data-[selected=true]:text-white",
                }}
                color="primary"
                variant="underlined"
            >
            <Tab
                key="all"
                title={
                    <span className='font-gilroy text-[14px] leading-[18px] md:text-[16px] md:leading-[24px] font-medium text-white'>{t('common.all')}</span>
                }
            />
            {providers.map((provider) => (
                <Tab
                    key={provider.slug}
                    title={
                        <div className="relative w-[60px] h-[32px]">
                            <Image
                                draggable={false}
                                src={provider.imageUrl}
                                alt={provider.name}
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    }
                />
            ))}
            </Tabs>
            <div
                ref={cursorRef}
                className="absolute bottom-0 left-0 h-[1px] bg-primary transition-[width,transform] duration-200 ease-out"
            />
        </div>
    )
});

ProvidersFilter.displayName = 'ProvidersFilter';

export default ProvidersFilter