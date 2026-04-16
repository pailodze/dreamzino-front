"use client";

import { FC, ReactNode, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { setCookie, getCookie } from "cookies-next";
import { AFFILIATE_PARAM_KEYS, UTM_PARAM_KEYS } from "@/features/affiliate/affiliate-provider/constants/affiliate-keys";
import useAuthStore from "@/store/auth";
import { userService } from "@/features/profile/services/user";
import dayjs from "dayjs";

interface Props {
  children: ReactNode;
}


const AffiliateDataProvider: FC<Props> = (props) => {
  const searchParams = useSearchParams();
  const isAuthorized = useAuthStore((s) => s.isAuthorized);

  const setAffiliateCookiesFromParams = (params: URLSearchParams) => {
    const expireDate = dayjs().add(30, 'day').toDate();
    Object.entries(AFFILIATE_PARAM_KEYS).forEach(([, value]) => {
      if (!value?.queryParamKey) return;

      const paramValue = params.get(value.queryParamKey);
      if (paramValue && value.cookieKey) {
        setCookie(value.cookieKey, paramValue, { expires: expireDate });
      }
    });
  };

  const setUtmParamsToCookies = (params: URLSearchParams) => {
    const expireDate = dayjs().add(30, 'day').toDate();
    Object.entries(UTM_PARAM_KEYS).forEach(([, value]) => {
      const paramValue = params.get(value.queryParamKey);
      if (paramValue && value.cookieKey) {
        setCookie(value.cookieKey, paramValue, { expires: expireDate });
      }
    });
  };

  const hasUtmParams = (params: URLSearchParams): boolean => {
    return Object.values(UTM_PARAM_KEYS).some(
      (value) => !!params.get(value.queryParamKey)
    );
  };

  const hasAffiliateReferral = (params: URLSearchParams): boolean => {
    const referralCode = params.get(
      AFFILIATE_PARAM_KEYS.referralCode.queryParamKey,
    );
    return !!referralCode;
  };

  useEffect(() => {
    if (hasUtmParams(searchParams)) {
      setUtmParamsToCookies(searchParams);
    }

    const promoValue = searchParams.get(AFFILIATE_PARAM_KEYS.promo.queryParamKey);
    if (promoValue) {
      setCookie(AFFILIATE_PARAM_KEYS.promo.cookieKey, promoValue, { expires: dayjs().add(30, 'day').toDate() });
    }

    const inviteValue = searchParams.get(AFFILIATE_PARAM_KEYS.invite.queryParamKey);
    if (inviteValue) {
      setCookie(AFFILIATE_PARAM_KEYS.invite.cookieKey, inviteValue, { expires: dayjs().add(30, 'day').toDate() });
    }

    const cxdValue = searchParams.get(AFFILIATE_PARAM_KEYS.cxd.queryParamKey);
    if (cxdValue) {
      setCookie(AFFILIATE_PARAM_KEYS.cxd.cookieKey, cxdValue, { expires: dayjs().add(30, 'day').toDate() });
    }

    const affIdValue = searchParams.get(AFFILIATE_PARAM_KEYS.cellxpertAffId.queryParamKey);
    if (affIdValue) {
      setCookie(AFFILIATE_PARAM_KEYS.cellxpertAffId.cookieKey, affIdValue, { expires: dayjs().add(30, 'day').toDate() });
    }

    if (!hasAffiliateReferral(searchParams)) return;

    setAffiliateCookiesFromParams(searchParams);

    if (getCookie(AFFILIATE_PARAM_KEYS.ckt.cookieKey)) return;

    userService.initClick();
  }, [searchParams, isAuthorized]);

  return props.children;
};

export default AffiliateDataProvider;
