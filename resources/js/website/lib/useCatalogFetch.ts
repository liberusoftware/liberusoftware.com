import { useCallback, useEffect, useState } from 'react';
import { PRODUCTS, PRODUCT_SLUG_ALIASES, findProductBySlug } from '../data/catalog';
import type { SoftwareProduct } from '../types/catalog';

const SHORTLIST_KEY = 'liberu_saved_products_v1';

/**
 * Product catalogue data is bundled statically alongside the UI, so prefetching
 * is a no-op and navigation transitions happen with zero network wait.
 */
export function prefetchProduct(_rawSlug: string): void {
  // Bundled catalog resolves synchronously.
}

export function useProductsList() {
  const [products] = useState<SoftwareProduct[]>(() => PRODUCTS);
  const retry = useCallback(() => {
    // Bundled catalog is always available synchronously.
  }, []);

  return {
    products,
    loading: false,
    revalidating: false,
    error: null as string | null,
    retry,
  };
}

export function useProductDetail(rawSlug: string) {
  const canonicalSlug = PRODUCT_SLUG_ALIASES[rawSlug] ?? rawSlug;
  const product = findProductBySlug(canonicalSlug) ?? null;
  const retry = useCallback(() => {
    // Bundled catalog is always available synchronously.
  }, []);

  return {
    product,
    loading: false,
    notFound: product === null,
    error: null as string | null,
    retry,
  };
}

/**
 * Optimistic product shortlist / bookmark state synced across components
 * via custom storage events, enabling real Save/Like micro-interactions + Undo.
 */
const shortlistListeners = new Set<() => void>();

function readShortlist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SHORTLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
  } catch {
    return [];
  }
}

function writeShortlist(slugs: string[]): void {
  try {
    window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(slugs));
  } catch {
    // Ignore storage quota / private mode failures
  }
  shortlistListeners.forEach((fn) => fn());
}

export function useProductShortlist() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => readShortlist());

  useEffect(() => {
    const sync = () => setSavedSlugs(readShortlist());
    shortlistListeners.add(sync);
    window.addEventListener('storage', sync);
    return () => {
      shortlistListeners.delete(sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const isSaved = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);

  const setSaved = useCallback((slug: string, shouldSave: boolean) => {
    const current = readShortlist();
    const exists = current.includes(slug);
    if (shouldSave && !exists) {
      writeShortlist([...current, slug]);
    } else if (!shouldSave && exists) {
      writeShortlist(current.filter((s) => s !== slug));
    }
  }, []);

  const toggleSaved = useCallback((slug: string): boolean => {
    const current = readShortlist();
    const nextSaved = !current.includes(slug);
    if (nextSaved) {
      writeShortlist([...current, slug]);
    } else {
      writeShortlist(current.filter((s) => s !== slug));
    }
    return nextSaved;
  }, []);

  return { savedSlugs, isSaved, setSaved, toggleSaved };
}
