'use client'
import { Tabs, Tab } from "@heroui/tabs";
import { Dispatch, FC, SetStateAction } from "react";
import { AuthActionType } from "@/features/dialogs/types/auth-dialog/auth-action";
import { useTranslations } from "next-intl";

interface Props {
    selectedTab: AuthActionType;
    setSelectedTab: Dispatch<SetStateAction<AuthActionType>>;
}

const AuthTabs: FC<Props> = (props) => {
    const t = useTranslations('auth');
    return (
        <div className="w-full">
            <Tabs
                selectedKey={props.selectedTab}
                onSelectionChange={(key) => props.setSelectedTab(key as AuthActionType)}
                classNames={{
                    base: "w-full",
                    tabList: "gap-0 w-full p-1 rounded-full !bg-[#00000026]",
                    cursor: "!bg-[#0000004D] rounded-full shadow-none",
                    tab: "h-[42px] p-3 rounded-full",
                    tabContent: "group-data-[selected=true]:text-primary text-white font-medium leading-[20px] text-[#ffffff99] font-gilroy text-[14px]"
                }}
            >
                <Tab key="sign-in" title={t('signIn')} />
                <Tab key="sign-up" title={t('signUp')} />
            </Tabs>
        </div>
    )
}

export default AuthTabs;