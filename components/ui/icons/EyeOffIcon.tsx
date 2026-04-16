import { IIconProps } from "@/components/ui/icons/types/interfaces/icon-props";
import clsx from "clsx";
import { FC } from "react";

const EyeOffIcon: FC<IIconProps> = (props) => {
    return (
        <svg className={clsx(props.className)} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.5582 13.5577C13.9186 14.6361 12.6764 15.2036 11.4426 14.9811C10.2087 14.7585 9.24301 13.7928 9.02048 12.559C8.79795 11.3251 9.36544 10.0829 10.4438 9.44336" stroke="var(--text-secondary-text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M17.9966 16.9961C16.2719 18.3043 14.1649 19.0094 12.0001 19.0028C8.41297 19.0667 5.09862 17.0953 3.44251 13.9127C2.84761 12.7069 2.84761 11.2929 3.44251 10.0871C4.27076 8.43773 5.59106 7.08646 7.2208 6.22021" stroke="var(--text-secondary-text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M20.4275 14.1345C20.4677 14.0585 20.5199 13.9903 20.5578 13.9128C21.1527 12.707 21.1527 11.293 20.5578 10.0872C18.9017 6.90465 15.5873 4.93323 12.0002 4.99711C11.7753 4.99711 11.5567 5.02712 11.3347 5.04175" stroke="var(--text-secondary-text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21.0039 20.0037L3.99683 2.99658" stroke="var(--text-secondary-text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );
};

export default EyeOffIcon;
