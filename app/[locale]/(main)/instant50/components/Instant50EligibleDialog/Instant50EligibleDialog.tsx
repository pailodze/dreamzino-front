'use client';

import { FC, useCallback } from 'react';
import { IDialogProps } from '@/types/dialog-props';
import { useDialog } from '@/features/dialogs/hooks/use-dialog';
import { DialogsEnum } from '@/types/dialogs';
import Dialog from '@/features/dialogs/components/dialogs/Dialog';
import Button from '@/components/ui/button/Button';
import { ButtonVariantEnum } from '@/components/ui/button/types/enums/button-variant.enum';
import { ButtonSizeEnum } from '@/components/ui/button/types/enums/button-size.enum';

const Instant50EligibleDialog: FC<IDialogProps> = (props) => {
    const { close, open } = useDialog();

    const onRegister = useCallback(() => {
        close(props.id);
        open(DialogsEnum.AuthDialog, { authType: 'sign-up' });
    }, [close, open, props.id]);

    return (
        <Dialog
            id={props.id}
            isOpen={props.isOpen}
            title="Congratulations!"
            className="max-w-[400px]"
        >
            {/* Icon */}
            <div className="flex justify-center">
                <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: 'rgba(14, 204, 104, 0.12)' }}
                >
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17L4 12" stroke="#0ECC68" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>

            {/* Text */}
            <div className="flex flex-col gap-2 text-center">
                <p className="font-gilroy font-semibold text-[15px]" style={{ color: '#0ECC68' }}>
                    You&apos;ve just received 50 Free Spins on us.
                </p>
                <p className="font-gilroy text-[14px] text-[#FFFFFFAA] leading-relaxed">
                    To activate them, simply register using the same email address and start spinning.
                    Good luck and enjoy your spins!
                </p>
            </div>

            {/* Register button */}
            <Button
                variant={ButtonVariantEnum.Primary}
                size={ButtonSizeEnum.Large}
                onClick={onRegister}
                className="w-full"
            >
                Register
            </Button>
        </Dialog>
    );
};

export default Instant50EligibleDialog;
