import {IDialogProps} from '@/shared/types/interfaces/dialog-props.interface';
import React, {FC} from 'react';
import {Modal, ModalBody, ModalContent} from '@heroui/modal';
import {Button} from '@heroui/button';
import {useDialog} from '@/shared/hooks/use-dialog/use-dialog.hook';
import {
    useTwoFactorAuthentication
} from '@/shared/components/Dialogs/TwoFactorAuthenticationDialog/hooks/use-two-factor-authentication-hook/use-two-factor-authentication-hook';
import ComponentContainer from '../../ComponentContainer';
import QrCodeSection from './components/QrCodeSection/QrCodeSection';
import SecretCodeDisplay from './components/SecretCodeDisplay/SecretCodeDisplay';
import TotpCodeForm from './components/TotpCodeForm/TotpCodeForm';
import AppStoreLinks from './components/AppStoreLinks/AppStoreLinks';
import CloseIcon from '@/shared/components/Icons/CloseIcon';
import {useTranslations} from 'next-intl';

const Enable2FADialog: FC<IDialogProps> = (props) => {
    const {totpInfo} = useTwoFactorAuthentication();
    const {close} = useDialog();
    const t = useTranslations();

    const handleClose = () => {
        close(props.id);
    };

    const handleSuccess = () => {
        close(props.id);
    };

    return (
        <Modal
            disableAnimation
            placement="center"
            isOpen={props.isOpen}
            onClose={handleClose}
            hideCloseButton
            className='max-w-[343px] md:max-w-[536px] p-0 mx-4'
            size='xl'
            classNames={{
                backdrop: 'backdrop-blur-[4px] bg-overlay !backdrop-opacity-100',
            }}
        >
            <ModalContent className='bg-transparent p-0 gap-0 outline-none shadow-none max-h-[90vh] overflow-y-auto'>
                <ModalBody className='flex flex-col gap-4 p-0 max-h-[90vh] overflow-y-auto'>
                    <div className='flex flex-col gap-4 items-center'>
                        <div className='rounded-[16px] w-full p-4 md:p-6 gap-3 flex flex-col bg-elevation'>
                            <div className="flex items-center w-full justify-between">
                                <h2 className="font-gilroy font-semibold text-white  text-[20px] leading-[24px]">{t('security.enable2faTitle')}</h2>
                                <Button onPress={handleClose} className="w-10 h-10 min-h-10 min-w-10 p-[15.5px] bg-[#00000040] rounded-[12px]">
                                    <CloseIcon className="flex-shrink-0 w-[9px] h-[9px]" width="9" height="9" />
                                </Button>
                            </div>
                            <TotpCodeForm totpInfo={totpInfo} onSuccess={handleSuccess}/>
                        </div>
                        <div className='w-full flex-start rounded-[16px] p-6 bg-elevation'>
                            <AppStoreLinks />
                        </div>
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
};

export default Enable2FADialog;