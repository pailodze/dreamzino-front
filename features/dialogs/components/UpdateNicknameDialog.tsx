"use client";
import {FC, useState, useEffect} from "react";
import {useTranslations} from "next-intl";
import Dialog from "@/features/dialogs/components/Dialog";
import {IDialogProps} from "@/types/dialog-props";
import TextInput from "@/components/ui/inputs/TextInput";
import * as yup from "yup";
import {useForm, type Resolver} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import Button from "@/components/ui/button/Button";
import {ButtonSizeEnum} from "@/components/ui/button/types/enums/button-size";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant";
import Image from "next/image";
import {updateNickname} from "@/features/profile/actions";
import useAuthStore from "@/store/auth";
import {addToast} from "@heroui/toast";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import useSWR from "swr";
import {baseFetch} from "@/lib/base-fetch";
import {IUser} from "@/types/user";
import {useViewport} from "@/hooks/use-viewport";
import {gtag} from "@/lib/services/analytics";
import {amp} from "@/lib/services/analytics-v2";

interface Props extends IDialogProps {
    currentNickname?: string;
    onCloseCallback?: () => void;
}

interface ISetNicknameForm {
    nickname: string;
}

const validationSchema = yup.object({
    nickname: yup.string().required(),
})

const UpdateNicknameDialog: FC<Props> = (props) => {
    const t = useTranslations();
    const [isLoading, setIsLoading] = useState(false);
    const [isInputFocused, setIsInputFocused] = useState(false);
    const [canSkip, setCanSkip] = useState(false);
    const {close} = useDialog();
    const { isMobile } = useViewport();
    const { fetchUser } = useAuthStore();

    const {data: userData} = useSWR(
        !props.currentNickname ? "auth/user" : null,
        baseFetch<IUser>,
    );

    const currentNickname = props.currentNickname ?? userData?.data?.nickname ?? "";

    const { control, handleSubmit, setError, watch, formState: { isValid }, reset } = useForm<ISetNicknameForm>({
        resolver: yupResolver(validationSchema) as Resolver<ISetNicknameForm>,
        defaultValues: {
            nickname: currentNickname,
        }
    });

    useEffect(() => {
        if (currentNickname) {
            reset({ nickname: currentNickname });
        }
    }, [currentNickname, reset]);

    useEffect(() => {
        if (!props.isOpen) {
            setCanSkip(false);
            return;
        }

        const timer = setTimeout(() => {
            setCanSkip(true);
        }, 2000);

        return () => clearTimeout(timer);
    }, [props.isOpen]);

    const nickname = watch('nickname');
    const isNicknameUnchanged = nickname === currentNickname;

    const onSubmit = async (values: ISetNicknameForm) => {
        if (isNicknameUnchanged) {
            close(props.id);
            props.onCloseCallback?.();
            return;
        }

        setIsLoading(true);

        const res = await updateNickname(values.nickname);
        const errors = (res.errors as { nickname?: string[] })?.nickname;
        setIsLoading(false);

        if (!res.ok && errors && errors.length) {
            setError('nickname', { message: errors[0] });
            return;
        }

        fetchUser();

        // Track successful nickname update
        gtag.capture('nickname_updated', {});
        amp.capture('nickname_updated', {});

        addToast({
            title: t('profile.nicknameChangedSuccessfully'),
            color: 'success',
        });

        close(props.id);
        props.onCloseCallback?.();
    }

    return (
        <Dialog
            id={props.id}
            isOpen={props.isOpen}
            title={t('profile.enterUsername')}
            className='max-w-[343px]'
            placement={isMobile && isInputFocused ? "top-center" : "center"}
            onClose={props.onCloseCallback}
        >
            <div className='flex flex-col items-center justify-center gap-5 w-full'>
                <div>
                    <Image src="/images/set-nickname/wolf.png" alt={'Wolf'} width={438} height={500} priority className='hidden md:inline' />
                    <div className='flex flex-col items-center gap-2'>
                        <h2 className='font-gilroy font-extrabold text-[20px] leading-[24px] text-white'>{t('profile.welcomeLegend')}</h2>
                        <p className='font-gilroy font-semibold text-[14px] leading-[18px] text-[#FFFFFF99] text-center'>{t('profile.welcomeMessage')}</p>
                    </div>
                </div>
                <form className='w-full' onSubmit={handleSubmit(onSubmit)}>
                    <div className='flex flex-col gap-5'>
                        <TextInput
                            name={'nickname'}
                            label={t('profile.whatShouldWeCallYou')}
                            control={control}
                            onFocus={() => setIsInputFocused(true)}
                            onBlur={() => setIsInputFocused(false)}
                        />
                        <Button isLoading={isLoading} isDisabled={(isNicknameUnchanged && !canSkip) || !isValid} type='submit' variant={ButtonVariantEnum.Primary}
                                size={ButtonSizeEnum.Large}>{t('profile.continue')}</Button>
                    </div>
                </form>
            </div>
        </Dialog>
    );
};

export default UpdateNicknameDialog;
