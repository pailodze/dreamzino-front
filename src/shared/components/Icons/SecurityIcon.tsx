import { IIconProps } from '@/shared/components/Icons/types/interfaces/icon-props.interface'
import React, { FC } from 'react'

interface SecurityIconProps extends IIconProps {
    color?: string;
}

const SecurityIcon: FC<SecurityIconProps> = ({ color = 'white', ...props }) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path fillRule="evenodd" clipRule="evenodd" d="M20 11.1808C20 15.7218 16.587 19.9678 12 20.9988C7.413 19.9678 4 15.7218 4 11.1808V7.61384C4 6.80184 4.491 6.06984 5.243 5.76284L10.243 3.71684C11.369 3.25584 12.631 3.25584 13.757 3.71684L18.757 5.76284C19.509 6.07084 20 6.80184 20 7.61384V11.1808V11.1808Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.25 10.125L11.5 13.875L9.25 11.625" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default SecurityIcon