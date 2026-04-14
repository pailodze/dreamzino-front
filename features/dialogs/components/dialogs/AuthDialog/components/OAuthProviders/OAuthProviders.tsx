import { FC } from "react";
import OAuthButton from "@/features/auth/components/oauth-button/OAuthButton";
import GoogleIcon from "@/components/ui/icons/GoogleIcon";
import { OAuthEnum } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import OAuthProvider from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/providers/OAuthProvider";
import TelegramIcon from "@/components/ui/icons/TelegramIcon";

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
