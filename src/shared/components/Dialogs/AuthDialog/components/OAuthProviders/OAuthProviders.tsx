import { FC } from "react";
import OAuthButton from "@/shared/components/OAuthButton/OAuthButton";
import GoogleIcon from "@/shared/components/Icons/GoogleIcon";
import { OAuthEnum } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import OAuthProvider from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/providers/OAuthProvider";
import TelegramIcon from "@/shared/components/Icons/TelegramIcon";

const OAuthProviders: FC = () => {
    return (
        <OAuthProvider>
            <div className="flex items-center gap-2">
                <OAuthButton
                    icon={<GoogleIcon width={'32'} height={'32'} />}
                    provider={OAuthEnum.Google}
                />
                <OAuthButton
                    icon={<TelegramIcon />}
                    provider={OAuthEnum.Telegram}
                />
            </div>
        </OAuthProvider>
    );
};

export default OAuthProviders;
