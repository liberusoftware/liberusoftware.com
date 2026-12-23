import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  Code2,
  Copy,
  ExternalLink,
  GitBranch,
  Layers,
  Server,
  Smartphone,
  Star,
} from 'lucide-react';
import { PRODUCTS, TECH_MAP } from '../data/catalog';
import { Link } from '../lib/router';
import { useProductDetail, useProductShortlist } from '../lib/useCatalogFetch';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  CopyActionButton,
  EDITORIAL_EASE,
  LearnMoreLink,
  NumberPopIn,
  ShortlistButton,
} from '../components/Interactions';
import { Reveal, TextReveal } from '../components/Reveal';
import { ProductDetailSkeleton } from '../components/Skeletons';
import { TechStackIcon } from '../components/TechIcons';
import { useToast } from '../components/ToastContext';
import type { ImplementationTier, ProductImplementation } from '../types/catalog';

interface ProductDetailPageProps {
  slug: string;
}

const TIER_META: Array<{
  tier: ImplementationTier;
  index: string;
  heading: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    tier: 'fullstack',
    index: '01',
    heading: 'Primary Full-Stack Application',
    subtitle:
      'Turnkey Laravel 13 + Filament 5 + Livewire 4 host combining domain logic, administrative UI, and database migrations in one repository.',
    icon: Server,
  },
  {
    tier: 'api',
    index: '02',
    heading: 'Headless API Backend',
    subtitle:
      'Pure HTTP/JSON Laravel Sanctum backend without Filament/Livewire UI dependencies—built for decoupled SPAs, mobile apps, and system integrations.',
    icon: Code2,
  },
  {
    tier: 'presentation',
    index: '03',
    heading: 'Web, Mobile & Desktop Presentation Skeletons',
    subtitle:
      'Eight cross-platform client scaffolds representing alternative frontend targets for this same product.',
    icon: Smartphone,
  },
];

function ImplementationRow({ impl }: { impl: ProductImplementation }) {
  const tech = TECH_MAP[impl.techId];
  const { copyText } = useToast();

  return (
    <div className="hover-lift rounded-[12px] border border-[#101923]/12 bg-white p-5 hover:border-[#101923]/32 sm:p-6">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#101923]/12 bg-[#F5F4EF] text-[oklch(0.45_0.165_264)]">
              <TechStackIcon techId={impl.techId} className="h-4 w-4" />
            </span>
            <h4 className="text-base font-bold tracking-tight text-[#101923]">{tech.name}</h4>
            <span className="font-mono text-xs text-[oklch(0.45_0.165_264)]">{tech.stack}</span>
          </div>

          <p className="mt-1 font-mono text-xs text-[#283746]/80">{impl.repoName}</p>
          <p className="prose-measure mt-2.5 text-sm leading-relaxed text-[#283746]">
            {impl.summary}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span
              className={`font-mono font-medium ${
                impl.status === 'active'
                  ? 'text-emerald-700'
                  : impl.status === 'unpublished-404'
                  ? 'text-rose-700'
                  : 'text-[#283746]'
              }`}
            >
              Status: {impl.statusLabel}
            </span>

            <a
              href={impl.docUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 font-medium text-[#101923] transition-colors hover:text-[oklch(0.45_0.165_264)]"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Implementation Docs</span>
              <ExternalLink
                className="h-3 w-3 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {impl.secondaryDocUrl && (
              <a
                href={impl.secondaryDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-medium text-[#283746] transition-colors hover:text-[oklch(0.45_0.165_264)]"
              >
                <span>{impl.secondaryDocLabel || 'Guide'}</span>
                <ExternalLink
                  className="h-3 w-3 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}

            {impl.wayfinderUrl && (
              <a
                href={impl.wayfinderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 font-medium text-[#283746] transition-colors hover:text-[#101923]"
              >
                <span>Wayfinder Checklist</span>
                <ExternalLink
                  className="h-3 w-3 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
          {impl.isAvailable ? (
            <>
              <a
                href={impl.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-btn group/btn inline-flex min-h-[40px] items-center gap-2 rounded-[10px] bg-[#101923] px-4 py-2 text-xs font-semibold text-[#F5F4EF] hover:bg-[#283746] whitespace-nowrap"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#91A8FF]" aria-hidden="true" />
                <span>GitHub Repository</span>
                <ExternalLink
                  className="h-3 w-3 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <CopyActionButton
                onCopy={() => copyText(impl.cloneCommand, `${impl.repoName} clone command`)}
                idleLabel="Copy git clone"
                copiedLabel="Command copied"
                icon={<Copy className="h-3 w-3" aria-hidden="true" />}
                className="hover-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-[10px] border border-[#101923]/16 bg-[#F5F4EF] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#101923] hover:border-[#101923]/40 whitespace-nowrap"
              />
            </>
          ) : (
            <div className="inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-rose-600/30 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Repository Not Published (HTTP 404)</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const { product, loading, notFound, error, retry } = useProductDetail(slug);
  const { isSaved, toggleSaved } = useProductShortlist();
  const { showToast } = useToast();

  const [tierFilter, setTierFilter] = useState<'all' | ImplementationTier>('all');

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (p) => p.category === product.category && p.routeSlug !== product.routeSlug
    ).slice(0, 3);
  }, [product]);

  const visibleTiers = TIER_META.filter(
    (meta) => tierFilter === 'all' || meta.tier === tierFilter
  );

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (error) {
    return (
      <div className="py-24">
        <div className="mx-auto max-w-xl px-4">
          <div className="rounded-[14px] border border-rose-500/35 bg-[#14202d] p-8 text-center">
            <p className="font-mono text-xs text-rose-400">Fetch Error</p>
            <h1 className="optical-heading mt-2 text-2xl font-bold text-white">
              Unable to Load Product Details
            </h1>
            <p className="mt-2 text-sm text-[#AAB5C2]">{error}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={retry}
                className="min-h-[42px] rounded-[10px] bg-[#F5F4EF] px-5 py-2 text-xs font-semibold text-[#101923] transition-colors hover:bg-[#91A8FF]"
              >
                Retry Request
              </button>
              <Link
                to="/products"
                className="inline-flex min-h-[42px] items-center rounded-[10px] border border-[rgba(170,181,194,0.22)] px-5 py-2 text-xs font-semibold text-[#F5F4EF] transition-colors hover:border-[#91A8FF] hover:text-[#91A8FF]"
              >
                Back to Catalogue
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="py-24">
        <div className="mx-auto max-w-xl px-4 text-center">
          <p className="font-mono text-xs text-[#91A8FF]">HTTP 404</p>
          <h1 className="optical-heading mt-3 text-3xl font-bold text-white">Product Not Found</h1>
          <p className="mt-3 text-sm text-[#AAB5C2]">
            No verified product matched{' '}
            <span className="font-mono text-[#F5F4EF]">/products/{slug}</span>.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#F5F4EF] px-5 py-2.5 text-sm font-semibold text-[#101923] transition-colors hover:bg-[#91A8FF]"
            >
              <span>Browse All 16 Products</span>
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[rgba(170,181,194,0.22)] px-5 py-2.5 text-sm font-semibold text-[#F5F4EF] transition-colors hover:border-[#91A8FF] hover:text-[#91A8FF]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Homepage</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const saved = isSaved(product.routeSlug);

  const handleToggleShortlist = () => {
    const added = toggleSaved(product.routeSlug);
    showToast(
      added ? `Saved ${product.name} to your shortlist` : `Removed ${product.name} from shortlist`,
      {
        label: 'Undo',
        onClick: () => toggleSaved(product.routeSlug),
      }
    );
  };

  return (
    <div className="bg-transparent">
      {/* Midnight Ink Editorial Product Header & Core Capabilities */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Products', to: '/products' },
              {
                label: product.category,
                to: `/products?category=${encodeURIComponent(product.category)}`,
              },
              { label: product.name },
            ]}
            rightSlot={
              <Link
                to="/products"
                className="group inline-flex items-center gap-1.5 font-mono text-xs text-[#91A8FF] transition-colors hover:text-white"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <span>Back to Catalogue</span>
              </Link>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                  <span className="text-[#91A8FF]">{product.category}</span>
                  <span className="text-[#AAB5C2]/40">·</span>
                  <span className="text-[#F5F4EF]/85">{product.maturity}</span>
                  <span className="text-[#AAB5C2]/40">·</span>
                  <span className="text-[#AAB5C2]">{product.license} License</span>
                  {product.filamentStars !== null && (
                    <>
                      <span className="text-[#AAB5C2]/40">·</span>
                      <span className="inline-flex items-center gap-1 text-[#F5F4EF] tabular-nums">
                        <Star className="h-3.5 w-3.5 text-[#91A8FF]" aria-hidden="true" />
                        <NumberPopIn value={product.filamentStars} immediate /> stars (Filament host)
                      </span>
                    </>
                  )}
                </div>

                <ShortlistButton
                  saved={saved}
                  onToggle={handleToggleShortlist}
                  productName={product.name}
                  showLabel
                />
              </div>

              <TextReveal
                as="h1"
                className="optical-title mt-4 text-3xl font-bold text-white sm:text-5xl"
              >
                {product.name}
              </TextReveal>
              <p className="mt-4 text-lg font-medium leading-snug text-[#91A8FF]">
                {product.tagline}
              </p>
              <p className="prose-measure mt-5 text-base leading-relaxed text-[#AAB5C2]">
                {product.summary}
              </p>

              {/* Purpose & Problem Solved */}
              <Reveal delay={0.08}>
                <div className="mt-9 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6">
                  <p className="font-mono text-xs text-[#91A8FF]">Purpose &amp; Domain Scope</p>
                  <p className="prose-measure mt-2.5 text-sm leading-relaxed text-[#F5F4EF]/90">
                    {product.problemSolved}
                  </p>
                  <p className="mt-4 border-t border-[rgba(170,181,194,0.14)] pt-3.5 font-mono text-xs text-[#AAB5C2]">
                    Open-source alternative to:{' '}
                    <span className="text-white">{product.replaces}</span>
                  </p>
                </div>
              </Reveal>

              {/* Verified Features & Capabilities */}
              <Reveal delay={0.12}>
                <div className="mt-10">
                  <p className="font-mono text-xs text-[#91A8FF]">Capability Inventory</p>
                  <h2 className="optical-heading mt-1.5 text-2xl font-bold text-white">
                    Verified Features &amp; Capabilities
                  </h2>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {product.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 rounded-[10px] border border-[rgba(170,181,194,0.16)] bg-[#14202d]/80 p-4 text-sm leading-relaxed text-[#F5F4EF]/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#91A8FF]/35 hover:bg-[#172433]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#91A8FF]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Right Sidebar: Main Documentation & Quick Actions */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6">
                <div className="flex items-center gap-2 font-mono text-xs text-[#91A8FF]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Main Product Documentation</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#AAB5C2]">
                  Central documentation entry points for{' '}
                  <span className="font-semibold text-white">{product.name}</span> in{' '}
                  <span className="font-mono text-xs text-[#F5F4EF]">
                    liberusoftware/documentation
                  </span>
                  .
                </p>

                <div className="mt-5 space-y-2.5 text-sm">
                  <a
                    href={product.documentation.mainIndexUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-btn group flex min-h-[44px] items-center justify-between rounded-[10px] bg-[#F5F4EF] px-4 py-2.5 font-semibold text-[#101923] hover:bg-[#91A8FF]"
                  >
                    <span>Main Documentation Index</span>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={product.documentation.scopeDocUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-btn group flex min-h-[42px] items-center justify-between rounded-[10px] border border-[rgba(170,181,194,0.18)] bg-[#101923] px-4 py-2.5 text-[#F5F4EF] hover:border-[#91A8FF]/55 hover:text-[#91A8FF]"
                  >
                    <span className="truncate">{product.documentation.scopeDocLabel}</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  {product.documentation.extraArchitectureUrl && (
                    <a
                      href={product.documentation.extraArchitectureUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn group flex min-h-[42px] items-center justify-between rounded-[10px] border border-[rgba(170,181,194,0.18)] bg-[#101923] px-4 py-2.5 text-[#F5F4EF] hover:border-[#91A8FF]/55 hover:text-[#91A8FF]"
                    >
                      <span className="truncate">
                        {product.documentation.extraArchitectureLabel}
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}

                  {product.documentation.userGuideUrl ? (
                    <a
                      href={product.documentation.userGuideUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn group flex min-h-[42px] items-center justify-between rounded-[10px] border border-[#91A8FF]/35 bg-[#91A8FF]/10 px-4 py-2.5 font-medium text-[#91A8FF] hover:bg-[#91A8FF]/20 hover:text-white"
                    >
                      <span>End-User Manual &amp; Guide</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <div className="rounded-[10px] border border-[rgba(170,181,194,0.14)] bg-[#101923]/60 px-4 py-2.5 text-xs text-[#AAB5C2]">
                      End-user guide is not yet published for this under-development product.
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-[rgba(170,181,194,0.16)] pt-4">
                  <p className="font-mono text-[11px] text-[#AAB5C2]">Module Reference Pages</p>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <a
                      href={product.documentation.coreModuleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn rounded-lg border border-[rgba(170,181,194,0.16)] bg-[#101923] px-3 py-2 text-[#F5F4EF]/85 hover:border-[#91A8FF]/50 hover:text-[#91A8FF]"
                    >
                      Core Module
                    </a>
                    <a
                      href={product.documentation.featuresDocUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn rounded-lg border border-[rgba(170,181,194,0.16)] bg-[#101923] px-3 py-2 text-[#F5F4EF]/85 hover:border-[#91A8FF]/50 hover:text-[#91A8FF]"
                    >
                      Feature Matrix
                    </a>
                    <a
                      href={product.documentation.apiDocUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn rounded-lg border border-[rgba(170,181,194,0.16)] bg-[#101923] px-3 py-2 text-[#F5F4EF]/85 hover:border-[#91A8FF]/50 hover:text-[#91A8FF]"
                    >
                      API Reference
                    </a>
                    <a
                      href={product.documentation.filamentDocUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn rounded-lg border border-[rgba(170,181,194,0.16)] bg-[#101923] px-3 py-2 text-[#F5F4EF]/85 hover:border-[#91A8FF]/50 hover:text-[#91A8FF]"
                    >
                      Filament Admin
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#101923] p-6">
                <h3 className="text-sm font-bold text-white">Commission or Deploy {product.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#AAB5C2]">
                  Need commercial support, custom module engineering, or managed hosting via Liberu Group Ltd?
                </p>
                <Link
                  to="/contact"
                  className="hover-btn mt-4 inline-flex min-h-[42px] w-full items-center justify-center rounded-[10px] border border-[rgba(170,181,194,0.24)] px-4 py-2 text-xs font-semibold text-[#F5F4EF] hover:border-[#91A8FF] hover:text-[#91A8FF]"
                >
                  Contact Engineering Desk
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Porcelain Contrast Band: 10-Implementation Directory */}
      <section className="border-y border-[#101923]/12 bg-[#F5F4EF] py-16 text-[#101923] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 font-mono text-xs text-[oklch(0.45_0.165_264)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Technology Implementation Directory</span>
              </div>
              <h2 className="optical-heading mt-2 text-2xl font-bold text-[#101923] sm:text-3xl">
                10 Implementations of {product.name}
              </h2>
              <p className="prose-measure mt-2.5 text-sm leading-relaxed text-[#283746]">
                All repositories listed below belong to{' '}
                <span className="font-semibold text-[#101923]">{product.name}</span>. They represent
                different backend hosts and web, mobile, or desktop frontend implementations of the
                same software product—not separate products.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter implementation tiers"
              className="inline-flex flex-wrap gap-1 rounded-[12px] border border-[#101923]/14 bg-white p-1"
            >
              {(
                [
                  { id: 'all', label: 'All Tiers (10)' },
                  { id: 'fullstack', label: 'Full-Stack (1)' },
                  { id: 'api', label: 'Headless API (1)' },
                  { id: 'presentation', label: 'Clients (8)' },
                ] as const
              ).map((tab) => {
                const active = tierFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTierFilter(tab.id)}
                    className={`relative min-h-[36px] rounded-[9px] px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active ? 'text-[#F5F4EF]' : 'text-[#283746] hover:text-[#101923]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="detail-tier-tab"
                        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-[9px] bg-[#101923]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 space-y-12">
            {visibleTiers.map((meta) => {
              const Icon = meta.icon;
              const items = product.implementations.filter(
                (impl) => TECH_MAP[impl.techId].tier === meta.tier
              );

              return (
                <div key={meta.tier}>
                  <div className="mb-5 flex items-start gap-3.5 border-b border-[#101923]/12 pb-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#101923]/12 bg-white text-[#101923]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[oklch(0.45_0.165_264)] tabular-nums">
                          {meta.index}.
                        </span>
                        <h3 className="text-lg font-bold tracking-tight text-[#101923]">
                          {meta.heading}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm text-[#283746]">{meta.subtitle}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {items.map((impl) => (
                      <ImplementationRow key={impl.techId} impl={impl} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Products on Midnight Ink */}
      {relatedProducts.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#91A8FF]">Adjacent Domain Suites</p>
                <h2 className="optical-heading mt-1.5 text-2xl font-bold text-white">
                  More in {product.category}
                </h2>
              </div>
              <LearnMoreLink to="/products" className="text-[#91A8FF] hover:text-white">
                Browse all 16 products
              </LearnMoreLink>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.routeSlug}
                  to={`/products/${rel.routeSlug}`}
                  className="hover-lift group flex flex-col justify-between rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6 hover:border-[#91A8FF]/50 hover:bg-[#172433]"
                >
                  <div>
                    <p className="font-mono text-xs text-[#91A8FF]">{rel.category}</p>
                    <h3 className="mt-2.5 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#91A8FF]">
                      {rel.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#AAB5C2]">{rel.tagline}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F4EF] transition-all duration-150 group-hover:translate-x-1 group-hover:text-[#91A8FF]">
                    Inspect 10 implementations →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
