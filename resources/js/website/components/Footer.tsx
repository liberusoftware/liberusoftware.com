import React from 'react';
import {
  ArrowRight,
  Command,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ORGANIZATION } from '../data/organization';
import { Link } from '../lib/router';
import { BrandLogo } from './BrandLogo';
import { openCommandMenu } from './CommandMenu';
import { useCookieConsent } from './CookieConsent';
import { CopyActionButton } from './Interactions';
import { OFFICIAL_SOCIAL_LINKS, WhatsAppIcon } from './SocialIcons';
import { useToast } from './ToastContext';

const FEATURED_FOOTER_SLUGS = [
  'accounting',
  'crm',
  'ecommerce',
  'billing',
  'cms',
  'genealogy',
  'boilerplate',
  'control-panel',
];

export function Footer() {
  const { copyText } = useToast();
  const { openSettings } = useCookieConsent();
  const featuredProducts = FEATURED_FOOTER_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.routeSlug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <footer className="relative border-t border-[rgba(170,181,194,0.18)] bg-[#0c131b] text-[#AAB5C2]">
      {/* Group Structure & Direct UK Channels Strip */}
      <div className="border-b border-[rgba(170,181,194,0.14)] bg-[#101923]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-medium text-[#91A8FF]">
                Liberu Group Structure · Swindon, United Kingdom
              </p>
              <p className="text-sm leading-relaxed text-[#AAB5C2]">
                {ORGANIZATION.legalEntity} ({ORGANIZATION.headquarters}) coordinates group strategy, technical governance, and shared infrastructure across Liberu Software, Liberu Hosting, and Liberu Services.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={ORGANIZATION.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Direct WhatsApp channel with Liberu Software (${ORGANIZATION.whatsappDisplay})`}
                className="hover-btn group inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#91A8FF]/35 bg-[#91A8FF]/10 px-4 py-2 text-xs font-semibold text-[#F5F4EF] hover:border-[#91A8FF] hover:bg-[#91A8FF]/20"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#91A8FF] transition-transform duration-150 group-hover:scale-110" />
                <span className="font-mono tabular-nums">WhatsApp {ORGANIZATION.whatsappDisplay}</span>
              </a>

              <div className="hover-btn inline-flex min-h-[42px] items-center overflow-hidden rounded-[10px] border border-[rgba(170,181,194,0.2)] bg-[#14202d] hover:border-[#91A8FF]/45">
                <a
                  href={`tel:${ORGANIZATION.rawPhone}`}
                  aria-label="Direct telephone call to Liberu Group Swindon headquarters"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#F5F4EF] transition-colors hover:text-[#91A8FF]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#91A8FF]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{ORGANIZATION.phone}</span>
                </a>
                <CopyActionButton
                  onCopy={() => copyText(ORGANIZATION.phone, 'corporate phone number')}
                  idleLabel=""
                  copiedLabel=""
                  icon={<Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  className="flex h-full items-center border-l border-[rgba(170,181,194,0.16)] px-3 text-[#AAB5C2] transition-colors hover:text-white"
                />
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ORGANIZATION.groupDivisions.map((div) => (
              <a
                key={div.domain}
                href={div.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-lift group rounded-[10px] border border-[rgba(170,181,194,0.16)] bg-[#0c131b] px-4 py-3.5 hover:border-[#91A8FF]/50 hover:bg-[#111b27]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white transition-colors group-hover:text-[#91A8FF]">
                    {div.name}
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-[#AAB5C2]/60 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#91A8FF]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#AAB5C2]">{div.domain}</p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Institutional 4-Column Footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Registered Office */}
          <div className="space-y-4 lg:col-span-4">
            <Link to="/" className="group inline-flex items-center gap-3">
              <BrandLogo
                size="md"
                className="transition-transform duration-200 group-hover:scale-[1.04] group-hover:ring-[#91A8FF]/70"
              />
              <span className="text-base font-bold tracking-tight text-white transition-colors group-hover:text-[#91A8FF]">
                Liberu Software
              </span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-[#AAB5C2]">
              {ORGANIZATION.organizationalStatus} within {ORGANIZATION.legalEntity}. Open-source ERP, commerce, community, and modular developer platforms across 10 technology tracks.
            </p>

            <div className="space-y-2.5 border-t border-[rgba(170,181,194,0.14)] pt-4 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5 text-[#AAB5C2]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#91A8FF]" aria-hidden="true" />
                  <span>{ORGANIZATION.headquarters}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(ORGANIZATION.headquarters, 'office address')}
                  title="Copy Office Address"
                  aria-label="Copy Office Address"
                  className="hit-slop shrink-0 rounded p-1 text-[#AAB5C2] transition-colors hover:text-white"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={openCommandMenu}
                className="hover-btn inline-flex items-center gap-2 rounded-[8px] border border-[rgba(170,181,194,0.18)] bg-[#101923] px-3 py-1.5 font-mono text-[11px] text-[#AAB5C2] hover:border-[#91A8FF]/50 hover:text-white"
              >
                <Command className="h-3 w-3 text-[#91A8FF]" aria-hidden="true" />
                <span>Quick Directory Search</span>
                <kbd className="ml-1 rounded border border-[rgba(170,181,194,0.22)] px-1 text-[10px]">
                  ⌘K
                </kbd>
              </button>
            </div>
          </div>

          {/* Column 2: Software Products */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-mono text-xs font-medium text-[#91A8FF]">Software Products</h3>
            <ul className="space-y-2.5 text-xs">
              {featuredProducts.map((product) => (
                <li key={product.routeSlug}>
                  <Link
                    to={`/products/${product.routeSlug}`}
                    className="inline-block text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-white"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/products"
                  className="group inline-flex items-center gap-1 font-semibold text-[#91A8FF] transition-colors hover:text-white"
                >
                  <span>All 16 Products</span>
                  <ArrowRight
                    className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Documentation & Governance */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-mono text-xs font-medium text-[#91A8FF]">
              Documentation &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/documentation" className="inline-block text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-white">
                  Central Documentation Hub
                </Link>
              </li>
              <li>
                <a
                  href={ORGANIZATION.documentationRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-white"
                >
                  <span>GitHub Docs Repository</span>
                  <ExternalLink className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link to="/about" className="inline-block text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-white">
                  About Liberu Software
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-white">
                  Engineering Enquiry Desk
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="inline-block text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-[#91A8FF]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="inline-block text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-[#91A8FF]">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="inline-block text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-[#91A8FF]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="inline-block text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-[#91A8FF]">
                  Refund &amp; Commercial Policy
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openSettings}
                  className="inline-block text-left text-[#AAB5C2] transition-all duration-150 hover:translate-x-1 hover:text-[#91A8FF]"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Emails & Official Social Media (Single Canonical Section) */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-mono text-xs font-medium text-[#91A8FF]">Official Channels</h3>
            <div className="space-y-2 text-xs">
              {[
                { label: 'Sales', email: ORGANIZATION.salesEmail },
                { label: 'Support', email: ORGANIZATION.supportEmail },
                { label: 'Group', email: ORGANIZATION.generalEmail },
              ].map((entry) => (
                <div
                  key={entry.email}
                  className="flex items-center justify-between gap-2 rounded-[8px] px-1.5 py-1 transition-colors hover:bg-[#101923]"
                >
                  <a
                    href={`mailto:${entry.email}`}
                    className="flex min-w-0 items-center gap-2 text-[#F5F4EF]/90 hover:text-[#91A8FF]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#91A8FF]" aria-hidden="true" />
                    <span className="truncate">
                      {entry.label}: {entry.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(entry.email, `${entry.label} email`)}
                    aria-label={`Copy ${entry.label} email`}
                    className="hit-slop shrink-0 rounded p-1 text-[#AAB5C2] hover:text-white"
                  >
                    <Copy className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-[rgba(170,181,194,0.14)] pt-4">
              <p className="mb-3 font-mono text-[11px] text-[#AAB5C2]">Official Social Channels</p>
              <div className="flex flex-wrap items-center gap-2.5">
                {OFFICIAL_SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.ariaLabel}
                      title={item.name}
                      className="hover-lift group flex h-10 w-10 items-center justify-center rounded-[10px] border border-[rgba(170,181,194,0.18)] bg-[#101923] text-[#AAB5C2] hover:border-[#91A8FF]/60 hover:bg-[#14202d] hover:text-[#91A8FF]"
                    >
                      <Icon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-110" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Copyright Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[rgba(170,181,194,0.14)] pt-7 text-xs text-[#AAB5C2] md:flex-row">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {ORGANIZATION.legalEntity}. {ORGANIZATION.registration}. Open-source initiative dedicated to software independence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/privacy-policy" className="hover-link-underline transition-colors hover:text-white">
              Privacy
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/cookies" className="hover-link-underline transition-colors hover:text-white">
              Cookies
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms" className="hover-link-underline transition-colors hover:text-white">
              Terms
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/refund-policy" className="hover-link-underline transition-colors hover:text-white">
              Refund Policy
            </Link>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={openSettings}
              className="hover-link-underline transition-colors hover:text-[#91A8FF]"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
