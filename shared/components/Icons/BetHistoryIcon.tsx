import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'
import React, { FC } from 'react'

const BetHistoryIcon: FC<IIconProps> = ({ color, ...props }) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.5 14L12 12V7" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export default BetHistoryIcon