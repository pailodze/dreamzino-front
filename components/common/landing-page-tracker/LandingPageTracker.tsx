'use client';

import { useEffect, useRef } from 'react';
import { gtag } from '@/lib/services/analytics';
import { amp } from '@/lib/services/analytics-v2';
import { getTrackingProperties } from '@/hooks/use-tracking-properties';
import { useDialog } from '@/features/dialogs/hooks/use-dialog';
import { DialogsEnum } from '@/types/dialogs';

const LandingPageTracker = () => {
  const hasTracked = useRef(false);
  const { open } = useDialog();

  useEffect(() => {
    if (hasTracked.current) return;
    hasTracked.current = true;

    const trackingProps = getTrackingProperties();
    gtag.capture('landing_page_viewed', {
      page: 'home',
      ...trackingProps,
    });
    amp.capture('landing_page_viewed', {
      page: 'home',
      ...trackingProps,
    });
  }, [open]);

  return null;
};

export default LandingPageTracker;
