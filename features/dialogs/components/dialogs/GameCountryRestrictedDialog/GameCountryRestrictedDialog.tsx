"use client";
import {FC} from "react";
import {IDialogProps} from "@/types/dialog-props";
import Dialog from "@/features/dialogs/components/dialogs/Dialog";
import Button from "@/components/ui/button/Button";
import {ButtonSizeEnum} from "@/components/ui/button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant.enum";
import {useRouter} from "@/i18n/navigation";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import Image from "next/image";

const GameCountryRestrictedDialog: FC<IDialogProps> = (props) => {
    const {close} = useDialog();
    const router = useRouter();

    const onClick = () => {
        router.replace("/slots/all");
        close(props.id);
    };

    return (
        <Dialog title={'Oops'} classNames={{
            base: '!border-1 !border-[#E8364B] bg-country-restricted',
            wrapper: '!gap-0',
            body: '!gap-2'
        }} id={props.id} isOpen={props.isOpen}>
            <div className='flex flex-col gap-4 w-full'>

                <div className='flex flex-col items-center gap-1 w-full'>
                    <Image width={145} height={156} src="/images/country-restricted/country-restricted.png" alt={'Country Restricted'}/>
                    <h2 className='font-gilroy font-semibold text-[16px] leading-[20px] text-white'>Country
                        Restricted</h2>
                    <p className='font-gilroy font-medium text-[14px] leading-[18px] text-text-secondary text-center'>
                        Unfortunately provider doesn’t allow playing this specific game in your country
                    </p>
                </div>

                <Button onClick={onClick} variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Large}>Go To
                    Slots
                </Button>
            </div>
        </Dialog>
    );
};

export default GameCountryRestrictedDialog;
