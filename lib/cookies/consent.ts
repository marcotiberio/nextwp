/**
 * Cookie consent utilities.
 *
 * Usage in components:
 *   import { hasConsent, onConsentUpdate } from "@/lib/cookies/consent";
 *
 *   if (hasConsent("analytics")) { loadGA(); }
 *   onConsentUpdate((c) => { if (c.analytics) loadGA(); });
 */

export type ConsentCategories = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
};

const STORAGE_KEY = "cookie-consent";

export function getConsent(): ConsentCategories {
  if (typeof window === "undefined") {
    return { necessary: true, analytics: false, marketing: false };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw
      ? JSON.parse(raw)
      : { necessary: true, analytics: false, marketing: false };
  } catch {
    return { necessary: true, analytics: false, marketing: false };
  }
}

export function hasConsent(category: keyof ConsentCategories): boolean {
  return getConsent()[category];
}

/**
 * Subscribe to consent changes. Returns an unsubscribe function.
 */
export function onConsentUpdate(
  callback: (consent: ConsentCategories) => void
): () => void {
  const handler = (e: Event) => {
    callback((e as CustomEvent<ConsentCategories>).detail);
  };
  window.addEventListener("cookie-consent-update", handler);
  return () => window.removeEventListener("cookie-consent-update", handler);
}
