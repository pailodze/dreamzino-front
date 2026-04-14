'use client';

import { useMemo } from 'react';
import { STORAGE_KEYS } from '@/config';

interface TrackingProperties {
  utm_source?: string;
  utm_campaign?: string;
  utm_medium?: string;
  utm_ad_id?: string;
  country?: string;
  device_type: 'mobile' | 'tablet' | 'desktop';
}

/**
 * Hook to get common tracking properties for analytics events
 */
export const useTrackingProperties = (): TrackingProperties => {
  const properties = useMemo(() => {
    if (typeof window === 'undefined') {
      return { device_type: 'desktop' as const };
    }

    const urlParams = new URLSearchParams(window.location.search);

    // Get stored UTM params from sessionStorage (set on first visit)
    const storedUtm = sessionStorage.getItem(STORAGE_KEYS.UtmParams);
    const utmParams = storedUtm ? JSON.parse(storedUtm) : {};

    // Current URL params take precedence
    const utm_source = urlParams.get('utm_source') || utmParams.utm_source;
    const utm_campaign = urlParams.get('utm_campaign') || utmParams.utm_campaign;
    const utm_medium = urlParams.get('utm_medium') || utmParams.utm_medium;
    const utm_ad_id = urlParams.get('utm_ad_id') || urlParams.get('ad_id') || utmParams.utm_ad_id;

    // Store UTM params if present in URL
    if (urlParams.get('utm_source')) {
      sessionStorage.setItem(STORAGE_KEYS.UtmParams, JSON.stringify({
        utm_source,
        utm_campaign,
        utm_medium,
        utm_ad_id,
      }));
    }

    // Determine device type
    const width = window.innerWidth;
    let device_type: 'mobile' | 'tablet' | 'desktop' = 'desktop';
    if (width < 768) {
      device_type = 'mobile';
    } else if (width < 1024) {
      device_type = 'tablet';
    }

    return {
      ...(utm_source && { utm_source }),
      ...(utm_campaign && { utm_campaign }),
      ...(utm_medium && { utm_medium }),
      ...(utm_ad_id && { utm_ad_id }),
      device_type,
    };
  }, []);

  return properties;
};

/**
 * Get tracking properties without hook (for use in callbacks)
 */
export const getTrackingProperties = (): TrackingProperties => {
  if (typeof window === 'undefined') {
    return { device_type: 'desktop' as const };
  }

  const urlParams = new URLSearchParams(window.location.search);

  const storedUtm = sessionStorage.getItem(STORAGE_KEYS.UtmParams);
  const utmParams = storedUtm ? JSON.parse(storedUtm) : {};

  const utm_source = urlParams.get('utm_source') || utmParams.utm_source;
  const utm_campaign = urlParams.get('utm_campaign') || utmParams.utm_campaign;
  const utm_medium = urlParams.get('utm_medium') || utmParams.utm_medium;
  const utm_ad_id = urlParams.get('utm_ad_id') || urlParams.get('ad_id') || utmParams.utm_ad_id;

  const width = window.innerWidth;
  let device_type: 'mobile' | 'tablet' | 'desktop' = 'desktop';
  if (width < 768) {
    device_type = 'mobile';
  } else if (width < 1024) {
    device_type = 'tablet';
  }

  return {
    ...(utm_source && { utm_source }),
    ...(utm_campaign && { utm_campaign }),
    ...(utm_medium && { utm_medium }),
    ...(utm_ad_id && { utm_ad_id }),
    device_type,
  };
};

export default useTrackingProperties;
