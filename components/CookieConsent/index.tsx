"use client";

import { useState, useEffect, useCallback } from "react";
import clsx from "clsx";

type ConsentCategories = {
  necessary: boolean; // always true
  analytics: boolean;
  marketing: boolean;
};

const STORAGE_KEY = "cookie-consent";

function getStoredConsent(): ConsentCategories | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function storeConsent(consent: ConsentCategories) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  // Dispatch event so other scripts can react
  window.dispatchEvent(
    new CustomEvent("cookie-consent-update", { detail: consent })
  );
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [consent, setConsent] = useState<ConsentCategories>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored) {
      setConsent(stored);
      // Already consented — don't show banner
    } else {
      setVisible(true);
    }
  }, []);

  const accept = useCallback(
    (categories: ConsentCategories) => {
      storeConsent(categories);
      setConsent(categories);
      setVisible(false);
    },
    []
  );

  const acceptAll = useCallback(() => {
    accept({ necessary: true, analytics: true, marketing: true });
  }, [accept]);

  const acceptNecessary = useCallback(() => {
    accept({ necessary: true, analytics: false, marketing: false });
  }, [accept]);

  const acceptSelected = useCallback(() => {
    accept(consent);
  }, [accept, consent]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[9999] p-sm">
      <div className="mx-auto max-w-3xl rounded bg-white p-sm shadow-lg ring-1 ring-black/5">
        <p className="text-sm text-gray-700">
          We use cookies to enhance your experience. You can choose which
          categories to allow.
        </p>

        {/* Detail toggles */}
        {showDetails && (
          <div className="mt-xs flex flex-col gap-xs">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked disabled className="accent-blue" />
              <span className="text-gray-500">Necessary (always active)</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={consent.analytics}
                onChange={(e) =>
                  setConsent((c) => ({ ...c, analytics: e.target.checked }))
                }
                className="accent-blue"
              />
              Analytics
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={consent.marketing}
                onChange={(e) =>
                  setConsent((c) => ({ ...c, marketing: e.target.checked }))
                }
                className="accent-blue"
              />
              Marketing
            </label>
          </div>
        )}

        {/* Actions */}
        <div className="mt-sm flex flex-wrap items-center gap-xs">
          <button
            onClick={acceptAll}
            className="rounded-button bg-blue px-md py-2 text-sm font-medium text-white transition-colors hover:bg-blueDark"
          >
            Accept All
          </button>
          {showDetails ? (
            <button
              onClick={acceptSelected}
              className="rounded-button border border-black px-md py-2 text-sm font-medium transition-colors hover:bg-black hover:text-white"
            >
              Save Selection
            </button>
          ) : (
            <button
              onClick={() => setShowDetails(true)}
              className="rounded-button border border-black px-md py-2 text-sm font-medium transition-colors hover:bg-black hover:text-white"
            >
              Customize
            </button>
          )}
          <button
            onClick={acceptNecessary}
            className="text-sm text-gray-500 underline hover:text-black"
          >
            Necessary Only
          </button>
        </div>
      </div>
    </div>
  );
}
