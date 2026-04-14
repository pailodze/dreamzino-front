import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'
import React, { FC } from 'react'

const CopyIconProfile: FC<IIconProps> = (props) => {
    return (
        <svg width="24" height="24" {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 5.5C8 4.11929 9.11929 3 10.5 3H18.5C19.8807 3 21 4.11929 21 5.5V13.5C21 14.8807 19.8807 16 18.5 16V16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 10.5V13.5C8 14.8807 9.11929 16 10.5 16H13.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="3" y="8" width="13" height="13" rx="2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default CopyIconProfile;

