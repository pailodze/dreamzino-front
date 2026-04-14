'use client'

import { baseFetch } from '@/lib/base-fetch'
import { getDeviceId } from '@/lib/amplitude-session'
import { STORAGE_KEYS } from '@/config'

// Capture event (fire-and-forget)
const capture = (
  eventName: string,
  properties?: Record<string, unknown>
): void => {
  if (typeof window === 'undefined') return

  const deviceId = getDeviceId()

  baseFetch('analytics/amplitude/events', {
    method: 'POST',
    body: JSON.stringify({
      clientId: deviceId,
      events: [{
        name: eventName,
        properties,
        timestamp: Date.now(),
      }],
    }),
  }).catch(() => {})
}

// Identify user (merges anonymous + authenticated)
const identify = (
  userId: string,
  traits?: Record<string, unknown>
): void => {
  if (typeof window === 'undefined') return

  const deviceId = getDeviceId()

  baseFetch('analytics/amplitude/identify', {
    method: 'POST',
    body: JSON.stringify({
      clientId: deviceId,
      traits,
    }),
  }).catch(() => {})
}

// Reset (for logout)
const reset = (): void => {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEYS.AmplitudeDeviceId)
}

// Track revenue event (fire-and-forget)
const revenue = (
  productId: string,
  price: number,
  quantity: number = 1,
  revenueType?: string,
  properties?: Record<string, unknown>
): void => {
  capture('revenue', {
    product_id: productId,
    price,
    quantity,
    revenue_type: revenueType,
    ...properties,
  })
}

export const amp = {
  capture,
  identify,
  reset,
  revenue,
}
