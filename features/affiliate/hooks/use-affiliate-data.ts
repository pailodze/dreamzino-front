import { getCookie, deleteCookie } from "cookies-next/client";
import { AFFILIATE_PARAM_KEYS, UTM_PARAM_KEYS } from "@/features/affiliate/affiliate-provider/constants/affiliate-keys";
import { setCookie } from "cookies-next";
import { useCallback } from "react";

export const useAffiliateData = () => {
  const getReferralCode = useCallback(() => {
    return getCookie(AFFILIATE_PARAM_KEYS.referralCode.cookieKey);
  }, []);

  const getClickId = useCallback(() => {
    return getCookie(AFFILIATE_PARAM_KEYS.clickId.cookieKey);
  }, []);

  const getCkt = useCallback(() => {
    return getCookie(AFFILIATE_PARAM_KEYS.ckt.cookieKey);
  }, []);

  const setCkt = useCallback((value: string) => {
    setCookie(AFFILIATE_PARAM_KEYS.ckt.cookieKey, value);
  }, []);

  const getUtmSource = useCallback(() => {
    return getCookie(UTM_PARAM_KEYS.utmSource.cookieKey) || undefined;
  }, []);

  const getUtmMedium = useCallback(() => {
    return getCookie(UTM_PARAM_KEYS.utmMedium.cookieKey) || undefined;
  }, []);

  const getUtmCampaign = useCallback(() => {
    return getCookie(UTM_PARAM_KEYS.utmCampaign.cookieKey) || undefined;
  }, []);

  const getUtmData = useCallback(() => {
    return {
      utmSource: getUtmSource(),
      utmMedium: getUtmMedium(),
      utmCampaign: getUtmCampaign(),
    };
  }, [getUtmSource, getUtmMedium, getUtmCampaign]);

  const getPromoCode = useCallback(() => {
    return getCookie(AFFILIATE_PARAM_KEYS.promo.cookieKey);
  }, []);

  const getInviteCode = useCallback(() => {
    return getCookie(AFFILIATE_PARAM_KEYS.invite.cookieKey);
  }, []);

  const getCxd = useCallback(() => {
    return getCookie(AFFILIATE_PARAM_KEYS.cxd.cookieKey);
  }, []);

  const getCellxpertAffId = useCallback(() => {
    return getCookie(AFFILIATE_PARAM_KEYS.cellxpertAffId.cookieKey);
  }, []);

  const clearInviteCode = useCallback(() => {
    deleteCookie(AFFILIATE_PARAM_KEYS.invite.cookieKey);
  }, []);

  const clearUtmData = useCallback(() => {
    deleteCookie(UTM_PARAM_KEYS.utmSource.cookieKey);
    deleteCookie(UTM_PARAM_KEYS.utmMedium.cookieKey);
    deleteCookie(UTM_PARAM_KEYS.utmCampaign.cookieKey);
  }, []);

  return { getReferralCode, getClickId, getCkt, setCkt, getPromoCode, getInviteCode, clearInviteCode, getUtmSource, getUtmMedium, getUtmCampaign, getUtmData, clearUtmData, getCxd, getCellxpertAffId };
};
