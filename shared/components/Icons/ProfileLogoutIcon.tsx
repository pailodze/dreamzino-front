import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'
import React, { FC } from 'react'

const ProfileLogoutIcon: FC<IIconProps> = ({color = 'white', ...props}) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M5.99219 15.0013V18.0026C5.99219 19.6601 7.33589 21.0038 8.99344 21.0038H17.9972C19.6547 21.0038 20.9984 19.6601 20.9984 18.0026V5.99759C20.9984 4.34004 19.6547 2.99634 17.9972 2.99634H8.99344C7.33589 2.99634 5.99219 4.34004 5.99219 5.99759V8.99884" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 15.0013L15.0013 12L12 8.99878" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2.99219 12.0002H14.9972" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default ProfileLogoutIcon