import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Bookmark, CheckCircle2, Command, ExternalLink, Grid, Table } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { openCommandMenu } from '../components/CommandMenu';
import { DissolveSearchInput, NumberPopIn } from '../components/Interactions';
import { ProductCard } from '../components/ProductCard';
import { ProductListSkeleton } from '../components/Skeletons';
import { GoIcon, RustIcon, TechStackIcon } from '../components/TechIcons';
import { TechnologyMarquee } from '../components/TechnologyMarquee';
import {
  ECOSYSTEM_STATS,
  PRODUCT_CATEGORIES,
  STANDALONE_PACKAGES,
  TECHNOLOGIES,
} from '../data/catalog';
import { Link, useDocumentMeta, useRouter } from '../lib/router';
import { useProductShortlist, useProductsList } from '../lib/useCatalogFetch';
import type { ProductCategory, ProductMaturity, TechnologyId } from '../types/catalog';

const MATURITIES: Array<'All' | ProductMaturity> = [
  'All',
  'Production Active',
  'Foundation Host',
  'Under Development',
  'Architecture & Clients',
];

export function ProductsPage() {
  useDocumentMeta(
    'Product Catalogue & Technology Matrix | Liberu Software',
    'Browse all 16 open-source software products and compare all 10 verified technology implementations across Laravel Filament, Headless API, Inertia, Next.js, Nuxt, React Native, Flutter, and Dart.'
  );

  const { search } = useRouter();
  const { products, loading, error, retry } = useProductsList();
  const { savedSlugs } = useProductShortlist();

  const [viewMode, setViewMode] = useState<'grid' | 'matrix'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedTech, setSelectedTech] = useState<'All' | TechnologyId>('All');
  const [selectedMaturity, setSelectedMaturity] = useState<'All' | ProductMaturity>('All');
  const [shortlistedOnly, setShortlistedOnly] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(search);
    const techParam = params.get('tech') as TechnologyId | null;
    setSelectedTech(
      techParam && TECHNOLOGIES.some((t) => t.id === techParam) ? techParam : 'All'
    );
    const catParam = params.get('category') as ProductCategory | null;
    setSelectedCategory(
      catParam && PRODUCT_CATEGORIES.includes(catParam) ? catParam : 'All'
    );
  }, [search]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      if (shortlistedOnly && !savedSlugs.includes(product.routeSlug)) return false;
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (selectedMaturity !== 'All' && product.maturity !== selectedMaturity) return false;
      if (
        selectedTech !== 'All' &&
        !product.implementations.some((impl) => impl.techId === selectedTech && impl.isAvailable)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.replaces.toLowerCase().includes(q) ||
        product.repoSlug.toLowerCase().includes(q)
      );
    });
  }, [products, shortlistedOnly, savedSlugs, selectedCategory, selectedMaturity, selectedTech, query]);

  const hasFilters =
    selectedCategory !== 'All' ||
    selectedTech !== 'All' ||
    selectedMaturity !== 'All' ||
    shortlistedOnly ||
    query.length > 0;

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedTech('All');
    setSelectedMaturity('All');
    setShortlistedOnly(false);
    setQuery('');
  };

  return (
    <div className="bg-transparent py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: 'Products' }]}
          className="mb-8"
          rightSlot={
            <button
              type="button"
              onClick={openCommandMenu}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#AAB5C2] hover:text-[#91A8FF]"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Command Menu (⌘K)</span>
            </button>
          }
        />

        {/* Editorial Directory Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(170,181,194,0.18)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[#91A8FF]">Product Directory</p>
            <h1 className="optical-title mt-3 text-3xl font-extrabold text-white sm:text-5xl">
              Software Products &amp; Technology Matrix
            </h1>
            <p className="prose-measure mt-4 text-base leading-relaxed text-[#AAB5C2]">
              Explore all 16 open-source software products and compare every verified implementation across Laravel Filament, Headless API, Inertia, Next.js, Nuxt, React Native, Flutter, and Dart.
            </p>
          </div>

          {/* Segmented View Toggle with Shared-Element layoutId */}
          <div className="inline-flex self-start rounded-[10px] border border-[rgba(170,181,194,0.2)] bg-[#14202d] p-1 lg:self-auto">
            {(
              [
                { id: 'grid', label: 'Product Cards', icon: Grid },
                { id: 'matrix', label: '16×10 Stack Matrix', icon: Table },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-[7px] px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active ? 'text-[#101923]' : 'text-[#AAB5C2] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="products-view-toggle"
                      className="absolute inset-0 rounded-[7px] bg-[#F5F4EF]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Verified Count-Up Directory Counters */}
        <dl className="mt-8 grid grid-cols-2 gap-5 border-b border-[rgba(170,181,194,0.16)] pb-7 sm:grid-cols-4">
          <div>
            <dt className="font-mono text-[11px] text-[#AAB5C2]">Verified Products</dt>
            <dd className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
              <NumberPopIn value={ECOSYSTEM_STATS.totalProducts} immediate />
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-[#AAB5C2]">Technology Tracks</dt>
            <dd className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
              <NumberPopIn value={ECOSYSTEM_STATS.totalTechnologyTracks} delay={0.06} immediate />
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-[#AAB5C2]">Live Repositories</dt>
            <dd className="mt-1.5 text-2xl font-bold text-[#91A8FF] sm:text-3xl">
              <NumberPopIn value={ECOSYSTEM_STATS.liveProjectRepos} delay={0.12} immediate />
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-[#AAB5C2]">Standalone Libraries</dt>
            <dd className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
              <NumberPopIn value={STANDALONE_PACKAGES.length} delay={0.18} immediate />
            </dd>
          </div>
        </dl>

        <div className="mt-6 -mx-4 sm:-mx-6 lg:-mx-8">
          <TechnologyMarquee />
        </div>

        {/* Filter Controls */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-5 md:grid-cols-4">
          <div>
            <label htmlFor="prod-search" className="block font-mono text-[11px] text-[#AAB5C2]">
              Search Catalogue
            </label>
            <DissolveSearchInput
              id="prod-search"
              value={query}
              onChange={setQuery}
              placeholder="Product, domain, slug..."
              ariaLabel="Search product catalogue"
              className="mt-1.5"
            />
          </div>

          <div>
            <label htmlFor="prod-cat" className="block font-mono text-[11px] text-[#AAB5C2]">
              Domain Category
            </label>
            <select
              id="prod-cat"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as 'All' | ProductCategory)}
              className="mt-1.5 min-h-[44px] w-full rounded-[10px] border border-[rgba(170,181,194,0.2)] bg-[#101923] px-3 py-2 text-sm text-white focus:border-[#91A8FF] focus:outline-none"
            >
              <option value="All">All Categories (16)</option>
              {PRODUCT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prod-tech" className="block font-mono text-[11px] text-[#AAB5C2]">
              Technology Track
            </label>
            <select
              id="prod-tech"
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value as 'All' | TechnologyId)}
              className="mt-1.5 min-h-[44px] w-full rounded-[10px] border border-[rgba(170,181,194,0.2)] bg-[#101923] px-3 py-2 text-sm text-white focus:border-[#91A8FF] focus:outline-none"
            >
              <option value="All">All 10 Technology Tracks</option>
              {TECHNOLOGIES.map((tech) => (
                <option key={tech.id} value={tech.id}>
                  {tech.name} ({tech.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prod-maturity" className="block font-mono text-[11px] text-[#AAB5C2]">
              Maturity Level
            </label>
            <select
              id="prod-maturity"
              value={selectedMaturity}
              onChange={(e) => setSelectedMaturity(e.target.value as 'All' | ProductMaturity)}
              className="mt-1.5 min-h-[44px] w-full rounded-[10px] border border-[rgba(170,181,194,0.2)] bg-[#101923] px-3 py-2 text-sm text-white focus:border-[#91A8FF] focus:outline-none"
            >
              {MATURITIES.map((mat) => (
                <option key={mat} value={mat}>
                  {mat === 'All' ? 'All Maturity Stages' : mat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count & Shortlist Toggle */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#AAB5C2]">
          {loading ? (
            <p className="font-mono">Loading software product directory…</p>
          ) : (
            <p className="font-mono tabular-nums">
              Showing <span className="font-semibold text-white">{filteredProducts.length}</span> of{' '}
              {products.length} software products
            </p>
          )}

          <div className="flex items-center gap-4">
            {savedSlugs.length > 0 && (
              <button
                type="button"
                onClick={() => setShortlistedOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                  shortlistedOnly ? 'text-[#91A8FF]' : 'text-[#AAB5C2] hover:text-white'
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${shortlistedOnly ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>Shortlisted ({savedSlugs.length})</span>
              </button>
            )}

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#91A8FF] hover:text-white"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Loading Skeleton, Error, Empty, or Grid / Matrix View */}
        {loading ? (
          <ProductListSkeleton viewMode={viewMode} count={9} />
        ) : error ? (
          <div className="mt-6 rounded-[12px] border border-rose-500/35 bg-[#14202d] p-8 text-center">
            <p className="text-base font-semibold text-white">Unable to Load Product Directory</p>
            <p className="mt-1 text-sm text-[#AAB5C2]">{error}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-4 min-h-[42px] rounded-[10px] bg-[#F5F4EF] px-5 py-2 text-xs font-semibold text-[#101923] hover:bg-[#91A8FF]"
            >
              Retry Fetching Products
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="mt-6 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-10 text-center">
            <p className="text-base font-semibold text-white">
              No products are currently available in the directory
            </p>
            <p className="mt-1 text-sm text-[#AAB5C2]">
              The product catalogue returned zero entries. Please try refreshing the directory.
            </p>
            <button
              type="button"
              onClick={retry}
              className="mt-4 min-h-[42px] rounded-[10px] border border-[rgba(170,181,194,0.28)] px-5 py-2 text-xs font-semibold text-[#91A8FF] hover:border-[#91A8FF]"
            >
              Refresh Catalogue
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="mt-6 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-10 text-center">
            <p className="text-base font-semibold text-white">No products match your active filters</p>
            <p className="mt-1 text-sm text-[#AAB5C2]">
              Try broadening your domain category, technology track, or search query.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 min-h-[42px] rounded-[10px] border border-[rgba(170,181,194,0.28)] px-5 py-2 text-xs font-semibold text-[#91A8FF] hover:border-[#91A8FF]"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.routeSlug} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[rgba(170,181,194,0.18)] bg-[#0c131b] font-mono text-[11px] font-medium text-[#AAB5C2]">
                    <th className="sticky left-0 z-10 bg-[#0c131b] px-4 py-3.5">Product</th>
                    {TECHNOLOGIES.map((tech) => (
                      <th key={tech.id} className="whitespace-nowrap px-3 py-3.5 text-center">
                        <div className="inline-flex flex-col items-center gap-1.5">
                          <TechStackIcon techId={tech.id} className="h-4 w-4 text-[#91A8FF]" />
                          <span>{tech.shortName}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(170,181,194,0.12)]">
                  {filteredProducts.map((product) => (
                    <tr key={product.routeSlug} className="hover:bg-[#1a2736]/75">
                      <td className="sticky left-0 z-10 whitespace-nowrap bg-[#14202d] px-4 py-3 font-semibold text-white">
                        <Link
                          to={`/products/${product.routeSlug}`}
                          className="hover:text-[#91A8FF]"
                        >
                          {product.name}
                        </Link>
                      </td>
                      {TECHNOLOGIES.map((tech) => {
                        const impl = product.implementations.find((i) => i.techId === tech.id);
                        if (!impl) {
                          return (
                            <td key={tech.id} className="px-3 py-3 text-center text-[#AAB5C2]/40">
                              —
                            </td>
                          );
                        }
                        if (!impl.isAvailable) {
                          return (
                            <td key={tech.id} className="px-3 py-3 text-center">
                              <span
                                title="Referenced in documentation; repository currently HTTP 404"
                                className="font-mono text-[11px] text-rose-400"
                              >
                                404
                              </span>
                            </td>
                          );
                        }
                        return (
                          <td key={tech.id} className="px-3 py-3 text-center">
                            <a
                              href={impl.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`${impl.repoName} (${impl.statusLabel})`}
                              className="inline-flex items-center justify-center rounded-md p-1.5 text-[#91A8FF] transition-all duration-150 hover:scale-115 hover:bg-[#101923] hover:text-white"
                            >
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              <span className="sr-only">Open {impl.repoName}</span>
                            </a>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-[rgba(170,181,194,0.16)] bg-[#0c131b] px-4 py-3 text-xs text-[#AAB5C2]">
              Checkmarks link directly to verified GitHub repositories.{' '}
              <span className="font-mono text-rose-400">404</span> denotes repositories documented in specs that are not yet published.
            </div>
          </div>
        )}

        {/* Standalone Open-Source Packages */}
        <div className="mt-20 border-t border-[rgba(170,181,194,0.18)] pt-14">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[#91A8FF]">
              Reusable Libraries &amp; Composer Tooling
            </p>
            <h2 className="optical-heading mt-2.5 text-2xl font-bold text-white sm:text-3xl">
              Standalone Packages on GitHub
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#AAB5C2]">
              Published separately from the <span className="font-mono text-[#F5F4EF]">project-*</span> product hosts for direct Composer installation across any PHP or Laravel project.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                  <p className="mt-2.5 text-xs leading-relaxed text-[#AAB5C2]">{pkg.description}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[rgba(170,181,194,0.12)] pt-2.5 text-[11px] text-[#AAB5C2]">
                  <span>{pkg.category}</span>
                  {pkg.stars !== null && (
                    <span className="font-mono tabular-nums text-[#F5F4EF]">★ {pkg.stars}</span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Systems & High-Performance Engineering Stack (Go & Rust) */}
        <div className="mt-20 border-t border-[rgba(170,181,194,0.18)] pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium text-[#91A8FF]">
                Systems &amp; Infrastructure Stack
              </p>
              <h2 className="optical-heading mt-2.5 text-2xl font-bold text-white sm:text-3xl">
                Go &amp; Rust Companion Engineering
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#AAB5C2]">
                Beyond the 10 per-product web, API, mobile, and desktop repository tracks above,
                Liberu Software applies Go and Rust for high-concurrency microservices, memory-safe
                native compute, CLI tooling, and cloud infrastructure workloads.
              </p>
            </div>
            <Link
              to="/contact"
              className="hover-btn inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-[10px] border border-[rgba(170,181,194,0.25)] bg-[#14202d] px-4 py-2 text-xs font-semibold text-[#F5F4EF] hover:border-[#91A8FF] hover:text-[#91A8FF]"
            >
              Discuss Go or Rust Build
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="hover-lift group rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6 hover:border-[#91A8FF]/50">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[9px] border border-[rgba(170,181,194,0.2)] bg-[#101923] text-[#91A8FF] transition-transform duration-150 group-hover:scale-105">
                  <GoIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">Go (Golang)</h3>
                  <p className="font-mono text-[11px] text-[#91A8FF]">
                    Goroutines · gRPC · Static Linux Binaries
                  </p>
                </div>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-[#AAB5C2]">
                Used for concurrent API gateways, background queue workers, webhook dispatchers,
                deployment orchestrators, and fast single-binary operational CLIs running alongside
                Laravel hosts.
              </p>
            </div>

            <div className="hover-lift group rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6 hover:border-[#91A8FF]/50">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[9px] border border-[rgba(170,181,194,0.2)] bg-[#101923] text-[#91A8FF] transition-transform duration-150 group-hover:scale-105">
                  <RustIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">Rust</h3>
                  <p className="font-mono text-[11px] text-[#91A8FF]">
                    Tokio Async · Cargo · WebAssembly (WASM)
                  </p>
                </div>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-[#AAB5C2]">
                Applied where deterministic latency and compile-time memory safety matter
                most—including native file parsers, real-time media/DSP kernels, edge agents, and
                WebAssembly modules.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
