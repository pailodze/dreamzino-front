import { OAuthEnum } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import { useOauth } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/hooks/use-oauth-hook/use-oauth-hook";
import { Button } from "@heroui/button";
import { FC, ReactNode } from "react";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";

interface Props {
    icon: ReactNode;
    provider: OAuthEnum;
    onClick?: () => void;
}

const OAuthButton: FC<Props> = ({ icon, provider }) => {
    const { getStrategy } = useOauth();

    const onClick = () => {
        const method = provider === OAuthEnum.Google ? 'google' : 'telegram';
        // Track registration_started when OAuth button is clicked
        gtag.capture('registration_started', { method });
        amp.capture('registration_started', { method });
        getStrategy(provider)?.();
    }

    return (
        <Button
            className="w-full h-[75px] bg-elevation-dark rounded-[12px] flex items-center justify-center transition-colors"
            onPress={onClick}
        >
            <div className="flex-shrink-0">
                {icon}
            </div>
        </Button>
    );
};

export default OAuthButton;
