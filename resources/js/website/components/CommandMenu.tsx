import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Command,
  Compass,
  ExternalLink,
  Layers,
  Search,
  X,
} from 'lucide-react';
import { DOCUMENTATION_GUIDES, PRODUCTS, TECHNOLOGIES } from '../data/catalog';
import { ORGANIZATION } from '../data/organization';
import { useRouter } from '../lib/router';
import { useProductShortlist } from '../lib/useCatalogFetch';
import { EDITORIAL_EASE } from './Interactions';

export function openCommandMenu() {
  window.dispatchEvent(new CustomEvent('liberu:open-command-menu'));
}

interface CommandItem {
  id: string;
  group: 'Shortlisted' | 'Products' | 'Technology Tracks' | 'Pages & Docs';
  title: string;
  subtitle: string;
  action: () => void;
  external?: boolean;
}

export function CommandMenu() {
  const { navigate } = useRouter();
  const { savedSlugs } = useProductShortlist();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === 'Escape' && open) {
        event.preventDefault();
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('liberu:open-command-menu', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('liberu:open-command-menu', onCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const q = query.trim().toLowerCase();
    const list: CommandItem[] = [];

    const closeAndNavigate = (to: string) => {
      setOpen(false);
      navigate(to);
    };

    const closeAndOpenExternal = (url: string) => {
      setOpen(false);
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
    };

    if (!q && savedSlugs.length > 0) {
      for (const slug of savedSlugs) {
        const prod = PRODUCTS.find((p) => p.routeSlug === slug);
        if (prod) {
          list.push({
            id: `saved-${prod.routeSlug}`,
            group: 'Shortlisted',
            title: prod.name,
            subtitle: `${prod.category} · ${prod.maturity}`,
            action: () => closeAndNavigate(`/products/${prod.routeSlug}`),
          });
        }
      }
    }

    for (const product of PRODUCTS) {
      if (
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.replaces.toLowerCase().includes(q) ||
        product.routeSlug.toLowerCase().includes(q)
      ) {
        list.push({
          id: `product-${product.routeSlug}`,
          group: 'Products',
          title: product.name,
          subtitle: `${product.category} · Alternative to ${product.replaces}`,
          action: () => closeAndNavigate(`/products/${product.routeSlug}`),
        });
      }
    }

    for (const tech of TECHNOLOGIES) {
      if (
        !q ||
        tech.name.toLowerCase().includes(q) ||
        tech.id.toLowerCase().includes(q) ||
        tech.stack.toLowerCase().includes(q)
      ) {
        list.push({
          id: `tech-${tech.id}`,
          group: 'Technology Tracks',
          title: tech.name,
          subtitle: tech.stack,
          action: () => closeAndNavigate(`/products?tech=${tech.id}`),
        });
      }
    }

    const systemsLanguages = [
      {
        id: 'systems-go',
        title: 'Go (Golang)',
        subtitle: 'Goroutines · net/http · gRPC · Static Linux Binaries & CLI Tooling',
        keywords: 'go golang concurrency microservices grpc cli workers infrastructure',
      },
      {
        id: 'systems-rust',
        title: 'Rust',
        subtitle: 'Tokio Async · Cargo · WebAssembly (WASM) · Memory-Safe Native Compute',
        keywords: 'rust tokio wasm webassembly memory safety parser genomics native ffi',
      },
    ];

    for (const lang of systemsLanguages) {
      if (
        !q ||
        lang.title.toLowerCase().includes(q) ||
        lang.subtitle.toLowerCase().includes(q) ||
        lang.keywords.includes(q)
      ) {
        list.push({
          id: lang.id,
          group: 'Technology Tracks',
          title: lang.title,
          subtitle: lang.subtitle,
          action: () => closeAndNavigate('/#systems-stack'),
        });
      }
    }

    const staticPages: Array<{ title: string; subtitle: string; to?: string; url?: string }> = [
      { title: 'All 16 Software Products', subtitle: 'Directory & 16×10 stack matrix', to: '/products' },
      { title: 'Central Documentation Hub', subtitle: 'Scopes, API references & user guides', to: '/documentation' },
      { title: 'About Liberu Software', subtitle: 'Liberu Group Ltd · Swindon, UK', to: '/about' },
      { title: 'Contact Engineering Desk', subtitle: 'Submit enquiry or message WhatsApp', to: '/contact' },
      { title: 'GitHub Organisation', subtitle: 'github.com/liberusoftware', url: ORGANIZATION.githubOrgUrl },
      { title: 'Privacy Policy', subtitle: 'UK GDPR & zero-telemetry commitment', to: '/privacy-policy' },
      { title: 'Terms & Conditions', subtitle: 'MIT open-source licensing & SLAs', to: '/terms' },
      { title: 'Refund & Commercial Terms', subtitle: 'Open-source & written agreements', to: '/refund-policy' },
      ...DOCUMENTATION_GUIDES.slice(0, 4).map((g) => ({
        title: g.title,
        subtitle: g.category,
        url: g.url,
      })),
    ];

    for (const page of staticPages) {
      if (
        !q ||
        page.title.toLowerCase().includes(q) ||
        page.subtitle.toLowerCase().includes(q)
      ) {
        list.push({
          id: `page-${page.title}`,
          group: 'Pages & Docs',
          title: page.title,
          subtitle: page.subtitle,
          external: Boolean(page.url),
          action: () =>
            page.url ? closeAndOpenExternal(page.url) : closeAndNavigate(page.to || '/'),
        });
      }
    }

    return list.slice(0, 28);
  }, [query, savedSlugs, navigate]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
    } else if (event.key === 'Enter' && items[activeIndex]) {
      event.preventDefault();
      items[activeIndex].action();
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 500) {
      setOpen(false);
    }
  };

  const grouped = useMemo(() => {
    const map = new Map<CommandItem['group'], Array<CommandItem & { flatIndex: number }>>();
    items.forEach((item, idx) => {
      const arr = map.get(item.group) ?? [];
      arr.push({ ...item, flatIndex: idx });
      map.set(item.group, arr);
    });
    return Array.from(map.entries());
  }, [items]);

  const groupIcon = (group: CommandItem['group']) => {
    if (group === 'Shortlisted') return <Bookmark className="h-3.5 w-3.5 text-[#91A8FF]" />;
    if (group === 'Products') return <Layers className="h-3.5 w-3.5 text-[#91A8FF]" />;
    if (group === 'Technology Tracks') return <Compass className="h-3.5 w-3.5 text-[#91A8FF]" />;
    return <BookOpen className="h-3.5 w-3.5 text-[#91A8FF]" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick directory command menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#080d13]/75 p-0 backdrop-blur-sm sm:items-start sm:p-6 sm:pt-[12vh]"
        >
          <motion.div
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-t-2xl border border-[rgba(170,181,194,0.22)] bg-[#101923] shadow-2xl sm:rounded-[14px] pb-safe sm:pb-0"
          >
            {/* Mobile swipe handle */}
            <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[#AAB5C2]/30" />
            </div>

            {/* Combobox input row */}
            <div className="flex items-center gap-3 border-b border-[rgba(170,181,194,0.18)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#91A8FF]" aria-hidden="true" />
              <input
                ref={inputRef}
                role="combobox"
                aria-expanded="true"
                aria-controls="liberu-command-listbox"
                aria-activedescendant={items[activeIndex]?.id}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search 16 products, 10 technology tracks, or documentation..."
                className="w-full bg-transparent text-sm text-white placeholder-[#AAB5C2]/70 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear query"
                  className="hit-slop rounded p-1 text-[#AAB5C2] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="hidden rounded border border-[rgba(170,181,194,0.22)] px-2 py-0.5 font-mono text-[11px] text-[#AAB5C2] hover:text-white sm:inline-block"
              >
                ESC
              </button>
            </div>

            {/* Results listbox */}
            <div
              id="liberu-command-listbox"
              role="listbox"
              className="max-h-[58vh] overflow-y-auto p-2"
            >
              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-semibold text-white">No matches for &ldquo;{query}&rdquo;</p>
                  <p className="mt-1 text-xs text-[#AAB5C2]">
                    Try searching for Accounting, CRM, Filament, Next.js, or Documentation.
                  </p>
                </div>
              ) : (
                grouped.map(([groupName, groupItems]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <div className="flex items-center gap-2 px-3 py-2 font-mono text-[11px] font-medium text-[#AAB5C2]">
                      {groupIcon(groupName)}
                      <span>{groupName}</span>
                    </div>
                    <div className="space-y-0.5">
                      {groupItems.map((item) => {
                        const active = item.flatIndex === activeIndex;
                        return (
                          <button
                            key={item.id}
                            id={item.id}
                            role="option"
                            aria-selected={active}
                            type="button"
                            onMouseEnter={() => setActiveIndex(item.flatIndex)}
                            onClick={item.action}
                            className={`flex min-h-[44px] w-full items-center justify-between gap-4 rounded-[9px] px-3 py-2.5 text-left transition-colors ${
                              active
                                ? 'bg-[#1a2736] text-white'
                                : 'text-[#F5F4EF]/90 hover:bg-[#162230]'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{item.title}</p>
                              <p className="truncate text-xs text-[#AAB5C2]">{item.subtitle}</p>
                            </div>
                            {item.external ? (
                              <ExternalLink
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  active ? 'text-[#91A8FF]' : 'text-[#AAB5C2]/60'
                                }`}
                              />
                            ) : (
                              <ArrowRight
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  active ? 'text-[#91A8FF]' : 'text-[#AAB5C2]/60'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer shortcut hints */}
            <div className="hidden items-center justify-between border-t border-[rgba(170,181,194,0.16)] bg-[#0c131b] px-4 py-2.5 font-mono text-[11px] text-[#AAB5C2] sm:flex">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded border border-[rgba(170,181,194,0.25)] px-1.5 py-0.5 text-[10px]">
                    ↑↓
                  </kbd>
                  <span>Navigate</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded border border-[rgba(170,181,194,0.25)] px-1.5 py-0.5 text-[10px]">
                    ↵
                  </kbd>
                  <span>Open</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[#91A8FF]">
                <Command className="h-3 w-3" aria-hidden="true" />
                <span>Liberu Technical Directory</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
