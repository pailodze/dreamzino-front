import React, { FC } from 'react'
import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'

const ProfileWithdrawIcon: FC<IIconProps> = (props) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M16 7H18C19.657 7 21 8.343 21 10V18C21 19.657 19.657 21 18 21H6C4.343 21 3 19.657 3 18V10C3 8.343 4.343 7 6 7H8" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path fillRule="evenodd" clipRule="evenodd" d="M3 16H21H3Z" fill="#373838" />
            <path d="M3 16H21" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 12V3" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 10L12 12L10 10" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export default ProfileWithdrawIcon