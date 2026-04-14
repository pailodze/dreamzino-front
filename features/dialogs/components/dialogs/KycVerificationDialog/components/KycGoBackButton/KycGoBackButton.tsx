import { Button } from '@heroui/button'
import { FC } from 'react'

interface IProps {
  onPress: () => void;
}

const KycGoBackButton: FC<IProps> = ({ onPress }) => {
  return (
    <Button
      onPress={onPress}
      className='min-h-12 h-12 w-full rounded-[8px] py-3 px-4 bg-[#FFFFFF1A] border border-[#FFFFFF80] backdrop-blur-[10px] font-gilroy text-[14px] leading-[24px] text-white font-semibold'
    >
      Go Back
    </Button>
  )
}

export default KycGoBackButton