import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'
import React, { FC } from 'react'

const NavbarMenuIcon: FC<IIconProps> = ({ color = 'white', ...props }) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" {...props} fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.90002 7H18.9" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.90002 12H18.9" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4.90002 17H18.9" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export default NavbarMenuIcon