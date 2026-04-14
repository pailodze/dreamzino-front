import React, { FC } from 'react'
import { IIconProps } from './types/interfaces/icon-props.interface'

const UploadImageIcon: FC<IIconProps> = ({ color = 'white', ...props }) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 7V21" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 3H4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17 12L11.999 6.999L6.99902 12" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default UploadImageIcon