import React, { FC } from 'react'
import { IIconProps } from './types/interfaces/icon-props.interface'

const SecurityVerifyEmailIcon: FC<IIconProps> = (props) => {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path fillRule="evenodd" clipRule="evenodd" d="M18.7468 10.441L19.8878 9.668C20.5888 9.193 21.0088 8.401 21.0088 7.554V7.554C21.0088 6.144 19.8658 5 18.4548 5H5.56181C4.15181 5 3.00781 6.143 3.00781 7.554V7.554C3.00781 8.401 3.42781 9.193 4.12881 9.668L5.26981 10.441C9.33881 13.199 14.6778 13.199 18.7468 10.441V10.441Z" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 7.55371V16.9997C3 18.6567 4.343 19.9997 6 19.9997H18C19.657 19.9997 21 18.6567 21 16.9997V7.55371" stroke="#FBCE04" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export default SecurityVerifyEmailIcon