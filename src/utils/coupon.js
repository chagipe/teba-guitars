import { WHATSAPP_NUMBER } from '../data/content'

export const COUPON_CODE = 'TEBA2026'
export const COUPON_STORAGE_KEY = 'teba-guitars-coupon-2026-claimed'
export const COUPON_NOTE = `Cupón de 5% de descuento para nuevos usuarios: ${COUPON_CODE}. Válido hasta el 31/12/2026.`
export const COUPON_EVENT = 'teba-guitars-coupon-claimed'
let claimedForThisVisit = false

export function isCouponExpired() {
  return new Date() >= new Date('2027-01-01T00:00:00-05:00')
}

export function isCouponClaimed() {
  if (isCouponExpired()) return false
  if (claimedForThisVisit) return true
  try {
    return window.localStorage.getItem(COUPON_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export function claimCoupon() {
  if (isCouponExpired()) return
  claimedForThisVisit = true
  try {
    window.localStorage.setItem(COUPON_STORAGE_KEY, 'true')
    window.dispatchEvent(new Event(COUPON_EVENT))
  } catch {
    // Keep the current page usable when storage is disabled.
  }
}

export function createQuoteWhatsAppUrl(message, claimed = isCouponClaimed()) {
  const fullMessage = claimed && !isCouponExpired() ? `${message}\n\n${COUPON_NOTE}` : message
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`
}
