import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Bookmark,
  Command,
  ExternalLink,
  FolderGit2,
  Github,
} from 'lucide-react';
import { ArchitectureBlueprint } from '../components/ArchitectureBlueprint';
import { openCommandMenu } from '../components/CommandMenu';
import { ContactSection } from '../components/ContactSection';
import {
  DissolveSearchInput,
  DivisionAvatarGroup,
  GooeyPlusReveal,
  LearnMoreLink,
  NumberPopIn,
  TierCardStack,
} from '../components/Interactions';
import { ProductCard } from '../components/ProductCard';
import { Reveal, TextReveal } from '../components/Reveal';
import { ProductListSkeleton } from '../components/Skeletons';
import { SystemsStackSection } from '../components/SystemsStackSection';
import { TechStackIcon } from '../components/TechIcons';
import { EcosystemMarquee, TechnologyMarquee } from '../components/TechnologyMarquee';
import {
  DOCUMENTATION_GUIDES,
  ECOSYSTEM_STATS,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  STANDALONE_PACKAGES,
  TECHNOLOGIES,
} from '../data/catalog';
import { ORGANIZATION } from '../data/organization';
import { Link, useDocumentMeta } from '../lib/router';
import { useProductShortlist, useProductsList } from '../lib/useCatalogFetch';
import type { ProductCategory } from '../types/catalog';

const ECOSYSTEM_FAQS = [
  {
    q: 'Are all 16 Liberu Software products genuinely open source?',
    sub: 'Licensing & Code Availability',
    a: 'Yes. Every published repository under github.com/liberusoftware is distributed under permissive open-source licensing (principally the MIT License). There are no proprietary core paywalls, telemetry beacons, or per-seat subscription fees.',
  },
  {
    q: 'Why does each product have up to 10 separate repositories?',
    sub: 'Multi-Stack Implementation Model',
    a: 'Rather than forcing every engineering team into one frontend framework, each product pairs a turnkey PHP 8.5 / Laravel 13 + Filament 5 full-stack host and a headless Sanctum Laravel API with 8 decoupled presentation skeletons (Inertia React/Vue, Next.js, Nuxt, React Native, Flutter, and Dart Mobile/Desktop).',
  },
  {
    q: 'How are maturity levels labelled across the directory?',
    sub: 'Transparent Engineering Status',
    a: 'We distinguish Production Active suites (such as Accounting ERP, CRM, E-Commerce, Billing, CMS, and Genealogy) from 40-module Foundation Hosts (Enterprise SAP), Under Development skeletons (Music DAW), and Architecture & Clients entries where backend hosts are referenced in docs but not yet published.',
  },
  {
    q: 'Can organisations commission managed hosting or custom modules?',
    sub: 'Commercial Support via Liberu Group Ltd',
    a: 'Yes. While Liberu Software operates as a non-profit open-source initiative, commercial deployment retainers, bespoke engineering, and managed infrastructure are delivered by sister divisions Liberu Services and Liberu Hosting under separate written agreements.',
  },
];

const CORE_CAPABILITIES = [
  {
    num: '01.',
    title: 'Full-Stack Web Applications',
    stack: 'PHP 8.5 · Laravel 13 · Filament 5 · Livewire 4',
    summary:
      'Turnkey administrative platforms and modular web suites pairing domain Eloquent models with responsive Filament panels and Inertia React/Vue frontends.',
    to: '/products?tech=laravel-filament',
    action: 'Inspect full-stack hosts',
  },
  {
    num: '02.',
    title: 'ERP, Finance & CRM Suites',
    stack: 'Accounting · Billing · CRM · E-Commerce · Enterprise SAP',
    summary:
      'Self-hosted double-entry accounting, subscription invoicing, sales pipelines, commerce catalogues, and 40-module ERP foundations built without SaaS lock-in.',
    to: '/products?category=Finance%20%26%20ERP',
    action: 'Explore finance & ERP',
  },
  {
    num: '03.',
    title: 'Headless APIs & Integrations',
    stack: 'Laravel Sanctum · Octane · Horizon · Reverb · OpenAPI',
    summary:
      'Dedicated JSON/REST backend repositories engineered for high-throughput queues, real-time WebSocket channels, webhooks, and third-party enterprise integrations.',
    to: '/products?tech=laravel-api',
    action: 'Browse headless APIs',
  },
  {
    num: '04.',
    title: 'Cross-Platform Mobile & Desktop',
    stack: 'React Native (Expo) · Flutter · Dart Mobile & Desktop',
    summary:
      'Decoupled iOS, Android, Linux, macOS, and Windows client skeletons aligned to the same product domain API contracts and Wayfinder checklists.',
    to: '/products?tech=mobile-flutter',
    action: 'View mobile & desktop tracks',
  },
  {
    num: '05.',
    title: 'Systems & High-Concurrency Services',
    stack: 'Go · Rust · gRPC · CLI Tooling · WebAssembly',
    summary:
      'Compiled, memory-safe backend services, concurrent queue workers, API gateways, native parsers, and single-binary operational tooling engineered with Go and Rust.',
    to: '/#systems-stack',
    action: 'Explore Go & Rust stack',
  },
];

export function HomePage() {
  useDocumentMeta(
    'Liberu Software | Open-Source Product Catalogue & Technical Directory',
    'Open-source software ecosystem by Liberu Group Ltd. Explore 16 modular products across Laravel Filament, headless Laravel API, Inertia, Next.js, Nuxt, React Native, Flutter, and Dart.'
  );

  const {
    products: fetchedProducts,
    loading: loadingProducts,
    error: productsError,
    retry: retryProducts,
  } = useProductsList();
  const { savedSlugs } = useProductShortlist();

  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Shortlisted' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return fetchedProducts.filter((product) => {
      if (selectedCategory === 'Shortlisted') {
        if (!savedSlugs.includes(product.routeSlug)) return false;
      } else if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.replaces.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
      );
    });
  }, [fetchedProducts, selectedCategory, savedSlugs, searchQuery]);

  return (
    <div>
      {/* 1. HERO SECTION — Midnight Ink (#101923) Asymmetric Editorial Composition */}
      <section className="relative bg-transparent pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono text-xs font-medium text-[#AAB5C2]">
                  {ORGANIZATION.legalEntity} · {ORGANIZATION.organizationalStatus}
                </p>

                <TextReveal
                  as="h1"
                  className="optical-title mt-5 font-extrabold text-white"
                >
                  <span
                    className="block"
                    style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)', lineHeight: 1.06 }}
                  >
                    Open-Source Business Software, Engineered for{' '}
                    <span className="shimmer-text">Every Stack.</span>
                  </span>
                </TextReveal>

                <p className="prose-measure mt-6 text-base leading-relaxed text-[#AAB5C2] sm:text-lg">
                  Liberu Software maintains 16 modular open-source software products across finance, commerce, cloud operations, content, and genealogy. Each product pairs full-stack PHP 8.5 / Laravel 13 applications with headless APIs and decoupled web, mobile, and desktop repositories.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#catalogue"
                    className="hover-btn group inline-flex min-h-[46px] items-center gap-2.5 rounded-[10px] bg-[#F5F4EF] px-5 py-2.5 text-sm font-semibold text-[#101923] hover:bg-[#91A8FF]"
                  >
                    <span>Browse 16 Products</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>

                  <Link
                    to="/documentation"
                    className="hover-btn group inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-[rgba(170,181,194,0.25)] bg-[#14202d] px-5 py-2.5 text-sm font-semibold text-[#F5F4EF] hover:border-[#91A8FF] hover:text-white"
                  >
                    <BookOpen
                      className="h-4 w-4 text-[#91A8FF] transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>Documentation Hub</span>
                  </Link>

                  <button
                    type="button"
                    onClick={openCommandMenu}
                    className="hover-btn group inline-flex min-h-[46px] items-center gap-2 rounded-[10px] px-3 py-2 text-xs font-mono text-[#AAB5C2] hover:text-white"
                  >
                    <Command
                      className="h-3.5 w-3.5 text-[#91A8FF] transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>Quick Jump</span>
                    <kbd className="rounded border border-[rgba(170,181,194,0.25)] px-1.5 py-0.5 text-[10px] transition-colors group-hover:border-[#91A8FF]/60 group-hover:text-white">
                      ⌘K
                    </kbd>
                  </button>
                </div>
              </div>

              {/* Repository Naming Convention Footnote */}
              <div className="mt-10 border-t border-[rgba(170,181,194,0.16)] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="font-mono text-[#AAB5C2]">
                    <span className="text-[#F5F4EF]">Convention:</span>{' '}
                    liberusoftware/project-<span className="text-[#91A8FF]">{'{product}'}</span>-
                    <span className="text-white">{'{technology}'}</span>
                  </div>
                  <a
                    href={ORGANIZATION.githubOrgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-[#91A8FF] transition-colors hover:text-white"
                  >
                    <Github
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>github.com/liberusoftware</span>
                    <ExternalLink
                      className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Architectural 2x2 Verified Count-Up Statistics Matrix */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-[14px] border border-[rgba(170,181,194,0.18)] bg-[#14202d]/90">
                <div className="flex items-center justify-between border-b border-[rgba(170,181,194,0.14)] px-6 py-4">
                  <span className="font-mono text-xs text-[#91A8FF]">Ecosystem Overview</span>
                  <span className="font-mono text-[11px] text-[#AAB5C2]">MIT Open Source</span>
                </div>

                <dl className="grid flex-1 grid-cols-1 divide-y divide-[rgba(170,181,194,0.14)] sm:grid-cols-2 sm:divide-y-0">
                  <div className="group flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#192838]/75 sm:border-b sm:border-r sm:border-[rgba(170,181,194,0.14)]">
                    <dt className="font-mono text-xs text-[#AAB5C2] transition-colors group-hover:text-white">
                      Verified Products
                    </dt>
                    <div className="mt-5 transition-transform duration-200 group-hover:-translate-y-0.5">
                      <dd className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        <NumberPopIn
                          value={ECOSYSTEM_STATS.totalProducts}
                          durationMs={1500}
                        />
                      </dd>
                      <dd className="mt-2 text-xs leading-relaxed text-[#AAB5C2]">
                        Across 6 business domains
                      </dd>
                    </div>
                  </div>

                  <div className="group flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#192838]/75 sm:border-b sm:border-[rgba(170,181,194,0.14)]">
                    <dt className="font-mono text-xs text-[#AAB5C2] transition-colors group-hover:text-white">
                      Technology Tracks
                    </dt>
                    <div className="mt-5 transition-transform duration-200 group-hover:-translate-y-0.5">
                      <dd className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        <NumberPopIn
                          value={ECOSYSTEM_STATS.totalTechnologyTracks}
                          delay={0.12}
                          durationMs={1400}
                        />
                      </dd>
                      <dd className="mt-2 text-xs leading-relaxed text-[#AAB5C2]">
                        Full-stack, API &amp; 8 client stacks
                      </dd>
                    </div>
                  </div>

                  <div className="group flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#192838]/75 sm:border-r sm:border-[rgba(170,181,194,0.14)]">
                    <dt className="font-mono text-xs text-[#AAB5C2] transition-colors group-hover:text-white">
                      Live Project Repos
                    </dt>
                    <div className="mt-5 transition-transform duration-200 group-hover:-translate-y-0.5">
                      <dd className="text-4xl font-bold tracking-tight text-[#91A8FF] sm:text-5xl">
                        <NumberPopIn
                          value={ECOSYSTEM_STATS.liveProjectRepos}
                          delay={0.22}
                          durationMs={1900}
                        />
                      </dd>
                      <dd className="mt-2 text-xs leading-relaxed text-[#AAB5C2]">
                        Plus 2 referenced (HTTP 404)
                      </dd>
                    </div>
                  </div>

                  <div className="group flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#192838]/75">
                    <dt className="font-mono text-xs text-[#AAB5C2] transition-colors group-hover:text-white">
                      Standalone Libraries
                    </dt>
                    <div className="mt-5 transition-transform duration-200 group-hover:-translate-y-0.5">
                      <dd className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        <NumberPopIn
                          value={STANDALONE_PACKAGES.length}
                          delay={0.32}
                          durationMs={1350}
                        />
                      </dd>
                      <dd className="mt-2 text-xs leading-relaxed text-[#AAB5C2]">
                        GEDCOM, DNA, Installer &amp; Docs
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="flex items-center justify-between border-t border-[rgba(170,181,194,0.14)] bg-[#101923]/60 px-6 py-3.5 font-mono text-[11px] text-[#AAB5C2]">
                  <span>Modular Host Architecture</span>
                  <span>Swindon, UK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Running Verified Technology Marquee Directly Beneath Hero Statistics */}
      <TechnologyMarquee />

      {/* Subtle Scroll Indicator Bar */}
      <div className="bg-transparent">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#capabilities"
            className="group inline-flex items-center gap-2.5 font-mono text-xs text-[#AAB5C2] transition-colors hover:text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(170,181,194,0.22)] transition-colors group-hover:border-[#91A8FF] group-hover:text-[#91A8FF]">
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            <span>Scroll to explore engineering capabilities</span>
          </a>
          <span className="hidden font-mono text-[11px] text-[#AAB5C2]/70 sm:inline">
            {ORGANIZATION.legalEntity} · {ORGANIZATION.registration}
          </span>
        </div>
      </div>

      {/* 1B. SOFTWARE ENGINEERING CAPABILITIES — Asymmetric Editorial Index */}
      <section id="capabilities" className="bg-transparent py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-medium text-[#91A8FF]">
                  Software Engineering Capabilities
                </p>
                <h2 className="optical-heading mt-3 text-3xl font-bold text-white sm:text-4xl">
                  Built Across Web, API, Mobile &amp; Desktop
                </h2>
                <p className="prose-measure mt-4 text-sm leading-relaxed text-[#AAB5C2]">
                  As the specialist software engineering division of {ORGANIZATION.legalEntity}, Liberu Software delivers modular enterprise platforms backed by transparent open-source repositories, standardised conventions, and sister-division hosting and support.
                </p>
                <div className="mt-7">
                  <LearnMoreLink to="/contact" className="text-[#91A8FF] hover:text-white">
                    Discuss a deployment or custom build
                  </LearnMoreLink>
                </div>
              </div>

              <div className="divide-y divide-[rgba(170,181,194,0.16)] border-t border-[rgba(170,181,194,0.16)] lg:col-span-8">
                {CORE_CAPABILITIES.map((cap) => (
                  <div
                    key={cap.num}
                    className="group grid grid-cols-1 gap-4 rounded-[8px] px-3 py-7 transition-colors duration-200 hover:bg-[#14202d]/55 sm:grid-cols-12 sm:items-start"
                  >
                    <div className="sm:col-span-5">
                      <span className="inline-block font-mono text-xs font-semibold text-[#91A8FF] tabular-nums transition-transform duration-200 group-hover:translate-x-0.5">
                        {cap.num}
                      </span>
                      <h3 className="mt-1.5 text-lg font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#91A8FF]">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-[11px] text-[#AAB5C2]/80">{cap.stack}</p>
                    </div>
                    <div className="sm:col-span-7">
                      <p className="text-sm leading-relaxed text-[#AAB5C2]">{cap.summary}</p>
                      <div className="mt-3.5">
                        <LearnMoreLink to={cap.to} className="text-xs text-[#F5F4EF] hover:text-[#91A8FF]">
                          {cap.action}
                        </LearnMoreLink>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. ECOSYSTEM ARCHITECTURE — Porcelain (#F5F4EF) Light Editorial Contrast Band */}
      <section className="border-t border-[#101923]/12 bg-[#F5F4EF] py-20 text-[#101923] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              {/* Left 5 columns: Editorial argument + modular still life */}
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium text-[oklch(0.45_0.165_264)]">
                  Ecosystem Architecture
                </p>
                <h2 className="optical-heading mt-3 text-3xl font-bold text-[#101923] sm:text-4xl">
                  One Product, Ten Technology Implementations
                </h2>
                <p className="prose-measure mt-4 text-base leading-relaxed text-[#283746]">
                  Each Liberu Software product is published as a coordinated family of repositories rather than a single monolith. Engineering teams can deploy the full-stack Laravel + Filament suite immediately or compose custom web, mobile, and desktop clients over the headless Laravel API.
                </p>

                <div className="mt-6">
                  <LearnMoreLink
                    to="/products"
                    className="text-[oklch(0.45_0.165_264)] hover:text-[#101923]"
                  >
                    Open 16×10 Technology Matrix
                  </LearnMoreLink>
                </div>

                <div className="mt-8">
                  <ArchitectureBlueprint />
                </div>
              </div>

              {/* Right 7 columns: Interactive Tier Card Stack + 10-Stack Index */}
              <div className="space-y-8 lg:col-span-7">
                <TierCardStack />

                <div className="rounded-[12px] border border-[#101923]/12 bg-white p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#101923]/10 pb-3">
                    <p className="font-mono text-xs font-medium text-[#283746]">
                      10 Verified Implementation Tracks
                    </p>
                    <span className="font-mono text-[11px] text-[#283746]/70">
                      Filter directory by stack
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {TECHNOLOGIES.map((tech) => (
                      <Link
                        key={tech.id}
                        to={`/products?tech=${tech.id}`}
                        className="hover-lift group flex items-center justify-between gap-3 rounded-[10px] border border-[#101923]/10 bg-[#F5F4EF]/75 px-3.5 py-3 hover:border-[#101923] hover:bg-[#101923]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#101923]/10 bg-white text-[oklch(0.45_0.165_264)] transition-all duration-150 group-hover:scale-105 group-hover:border-[#91A8FF]/35 group-hover:bg-[#1c2937] group-hover:text-[#91A8FF]">
                            <TechStackIcon techId={tech.id} className="h-5 w-5" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-[#101923] transition-colors group-hover:text-[#F5F4EF] sm:text-[13px]">
                              {tech.shortName}
                            </p>
                            <p className="mt-0.5 truncate font-mono text-[11px] text-[#283746]/75 transition-colors group-hover:text-[#91A8FF]">
                              {tech.id}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#283746]/45 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[#91A8FF]"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <SystemsStackSection />
        </div>
      </section>

      {/* Running Verified Products Showcase Marquee */}
      <EcosystemMarquee variant="products" surface="light" />

      {/* 3. COMPLETE PRODUCT CATALOGUE — Midnight Ink (#101923) */}
      <section id="catalogue" className="border-t border-[rgba(170,181,194,0.18)] bg-transparent py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-medium text-[#91A8FF]">
                Complete Product Catalogue
              </p>
              <h2 className="optical-heading mt-3 text-3xl font-bold text-white sm:text-4xl">
                All 16 Verified Software Products
              </h2>
              <p className="prose-measure mt-3 text-base text-[#AAB5C2]">
                Select any product to inspect capabilities, problem scope, full 10-track implementation directory, clone commands, and documentation links.
              </p>
            </div>

            <DissolveSearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Filter by product, domain, or tool..."
              ariaLabel="Filter product catalogue"
              className="w-full lg:w-80"
            />
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[rgba(170,181,194,0.16)] pb-5">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`hover-btn min-h-[38px] rounded-[8px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-[#F5F4EF] text-[#101923]'
                  : 'border border-[rgba(170,181,194,0.18)] bg-[#14202d] text-[#AAB5C2] hover:border-[#91A8FF]/50 hover:text-white'
              }`}
            >
              All Products ({!loadingProducts && !productsError ? fetchedProducts.length : PRODUCTS.length})
            </button>

            {savedSlugs.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedCategory('Shortlisted')}
                className={`hover-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                  selectedCategory === 'Shortlisted'
                    ? 'bg-[#91A8FF] text-[#101923]'
                    : 'border border-[#91A8FF]/40 bg-[#91A8FF]/10 text-[#91A8FF] hover:bg-[#91A8FF]/20'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Shortlisted ({savedSlugs.length})</span>
              </button>
            )}

            {PRODUCT_CATEGORIES.map((category) => {
              const count = PRODUCTS.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`hover-btn min-h-[38px] rounded-[8px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-[#F5F4EF] text-[#101923]'
                      : 'border border-[rgba(170,181,194,0.18)] bg-[#14202d] text-[#AAB5C2] hover:border-[#91A8FF]/50 hover:text-white'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          {loadingProducts ? (
            <ProductListSkeleton viewMode="grid" count={6} />
          ) : productsError ? (
            <div className="mt-10 rounded-[12px] border border-rose-500/35 bg-[#14202d] p-10 text-center">
              <p className="text-base font-semibold text-white">Unable to Load Product Catalogue</p>
              <p className="mt-1 text-sm text-[#AAB5C2]">{productsError}</p>
              <button
                type="button"
                onClick={retryProducts}
                className="mt-5 min-h-[42px] rounded-[10px] bg-[#F5F4EF] px-5 py-2 text-xs font-semibold text-[#101923] hover:bg-[#91A8FF]"
              >
                Retry Loading Products
              </button>
            </div>
          ) : fetchedProducts.length === 0 ? (
            <div className="mt-10 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-10 text-center">
              <p className="text-base font-semibold text-white">
                No products are currently available in the catalogue
              </p>
              <p className="mt-1 text-sm text-[#AAB5C2]">
                The product catalogue endpoint returned zero items. Try refreshing the directory.
              </p>
              <button
                type="button"
                onClick={retryProducts}
                className="mt-5 min-h-[42px] rounded-[10px] border border-[rgba(170,181,194,0.28)] px-5 py-2 text-xs font-semibold text-[#91A8FF] hover:border-[#91A8FF]"
              >
                Refresh Catalogue
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-10 text-center">
              <p className="text-base font-semibold text-white">
                No products match {searchQuery ? `"${searchQuery}"` : 'your active selection'}
              </p>
              <p className="mt-1 text-sm text-[#AAB5C2]">
                Clear the search query or switch category tabs to browse all 16 products.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-5 min-h-[42px] rounded-[10px] border border-[rgba(170,181,194,0.28)] px-5 py-2 text-xs font-semibold text-[#91A8FF] hover:border-[#91A8FF]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.routeSlug} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. CENTRAL DOCUMENTATION REPOSITORY — Porcelain (#F5F4EF) Light Editorial Band */}
      <section className="border-t border-[#101923]/12 bg-[#F5F4EF] py-20 text-[#101923] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium text-[oklch(0.45_0.165_264)]">
                  Central Documentation Repository
                </p>
                <h2 className="optical-heading mt-3 text-3xl font-bold text-[#101923] sm:text-4xl">
                  Verified Documentation for Every Product
                </h2>
                <p className="prose-measure mt-3 text-base leading-relaxed text-[#283746]">
                  All canonical domain scopes, core module manuals, presentation runbooks, and user guides reside in{' '}
                  <span className="font-mono text-sm text-[#101923]">liberusoftware/documentation</span>.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/documentation"
                  className="hover-btn group inline-flex min-h-[42px] items-center gap-2 rounded-[10px] bg-[#101923] px-4 py-2 text-sm font-semibold text-[#F5F4EF] hover:bg-[#283746]"
                >
                  <span>Full Documentation Hub</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#91A8FF] transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={ORGANIZATION.documentationRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-btn group inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#101923]/20 bg-white px-4 py-2 text-sm font-semibold text-[#101923] hover:border-[#101923]"
                >
                  <span>GitHub Docs Repo</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 overflow-hidden rounded-[12px] border border-[#101923]/14 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#101923]/12 bg-[#101923] font-mono text-[11px] font-medium text-[#AAB5C2]">
                    <th className="px-5 py-3.5">Product</th>
                    <th className="px-5 py-3.5">Product Index</th>
                    <th className="px-5 py-3.5">Canonical Scope</th>
                    <th className="px-5 py-3.5">Module Docs</th>
                    <th className="px-5 py-3.5">User Guide</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#101923]/10">
                  {PRODUCTS.map((product) => (
                    <tr key={product.routeSlug} className="transition-colors hover:bg-[#F5F4EF]/75">
                      <td className="px-5 py-3.5 font-semibold text-[#101923]">
                        <Link
                          to={`/products/${product.routeSlug}`}
                          className="hover:text-[oklch(0.45_0.165_264)]"
                        >
                          {product.name}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5">
                        <a
                          href={product.documentation.mainIndexUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[oklch(0.45_0.165_264)] hover:underline"
                        >
                          <span>projects/{product.docSlug}/README.md</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </td>
                      <td className="px-5 py-3.5">
                        <a
                          href={product.documentation.scopeDocUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#283746] hover:text-[#101923]"
                        >
                          <span>{product.documentation.scopeDocLabel}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5 text-xs font-medium text-[#283746]">
                          <a
                            href={product.documentation.apiDocUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[oklch(0.45_0.165_264)]"
                          >
                            API
                          </a>
                          <span aria-hidden="true" className="text-[#283746]/35">·</span>
                          <a
                            href={product.documentation.filamentDocUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[oklch(0.45_0.165_264)]"
                          >
                            Filament
                          </a>
                          <span aria-hidden="true" className="text-[#283746]/35">·</span>
                          <a
                            href={product.documentation.coreModuleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[oklch(0.45_0.165_264)]"
                          >
                            Core
                          </a>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-xs">
                        {product.documentation.userGuideUrl ? (
                          <a
                            href={product.documentation.userGuideUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#101923] hover:text-[oklch(0.45_0.165_264)]"
                          >
                            <span>User Guide</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="font-mono text-[#283746]/60">Pending</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {DOCUMENTATION_GUIDES.slice(0, 3).map((guide) => (
              <a
                key={guide.title}
                href={guide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-lift group rounded-[12px] border border-[#101923]/12 bg-white p-6 hover:border-[#101923]/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[oklch(0.45_0.165_264)]">
                    {guide.category}
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-[#283746]/50 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#101923]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-2.5 text-base font-bold text-[#101923] transition-colors group-hover:text-[oklch(0.45_0.165_264)]">
                  {guide.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#283746]">{guide.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STANDALONE PACKAGES, ENGINEERING STANDARDS & TECHNICAL FAQ — Midnight Ink (#101923) */}
      <section className="border-t border-[rgba(170,181,194,0.18)] bg-transparent py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium text-[#91A8FF]">
                  GitHub Organisation &amp; Composer Libraries
                </p>
                <h2 className="optical-heading mt-3 text-3xl font-bold text-white sm:text-4xl">
                  Open-Source Packages &amp; Shared Tooling
                </h2>
                <p className="prose-measure mt-4 text-base leading-relaxed text-[#AAB5C2]">
                  Alongside full product hosts, Liberu Software maintains foundational PHP and Laravel libraries for GEDCOM parsing, Gramps XML, DNA kit triangulation, and modular Composer orchestration.
                </p>

                <div className="hover-lift mt-7 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-5 hover:border-[#91A8FF]/45">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <FolderGit2 className="h-4 w-4 text-[#91A8FF]" aria-hidden="true" />
                    <span className="font-mono">github.com/liberusoftware</span>
                  </div>
                  <p className="mt-2 text-sm text-[#AAB5C2]">
                    Inspect source code, release tags, Composer packages, and Wayfinder implementation checklists directly on GitHub.
                  </p>
                  <div className="mt-4">
                    <LearnMoreLink href={ORGANIZATION.githubOrgUrl} className="text-[#91A8FF] hover:text-white">
                      Explore GitHub Organisation
                    </LearnMoreLink>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {STANDALONE_PACKAGES.map((pkg) => (
                    <a
                      key={pkg.name}
                      href={pkg.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-lift group flex flex-col justify-between rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-5 hover:border-[#91A8FF]/50 hover:bg-[#172433]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-sm font-semibold text-white transition-colors group-hover:text-[#91A8FF]">
                            {pkg.name}
                          </span>
                          <ExternalLink
                            className="h-3.5 w-3.5 text-[#AAB5C2]/60 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#91A8FF]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1 font-mono text-[11px] text-[#91A8FF]/90">{pkg.stack}</p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#AAB5C2]">
                          {pkg.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-[rgba(170,181,194,0.12)] pt-3 text-xs text-[#AAB5C2]">
                        <span>{pkg.category}</span>
                        {pkg.stars !== null && (
                          <span className="font-mono tabular-nums text-[#F5F4EF]">★ {pkg.stars}</span>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Engineering Standards & Governance + Technical FAQ */}
          <div className="mt-20 border-t border-[rgba(170,181,194,0.18)] pt-16">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-5">
                <div>
                  <p className="font-mono text-xs font-medium text-[#91A8FF]">
                    Engineering Standards
                  </p>
                  <h2 className="optical-heading mt-3 text-3xl font-bold text-white">
                    Built for Long-Term Maintainability
                  </h2>
                  <p className="prose-measure mt-3 text-sm leading-relaxed text-[#AAB5C2]">
                    Operating from Swindon, United Kingdom under {ORGANIZATION.legalEntity}, Liberu Software engineers transparent alternatives to proprietary business software.
                  </p>
                </div>

                <DivisionAvatarGroup surface="dark" />

                <div className="space-y-5 border-t border-[rgba(170,181,194,0.16)] pt-6">
                  {[
                    {
                      num: '01.',
                      title: 'Modern PHP, Go, Rust & Typed Clients',
                      body: 'Application hosts standardise on PHP 8.5, Laravel 13, Filament 5, and Livewire 4, complemented by Go and Rust for high-concurrency systems services and TypeScript and Dart for cross-platform clients.',
                    },
                    {
                      num: '02.',
                      title: 'Modular Host Composition',
                      body: 'Shared authentication, RBAC, tenancy, and domain logic live in modular packages routed via composer-installer.',
                    },
                    {
                      num: '03.',
                      title: 'Transparent Maturity Status',
                      body: 'Production-active suites, 40-module foundation hosts, and early-stage skeletons are labelled honestly without inflation.',
                    },
                    {
                      num: '04.',
                      title: 'Zero Proprietary Lock-In',
                      body: 'MIT-licensed source code paired with OpenAPI endpoints, standard GEDCOM/XML interchange, and full self-hosting.',
                    },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="group flex gap-4 rounded-[8px] px-2 py-1.5 -mx-2 transition-colors duration-200 hover:bg-[#14202d]/55"
                    >
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#91A8FF] pt-1 transition-transform duration-150 group-hover:translate-x-0.5">
                        {item.num}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-white transition-colors group-hover:text-[#91A8FF]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#AAB5C2]">{item.body}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <LearnMoreLink to="/about" className="text-[#91A8FF] hover:text-white">
                  Read About Liberu Software &amp; Governance
                </LearnMoreLink>
              </div>

              {/* Technical FAQ with Gooey Plus Reveal */}
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-medium text-[#91A8FF]">
                  Frequently Asked Questions
                </p>
                <h2 className="optical-heading mt-3 text-2xl font-bold text-white sm:text-3xl">
                  Architecture, Licensing &amp; Support
                </h2>
                <div className="mt-6 border-t border-[rgba(170,181,194,0.18)]">
                  {ECOSYSTEM_FAQS.map((faq, idx) => (
                    <GooeyPlusReveal
                      key={faq.q}
                      title={faq.q}
                      subtitle={faq.sub}
                      defaultOpen={idx === 0}
                      surface="dark"
                    >
                      {faq.a}
                    </GooeyPlusReveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT & ENQUIRY SECTION — Porcelain (#F5F4EF) */}
      <ContactSection />
    </div>
  );
}
