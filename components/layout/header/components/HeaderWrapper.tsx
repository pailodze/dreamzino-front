'use client';

import { useEffect, useRef } from 'react';
import useHeaderStore from '@/store/header';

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
            className={`flex items-center top-0 z-50 justify-between fixed w-full px-3 lg:px-0 lg:pr-[18px] transition-all duration-300 transform-gpu h-14 lg:h-[60px] bg-[#151822] ${
                isScrolled ? "shadow-[0_4px_24px_rgba(0,0,0,0.4)]" : "shadow-[0_0_44.7px_#0C0D12]"
            }`}
        >
            {children}
        </header>
    );
};

export default HeaderWrapper;
