import { FC } from 'react';

interface BronzeTierIconProps {
    className?: string;
}

const BronzeTierIcon: FC<BronzeTierIconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M13 15.1665C16.5899 15.1665 19.5 12.2564 19.5 8.6665C19.5 5.07665 16.5899 2.1665 13 2.1665C9.41015 2.1665 6.5 5.07665 6.5 8.6665C6.5 12.2564 9.41015 15.1665 13 15.1665Z"
            stroke="currentColor" strokeWidth="2.16667"/>
        <path d="M16.7694 13.9644L18.4193 23.8335L13.0026 20.5835L7.58594 23.8335L9.23585 13.9644"
              stroke="currentColor" strokeWidth="2.16667"/>
    </svg>
);

export default BronzeTierIcon;
