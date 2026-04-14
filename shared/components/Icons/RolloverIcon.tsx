import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'
import React, { FC } from 'react'

const RolloverIcon: FC<IIconProps> = ({ color = 'white', ...props }) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7.75 12L10.58 14.83L16.25 9.17" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export default RolloverIcon
