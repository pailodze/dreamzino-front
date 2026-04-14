import {baseFetch} from "@/shared/api/base/base-fetch";

class CampaignClaimService {
    public async sendPhoneOtp(token: string, phoneNumber: string) {
        return await baseFetch("campaign-claim/phone-otp/send", {
            method: "POST",
            body: JSON.stringify({token, phoneNumber}),
        });
    }

    public async verifyPhoneOtp(token: string, phoneNumber: string, otpCode: string) {
        return await baseFetch("campaign-claim/phone-otp/verify", {
            method: "POST",
            body: JSON.stringify({token, phoneNumber, otpCode}),
        });
    }

    public async isPhoneOtpAvailable() {
        return await baseFetch<boolean>("campaign-claim/phone-otp/available");
    }

    public async sendPhoneVerificationOtp(phoneNumber: string) {
        return await baseFetch("user/phone-verification/send", {
            method: "POST",
            body: JSON.stringify({ phoneNumber }),
        });
    }

    public async verifyPhone(phoneNumber: string, otpCode: string) {
        return await baseFetch("user/phone-verification/verify", {
            method: "POST",
            body: JSON.stringify({ phoneNumber, otpCode }),
        });
    }
}

export const campaignClaimService = new CampaignClaimService();
