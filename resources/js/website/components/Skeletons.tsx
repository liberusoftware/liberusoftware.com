import React from 'react';

interface SkeletonBlockProps {
  className?: string;
}

export function SkeletonBlock({ className = '' }: SkeletonBlockProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer rounded-[8px] bg-[#283746]/45 ${className}`}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col justify-between rounded-[12px] border border-[rgba(170,181,194,0.16)] bg-[#14202d] p-6"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <SkeletonBlock className="h-3.5 w-28" />
          <SkeletonBlock className="h-3.5 w-10" />
        </div>

        <SkeletonBlock className="mt-4 h-6 w-44" />

        <div className="mt-3 space-y-2">
          <SkeletonBlock className="h-3.5 w-full" />
          <SkeletonBlock className="h-3.5 w-11/12" />
          <SkeletonBlock className="h-3.5 w-3/4" />
        </div>

        <div className="mt-5 space-y-2 border-t border-[rgba(170,181,194,0.14)] pt-4">
          <div className="flex items-center justify-between gap-3">
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="h-3 w-36" />
          </div>
          <div className="flex items-center justify-between gap-3">
            <SkeletonBlock className="h-3 w-20" />
            <SkeletonBlock className="h-3 w-32" />
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[rgba(170,181,194,0.14)] pt-4">
        <SkeletonBlock className="h-4 w-28" />
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-3.5 w-10" />
          <SkeletonBlock className="h-3.5 w-12" />
        </div>
      </div>
    </div>
  );
}

interface ProductListSkeletonProps {
  viewMode?: 'grid' | 'matrix';
  count?: number;
}

export function ProductListSkeleton({
  viewMode = 'grid',
  count = 6,
}: ProductListSkeletonProps) {
  if (viewMode === 'matrix') {
    return (
      <div
        role="status"
        aria-label="Loading product technology matrix"
        className="mt-6 overflow-hidden rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d]"
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(170,181,194,0.18)] bg-[#0c131b]">
                <th className="px-4 py-3.5">
                  <SkeletonBlock className="h-3.5 w-20" />
                </th>
                {Array.from({ length: 10 }).map((_, idx) => (
                  <th key={idx} className="px-3 py-3.5">
                    <SkeletonBlock className="mx-auto h-3.5 w-14" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(170,181,194,0.12)]">
              {Array.from({ length: 8 }).map((_, rowIdx) => (
                <tr key={rowIdx}>
                  <td className="px-4 py-3.5">
                    <SkeletonBlock className="h-4 w-32" />
                  </td>
                  {Array.from({ length: 10 }).map((_, colIdx) => (
                    <td key={colIdx} className="px-3 py-3.5 text-center">
                      <SkeletonBlock className="mx-auto h-4 w-4 rounded-full" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <span className="sr-only">Loading product matrix...</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label="Loading software products"
      className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
      <span className="sr-only">Loading product catalogue...</span>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product details"
      className="bg-[#101923] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(170,181,194,0.18)] pb-5">
          <div className="flex items-center gap-2">
            <SkeletonBlock className="h-3.5 w-14" />
            <SkeletonBlock className="h-3.5 w-3" />
            <SkeletonBlock className="h-3.5 w-16" />
            <SkeletonBlock className="h-3.5 w-3" />
            <SkeletonBlock className="h-3.5 w-28" />
          </div>
          <SkeletonBlock className="h-3.5 w-36" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <SkeletonBlock className="h-3.5 w-28" />
              <SkeletonBlock className="h-3.5 w-24" />
              <SkeletonBlock className="h-3.5 w-20" />
            </div>

            <SkeletonBlock className="mt-4 h-12 w-72 sm:w-96" />
            <SkeletonBlock className="mt-4 h-6 w-full max-w-xl" />

            <div className="mt-6 space-y-2.5">
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-11/12" />
              <SkeletonBlock className="h-4 w-4/5" />
            </div>

            <div className="mt-8 rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6">
              <SkeletonBlock className="h-4 w-48" />
              <div className="mt-3 space-y-2">
                <SkeletonBlock className="h-3.5 w-full" />
                <SkeletonBlock className="h-3.5 w-10/12" />
              </div>
              <SkeletonBlock className="mt-4 h-3 w-56" />
            </div>

            <div className="mt-10">
              <SkeletonBlock className="h-6 w-60" />
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="rounded-[10px] border border-[rgba(170,181,194,0.16)] bg-[#14202d] p-4"
                  >
                    <SkeletonBlock className="h-4 w-full" />
                    <SkeletonBlock className="mt-2 h-4 w-2/3" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6">
              <SkeletonBlock className="h-4 w-44" />
              <div className="mt-3 space-y-2">
                <SkeletonBlock className="h-3.5 w-full" />
                <SkeletonBlock className="h-3.5 w-4/5" />
              </div>
              <div className="mt-5 space-y-2.5">
                <SkeletonBlock className="h-11 w-full rounded-[10px]" />
                <SkeletonBlock className="h-11 w-full rounded-[10px]" />
                <SkeletonBlock className="h-11 w-full rounded-[10px]" />
              </div>
            </div>
          </aside>
        </div>
      </div>
      <span className="sr-only">Loading product details...</span>
    </div>
  );
}
