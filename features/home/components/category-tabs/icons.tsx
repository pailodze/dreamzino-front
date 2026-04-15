import {FC, SVGProps} from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const SearchIcon: FC<IconProps> = (props) => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="8" cy="8" r="5.5" stroke="white" strokeWidth="1.5" />
        <path d="M12 12L16 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const ProvidersIcon: FC<IconProps> = (props) => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="0" y="0" width="6" height="6" rx="1.5" fill="#C6D0FF" />
        <rect x="8" y="0" width="6" height="6" rx="1.5" fill="#C6D0FF" />
        <rect x="0" y="8" width="6" height="6" rx="1.5" fill="#C6D0FF" />
        <rect x="8" y="8" width="6" height="6" rx="1.5" fill="#C6D0FF" />
    </svg>
);

export const FireIcon: FC<IconProps> = (props) => (
    <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M7 0C7 4 3 4 3 8C3 10 4 11 4 11C2.5 10 1 8 1 6C0 9 0 12 2 14C3 15 5 16 7 16C9 16 11 15 12 14C14 12 14 9 13 6C13 8 11.5 10 10 11C10 11 11 10 11 8C11 4 7 4 7 0Z" fill="#FF6B35" />
        <path d="M7 4C7 6 5 6 5 9C5 11 7 12 7 12C7 12 9 11 9 9C9 6 7 6 7 4Z" fill="#FFD23F" />
    </svg>
);

export const HeartIcon: FC<IconProps> = (props) => (
    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M8.5 14.5C8.5 14.5 1.5 10.5 1.5 5.5C1.5 3 3.5 1 6 1C7.5 1 8.5 2 8.5 2C8.5 2 9.5 1 11 1C13.5 1 15.5 3 15.5 5.5C15.5 10.5 8.5 14.5 8.5 14.5Z" fill="#FF3366" stroke="#FF3366" strokeWidth="1" strokeLinejoin="round" />
    </svg>
);

export const GiftIcon: FC<IconProps> = (props) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="1" y="6" width="14" height="9" rx="1" fill="#FBCE04" />
        <rect x="0" y="4" width="16" height="3" rx="1" fill="#FFD23F" />
        <rect x="7" y="4" width="2" height="11" fill="#FF6B35" />
        <path d="M5 4C5 2 6 1 7 1C8 1 8 2 8 4" stroke="#FF6B35" strokeWidth="1.5" fill="none" />
        <path d="M11 4C11 2 10 1 9 1C8 1 8 2 8 4" stroke="#FF6B35" strokeWidth="1.5" fill="none" />
    </svg>
);

export const JackpotIcon: FC<IconProps> = (props) => (
    <svg width="21" height="14" viewBox="0 0 21 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <text x="0" y="11" fontFamily="Arial" fontSize="11" fontWeight="900" fill="#FBCE04">JACK</text>
    </svg>
);

export const RouletteIcon: FC<IconProps> = (props) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="8" cy="8" r="7" fill="#0ECC68" />
        <circle cx="8" cy="8" r="3" fill="#1A1726" />
        <rect x="7.25" y="0.5" width="1.5" height="3" fill="#FFFFFF" />
        <rect x="7.25" y="12.5" width="1.5" height="3" fill="#FFFFFF" />
        <rect x="0.5" y="7.25" width="3" height="1.5" fill="#FFFFFF" />
        <rect x="12.5" y="7.25" width="3" height="1.5" fill="#FFFFFF" />
    </svg>
);

export const DropsIcon: FC<IconProps> = (props) => (
    <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5 0L10 6L5 14L0 6L5 0Z" fill="#4666FF" />
        <path d="M14 2L18 8L14 14L10 8L14 2Z" fill="#6B85FF" />
    </svg>
);

export const MegawaysIcon: FC<IconProps> = (props) => (
    <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M11 0L2 9H8L7 16L16 7H10L11 0Z" fill="#FBCE04" />
    </svg>
);

export const BlackjackIcon: FC<IconProps> = (props) => (
    <svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="1" y="1" width="11" height="15" rx="1.5" fill="white" stroke="#1A1726" strokeWidth="1" />
        <text x="3" y="6.5" fontFamily="Arial" fontSize="5" fontWeight="700" fill="#1A1726">A</text>
        <path d="M6.5 8L8 10L9.5 8L8 6L6.5 8Z" fill="#1A1726" />
        <text x="7.5" y="13.5" fontFamily="Arial" fontSize="4" fontWeight="700" fill="#1A1726">A</text>
    </svg>
);

export const TrophyIcon: FC<IconProps> = (props) => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5 1H13V8C13 10.5 11 12 9 12C7 12 5 10.5 5 8V1Z" fill="#FBCE04" />
        <rect x="1" y="2" width="3" height="4" rx="1" stroke="#FBCE04" strokeWidth="1" fill="none" />
        <rect x="14" y="2" width="3" height="4" rx="1" stroke="#FBCE04" strokeWidth="1" fill="none" />
        <rect x="7" y="12" width="4" height="3" fill="#FBCE04" />
        <rect x="5" y="15" width="8" height="2" rx="0.5" fill="#FBCE04" />
    </svg>
);

export const CrownIcon: FC<IconProps> = (props) => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M2 14L1 5L5 8L9 3L13 8L17 5L16 14H2Z" fill="#FBCE04" stroke="#FFD700" strokeWidth="0.5" strokeLinejoin="round" />
        <rect x="2" y="14" width="14" height="2" fill="#FBCE04" />
        <circle cx="5" cy="8" r="1" fill="#FF3366" />
        <circle cx="9" cy="3" r="1" fill="#FF3366" />
        <circle cx="13" cy="8" r="1" fill="#FF3366" />
    </svg>
);

export const SoccerIcon: FC<IconProps> = (props) => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="9" cy="9" r="8" fill="white" stroke="#1A1726" strokeWidth="1" />
        <path d="M9 4L11 5.5L10 8H8L7 5.5L9 4Z" fill="#1A1726" />
        <path d="M3 8L5 7L7 9L5 11L3 10V8Z" fill="#1A1726" />
        <path d="M15 8L13 7L11 9L13 11L15 10V8Z" fill="#1A1726" />
        <path d="M9 17L11 14L9 12L7 14L9 17Z" fill="#1A1726" />
    </svg>
);
