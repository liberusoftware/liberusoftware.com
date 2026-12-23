import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  Check,
  Code2,
  ExternalLink,
  Layers,
  Plus,
  Search,
  Server,
  Smartphone,
  X,
} from 'lucide-react';
import { ORGANIZATION } from '../data/organization';
import { Link } from '../lib/router';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const SNAPPY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* 1. 3D Tilt Surface (Subtle, interruptible, reduced-motion safe) */
interface TiltSurfaceProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltSurface({ children, className = '', maxTilt = 3.2 }: TiltSurfaceProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 24,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: 950 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`h-full will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* 2. Input Clear with Dissolve */
interface DissolveSearchInputProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  surface?: 'dark' | 'light';
  className?: string;
}

export function DissolveSearchInput({
  id,
  value,
  onChange,
  placeholder,
  ariaLabel,
  surface = 'dark',
  className = '',
}: DissolveSearchInputProps) {
  const [dissolving, setDissolving] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const prefersReduced = useReducedMotion();

  const handleClear = () => {
    if (!value) return;
    if (prefersReduced) {
      onChange('');
      inputRef.current?.focus();
      return;
    }
    setDissolving(true);
    window.setTimeout(() => {
      onChange('');
      setDissolving(false);
      inputRef.current?.focus();
    }, 150);
  };

  const isLight = surface === 'light';

  return (
    <div className={`relative ${className}`}>
      <Search
        aria-hidden="true"
        className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
          isLight ? 'text-[#283746]/70' : 'text-[#AAB5C2]'
        }`}
      />
      <input
        ref={inputRef}
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        style={{
          opacity: dissolving ? 0.12 : 1,
          filter: dissolving ? 'blur(3px)' : 'none',
          transition: 'opacity 150ms ease, filter 150ms ease, border-color 180ms ease',
        }}
        className={`min-h-[44px] w-full rounded-[10px] border py-2.5 pl-10 pr-10 text-sm transition-colors focus:outline-none ${
          isLight
            ? 'border-[#101923]/15 bg-white text-[#101923] placeholder-[#283746]/55 focus:border-[#101923]/55'
            : 'border-[rgba(170,181,194,0.2)] bg-[#14202d] text-white placeholder-[#AAB5C2]/70 focus:border-[#91A8FF]'
        }`}
      />
      <AnimatePresence>
        {value.length > 0 && (
          <motion.button
            type="button"
            onClick={handleClear}
            aria-label="Clear search query"
            initial={{ opacity: 0, scale: 0.72, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.65, filter: 'blur(4px)' }}
            transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
            className={`hit-slop absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md transition-colors ${
              isLight
                ? 'text-[#283746] hover:bg-[#101923]/8 hover:text-[#101923]'
                : 'text-[#AAB5C2] hover:bg-white/10 hover:text-white'
            }`}
          >
            <X className="h-3.5 w-3.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 3. Zero-Shift Smooth Count-Up Counter (0 -> Verified Target, Tabular Figures) */
interface NumberPopInProps {
  value: number | string;
  prefix?: string;
  suffix?: string;
  className?: string;
  delay?: number;
  durationMs?: number;
  immediate?: boolean;
  formatCommas?: boolean;
}

const NUMBER_FORMATTER = new Intl.NumberFormat('en-GB');

export function NumberPopIn({
  value,
  prefix = '',
  suffix = '',
  className = '',
  delay = 0,
  durationMs = 1500,
  immediate = false,
  formatCommas = true,
}: NumberPopInProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const numericTarget = typeof value === 'number' ? value : Number.NaN;
  const isNumeric = Number.isFinite(numericTarget);

  const [inViewport, setInViewport] = useState<boolean>(immediate);
  const [displayValue, setDisplayValue] = useState<number>(0);

  useEffect(() => {
    if (immediate) {
      setInViewport(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    if (typeof window === 'undefined' || typeof window.IntersectionObserver === 'undefined') {
      setInViewport(true);
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInViewport(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  useEffect(() => {
    if (!isNumeric || !inViewport) return;

    setDisplayValue(0);
    let rafId = 0;
    let startTime = 0;
    const delayMs = Math.round(delay * 1000) + 120;

    const timerId = window.setTimeout(() => {
      const step = (now: number) => {
        if (!startTime) startTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Smooth ease-out curve (no bounce) for clear, readable count progression from 0
        const eased = 1 - Math.pow(1 - progress, 2.6);
        setDisplayValue(Math.round(eased * numericTarget));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValue(numericTarget);
        }
      };
      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [inViewport, isNumeric, numericTarget, delay, durationMs]);

  const formatNum = (num: number) => (formatCommas ? NUMBER_FORMATTER.format(num) : String(num));
  const finalFormatted = isNumeric
    ? `${prefix}${formatNum(numericTarget)}${suffix}`
    : `${prefix}${value}${suffix}`;

  if (!isNumeric) {
    return (
      <span ref={ref} className={`inline-block font-mono tabular-nums ${className}`}>
        {finalFormatted}
      </span>
    );
  }

  return (
    <motion.span
      ref={ref}
      initial={prefersReduced ? false : { opacity: 0.4, y: 6 }}
      animate={inViewport ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 6 }}
      transition={{ duration: 0.42, delay, ease: EDITORIAL_EASE }}
      className={`inline-grid font-mono tabular-nums ${className}`}
    >
      {/* Invisible final-width ghost prevents any horizontal layout shift during count-up */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 select-none">
        {finalFormatted}
      </span>
      <span className="col-start-1 row-start-1">
        {prefix}
        {formatNum(displayValue)}
        {suffix}
      </span>
    </motion.span>
  );
}

/* 4. Text State Swap */
interface TextStateSwapProps {
  stateKey: string;
  text: string;
  className?: string;
}

export function TextStateSwap({ stateKey, text, className = '' }: TextStateSwapProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`relative inline-flex overflow-hidden ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={stateKey}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
          className="inline-block whitespace-nowrap"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* 5. Restrained Geometric Confetti Burst (Verified Enquiry Receipt) */
const CONFETTI_PARTICLES = [
  { x: -52, y: -44, r: -28, color: '#91A8FF', w: 6, h: 3 },
  { x: -24, y: -62, r: 22, color: '#101923', w: 5, h: 5 },
  { x: 12, y: -68, r: -16, color: '#91A8FF', w: 7, h: 3 },
  { x: 46, y: -48, r: 34, color: '#283746', w: 5, h: 5 },
  { x: 64, y: -18, r: 42, color: '#91A8FF', w: 6, h: 3 },
  { x: -64, y: -14, r: -38, color: '#AAB5C2', w: 5, h: 3 },
  { x: -34, y: -32, r: 18, color: '#91A8FF', w: 4, h: 4 },
  { x: 32, y: -34, r: -24, color: '#AAB5C2', w: 6, h: 3 },
  { x: 0, y: -54, r: 10, color: '#283746', w: 4, h: 6 },
  { x: -16, y: -48, r: -44, color: '#91A8FF', w: 5, h: 3 },
  { x: 22, y: -52, r: 28, color: '#101923', w: 4, h: 4 },
  { x: 54, y: -32, r: -18, color: '#91A8FF', w: 5, h: 3 },
];

export function ConfettiBurst({ active }: { active: boolean }) {
  const prefersReduced = useReducedMotion();
  if (!active || prefersReduced) return null;

  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 z-10">
      {CONFETTI_PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{
            x: p.x,
            y: [0, p.y, p.y + 24],
            scale: [0, 1.05, 0.75],
            opacity: [1, 1, 0],
            rotate: p.r,
          }}
          transition={{
            duration: 0.85,
            delay: idx * 0.018,
            ease: EDITORIAL_EASE,
          }}
          style={{
            backgroundColor: p.color,
            width: p.w,
            height: p.h,
            borderRadius: 1.5,
          }}
          className="absolute block"
        />
      ))}
    </span>
  );
}

/* 6. Gooey Plus Reveal (Organic progressive disclosure / FAQ accordion) */
interface GooeyPlusRevealProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  surface?: 'dark' | 'light';
}

export function GooeyPlusReveal({
  title,
  subtitle,
  children,
  defaultOpen = false,
  surface = 'dark',
}: GooeyPlusRevealProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();
  const isLight = surface === 'light';

  return (
    <div
      className={`border-b transition-colors ${
        isLight ? 'border-[#101923]/12' : 'border-[rgba(170,181,194,0.18)]'
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((v) => !v)}
        className="group flex min-h-[56px] w-full items-center justify-between gap-6 py-5 text-left"
      >
        <div className="min-w-0">
          <span
            className={`block text-base font-semibold tracking-tight transition-colors ${
              isLight
                ? 'text-[#101923] group-hover:text-[oklch(0.45_0.165_264)]'
                : 'text-white group-hover:text-[#91A8FF]'
            }`}
          >
            {title}
          </span>
          {subtitle && (
            <span
              className={`mt-0.5 block font-mono text-xs ${
                isLight ? 'text-[#283746]/70' : 'text-[#AAB5C2]'
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>

        <motion.span
          animate={{
            rotate: open ? 45 : 0,
            borderRadius: open ? '50%' : '10px',
            scale: open ? 1.04 : 1,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
            open
              ? isLight
                ? 'border-[#101923] bg-[#101923] text-[#F5F4EF]'
                : 'border-[#91A8FF] bg-[#91A8FF] text-[#101923]'
              : isLight
              ? 'border-[#101923]/20 bg-white text-[#101923] group-hover:border-[#101923]'
              : 'border-[rgba(170,181,194,0.24)] bg-[#14202d] text-[#F5F4EF] group-hover:border-[#91A8FF]'
          }`}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={contentId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="overflow-hidden"
          >
            <div
              className={`pb-6 pr-12 text-sm leading-relaxed prose-measure ${
                isLight ? 'text-[#283746]' : 'text-[#AAB5C2]'
              }`}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 7. Icon Swap */
interface IconSwapProps {
  active: boolean;
  defaultIcon: React.ReactNode;
  activeIcon: React.ReactNode;
}

export function IconSwap({ active, defaultIcon, activeIcon }: IconSwapProps) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <span className="inline-flex items-center justify-center">{active ? activeIcon : defaultIcon}</span>;
  }

  return (
    <span className="relative inline-flex items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={active ? 'active' : 'default'}
          initial={{ scale: 0.65, opacity: 0, rotate: -14 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.65, opacity: 0, rotate: 14 }}
          transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
          className="inline-flex items-center justify-center"
        >
          {active ? activeIcon : defaultIcon}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* 8. Animated Success Check */
export function SuccessCheck({ className = 'h-6 w-6' }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="1.75"
        initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      />
      <motion.path
        d="M7.5 12.4l2.9 2.9 6.1-6.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.28, delay: 0.18, ease: EDITORIAL_EASE }}
      />
    </svg>
  );
}

/* 9. Avatar Group Hover (Liberu Group Operating Divisions — real divisions, no fabricated people) */
const DIVISION_MARKS = [
  { code: 'LS', domain: 'liberusoftware.com', label: 'Liberu Software — Open-Source Ecosystem' },
  { code: 'LH', domain: 'liberuhosting.com', label: 'Liberu Hosting — Managed Infrastructure' },
  { code: 'LV', domain: 'liberuservices.com', label: 'Liberu Services — Engineering Consultancy' },
  { code: 'LG', domain: 'liberugroup.com', label: 'Liberu Group — UK Holding Organisation' },
];

export function DivisionAvatarGroup({ surface = 'dark' }: { surface?: 'dark' | 'light' }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const isLight = surface === 'light';

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center -space-x-2">
        {DIVISION_MARKS.map((mark, idx) => {
          const division = ORGANIZATION.groupDivisions.find((d) => d.domain === mark.domain);
          const isHovered = hoveredIdx === idx;
          return (
            <motion.a
              key={mark.code}
              href={division?.url || ORGANIZATION.groupWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={mark.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              animate={{
                y: isHovered ? -5 : 0,
                scale: isHovered ? 1.08 : 1,
                zIndex: isHovered ? 20 : 10 - idx,
              }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-semibold tracking-tight transition-colors ${
                isLight
                  ? isHovered
                    ? 'border-[#101923] bg-[#101923] text-[#F5F4EF]'
                    : 'border-[#F5F4EF] bg-[#283746] text-[#F5F4EF]'
                  : isHovered
                  ? 'border-[#91A8FF] bg-[#91A8FF] text-[#101923]'
                  : 'border-[#101923] bg-[#1c2937] text-[#F5F4EF]'
              }`}
            >
              {mark.code}
            </motion.a>
          );
        })}
      </div>

      <div className="min-w-0 text-xs">
        <p className={`font-medium ${isLight ? 'text-[#101923]' : 'text-white'}`}>
          {hoveredIdx !== null
            ? DIVISION_MARKS[hoveredIdx].label
            : 'Four Constituent Liberu Group Divisions'}
        </p>
        <p className={`font-mono text-[11px] ${isLight ? 'text-[#283746]/75' : 'text-[#AAB5C2]'}`}>
          {hoveredIdx !== null
            ? DIVISION_MARKS[hoveredIdx].domain
            : 'Swindon, United Kingdom · liberugroup.com'}
        </p>
      </div>
    </div>
  );
}

/* 10. Card Stack Hover (3 Real Liberu Implementation Tiers) */
const STACK_TIERS = [
  {
    id: 'laravel-filament',
    index: '01',
    title: 'Primary Full-Stack Hosts',
    repoPattern: 'project-*-laravel-filament',
    summary: 'PHP 8.5, Laravel 13, Filament 5 & Livewire 4 administrative suites.',
    icon: Server,
  },
  {
    id: 'laravel-api',
    index: '02',
    title: 'Headless Laravel APIs',
    repoPattern: 'project-*-laravel-api',
    summary: 'Sanctum, Octane, Horizon & Reverb JSON backends decoupled from UI.',
    icon: Code2,
  },
  {
    id: 'next-react',
    index: '03',
    title: '8 Cross-Platform Clients',
    repoPattern: 'Inertia · Next · Nuxt · RN · Flutter · Dart',
    summary: 'Web SSR, mobile & Linux/macOS/Windows desktop skeletons.',
    icon: Smartphone,
  },
];

export function TierCardStack() {
  const [hovered, setHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setActiveIndex(null);
      }}
      className="relative space-y-3"
    >
      {STACK_TIERS.map((tier, idx) => {
        const Icon = tier.icon;
        const isFocused = activeIndex === idx;
        const offsetX = !prefersReduced && hovered ? (idx - 1) * 6 : 0;

        return (
          <motion.div
            key={tier.id}
            animate={
              prefersReduced
                ? undefined
                : {
                    x: isFocused ? 8 : offsetX,
                    scale: isFocused ? 1.015 : 1,
                  }
            }
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <Link
              to={`/products?tech=${tier.id}`}
              className="group block rounded-[12px] border border-[#101923]/14 bg-white p-5 transition-colors hover:border-[#101923]/40"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 text-xs text-[#283746]">
                    <span className="font-mono font-semibold text-[oklch(0.45_0.165_264)] tabular-nums">
                      {tier.index}.
                    </span>
                    <span className="font-mono text-[11px]">{tier.repoPattern}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold tracking-tight text-[#101923] group-hover:text-[oklch(0.45_0.165_264)]">
                    {tier.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#283746]">{tier.summary}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#101923]/12 bg-[#F5F4EF] text-[#101923] transition-colors group-hover:bg-[#101923] group-hover:text-[#F5F4EF]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}

/* 11. Error State Shake */
interface ErrorShakeProps {
  shakeKey: number;
  children: React.ReactNode;
  className?: string;
}

export function ErrorShake({ shakeKey, children, className = '' }: ErrorShakeProps) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      key={shakeKey}
      initial={false}
      animate={
        shakeKey > 0 && !prefersReduced
          ? { x: [0, -7, 7, -5, 5, -2, 0] }
          : { x: 0 }
      }
      transition={{ duration: 0.36, ease: SNAPPY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* 12. Editorial Image with BlurHash-like LQIP Shimmer, Optional Subtle Parallax & Fallback */
interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  caption?: string;
  priority?: boolean;
  parallax?: boolean;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  className = '',
  caption,
  priority = false,
  parallax = false,
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const enableParallax = parallax && !prefersReduced;

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] ${aspectClass}`}
      >
        {!loaded && !failed && (
          <div
            aria-hidden="true"
            className="skeleton-shimmer absolute inset-0"
            style={{
              backgroundColor: '#162230',
            }}
          />
        )}

        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#14202d] p-6 text-center">
            <Layers className="h-7 w-7 text-[#91A8FF]" aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold text-[#F5F4EF]">Liberu Software</p>
            <p className="mt-1 max-w-xs text-xs text-[#AAB5C2]">{alt}</p>
          </div>
        ) : (
          <motion.div
            style={enableParallax ? { y: parallaxY } : undefined}
            className={`h-full w-full will-change-transform ${enableParallax ? 'scale-[1.06]' : ''}`}
          >
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`h-full w-full object-cover transition-all duration-700 ease-out ${
                loaded ? 'scale-100 opacity-100 blur-0' : 'scale-[1.03] opacity-0 blur-md'
              }`}
            />
          </motion.div>
        )}
      </div>

      {caption && (
        <figcaption className="mt-2.5 flex items-center justify-between gap-4 font-mono text-[11px] text-[#AAB5C2]">
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}

/* 18. Optimistic Shortlist / Like Bookmark Button */
interface ShortlistButtonProps {
  saved: boolean;
  onToggle: () => void;
  productName: string;
  surface?: 'dark' | 'light';
  showLabel?: boolean;
}

export function ShortlistButton({
  saved,
  onToggle,
  productName,
  surface = 'dark',
  showLabel = false,
}: ShortlistButtonProps) {
  const prefersReduced = useReducedMotion();
  const isLight = surface === 'light';

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileTap={prefersReduced ? undefined : { scale: 0.9 }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${productName} from shortlist` : `Save ${productName} to shortlist`}
      title={saved ? 'Remove from shortlist' : 'Save to shortlist'}
      className={`hit-slop inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
        saved
          ? isLight
            ? 'border-[#101923] bg-[#101923] text-[#F5F4EF]'
            : 'border-[#91A8FF]/50 bg-[#91A8FF]/15 text-[#91A8FF]'
          : isLight
          ? 'border-[#101923]/15 bg-white text-[#283746] hover:border-[#101923]/40 hover:text-[#101923]'
          : 'border-[rgba(170,181,194,0.18)] bg-transparent text-[#AAB5C2] hover:border-[#91A8FF]/45 hover:text-white'
      }`}
    >
      <motion.span
        key={saved ? 'saved' : 'unsaved'}
        initial={prefersReduced ? false : { scale: 0.72 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 520, damping: 20 }}
        className="inline-flex"
      >
        <Bookmark
          className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
          aria-hidden="true"
        />
      </motion.span>
      {showLabel && (
        <TextStateSwap stateKey={saved ? 'saved' : 'save'} text={saved ? 'Shortlisted' : 'Shortlist'} />
      )}
    </motion.button>
  );
}

/* 19. Learn-More Hover Link */
interface LearnMoreLinkProps {
  to?: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function LearnMoreLink({ to, href, children, className = '' }: LearnMoreLinkProps) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`learn-more-link group text-sm font-semibold whitespace-nowrap ${className}`}
      >
        <span>{children}</span>
        <ExternalLink
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <Link
      to={to || '/'}
      className={`learn-more-link group text-sm font-semibold whitespace-nowrap ${className}`}
    >
      <span>{children}</span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}

/* 20. Animated Tactile Checkbox */
interface AnimatedCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
  description?: string;
  surface?: 'dark' | 'light';
  error?: string;
}

export function AnimatedCheckbox({
  id,
  checked,
  onChange,
  label,
  description,
  surface = 'light',
  error,
}: AnimatedCheckboxProps) {
  const prefersReduced = useReducedMotion();
  const isLight = surface === 'light';

  return (
    <div>
      <label
        htmlFor={id}
        className="flex cursor-pointer items-start gap-3 py-1 select-none"
      >
        <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="peer sr-only"
          />
          <motion.span
            animate={{
              scale: checked && !prefersReduced ? [1, 0.9, 1] : 1,
            }}
            transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
            className={`flex h-5 w-5 items-center justify-center rounded-[6px] border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#91A8FF] peer-focus-visible:ring-offset-2 ${
              checked
                ? isLight
                  ? 'border-[#101923] bg-[#101923] text-[#F5F4EF]'
                  : 'border-[#91A8FF] bg-[#91A8FF] text-[#101923]'
                : error
                ? 'border-rose-500 bg-transparent'
                : isLight
                ? 'border-[#101923]/30 bg-white'
                : 'border-[rgba(170,181,194,0.35)] bg-[#14202d]'
            }`}
          >
            <svg viewBox="0 0 14 14" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
              <motion.path
                d="M2.5 7.2L5.6 10.2L11.5 3.8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{
                  pathLength: checked ? 1 : 0,
                  opacity: checked ? 1 : 0,
                }}
                transition={{ duration: prefersReduced ? 0 : 0.18, ease: EDITORIAL_EASE }}
              />
            </svg>
          </motion.span>
        </span>

        <span className="min-w-0 text-xs leading-relaxed">
          <span className={`block font-medium ${isLight ? 'text-[#101923]' : 'text-[#F5F4EF]'}`}>
            {label}
          </span>
          {description && (
            <span className={`mt-0.5 block ${isLight ? 'text-[#283746]/80' : 'text-[#AAB5C2]'}`}>
              {description}
            </span>
          )}
        </span>
      </label>
      {error && <p className="mt-1 pl-8 text-xs font-medium text-rose-600">{error}</p>}
    </div>
  );
}

/* Helper Copy Action with Icon Swap + Text State Swap */
interface CopyActionButtonProps {
  onCopy: () => Promise<void> | void;
  idleLabel: string;
  copiedLabel?: string;
  icon: React.ReactNode;
  className?: string;
}

export function CopyActionButton({
  onCopy,
  idleLabel,
  copiedLabel = 'Copied',
  icon,
  className = '',
}: CopyActionButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    await onCopy();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      <IconSwap
        active={copied}
        defaultIcon={icon}
        activeIcon={<Check className="h-3.5 w-3.5 text-[#91A8FF]" aria-hidden="true" />}
      />
      <TextStateSwap stateKey={copied ? 'copied' : 'idle'} text={copied ? copiedLabel : idleLabel} />
    </button>
  );
}
