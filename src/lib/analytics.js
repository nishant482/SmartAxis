import { initializeClarity } from './clarity'
import { initializeTagManager } from './tag-manager'

export const measurementId = 'G-5B8S4H1W11'
let initialized = false

export function setAnalyticsPage(path) {
  if (typeof window === 'undefined') return false
  const enabled = import.meta.env.PROD && ['smartxapp-studio.vercel.app','smart-axis.vercel.app'].includes(window.location.hostname)
    && path !== '/admin' && !path.startsWith('/admin/')
  window[`ga-disable-${measurementId}`] = !enabled
  return enabled
}

export function initializeAnalytics(path) {
  initializeClarity(path)
  // A configured GTM container owns the Google tag; do not load it twice.
  if (initializeTagManager(path)) { setAnalyticsPage(path); return }
  if (!setAnalyticsPage(path) || initialized) return
  initialized = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  // Enhanced Measurement tracks History API navigation. Sending additional
  // page_view events here would count the same visit twice.
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script)
}
