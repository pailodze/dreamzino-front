import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'
import React, { FC } from 'react'

const PlayStoreIcon: FC<IIconProps> = (props) => {
    return (
        <svg width="21" height="24" viewBox="0 0 21 24" {...props} fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 1.60046V11.9998V22.5972L10.4984 12.0989L0 1.60046Z" fill="white" />
            <path d="M14.791 7.79987L11.03 5.62843L1.51895 0.137243C1.10836 -0.0998258 0.637243 -0.0123425 0.328125 0.266233L11.3264 11.2645L14.791 7.79987Z" fill="white" />
            <path d="M19.8517 10.7186L15.8565 8.41199L12.168 12.1005L15.7308 15.6634L19.8516 13.2842C20.8393 12.714 20.8393 11.2887 19.8517 10.7186Z" fill="white" />
            <path d="M0.445312 23.8211C0.749508 24.0281 1.16133 24.0728 1.52538 23.8626L11.0364 18.3714L14.6718 16.2726L11.3328 12.9336L0.445312 23.8211Z" fill="white" />
        </svg>

    )
}

export default PlayStoreIcon;
