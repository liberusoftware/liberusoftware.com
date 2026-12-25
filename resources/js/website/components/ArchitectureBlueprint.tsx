import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ExternalLink, GitBranch, Layers } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Link } from '../lib/router';
import { TechStackIcon } from './TechIcons';

const FEATURED_SLUGS = ['accounting', 'crm', 'ecommerce', 'genealogy'] as const;

export function ArchitectureBlueprint() {
  const featuredProducts = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) => PRODUCTS.find((p) => p.routeSlug === slug)).filter(
        (p): p is NonNullable<typeof p> => Boolean(p)
      ),
    []
  );

  const [selectedSlug, setSelectedSlug] = useState<string>(
    featuredProducts[0]?.routeSlug || 'accounting'
  );

  const activeProduct =
    featuredProducts.find((p) => p.routeSlug === selectedSlug) || featuredProducts[0];

  if (!activeProduct) return null;

  const fullStackImpl = activeProduct.implementations.find((i) => i.techId === 'laravel-filament');
  const apiImpl = activeProduct.implementations.find((i) => i.techId === 'laravel-api');
  const clientImpls = activeProduct.implementations.filter(
    (i) => i.techId !== 'laravel-filament' && i.techId !== 'laravel-api' && i.isAvailable
  );

  return (
    <div className="overflow-hidden rounded-[14px] border border-[#101923] bg-[#101923] text-[#F5F4EF]">
      {/* Header + Interactive Product Switcher */}
      <div className="border-b border-[rgba(170,181,194,0.16)] px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#91A8FF]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Repository Blueprint</span>
          </div>
          <span className="font-mono text-[11px] text-[#AAB5C2] tabular-nums">
            {activeProduct.implementations.filter((i) => i.isAvailable).length} live repos
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Preview product repository architecture"
          className="mt-3 flex flex-wrap gap-1.5"
        >
          {featuredProducts.map((product) => {
            const active = product.routeSlug === activeProduct.routeSlug;
            return (
              <button
                key={product.routeSlug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSlug(product.routeSlug)}
                className={`hover-btn rounded-[7px] px-2.5 py-1.5 font-mono text-[11px] font-medium whitespace-nowrap ${
                  active
                    ? 'bg-[#F5F4EF] text-[#101923]'
                    : 'border border-[rgba(170,181,194,0.2)] bg-[#14202d] text-[#AAB5C2] hover:border-[#91A8FF]/55 hover:text-white'
                }`}
              >
                {product.name.replace(' ERP', '').replace(' Suite', '')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Layered Modular Architecture Diagram */}
      <div className="space-y-3 p-5">
        {/* Layer 01: Shared Domain & Composer Modules */}
        <div className="rounded-[10px] border border-[rgba(170,181,194,0.16)] bg-[#14202d] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] text-[#91A8FF]">01. Shared Domain Core</span>
            <span className="font-mono text-[10px] text-[#AAB5C2]">Composer · PHP 8.5</span>
          </div>
          <p className="mt-1.5 text-sm font-semibold text-white">
            {activeProduct.name} Models, Auth &amp; Tenancy
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#AAB5C2]">
            liberusoftware/composer-installer · {activeProduct.license} License
          </p>
        </div>

        {/* Connector */}
        <div className="flex justify-center" aria-hidden="true">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[rgba(170,181,194,0.2)] bg-[#14202d] text-[#91A8FF]">
            <ArrowDown className="h-3 w-3" />
          </span>
        </div>

        {/* Layer 02: Dual Backend Hosts */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {fullStackImpl && (
            <a
              href={fullStackImpl.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift group rounded-[10px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-3.5 hover:border-[#91A8FF]/55 hover:bg-[#182636]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#91A8FF]">
                  <TechStackIcon techId="laravel-filament" className="h-3.5 w-3.5" />
                  <span>Full-Stack Host</span>
                </span>
                <ExternalLink
                  className="h-3 w-3 text-[#AAB5C2]/60 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#91A8FF]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 truncate font-mono text-[11px] font-semibold text-white group-hover:text-[#91A8FF]">
                {fullStackImpl.repoName}
              </p>
              <p className="mt-1 text-[11px] text-[#AAB5C2]">Laravel 13 · Filament 5</p>
            </a>
          )}

          {apiImpl && (
            <a
              href={apiImpl.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift group rounded-[10px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-3.5 hover:border-[#91A8FF]/55 hover:bg-[#182636]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#91A8FF]">
                  <TechStackIcon techId="laravel-api" className="h-3.5 w-3.5" />
                  <span>Headless API</span>
                </span>
                <ExternalLink
                  className="h-3 w-3 text-[#AAB5C2]/60 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#91A8FF]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 truncate font-mono text-[11px] font-semibold text-white group-hover:text-[#91A8FF]">
                {apiImpl.repoName}
              </p>
              <p className="mt-1 text-[11px] text-[#AAB5C2]">Sanctum · OpenAPI JSON</p>
            </a>
          )}
        </div>

        {/* Connector */}
        <div className="flex justify-center" aria-hidden="true">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[rgba(170,181,194,0.2)] bg-[#14202d] text-[#91A8FF]">
            <ArrowDown className="h-3 w-3" />
          </span>
        </div>

        {/* Layer 03: 8 Presentation Clients */}
        <div className="rounded-[10px] border border-[rgba(170,181,194,0.16)] bg-[#14202d] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] text-[#91A8FF]">
              03. Cross-Platform Clients ({clientImpls.length})
            </span>
            <span className="font-mono text-[10px] text-[#AAB5C2]">Web · Mobile · Desktop</span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {clientImpls.map((impl) => (
              <a
                key={impl.techId}
                href={impl.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={impl.repoName}
                className="hover-btn group flex flex-col items-center justify-center gap-1 rounded-[8px] border border-[rgba(170,181,194,0.14)] bg-[#101923] px-2 py-2 text-center hover:border-[#91A8FF]/55"
              >
                <TechStackIcon
                  techId={impl.techId}
                  className="h-4 w-4 text-[#91A8FF] transition-transform duration-150 group-hover:scale-110"
                />
                <span className="max-w-full truncate font-mono text-[9px] text-[#AAB5C2] group-hover:text-white">
                  {impl.techId
                    .replace('laravel-inertia-', '')
                    .replace('mobile-', '')
                    .replace('dart-', 'dart ')
                    .replace('-react', '')
                    .replace('-vue', '')}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="flex items-center justify-between border-t border-[rgba(170,181,194,0.16)] bg-[#0c131b] px-5 py-3.5 text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#AAB5C2]">
          <GitBranch className="h-3.5 w-3.5 text-[#91A8FF]" aria-hidden="true" />
          <span>project-{activeProduct.repoSlug}-*</span>
        </span>
        <Link
          to={`/products/${activeProduct.routeSlug}`}
          className="group inline-flex items-center gap-1.5 font-semibold text-[#91A8FF] transition-colors hover:text-white"
        >
          <span>Inspect product</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}
