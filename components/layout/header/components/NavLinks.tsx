"use client";
import {Link, usePathname} from "@/i18n/navigation";

const LINKS = [
    {href: "/casino", label: "Casino", match: (p: string) => p.startsWith("/casino")},
    {href: "/sports", label: "Sports", match: (p: string) => p.startsWith("/sports")},
    {href: "/live-casino", label: "Live Casino", match: (p: string) => p.startsWith("/live-casino")},
];

const NavLinks = () => {
    const pathname = usePathname();

    return (
        <nav className="hidden lg:flex items-center h-full gap-2">
            {LINKS.map((link) => {
                const active = link.match(pathname);
                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`flex text-nowrap items-center justify-center h-full px-[18px] font-montserrat font-semibold text-[12.8px] leading-[18px] transition-colors ${
                            active
                                ? "text-white border-b border-solid border-[#FF173E] bg-gradient-to-b from-[rgba(254,30,68,0)] to-[rgba(254,30,68,0.2)]"
                                : "text-[rgba(255,255,255,0.67)] hover:text-white"
                        }`}
                    >
                        {link.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default NavLinks;
