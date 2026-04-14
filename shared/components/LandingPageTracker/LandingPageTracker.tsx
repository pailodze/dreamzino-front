'use client';

import { useEffect, useRef } from 'react';
import { gtag } from '@/shared/services/analytics.service';
import { amp } from '@/shared/services/analytics-v2.service';
import { getTrackingProperties } from '@/shared/hooks/use-tracking-properties';
import { useDialog } from '@/shared/hooks/use-dialog/use-dialog.hook';
import { DialogsEnum } from '@/shared/utils/dialog-manager/types/enums/dialogs-enum';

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
