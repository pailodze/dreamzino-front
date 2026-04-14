import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'
import React, { FC } from 'react'

const ChangePasswordIcon: FC<IIconProps> = (props) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props} xmlns="http://www.w3.org/2000/svg">
            <path d="M3 9V7C3 4.79086 4.79086 3 7 3H17C19.2091 3 21 4.79086 21 7V12" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M23 10L21 12L19 10" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="8.5" y="11" width="7" height="5" rx="1.5" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path fillRule="evenodd" clipRule="evenodd" d="M11.75 7.5H12.25C13.2165 7.5 14 8.2835 14 9.25V11H10V9.25C10 8.2835 10.7835 7.5 11.75 7.5V7.5Z" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M1 14L3 12L5 14" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 15V17C21 19.2091 19.2091 21 17 21H7C4.79086 21 3 19.2091 3 17V12" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default ChangePasswordIcon