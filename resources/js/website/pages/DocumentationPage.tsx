import React, { useMemo, useState } from 'react';
import { BookOpen, Command, ExternalLink } from 'lucide-react';
import { DOCUMENTATION_GUIDES, PRODUCTS } from '../data/catalog';
import { ORGANIZATION } from '../data/organization';
import { Breadcrumb } from '../components/Breadcrumb';
import { openCommandMenu } from '../components/CommandMenu';
import { DissolveSearchInput, LearnMoreLink } from '../components/Interactions';
import { Reveal, TextReveal } from '../components/Reveal';
import { Link, useDocumentMeta } from '../lib/router';

export function DocumentationPage() {
  useDocumentMeta(
    'Central Documentation Directory | Liberu Software',
    'Verified technical documentation, scope specifications, API modules, presentation guides, and user manuals from github.com/liberusoftware/documentation.'
  );

  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.docSlug.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="bg-transparent">
      {/* Midnight Ink Editorial Header */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: 'Documentation' }]}
            className="mb-8"
            rightSlot={
              <Link
                to="/products"
                className="font-mono text-xs text-[#91A8FF] transition-colors hover:text-white"
              >
                Browse Product Catalogue →
              </Link>
            }
          />

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs text-[#91A8FF]">Central Documentation Repository</p>
              <TextReveal
                as="h1"
                className="optical-title mt-3 text-3xl font-bold text-white sm:text-5xl"
              >
                Technical &amp; User Documentation Hub
              </TextReveal>
              <p className="prose-measure mt-4 text-base leading-relaxed text-[#AAB5C2]">
                Every URL below maps directly to verified files in{' '}
                <span className="font-mono text-sm text-[#F5F4EF]">
                  liberusoftware/documentation
                </span>
                . Access canonical domain scopes, core module internals, per-framework
                implementation docs, and user manuals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openCommandMenu}
                className="hover-btn group inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[rgba(170,181,194,0.22)] bg-[#14202d] px-4 py-2 text-xs font-semibold text-[#F5F4EF] hover:border-[#91A8FF] hover:text-[#91A8FF]"
              >
                <Command className="h-3.5 w-3.5 transition-transform duration-150 group-hover:scale-110" aria-hidden="true" />
                <span>Quick Search</span>
                <span className="font-mono text-[11px] text-[#AAB5C2]">⌘K</span>
              </button>

              <a
                href={ORGANIZATION.documentationRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-btn group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[10px] bg-[#F5F4EF] px-5 py-2.5 text-sm font-semibold text-[#101923] hover:bg-[#91A8FF]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Open Documentation Repo</span>
                <ExternalLink
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Porcelain Contrast Band: Architecture & Presentation Guides */}
      <section className="border-y border-[#101923]/12 bg-[#F5F4EF] py-16 text-[#101923] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[oklch(0.45_0.165_264)]">
              Cross-Ecosystem Specifications
            </p>
            <h2 className="optical-heading mt-2 text-2xl font-bold text-[#101923] sm:text-3xl">
              Architecture &amp; Cross-Platform Presentation Guides
            </h2>
            <p className="prose-measure mt-2 text-sm leading-relaxed text-[#283746]">
              Shared engineering specifications governing module composition, Filament
              administration, Inertia, decoupled TypeScript SSR, React Native, and Flutter/Dart
              targets.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DOCUMENTATION_GUIDES.map((guide, index) => (
              <Reveal key={guide.title} delay={Math.min(index * 0.04, 0.24)}>
                <a
                  href={guide.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-lift group flex h-full flex-col justify-between rounded-[12px] border border-[#101923]/12 bg-white p-6 hover:border-[#101923]/38"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-[oklch(0.45_0.165_264)]">
                        {guide.category}
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 text-[#283746]/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#101923]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 text-base font-bold tracking-tight text-[#101923] group-hover:text-[oklch(0.45_0.165_264)]">
                      {guide.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#283746]">
                      {guide.description}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Midnight Ink Band: Per-Product Documentation Matrix */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[rgba(170,181,194,0.18)] pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#91A8FF]">Repository Documentation Map</p>
              <h2 className="optical-heading mt-2 text-2xl font-bold text-white sm:text-3xl">
                Product Documentation Tree (All {PRODUCTS.length} Products)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#AAB5C2]">
                Direct verified links to main product READMEs, canonical domain scopes,
                core/API/Filament/Livewire docs, and user manuals.
              </p>
            </div>

            <div className="w-full sm:w-80">
              <DissolveSearchInput
                value={query}
                onChange={setQuery}
                placeholder="Filter documentation by product..."
                ariaLabel="Filter product documentation"
              />
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-10 text-center">
              <p className="text-base font-semibold text-white">
                No product documentation matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-[#AAB5C2]">
                Try searching by product name (Accounting, CRM, Genealogy) or domain category.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-5 min-h-[40px] rounded-[10px] bg-[#F5F4EF] px-4 py-2 text-xs font-semibold text-[#101923] transition-colors hover:bg-[#91A8FF]"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProducts.map((product) => (
                <article
                  key={product.routeSlug}
                  className="hover-lift rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6 hover:border-[#91A8FF]/45"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs text-[#91A8FF]">{product.category}</span>
                      <h3 className="mt-1 text-lg font-bold tracking-tight text-white">
                        <Link
                          to={`/products/${product.routeSlug}`}
                          className="transition-colors hover:text-[#91A8FF]"
                        >
                          {product.name}
                        </Link>
                      </h3>
                    </div>
                    <LearnMoreLink
                      to={`/products/${product.routeSlug}`}
                      className="text-xs text-[#AAB5C2] hover:text-[#91A8FF]"
                    >
                      Product Page
                    </LearnMoreLink>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                    <a
                      href={product.documentation.mainIndexUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn group flex min-h-[38px] items-center justify-between rounded-lg border border-[#91A8FF]/30 bg-[#101923] px-3 py-2 font-semibold text-[#91A8FF] hover:border-[#91A8FF] hover:text-white"
                    >
                      <span>Main Index</span>
                      <ExternalLink className="h-3 w-3 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                    <a
                      href={product.documentation.scopeDocUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn group flex min-h-[38px] items-center justify-between rounded-lg border border-[rgba(170,181,194,0.16)] bg-[#101923] px-3 py-2 text-[#F5F4EF]/90 hover:border-[#91A8FF]/50 hover:text-[#91A8FF]"
                    >
                      <span className="truncate">{product.documentation.scopeDocLabel}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                    <a
                      href={product.documentation.apiDocUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn group flex min-h-[38px] items-center justify-between rounded-lg border border-[rgba(170,181,194,0.16)] bg-[#101923] px-3 py-2 text-[#AAB5C2] hover:border-[#91A8FF]/50 hover:text-[#91A8FF]"
                    >
                      <span>API Module Docs</span>
                      <ExternalLink className="h-3 w-3 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                    <a
                      href={product.documentation.filamentDocUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn group flex min-h-[38px] items-center justify-between rounded-lg border border-[rgba(170,181,194,0.16)] bg-[#101923] px-3 py-2 text-[#AAB5C2] hover:border-[#91A8FF]/50 hover:text-[#91A8FF]"
                    >
                      <span>Filament Admin Docs</span>
                      <ExternalLink className="h-3 w-3 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                    <a
                      href={product.documentation.coreModuleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-btn group flex min-h-[38px] items-center justify-between rounded-lg border border-[rgba(170,181,194,0.16)] bg-[#101923] px-3 py-2 text-[#AAB5C2] hover:border-[#91A8FF]/50 hover:text-[#91A8FF]"
                    >
                      <span>Core Module</span>
                      <ExternalLink className="h-3 w-3 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                    {product.documentation.userGuideUrl ? (
                      <a
                        href={product.documentation.userGuideUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-btn group flex min-h-[38px] items-center justify-between rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 font-medium text-emerald-300 hover:bg-emerald-400/15"
                      >
                        <span>User Guide</span>
                        <ExternalLink className="h-3 w-3 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="flex min-h-[38px] items-center rounded-lg border border-[rgba(170,181,194,0.12)] bg-[#101923]/55 px-3 py-2 text-[#AAB5C2]/65">
                        User Guide Pending
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
