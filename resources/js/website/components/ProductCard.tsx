import React from 'react';
import { BookOpen, ExternalLink, Star } from 'lucide-react';
import type { SoftwareProduct } from '../types/catalog';
import { Link } from '../lib/router';
import { useProductShortlist } from '../lib/useCatalogFetch';
import { LearnMoreLink, ShortlistButton, TiltSurface } from './Interactions';
import { useToast } from './ToastContext';

interface ProductCardProps {
  product: SoftwareProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isSaved, toggleSaved, setSaved } = useProductShortlist();
  const { showToast } = useToast();

  const saved = isSaved(product.routeSlug);
  const primaryImpl =
    product.implementations.find((i) => i.techId === 'laravel-filament' && i.isAvailable) ||
    product.implementations.find((i) => i.isAvailable);

  const availableCount = product.implementations.filter((i) => i.isAvailable).length;

  const handleToggleShortlist = () => {
    const nextSaved = toggleSaved(product.routeSlug);
    if (nextSaved) {
      showToast(`Saved ${product.name} to shortlist`);
    } else {
      showToast(`Removed ${product.name} from shortlist`, {
        label: 'Undo',
        onClick: () => setSaved(product.routeSlug, true),
      });
    }
  };

  return (
    <TiltSurface>
      <article className="hover-lift group flex h-full flex-col justify-between rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6 hover:border-[#91A8FF]/50 hover:bg-[#172433]">
        <div>
          {/* Clean unboxed inline metadata — zero static pills */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-[#AAB5C2]">
              <span className="truncate text-[#91A8FF]">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{product.maturity}</span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {product.filamentStars !== null && (
                <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-[#F5F4EF]">
                  <Star
                    className="h-3.5 w-3.5 text-[#91A8FF] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  {product.filamentStars}
                </span>
              )}
              <ShortlistButton
                saved={saved}
                onToggle={handleToggleShortlist}
                productName={product.name}
              />
            </div>
          </div>

          <h3 className="mt-4 text-xl font-bold tracking-tight text-white">
            <Link
              to={`/products/${product.routeSlug}`}
              className="transition-colors hover:text-[#91A8FF] focus:outline-none"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#AAB5C2]">{product.summary}</p>

          <dl className="mt-5 space-y-2 border-t border-[rgba(170,181,194,0.14)] pt-4 text-xs">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[#AAB5C2]/80">Implementations</dt>
              <dd className="font-mono font-medium tabular-nums text-[#F5F4EF]">
                {availableCount} repos · {product.license}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="shrink-0 text-[#AAB5C2]/80">Alternative to</dt>
              <dd className="truncate text-right text-[#F5F4EF]/90">{product.replaces}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(170,181,194,0.14)] pt-4">
          <LearnMoreLink
            to={`/products/${product.routeSlug}`}
            className="text-[#91A8FF] hover:text-white"
          >
            Explore Product
          </LearnMoreLink>

          <div className="flex items-center gap-4 text-xs font-medium text-[#AAB5C2]">
            <a
              href={product.documentation.mainIndexUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 transition-colors hover:text-white"
              title={`${product.name} Documentation`}
            >
              <BookOpen className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:-translate-y-0.5" aria-hidden="true" />
              <span>Docs</span>
            </a>

            {primaryImpl && (
              <a
                href={primaryImpl.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 transition-colors hover:text-white"
                title={`Open ${primaryImpl.repoName} on GitHub`}
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltSurface>
  );
}
