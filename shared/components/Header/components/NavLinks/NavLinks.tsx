'use client';
import { Link } from "@/i18n/navigation";

const NavLinks = () => {
    const links = [
        { href: '/category/popular', label: 'Casino' },
        { href: '/sports', label: 'Sports' },
        { href: '/category/live-casino', label: 'Live Casino' },
    ];

    return (
        <nav className="hidden lg:flex items-center h-full">
            {links.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center h-full px-4 font-montserrat font-semibold text-[12.8px] leading-[18px] text-text-secondary hover:text-white transition-colors"
                >
                    {link.label}
                </Link>
            ))}
        </nav>
    );
}

export default NavLinks;
