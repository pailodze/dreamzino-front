'use client';

import { useEffect, useRef } from 'react';
import useHeaderStore from '@/shared/stores/header.store';

interface HeaderWrapperProps {
    children: React.ReactNode;
}

const HeaderWrapper = ({ children }: HeaderWrapperProps) => {
    const { isScrolled, setIsScrolled } = useHeaderStore();
    const rafRef = useRef<number | null>(null);
    const lastScrolledRef = useRef<boolean | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (rafRef.current) return;

            rafRef.current = requestAnimationFrame(() => {
                rafRef.current = null;
                const scrolled = window.scrollY > 0;
                if (lastScrolledRef.current !== scrolled) {
                    lastScrolledRef.current = scrolled;
                    setIsScrolled(scrolled);
                }
            });
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [setIsScrolled]);

    return (
        <header
            className={`flex items-center top-0 z-50 justify-between fixed w-full px-4 lg:pl-0 lg:pr-3 transition-all duration-300 transform-gpu h-14 lg:h-[60px] ${
                isScrolled ? 'bg-card' : 'bg-card-mid lg:bg-card'
            }`}
        >
            {children}
        </header>
    );
};

export default HeaderWrapper;
