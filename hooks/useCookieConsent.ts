"use client";

import { useState, useEffect } from "react";
import {
  getConsent,
  onConsentUpdate,
  type ConsentCategories,
} from "@/lib/cookies/consent";

/**
 * React hook for checking cookie consent state.
 *
 * Usage:
 *   const { analytics, marketing } = useCookieConsent();
 *   if (analytics) { // load GA }
 */
export function useCookieConsent() {
  const [consent, setConsent] = useState<ConsentCategories>(getConsent);

  useEffect(() => {
    setConsent(getConsent());
    return onConsentUpdate(setConsent);
  }, []);

  return consent;
}
