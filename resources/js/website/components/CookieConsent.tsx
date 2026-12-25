import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cookie, Settings2, X } from 'lucide-react';
import { Link } from '../lib/router';
import { AnimatedCheckbox, EDITORIAL_EASE } from './Interactions';

export interface CookiePreferences {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'liberu_cookie_consent_v1';

interface CookieContextValue {
  consent: CookiePreferences | null;
  openSettings: () => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  saveCustom: (prefs: { functional: boolean; analytics: boolean; marketing: boolean }) => void;
}

const CookieContext = createContext<CookieContextValue | null>(null);

function normalizeStoredConsent(raw: unknown): CookiePreferences | null {
  if (!raw || typeof raw !== 'object') return null;
  const record = raw as Record<string, unknown>;
  // Backward-compatible migration from v1 { essential, preferences }
  if (typeof record.functional === 'boolean') {
    return {
      necessary: true,
      functional: Boolean(record.functional),
      analytics: Boolean(record.analytics),
      marketing: Boolean(record.marketing),
      updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : new Date().toISOString(),
    };
  }
  if (typeof record.preferences === 'boolean') {
    return {
      necessary: true,
      functional: Boolean(record.preferences),
      analytics: false,
      marketing: false,
      updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : new Date().toISOString(),
    };
  }
  return null;
}

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<CookiePreferences | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [functionalToggle, setFunctionalToggle] = useState(true);
  const [analyticsToggle, setAnalyticsToggle] = useState(false);
  const [marketingToggle, setMarketingToggle] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? normalizeStoredConsent(JSON.parse(raw)) : null;
      if (parsed) {
        setConsent(parsed);
        setFunctionalToggle(parsed.functional);
        setAnalyticsToggle(parsed.analytics);
        setMarketingToggle(parsed.marketing);
        setBannerDismissed(true);
      } else {
        timer = window.setTimeout(() => {
          setBannerDismissed(false);
        }, 700);
      }
    } catch {
      setBannerDismissed(false);
    }
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!settingsOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSettingsOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [settingsOpen]);

  const persist = useCallback(
    (nextPrefs: { functional: boolean; analytics: boolean; marketing: boolean }) => {
      const next: CookiePreferences = {
        necessary: true,
        functional: nextPrefs.functional,
        analytics: nextPrefs.analytics,
        marketing: nextPrefs.marketing,
        updatedAt: new Date().toISOString(),
      };
      setConsent(next);
      setFunctionalToggle(next.functional);
      setAnalyticsToggle(next.analytics);
      setMarketingToggle(next.marketing);
      setBannerDismissed(true);
      setSettingsOpen(false);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failures in strict private browsing
      }
    },
    []
  );

  const acceptAll = useCallback(
    () => persist({ functional: true, analytics: true, marketing: true }),
    [persist]
  );

  const rejectNonEssential = useCallback(
    () => persist({ functional: false, analytics: false, marketing: false }),
    [persist]
  );

  const saveCustom = useCallback(
    (prefs: { functional: boolean; analytics: boolean; marketing: boolean }) => persist(prefs),
    [persist]
  );

  const openSettings = useCallback(() => {
    setFunctionalToggle(consent ? consent.functional : true);
    setAnalyticsToggle(consent ? consent.analytics : false);
    setMarketingToggle(consent ? consent.marketing : false);
    setSettingsOpen(true);
  }, [consent]);

  return (
    <CookieContext.Provider
      value={{ consent, openSettings, acceptAll, rejectNonEssential, saveCustom }}
    >
      {children}

      {/* First-Visit Cookie Consent Banner */}
      <AnimatePresence>
        {!bannerDismissed && !settingsOpen && (
          <motion.aside
            role="region"
            aria-label="Cookie consent notice"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-4xl rounded-[14px] border border-[rgba(170,181,194,0.24)] bg-[#101923]/96 p-4 shadow-2xl backdrop-blur-md pb-safe sm:p-5"
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="flex items-start gap-3">
                <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-[#91A8FF]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#AAB5C2]">
                  <span className="font-semibold text-white">Your privacy preferences.</span>{' '}
                  Liberu Software uses strictly necessary storage to operate this directory and does
                  not load non-essential analytics or marketing scripts without consent. Review our{' '}
                  <Link to="/privacy-policy" className="font-medium text-[#91A8FF] hover:underline">
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link to="/cookies" className="font-medium text-[#91A8FF] hover:underline">
                    Cookie Policy
                  </Link>
                  .
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={openSettings}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[9px] border border-[rgba(170,181,194,0.24)] px-3 py-1.5 text-xs font-medium text-[#F5F4EF] transition-colors hover:border-[#91A8FF] whitespace-nowrap"
                >
                  <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Cookie Preferences</span>
                </button>
                <button
                  type="button"
                  onClick={rejectNonEssential}
                  className="min-h-[40px] rounded-[9px] border border-[rgba(170,181,194,0.28)] bg-[#182433] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#91A8FF] whitespace-nowrap"
                >
                  Reject Non-Essential
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="min-h-[40px] rounded-[9px] bg-[#F5F4EF] px-4 py-1.5 text-xs font-semibold text-[#101923] transition-colors hover:bg-[#91A8FF] whitespace-nowrap"
                >
                  Accept All
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* 4-Category Cookie Preferences Modal */}
      <AnimatePresence>
        {settingsOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSettingsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080d13]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[14px] border border-[rgba(170,181,194,0.24)] bg-[#101923] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(170,181,194,0.18)] pb-4">
                <div>
                  <h2 id="cookie-settings-title" className="text-lg font-bold text-white">
                    Cookie Preferences
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#AAB5C2]">
                    Manage consent for each browser storage category below. Non-essential scripts
                    are never loaded before consent.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  aria-label="Close cookie preferences"
                  className="hit-slop rounded-lg p-1.5 text-[#AAB5C2] hover:bg-[#1a2736] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {/* 1. Necessary Cookies (Always Enabled) */}
                <div className="flex items-start justify-between gap-4 rounded-[10px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-4">
                  <div>
                    <p className="text-sm font-semibold text-white">Necessary Cookies</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#AAB5C2]">
                      Always enabled. Required for core navigation, enquiry submission integrity,
                      and saving your cookie consent selection.
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-medium text-[#91A8FF]">
                    Always Enabled
                  </span>
                </div>

                {/* 2. Functional Cookies */}
                <div className="rounded-[10px] border border-[rgba(170,181,194,0.16)] bg-[#14202d] p-4">
                  <AnimatedCheckbox
                    id="cookie-cat-functional"
                    checked={functionalToggle}
                    onChange={setFunctionalToggle}
                    surface="dark"
                    label="Functional Cookies"
                    description="Remembers your local product shortlist and preferred catalogue view (Cards vs 16×10 Matrix) on this device."
                  />
                </div>

                {/* 3. Analytics Cookies */}
                <div className="rounded-[10px] border border-[rgba(170,181,194,0.16)] bg-[#14202d] p-4">
                  <AnimatedCheckbox
                    id="cookie-cat-analytics"
                    checked={analyticsToggle}
                    onChange={setAnalyticsToggle}
                    surface="dark"
                    label="Analytics Cookies"
                    description="Optional privacy-respecting aggregate diagnostics to understand documentation and catalogue usage. Off by default."
                  />
                </div>

                {/* 4. Marketing Cookies */}
                <div className="rounded-[10px] border border-[rgba(170,181,194,0.16)] bg-[#14202d] p-4">
                  <AnimatedCheckbox
                    id="cookie-cat-marketing"
                    checked={marketingToggle}
                    onChange={setMarketingToggle}
                    surface="dark"
                    label="Marketing Cookies"
                    description="Liberu Software does not currently deploy third-party advertising networks or retargeting pixels. Kept off by default."
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[rgba(170,181,194,0.16)] pt-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3 text-xs">
                  <Link
                    to="/privacy-policy"
                    onClick={() => setSettingsOpen(false)}
                    className="font-medium text-[#91A8FF] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  <span aria-hidden="true" className="text-[#AAB5C2]/40">
                    ·
                  </span>
                  <Link
                    to="/cookies"
                    onClick={() => setSettingsOpen(false)}
                    className="font-medium text-[#91A8FF] hover:underline"
                  >
                    Cookie Policy
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={rejectNonEssential}
                    className="min-h-[40px] rounded-[9px] border border-[rgba(170,181,194,0.25)] px-3.5 py-2 text-xs font-semibold text-[#F5F4EF] transition-colors hover:border-[#91A8FF] whitespace-nowrap"
                  >
                    Reject Non-Essential
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      saveCustom({
                        functional: functionalToggle,
                        analytics: analyticsToggle,
                        marketing: marketingToggle,
                      })
                    }
                    className="min-h-[40px] rounded-[9px] bg-[#F5F4EF] px-4 py-2 text-xs font-semibold text-[#101923] transition-colors hover:bg-[#91A8FF] whitespace-nowrap"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CookieContext.Provider>
  );
}

export function useCookieConsent(): CookieContextValue {
  const ctx = useContext(CookieContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used inside CookieConsentProvider');
  }
  return ctx;
}
