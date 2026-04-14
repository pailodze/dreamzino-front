'use client'
import {FC, useCallback, useState} from "react";
import {IDialogProps} from "@/shared/types/interfaces/dialog-props.interface";
import {Modal, ModalBody, ModalContent} from "@heroui/modal";
import {Button as HButton} from "@heroui/button";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import TelegramBonusIcon from "@/shared/components/Icons/TelegramBonusIcon";
import CloseIcon from "@/shared/components/Icons/CloseIcon";
import {QRCodeSVG} from "qrcode.react";
import {useTranslations} from "next-intl";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";

interface TelegramPromoDialogProps extends IDialogProps {
    promoCode: string;
    telegramBonusClaimed?: boolean;
    hidePhoneVerification?: boolean;
}

const TelegramPromoDialog: FC<TelegramPromoDialogProps> = (props) => {
    const {close, open} = useDialog();
    const [copied, setCopied] = useState(false);
    const t = useTranslations('telegramPromo');
    const claimed = props.telegramBonusClaimed === true;

    const onClose = useCallback(() => close(props.id), [close, props.id]);

    const onOpenPhoneVerification = useCallback(() => {
        onClose();
        open(DialogsEnum.ClaimBonusByPhoneOtpDialog, { promoCode: props.promoCode });
    }, [onClose, open])

    const onCopyCode = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(props.promoCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback for older browsers
        }
    }, [props.promoCode]);

    const onOpenTelegram = useCallback(() => {
        window.open("https://t.me/mybcprizebot", "_blank");
    }, []);

    return <Modal placement={'center'} hideCloseButton onClose={onClose} closeButton={null}
                  className='max-w-[343px] p-0' title='' id={props.id}
                  isOpen={props.isOpen}
                  classNames={{backdrop: '!backdrop-blur-[4px] !bg-overlay !backdrop-opacity-100'}}>
        <ModalContent className='rounded-[16px]'>
            <ModalBody className='bg-elevation rounded-none flex flex-col gap-4 p-4 bg-elevation relative'>
                <HButton onPress={onClose} className="absolute top-3 right-3 w-10 h-10 min-h-10 min-w-10 p-[15.5px] bg-[#00000040] rounded-[12px] z-10">
                    <CloseIcon className="flex-shrink-0 w-[9px] h-[9px]" width="9" height="9" />
                </HButton>
                <div className='flex flex-col gap-4'>
                    <div className='w-full flex items-center justify-center'>
                        <div className='w-14 h-14 rounded-[12px] flex items-center justify-center' style={{
                            background: 'linear-gradient(135deg, #2AABEE 0%, #229ED9 50%, #1E96CC 100%)',
                            boxShadow: '0px 6px 25px rgba(42, 171, 238, 0.3), inset 0px 1px 0px rgba(255, 255, 255, 0.3)',
                        }}>
                            <TelegramBonusIcon width={'30'} height={'30'} />
                        </div>
                    </div>
                    {claimed ? (
                        <div className='flex flex-col gap-6'>
                            <div className='flex flex-col items-center gap-3'>
                                <div className='w-16 h-16 rounded-full bg-[#22C55E1A] flex items-center justify-center'>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                        <path d="M20 6L9 17l-5-5" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                                <span className='font-gilroy font-bold text-[24px] leading-[28px] text-white'>{t('claimedTitle')}</span>
                                <p className='font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFF99] text-center'>
                                    {t('claimedDescription')}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className='flex flex-col gap-6'>
                            <div className='flex flex-col items-center gap-2'>
                                <span className='font-gilroy font-bold text-[24px] leading-[28px] text-white'>🎁 {t('title')}</span>
                                <p className='font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFF99] text-center'>
                                    {t.rich('description', {
                                        telegram: (chunks) => <span className='text-[#2AABEE]'>{chunks}</span>
                                    })}
                                </p>
                            </div>
                            <div className='hidden md:flex items-center justify-center'>
                                <div className='p-3 bg-white rounded-[12px]'>
                                    <QRCodeSVG
                                        value="https://t.me/mybcprizebot"
                                        size={140}
                                        bgColor="#FFFFFF"
                                        fgColor="#000000"
                                    />
                                </div>
                            </div>
                            <div className='flex flex-col gap-2.5 items-center'>
                                <span className='font-gilroy font-semibold text-[#8A8A9A] text-[12px] leading-[16px]'>{t('yourPromoCode')}</span>
                                <div
                                    className='border-1 border-dashed border-[#2AABEE] rounded-[16px] flex items-center w-full h-[48px] overflow-hidden'>
                                    <div className='flex items-center justify-center w-full bg-[#FFFFFF0A] h-full'>
                                        <span
                                            className='font-gilroy font-bold text-[18px] leading-[22px] text-[#2AABEE]'>{props.promoCode}</span>
                                    </div>
                                    <HButton onPress={onCopyCode} className='rounded-none h-full bg-[#2AABEE1F] text-[#2AABEE]'>{copied ? t('copied') : t('copy')}</HButton>
                                </div>
                            </div>
                        </div>
                    )}
                    {!claimed && (
                        <>
                            <Button
                                variant={ButtonVariantEnum.Primary}
                                onClick={onOpenTelegram}
                                className='min-h-[56px] !text-white'
                                icon={<TelegramBonusIcon/>}
                                fullWidth
                                style={{
                                    background: 'linear-gradient(135deg, #2AABEE 0%, #229ED9 50%, #1E96CC 100%)',
                                    boxShadow: '0px 6px 25px rgba(42, 171, 238, 0.3), inset 0px 1px 0px rgba(255, 255, 255, 0.3)',
                                    borderRadius: '12px',
                                }}
                            >{t('openTelegramBot')}</Button>
                            {!props.hidePhoneVerification && (
                                <div className='flex flex-col gap-3'>
                                    <div className='flex items-center justify-center gap-3'>
                                        <div className='flex-1 h-[2px] bg-[#FFFFFF0F]'></div>
                                        <span className='font-gilroy font-semibold text-[12px] leading-[16px] text-[#8A8A9A]'>Don't have telegram?</span>
                                        <div className='flex-1 h-[2px] bg-[#FFFFFF0F]'></div>
                                    </div>
                                    <Button variant={ButtonVariantEnum.Primary} className='min-h-[56px]' onClick={onOpenPhoneVerification}>Verify With Phone Number</Button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </ModalBody>
        </ModalContent>
    </Modal>
}

export default TelegramPromoDialog;