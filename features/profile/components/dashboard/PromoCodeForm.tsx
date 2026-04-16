'use client'
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import {useState} from "react";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant";
import {ButtonSizeEnum} from "@/components/ui/button/types/enums/button-size";
import Button from "@/components/ui/button/Button";
import TextInput from "@/components/ui/inputs/TextInput";
import {addToast} from "@heroui/toast";
import {redeemBonusCode} from "@/features/profile/actions";
import PromoCodeIcon from "@/components/ui/icons/PromoCodeIcon";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {DialogsEnum} from "@/types/dialogs";

const promoCodeValidation = yup.object({
    bonusCode: yup.string().trim().required().label("Promo Code"),
});

interface PromoCodeFormValues {
    bonusCode: string;
}

interface PromoCodeFormProps {
    isKycVerified: boolean;
    kycStatus?: string;
    isEmailVerified?: boolean;
    email?: string;
}

const PromoCodeForm = ({isKycVerified, kycStatus, isEmailVerified, email}: PromoCodeFormProps) => {
    const isKycPending = kycStatus === 'PENDING';
    const [isLoading, setIsLoading] = useState(false);
    const {open} = useDialog();
    const {control, handleSubmit, reset} = useForm<PromoCodeFormValues>({
        resolver: yupResolver(promoCodeValidation),
        defaultValues: {bonusCode: ''},
    });

    const onSubmit = async (data: PromoCodeFormValues) => {
        setIsLoading(true);
        try {
            const res = await redeemBonusCode(data.bonusCode);
            if (res.ok) {
                reset();
                const {gameName, gameImageUrl, freespinsQuantity, gameSlug} = res.data as any;
                if (gameName && gameImageUrl && freespinsQuantity && gameSlug) {
                    open(DialogsEnum.RewardDialog, {gameName, gameImageUrl, freespinsQuantity, gameSlug});
                } else {
                    addToast({title: 'Promo code activated successfully', color: 'success'});
                }
            } else {
                const message = (res as any).message || 'Invalid promo code';
                addToast({title: message, color: 'danger'});
            }
        } catch {
            addToast({title: 'Something went wrong', color: 'danger'});
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyClick = () => {
        open(DialogsEnum.KycVerificationDialog, {});
    };

    return (
        <form className='w-full' onSubmit={isKycVerified ? handleSubmit(onSubmit) : (e) => e.preventDefault()}>
            <div className='flex flex-col gap-3'>
                <TextInput name={'bonusCode'} inputWrapperClassName='bg-[#00051459] group-data-[disabled=true]:!bg-[#1A172699] group-data-[disabled=true]:!border-1 group-data-[disabled=true]:!border-[#FFFFFF14]' label='Promo Code'
                       control={control} placeholder='Enter promo code' isDisabled={!isKycVerified}/>
                <div className='flex flex-col gap-2 md:self-end md:max-w-[319px]'>
                    {isKycVerified ? (
                        <Button icon={<PromoCodeIcon />} variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Large}
                                className='!min-h-[44px] h-[44px] !rounded-[8px]'
                                type='submit'
                                isLoading={isLoading}>Activate Code</Button>
                    ) : isKycPending ? (
                        <Button variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Large}
                                className='!min-h-[44px] h-[44px] !rounded-[8px] !bg-[#1A1726] !text-[#FFFFFF99]'
                                isDisabled>Processing Verification</Button>
                    ) : (
                        <Button variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Large}
                                className='!min-h-[44px] h-[44px] !rounded-[8px]'
                                onClick={handleVerifyClick}>Verify Your Account</Button>
                    )}
                    <span className='font-gilroy font-normal text-center text-[12px] leading-[18px] md:text-[14px] text-[#FFFFFF99] w-full'>Codes are case-insensitive · One use per account</span>
                </div>
            </div>
        </form>
    )
}

export default PromoCodeForm;