import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { PRODUCT_SLUG_ALIASES } from '../data/catalog';
import { applyDocumentMeta } from './documentMeta';
import { prefetchProduct } from './useCatalogFetch';

interface RouterContextValue {
  pathname: string;
  search: string;
  hash: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const ROUTE_ALIASES: Record<string, string> = {
  '/privacy': '/privacy-policy',
  '/cookie-policy': '/cookies',
  '/terms-and-conditions': '/terms',
  '/terms-of-service': '/terms',
  '/refunds': '/refund-policy',
};

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const cleaned = rawPath.replace(/\/+$/, '');
  if (ROUTE_ALIASES[cleaned]) {
    return ROUTE_ALIASES[cleaned];
  }
  if (cleaned.startsWith('/products/')) {
    const slug = cleaned.slice('/products/'.length);
    const canonical = PRODUCT_SLUG_ALIASES[slug];
    if (canonical) {
      return `/products/${canonical}`;
    }
  }
  return cleaned || '/';
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  }));

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: normalizePath(window.location.pathname),
        search: window.location.search,
        hash: window.location.hash,
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const url = new URL(to, window.location.origin);
    const nextPathname = normalizePath(url.pathname);
    const nextUrl = `${nextPathname}${url.search}${url.hash}`;

    const commit = () => {
      if (options?.replace) {
        window.history.replaceState({}, '', nextUrl);
      } else {
        window.history.pushState({}, '', nextUrl);
      }

      setLocationState({
        pathname: nextPathname,
        search: url.search,
        hash: url.hash,
      });
    };

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const doc = document as ViewTransitionDocument;

    if (!prefersReduced && typeof doc.startViewTransition === 'function' && !url.hash) {
      try {
        doc.startViewTransition(commit);
      } catch {
        commit();
      }
    } else {
      commit();
    }

    if (url.hash) {
      const targetId = url.hash.slice(1);
      let attempts = 0;
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        } else if (attempts < 15) {
          attempts += 1;
          window.setTimeout(scrollToTarget, 50);
        }
      };
      window.requestAnimationFrame(scrollToTarget);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    if (!locationState.hash) return;
    const targetId = locationState.hash.slice(1);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let attempts = 0;
    let timerId: number | undefined;
    const scrollToTarget = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      } else if (attempts < 15) {
        attempts += 1;
        timerId = window.setTimeout(scrollToTarget, 50);
      }
    };
    const rafId = window.requestAnimationFrame(scrollToTarget);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [locationState.pathname, locationState.hash]);

  return (
    <RouterContext.Provider
      value={{
        pathname: locationState.pathname,
        search: locationState.search,
        hash: locationState.hash,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    applyDocumentMeta({
      title,
      description,
      canonicalPath:
        typeof window !== 'undefined'
          ? `${window.location.pathname}${window.location.search}`
          : '/',
    });
  }, [title, description]);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, onMouseEnter, onFocus, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const triggerPrefetch = () => {
    if (to.startsWith('/products/')) {
      const slug = to.slice('/products/'.length).split(/[?#]/)[0];
      if (slug) {
        prefetchProduct(slug);
      }
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(event);
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a
      href={to}
      onClick={handleClick}
      onMouseEnter={(e) => {
        triggerPrefetch();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        triggerPrefetch();
        onFocus?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
