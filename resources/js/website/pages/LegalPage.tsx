import React from 'react';
import { motion } from 'motion/react';
import { Cookie, ExternalLink, FileText, ReceiptText, Settings2, Shield } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useCookieConsent } from '../components/CookieConsent';
import { EDITORIAL_EASE, LearnMoreLink } from '../components/Interactions';
import { TextReveal } from '../components/Reveal';
import { ORGANIZATION } from '../data/organization';
import { Link, useDocumentMeta } from '../lib/router';

export type LegalMode = 'privacy' | 'cookies' | 'terms' | 'refund';

interface LegalPageProps {
  mode: LegalMode;
}

const META_MAP: Record<
  LegalMode,
  { title: string; metaTitle: string; metaDesc: string; label: string; path: string }
> = {
  privacy: {
    title: 'Open-Source Privacy Policy',
    metaTitle: 'Privacy Policy | Liberu Software',
    metaDesc:
      'Privacy notice, UK GDPR rights, zero third-party SDK audit statement, and data erasure controls for Liberu Software and Liberu Group Ltd.',
    label: 'Privacy Policy',
    path: '/privacy-policy',
  },
  cookies: {
    title: 'Cookie Policy & Browser Storage',
    metaTitle: 'Cookie Policy | Liberu Software',
    metaDesc:
      'Cookie usage, strictly necessary storage, and privacy preference controls for Liberu Software.',
    label: 'Cookie Policy',
    path: '/cookies',
  },
  terms: {
    title: 'Terms & Conditions & Open-Source Licensing',
    metaTitle: 'Terms & Conditions | Liberu Software',
    metaDesc:
      'Website terms of use, MIT open-source repository licensing, and Liberu Group SLA terms.',
    label: 'Terms & Conditions',
    path: '/terms',
  },
  refund: {
    title: 'Open-Source & Commercial Refund Policy',
    metaTitle: 'Refund Policy | Liberu Software',
    metaDesc:
      'Transparency policy covering free MIT open-source software and separate commercial terms for Liberu Hosting and Liberu Services.',
    label: 'Refund Policy',
    path: '/refund-policy',
  },
};

const TABS: Array<{
  id: LegalMode;
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'privacy', label: 'Privacy Policy', to: '/privacy-policy', icon: Shield },
  { id: 'cookies', label: 'Cookies', to: '/cookies', icon: Cookie },
  { id: 'terms', label: 'Terms & Conditions', to: '/terms', icon: FileText },
  { id: 'refund', label: 'Refund Policy', to: '/refund-policy', icon: ReceiptText },
];

export function LegalPage({ mode }: LegalPageProps) {
  const activeMeta = META_MAP[mode];
  const { consent, openSettings } = useCookieConsent();

  useDocumentMeta(activeMeta.metaTitle, activeMeta.metaDesc);

  return (
    <div className="bg-transparent">
      {/* Midnight Ink Institutional Header */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: activeMeta.label }]} className="mb-8" />

          <p className="font-mono text-xs text-[#91A8FF]">
            {ORGANIZATION.legalEntity} · Legal &amp; Governance
          </p>
          <TextReveal
            as="h1"
            className="optical-title mt-3 text-3xl font-bold text-white sm:text-4xl"
          >
            {activeMeta.title}
          </TextReveal>
          <p className="mt-3 font-mono text-xs text-[#AAB5C2]">
            Effective March 2026 · {ORGANIZATION.registration}
          </p>

          <nav
            aria-label="Legal policies"
            className="mt-8 inline-flex flex-wrap gap-1.5 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-1.5"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <Link
                  key={tab.id}
                  to={tab.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-flex min-h-[38px] items-center gap-1.5 rounded-[9px] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active ? 'text-[#101923]' : 'text-[#AAB5C2] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="legal-active-tab"
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-[9px] bg-[#F5F4EF]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Porcelain High-Legibility Document Body */}
      <section className="border-t border-[#101923]/12 bg-[#F5F4EF] py-14 text-[#101923] sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[14px] border border-[#101923]/12 bg-white p-7 sm:p-10">
            <div className="prose-measure space-y-9 text-[15px] leading-relaxed text-[#283746]">
              {mode === 'privacy' && (
                <>
                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      1. Data Protection &amp; Privacy Commitment
                    </h2>
                    <p>
                      Liberu Software (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates
                      as a non-profit open-source software initiative of{' '}
                      <strong className="font-semibold text-[#101923]">
                        {ORGANIZATION.legalEntity}
                      </strong>{' '}
                      ({ORGANIZATION.registration}, {ORGANIZATION.headquarters}). We do not sell,
                      rent, broker, or monetize personal data.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      2. Data Minimisation &amp; Enquiry Collection
                    </h2>
                    <p>
                      When you submit an enquiry through this website, we collect only the fields
                      you explicitly provide—your name, email address, optional organisation name,
                      selected product interest, subject, and message—solely to respond to your
                      technical, commercial, or partnership request. Explicit consent is required
                      before submission.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      3. Zero Third-Party Advertising SDKs &amp; Telemetry Audit
                    </h2>
                    <p>
                      This website loads zero third-party advertising SDKs, behavioural profiling
                      scripts, or cross-site tracking pixels. Likewise, open-source software
                      published by Liberu Software contains zero proprietary tracking beacons or
                      covert telemetry. All source repositories remain publicly auditable at{' '}
                      <a
                        href={ORGANIZATION.githubOrgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[oklch(0.45_0.165_264)] hover:underline"
                      >
                        <span>github.com/liberusoftware</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      .
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      4. Data Export, Correction &amp; Erasure (UK GDPR)
                    </h2>
                    <p>
                      Under the UK General Data Protection Regulation and Data Protection Act 2018,
                      you retain full rights to inspect, export, rectify, or permanently delete any
                      enquiry records held by us. To exercise these rights—or submit a subject
                      access or deletion request—email{' '}
                      <a
                        href={`mailto:${ORGANIZATION.supportEmail}`}
                        className="font-medium text-[oklch(0.45_0.165_264)] hover:underline"
                      >
                        {ORGANIZATION.supportEmail}
                      </a>{' '}
                      or write to {ORGANIZATION.legalEntity}, {ORGANIZATION.headquarters}.
                    </p>
                  </section>
                </>
              )}

              {mode === 'cookies' && (
                <>
                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      1. How Liberu Software Uses Cookies &amp; Local Storage
                    </h2>
                    <p>
                      We operate a minimal, privacy-first web architecture. Unlike commercial
                      analytics portals, Liberu Software does not load third-party advertising
                      networks, cross-site tracking pixels, or behavioural profiling scripts.
                    </p>
                  </section>

                  <section className="space-y-4">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      2. Categories of Cookies &amp; Browser Storage
                    </h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-[12px] border border-[#101923]/12 bg-[#F5F4EF] p-5">
                        <p className="font-mono text-[11px] font-medium text-emerald-700">
                          Necessary · Always Enabled
                        </p>
                        <h3 className="mt-1.5 text-base font-bold text-[#101923]">
                          Essential &amp; Consent Storage
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#283746]">
                          Stores your cookie consent choice (
                          <span className="font-mono">liberu_cookie_consent_v1</span>) and supports
                          reliable delivery of contact form submissions and client navigation.
                        </p>
                      </div>

                      <div className="rounded-[12px] border border-[#101923]/12 bg-[#F5F4EF] p-5">
                        <p className="font-mono text-[11px] font-medium text-[oklch(0.45_0.165_264)]">
                          Functional · Optional
                        </p>
                        <h3 className="mt-1.5 text-base font-bold text-[#101923]">
                          Shortlist &amp; Directory Preferences
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#283746]">
                          Retains your local product shortlist (
                          <span className="font-mono">liberu_saved_products_v1</span>) and directory
                          layout preferences exclusively on your device without transmitting
                          personal identifiers.
                        </p>
                      </div>

                      <div className="rounded-[12px] border border-[#101923]/12 bg-[#F5F4EF] p-5">
                        <p className="font-mono text-[11px] font-medium text-[#283746]">
                          Analytics · Consent Required
                        </p>
                        <h3 className="mt-1.5 text-base font-bold text-[#101923]">
                          Aggregate Documentation Diagnostics
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#283746]">
                          Disabled by default and never loaded before consent. Reserved strictly for
                          optional, privacy-respecting usage diagnostics.
                        </p>
                      </div>

                      <div className="rounded-[12px] border border-[#101923]/12 bg-[#F5F4EF] p-5">
                        <p className="font-mono text-[11px] font-medium text-[#283746]">
                          Marketing · Disabled by Default
                        </p>
                        <h3 className="mt-1.5 text-base font-bold text-[#101923]">
                          Third-Party Advertising &amp; Pixels
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#283746]">
                          Liberu Software does not currently deploy advertising networks or
                          cross-site marketing pixels. Non-essential scripts are never loaded before
                          consent.
                        </p>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-[12px] border border-[#101923]/12 bg-[#101923] p-6 text-[#F5F4EF]">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <h2 className="text-base font-bold text-white">
                          Manage Your Cookie Preferences
                        </h2>
                        <p className="mt-1 text-xs text-[#AAB5C2]">
                          Current status:{' '}
                          <span className="font-semibold text-white">
                            {consent
                              ? [
                                  'Necessary',
                                  consent.functional ? 'Functional' : null,
                                  consent.analytics ? 'Analytics' : null,
                                  consent.marketing ? 'Marketing' : null,
                                ]
                                  .filter(Boolean)
                                  .join(' · ')
                              : 'Default (Necessary Only — Consent Not Yet Saved)'}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={openSettings}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] bg-[#F5F4EF] px-4 py-2 text-xs font-semibold text-[#101923] transition-colors hover:bg-[#91A8FF]"
                      >
                        <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Cookie Settings</span>
                      </button>
                    </div>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      3. External GitHub &amp; Third-Party Links
                    </h2>
                    <p>
                      Following repository or documentation links to{' '}
                      <span className="font-mono text-sm text-[#101923]">github.com</span> or social
                      channels navigates outside this domain, where those respective platforms&apos;
                      cookie and privacy policies apply.
                    </p>
                  </section>
                </>
              )}

              {mode === 'terms' && (
                <>
                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      1. Non-Profit Initiative &amp; Relationship to Liberu Group
                    </h2>
                    <p>
                      These Terms &amp; Conditions govern your use of the Liberu Software website
                      and technical directory. Liberu Software is an open-source software initiative
                      operating within{' '}
                      <strong className="font-semibold text-[#101923]">
                        {ORGANIZATION.legalEntity}
                      </strong>{' '}
                      ({ORGANIZATION.registration}).
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      2. Open-Source Intellectual Property &amp; Licensing
                    </h2>
                    <p>
                      Public source repositories published under{' '}
                      <a
                        href={ORGANIZATION.githubOrgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[oklch(0.45_0.165_264)] hover:underline"
                      >
                        <span>github.com/liberusoftware</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>{' '}
                      are distributed under open-source licenses (principally the MIT License unless
                      a repository&apos;s <span className="font-mono">LICENSE</span> file specifies
                      otherwise). You are free to inspect, fork, deploy, and contribute in
                      compliance with each repository&apos;s license terms.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      3. Commercial Engagements &amp; SLAs
                    </h2>
                    <p>
                      Commercial support retainers, bespoke software engineering, and managed cloud
                      hosting are delivered by Liberu Group Ltd&apos;s commercial operating
                      divisions—
                      <strong className="font-semibold text-[#101923]">Liberu Services</strong> and{' '}
                      <strong className="font-semibold text-[#101923]">Liberu Hosting</strong>
                      —under separate written agreements.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      4. Disclaimer of Warranty &amp; Governing Law
                    </h2>
                    <p>
                      Unless expressly covered by a written commercial SLA with{' '}
                      {ORGANIZATION.legalEntity}, open-source repositories and documentation are
                      provided &quot;as is&quot;, without warranty of any kind. These terms are
                      governed by the laws of England and Wales.
                    </p>
                  </section>
                </>
              )}

              {mode === 'refund' && (
                <>
                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      1. Free Open-Source Software Catalogue
                    </h2>
                    <p>
                      All 16 core Liberu Software products and standalone public libraries published
                      under <span className="font-mono text-sm">github.com/liberusoftware</span> are
                      provided free of charge under open-source licenses (principally the MIT
                      License). Liberu Software does not charge licence fees or process online
                      checkout payments on this directory website.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      2. Commercial Hosting &amp; Engineering Services
                    </h2>
                    <p>
                      Where organisations commission paid managed infrastructure via{' '}
                      <strong className="font-semibold text-[#101923]">Liberu Hosting</strong> or
                      custom engineering, integration, or support retainers via{' '}
                      <strong className="font-semibold text-[#101923]">Liberu Services</strong>{' '}
                      (operating divisions of {ORGANIZATION.legalEntity}), billing schedules,
                      milestone acceptance criteria, cancellation notice periods, and refund terms are
                      established transparently in the written Statement of Work or Service
                      Agreement executed prior to engagement.
                    </p>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-lg font-bold tracking-tight text-[#101923]">
                      3. Statutory Rights &amp; Billing Enquiries
                    </h2>
                    <p>
                      Nothing in this policy affects applicable statutory rights under the laws of
                      England and Wales. For invoice, cancellation, or billing queries concerning an
                      active Liberu Group Ltd commercial contract, contact{' '}
                      <a
                        href={`mailto:${ORGANIZATION.salesEmail}`}
                        className="font-medium text-[oklch(0.45_0.165_264)] hover:underline"
                      >
                        {ORGANIZATION.salesEmail}
                      </a>{' '}
                      or{' '}
                      <a
                        href={`mailto:${ORGANIZATION.supportEmail}`}
                        className="font-medium text-[oklch(0.45_0.165_264)] hover:underline"
                      >
                        {ORGANIZATION.supportEmail}
                      </a>
                      .
                    </p>
                  </section>
                </>
              )}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#101923]/12 pt-6">
              <LearnMoreLink to="/contact" className="text-[oklch(0.45_0.165_264)]">
                Questions? Contact Liberu Group Ltd
              </LearnMoreLink>
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#283746]">
                <Link to="/privacy-policy" className="hover:text-[#101923]">
                  Privacy
                </Link>
                <span aria-hidden="true">·</span>
                <Link to="/cookies" className="hover:text-[#101923]">
                  Cookies
                </Link>
                <span aria-hidden="true">·</span>
                <Link to="/terms" className="hover:text-[#101923]">
                  Terms
                </Link>
                <span aria-hidden="true">·</span>
                <Link to="/refund-policy" className="hover:text-[#101923]">
                  Refunds
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
