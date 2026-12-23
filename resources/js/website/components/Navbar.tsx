import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, type PanInfo } from 'motion/react';
import { ArrowRight, ChevronDown, ExternalLink, Github, Menu, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/catalog';
import { ORGANIZATION } from '../data/organization';
import { Link, useRouter } from '../lib/router';
import { BrandLogo } from './BrandLogo';
import { EDITORIAL_EASE, IconSwap } from './Interactions';

export function Navbar() {
  const { pathname } = useRouter();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [openMenu, setOpenMenu] = useState<'products' | 'group' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileGroupOpen, setMobileGroupOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isActive = (target: string) => {
    if (target === '/') return pathname === '/';
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const handleMobileDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y < -60 || info.velocity.y < -400) {
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(170,181,194,0.18)] bg-[#101923]/95 backdrop-blur-md">
      <motion.div
        aria-hidden="true"
        className="h-[2px] origin-left bg-[#91A8FF] will-change-transform"
        style={{ scaleX }}
      />

      {/* Strict 3-Zone Top Bar Contract */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark + Supplied Emblem */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap text-[#F5F4EF] focus:outline-none"
        >
          <BrandLogo
            size="sm"
            className="transition-transform duration-200 group-hover:scale-[1.04] group-hover:ring-[#91A8FF]/70"
          />
          <span className="text-[15px] font-bold tracking-tight text-white transition-colors group-hover:text-[#91A8FF]">
            Liberu Software
          </span>
        </Link>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav ref={navRef} aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {/* Products Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('products')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'products'}
              onClick={() => setOpenMenu((cur) => (cur === 'products' ? null : 'products'))}
              className={`relative flex min-h-[40px] items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive('/products') ? 'text-[#91A8FF]' : 'text-[#AAB5C2] hover:text-white'
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'products' ? 'rotate-180 text-[#91A8FF]' : ''
                }`}
                aria-hidden="true"
              />
              {isActive('/products') && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#91A8FF]"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </button>

            <AnimatePresence>
              {openMenu === 'products' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute left-1/2 top-full z-50 w-[780px] -translate-x-1/2 pt-3"
                >
                  <div className="rounded-[14px] border border-[rgba(170,181,194,0.22)] bg-[#101923] p-6 shadow-2xl">
                    <div className="mb-5 flex items-center justify-between border-b border-[rgba(170,181,194,0.16)] pb-4">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Open-Source Product Catalogue
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[#AAB5C2]">
                          16 software products · 10 technology tracks
                        </p>
                      </div>
                      <Link
                        to="/products"
                        className="learn-more-link text-xs font-semibold text-[#91A8FF]"
                      >
                        <span>View all 16 products</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                      {PRODUCT_CATEGORIES.map((category) => {
                        const items = PRODUCTS.filter((p) => p.category === category);
                        return (
                          <div key={category}>
                            <p className="mb-2 font-mono text-[11px] font-medium text-[#AAB5C2]">
                              {category}
                            </p>
                            <ul className="space-y-1">
                              {items.map((product) => (
                                <li key={product.routeSlug}>
                                  <Link
                                    to={`/products/${product.routeSlug}`}
                                    className={`block rounded-[7px] px-2.5 py-1.5 text-sm transition-all duration-150 ${
                                      pathname === `/products/${product.routeSlug}`
                                        ? 'bg-[#91A8FF]/15 font-semibold text-[#91A8FF]'
                                        : 'text-[#F5F4EF]/90 hover:translate-x-1 hover:bg-[#1a2736] hover:text-white'
                                    }`}
                                  >
                                    {product.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[rgba(170,181,194,0.14)] pt-4 text-xs">
                      <a
                        href={ORGANIZATION.githubOrgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 font-mono text-[#AAB5C2] transition-colors hover:text-[#91A8FF]"
                      >
                        <Github className="h-3.5 w-3.5 transition-transform duration-150 group-hover:scale-110" aria-hidden="true" />
                        <span>github.com/liberusoftware</span>
                        <ExternalLink className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </a>
                      <Link
                        to="/documentation"
                        className="learn-more-link font-medium text-[#F5F4EF] transition-colors hover:text-[#91A8FF]"
                      >
                        Documentation &amp; Architecture Guides →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Documentation & About */}
          {[
            { to: '/documentation', label: 'Documentation' },
            { to: '/about', label: 'About' },
          ].map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative flex min-h-[40px] items-center text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-[#91A8FF]' : 'hover-link-underline text-[#AAB5C2] hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#91A8FF]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}

          {/* Liberu Group Ecosystem Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('group')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'group'}
              onClick={() => setOpenMenu((cur) => (cur === 'group' ? null : 'group'))}
              className="relative flex min-h-[40px] items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 text-[#AAB5C2] transition-colors hover:text-white"
            >
              <span>Liberu Group</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'group' ? 'rotate-180 text-[#91A8FF]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openMenu === 'group' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute left-1/2 top-full z-50 w-[400px] -translate-x-1/2 pt-3"
                >
                  <div className="rounded-[14px] border border-[rgba(170,181,194,0.22)] bg-[#101923] p-5 shadow-2xl">
                    <div className="border-b border-[rgba(170,181,194,0.16)] pb-3">
                      <p className="font-mono text-[11px] text-[#91A8FF]">
                        {ORGANIZATION.legalEntity}
                      </p>
                      <p className="mt-0.5 text-xs text-[#AAB5C2]">
                        Four specialist operating divisions headquartered in Swindon, UK.
                      </p>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      {ORGANIZATION.groupDivisions.map((division) => (
                        <a
                          key={division.domain}
                          href={division.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start justify-between gap-3 rounded-[9px] px-3 py-2.5 transition-all duration-150 hover:translate-x-1 hover:bg-[#182433]"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white transition-colors group-hover:text-[#91A8FF]">
                              {division.name}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#AAB5C2]">
                              {division.role}
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-[#91A8FF]/85">
                              {division.domain}
                            </p>
                          </div>
                          <ExternalLink
                            className="mt-1 h-3.5 w-3.5 shrink-0 text-[#AAB5C2]/65 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#91A8FF]"
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact */}
          <Link
            to="/contact"
            className={`relative flex min-h-[40px] items-center text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              isActive('/contact')
                ? 'text-[#91A8FF]'
                : 'hover-link-underline text-[#AAB5C2] hover:text-white'
            }`}
          >
            <span>Contact</span>
            {isActive('/contact') && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#91A8FF]"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/products"
            className="hover-btn hidden min-h-[40px] items-center justify-center rounded-[10px] bg-[#F5F4EF] px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 text-[#101923] hover:bg-[#91A8FF] lg:inline-flex"
          >
            Explore Catalogue
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[rgba(170,181,194,0.22)] bg-[#14202d] text-[#F5F4EF] transition-colors hover:border-[#91A8FF] lg:hidden"
          >
            <IconSwap
              active={mobileOpen}
              defaultIcon={<Menu className="h-5 w-5" aria-hidden="true" />}
              activeIcon={<X className="h-5 w-5" aria-hidden="true" />}
            />
          </button>
        </div>
      </div>

      {/* Mobile Swipe-to-Dismiss Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.25, bottom: 0 }}
            onDragEnd={handleMobileDragEnd}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="max-h-[82vh] overflow-y-auto border-t border-[rgba(170,181,194,0.18)] bg-[#101923] px-4 py-5 pb-safe lg:hidden"
          >
            <div className="flex flex-col space-y-1">
              <Link
                to="/"
                className={`min-h-[44px] flex items-center rounded-[9px] px-3 text-sm font-medium ${
                  isActive('/')
                    ? 'bg-[#91A8FF]/15 text-[#91A8FF]'
                    : 'text-[#F5F4EF] hover:bg-[#182433]'
                }`}
              >
                Home
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((v) => !v)}
                  className="flex min-h-[44px] w-full items-center justify-between rounded-[9px] px-3 text-sm font-medium text-[#F5F4EF] hover:bg-[#182433]"
                >
                  <span>Products (16)</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileProductsOpen ? 'rotate-180 text-[#91A8FF]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="ml-3 overflow-hidden border-l border-[rgba(170,181,194,0.18)] pl-4"
                    >
                      <div className="space-y-4 py-3">
                        <Link
                          to="/products"
                          className="block text-xs font-semibold text-[#91A8FF]"
                        >
                          All 16 Products &amp; 16×10 Matrix →
                        </Link>
                        {PRODUCT_CATEGORIES.map((category) => (
                          <div key={category} className="space-y-1">
                            <p className="font-mono text-[11px] text-[#AAB5C2]">{category}</p>
                            <div className="grid grid-cols-1 gap-0.5">
                              {PRODUCTS.filter((p) => p.category === category).map((product) => (
                                <Link
                                  key={product.routeSlug}
                                  to={`/products/${product.routeSlug}`}
                                  className="py-1.5 text-sm text-[#F5F4EF]/85 hover:text-[#91A8FF]"
                                >
                                  {product.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                { to: '/documentation', label: 'Documentation' },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`min-h-[44px] flex items-center rounded-[9px] px-3 text-sm font-medium ${
                    isActive(item.to)
                      ? 'bg-[#91A8FF]/15 text-[#91A8FF]'
                      : 'text-[#F5F4EF] hover:bg-[#182433]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile Liberu Group Divisions */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileGroupOpen((v) => !v)}
                  className="flex min-h-[44px] w-full items-center justify-between rounded-[9px] px-3 text-sm font-medium text-[#F5F4EF] hover:bg-[#182433]"
                >
                  <span>Liberu Group Divisions</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileGroupOpen ? 'rotate-180 text-[#91A8FF]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {mobileGroupOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="ml-3 overflow-hidden border-l border-[rgba(170,181,194,0.18)] pl-4"
                    >
                      <div className="space-y-2 py-2.5">
                        {ORGANIZATION.groupDivisions.map((div) => (
                          <a
                            key={div.domain}
                            href={div.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between py-1.5 text-sm text-[#F5F4EF]/85 hover:text-[#91A8FF]"
                          >
                            <span>{div.name}</span>
                            <ExternalLink className="h-3.5 w-3.5 text-[#AAB5C2]" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href={ORGANIZATION.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-between rounded-[9px] px-3 text-sm font-medium text-[#F5F4EF] hover:bg-[#182433]"
              >
                <span>GitHub Organisation</span>
                <ExternalLink className="h-4 w-4 text-[#AAB5C2]" aria-hidden="true" />
              </a>

              <div className="pt-3">
                <Link
                  to="/products"
                  className="flex min-h-[44px] w-full items-center justify-center rounded-[10px] bg-[#F5F4EF] px-4 py-2.5 text-sm font-semibold text-[#101923]"
                >
                  Explore Catalogue
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
