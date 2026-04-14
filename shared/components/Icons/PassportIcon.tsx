import React, { FC } from 'react'
import { IIconProps } from './types/interfaces/icon-props.interface'

const PassportIcon: FC<IIconProps> = ({ color = 'white', ...props }) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path fillRule="evenodd" clipRule="evenodd" d="M10 9.22125V8.08793C9.99994 7.80682 10.1762 7.55589 10.4407 7.4606L11.4573 7.0946C11.8077 6.96847 12.191 6.96847 12.5413 7.0946L13.5593 7.46126C13.8236 7.55647 13.9998 7.80707 14 8.08793V9.22125C14 10.0699 12.8127 10.6979 12.2667 10.9426C12.0971 11.0191 11.9029 11.0191 11.7333 10.9426C11.1873 10.6979 10 10.0686 10 9.22125Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="4" y="3" width="16" height="18" rx="2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 14H15" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10.5 17H13.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default PassportIcon;
