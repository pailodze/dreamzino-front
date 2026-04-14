import WarningIcon from '@/shared/components/Icons/WarningIcon'
import React from 'react'

const KycWarningSection = () => {
  return (
    <div className='flex items-start justify-center gap-2 bg-primary/10 rounded-[8px] p-3'>
        <WarningIcon width='28' height='28' className='flex-shrink-0' />
        <p className='font-gilroy text-primary text-[12px] leading-[16px] font-semibold'>
            For your protection, we use advanced security measures to safeguard your account, data,
            and transactions. Never share your login details with anyone.
        </p>
    </div>
  )
}

export default KycWarningSection