import {IAffiliateKeys} from "@/features/affiliate/affiliate-provider/types/affiliate-keys";
import {COOKIE_NAMES} from "@/config";

export const AFFILIATE_PARAM_KEYS: { [key: string]: IAffiliateKeys } = {
  referralCode: {
    queryParamKey: "r",
    cookieKey: "refc",
  },
  clickId: {
    queryParamKey: "clickid",
    cookieKey: "refcid",
  },
  ckt: {
    cookieKey: 'ckt',
    queryParamKey: '',
  },
  promo: {
    queryParamKey: "p",
    cookieKey: "promo_code",
  },
  invite: {
    queryParamKey: "invite",
    cookieKey: COOKIE_NAMES.InviteCode,
  },
  cxd: {
    queryParamKey: "cxd",
    cookieKey: "cxd",
  },
  cellxpertAffId: {
    queryParamKey: "affid",
    cookieKey: "cellxpert_aff_id",
  },
};

export const UTM_PARAM_KEYS = {
  utmSource: {
    queryParamKey: "utm_source",
    cookieKey: "utm_source",
  },
  utmMedium: {
    queryParamKey: "utm_medium",
    cookieKey: "utm_medium",
  },
  utmCampaign: {
    queryParamKey: "utm_campaign",
    cookieKey: "utm_campaign",
  },
};
