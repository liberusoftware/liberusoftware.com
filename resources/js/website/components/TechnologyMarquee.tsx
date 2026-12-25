import React from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ORGANIZATION } from '../data/organization';
import { Link } from '../lib/router';
import type { TechnologyId } from '../types/catalog';
import {
  ComposerIcon,
  DartIcon,
  FilamentIcon,
  FlutterIcon,
  GoIcon,
  HorizonIcon,
  InertiaIcon,
  LaravelIcon,
  LivewireIcon,
  NextJsIcon,
  NuxtIcon,
  OctaneIcon,
  OpenApiIcon,
  PhpIcon,
  ReactIcon,
  ReverbIcon,
  RustIcon,
  SanctumIcon,
  TailwindIcon,
  TypeScriptIcon,
  VueIcon,
  type TechIconProps,
} from './TechIcons';

interface MarqueeItem {
  label: string;
  techFilter?: TechnologyId;
  to?: string;
  icon: React.ComponentType<TechIconProps>;
}

const VERIFIED_STACK_ITEMS: MarqueeItem[] = [
  { label: 'PHP 8.5', techFilter: 'laravel-filament', icon: PhpIcon },
  { label: 'Laravel 13', techFilter: 'laravel-filament', icon: LaravelIcon },
  { label: 'Filament 5', techFilter: 'laravel-filament', icon: FilamentIcon },
  { label: 'Livewire 4', techFilter: 'laravel-filament', icon: LivewireIcon },
  { label: 'Go', to: '/#systems-stack', icon: GoIcon },
  { label: 'Rust', to: '/#systems-stack', icon: RustIcon },
  { label: 'Laravel Sanctum', techFilter: 'laravel-api', icon: SanctumIcon },
  { label: 'Laravel Octane', techFilter: 'laravel-api', icon: OctaneIcon },
  { label: 'Laravel Horizon', techFilter: 'laravel-api', icon: HorizonIcon },
  { label: 'Laravel Reverb', techFilter: 'laravel-api', icon: ReverbIcon },
  { label: 'OpenAPI REST', techFilter: 'laravel-api', icon: OpenApiIcon },
  { label: 'Inertia 3', techFilter: 'laravel-inertia-react', icon: InertiaIcon },
  { label: 'React 19', techFilter: 'laravel-inertia-react', icon: ReactIcon },
  { label: 'Next.js SSR', techFilter: 'next-react', icon: NextJsIcon },
  { label: 'Vue 3', techFilter: 'laravel-inertia-vue', icon: VueIcon },
  { label: 'Nuxt 4', techFilter: 'nuxt-vue', icon: NuxtIcon },
  { label: 'TypeScript', techFilter: 'next-react', icon: TypeScriptIcon },
  { label: 'React Native (Expo)', techFilter: 'mobile-react', icon: ReactIcon },
  { label: 'Flutter Mobile', techFilter: 'mobile-flutter', icon: FlutterIcon },
  { label: 'Dart Multi-OS', techFilter: 'dart-desktop', icon: DartIcon },
  { label: 'Tailwind CSS', techFilter: 'laravel-inertia-react', icon: TailwindIcon },
  { label: 'Composer Modules', techFilter: 'laravel-filament', icon: ComposerIcon },
];

function MarqueeSequence({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div aria-hidden={duplicate || undefined} className="flex shrink-0 items-center">
      {VERIFIED_STACK_ITEMS.map((item) => {
        const Icon = item.icon;
        const destination = item.to ?? `/products?tech=${item.techFilter}`;
        return (
          <React.Fragment key={`${duplicate ? 'dup' : 'orig'}-${item.label}`}>
            <Link
              to={destination}
              tabIndex={duplicate ? -1 : undefined}
              className="group inline-flex min-h-[42px] items-center gap-2.5 px-5 font-mono text-xs font-medium tracking-tight text-[#AAB5C2] transition-all duration-150 hover:-translate-y-0.5 hover:text-white whitespace-nowrap shrink-0"
            >
              <Icon className="h-4 w-4 shrink-0 text-[#91A8FF]/85 transition-all duration-150 group-hover:scale-110 group-hover:text-[#91A8FF]" />
              <span>{item.label}</span>
            </Link>
            <span
              aria-hidden="true"
              className="select-none font-mono text-xs text-[rgba(170,181,194,0.28)]"
            >
              /
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function TechnologyMarquee() {
  return (
    <div
      aria-label="Verified Liberu Software technology stack"
      className="liberu-marquee-container relative overflow-hidden border-y border-[rgba(170,181,194,0.18)] bg-[#0d151e] py-3.5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0d151e] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0d151e] to-transparent sm:w-24"
      />

      <div className="liberu-marquee-track">
        <MarqueeSequence />
        <MarqueeSequence duplicate />
      </div>
    </div>
  );
}

/* Secondary Ecosystem & Verified Products Marquee (Reverse Loop, Dark or Porcelain Surface) */
interface EcosystemMarqueeProps {
  variant?: 'products' | 'group';
  surface?: 'dark' | 'light';
}

export function EcosystemMarquee({
  variant = 'products',
  surface = 'light',
}: EcosystemMarqueeProps) {
  const isLight = surface === 'light';

  const renderSequence = (duplicate = false) => {
    if (variant === 'group') {
      const repeatedDivisions = [
        ...ORGANIZATION.groupDivisions,
        ...ORGANIZATION.groupDivisions,
        ...ORGANIZATION.groupDivisions,
      ];
      return (
        <div aria-hidden={duplicate || undefined} className="flex shrink-0 items-center">
          {repeatedDivisions.map((div, idx) => (
            <React.Fragment key={`${duplicate ? 'dup' : 'orig'}-${div.domain}-${idx}`}>
              <a
                href={div.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={duplicate ? -1 : undefined}
                className={`group inline-flex min-h-[40px] items-center gap-2.5 px-6 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 ${
                  isLight
                    ? 'text-[#283746] hover:text-[#101923]'
                    : 'text-[#AAB5C2] hover:text-white'
                }`}
              >
                <span className="font-semibold">{div.name}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isLight ? 'text-[oklch(0.45_0.165_264)]' : 'text-[#91A8FF]'
                  }`}
                >
                  {div.domain}
                </span>
                <ExternalLink
                  className="h-3 w-3 opacity-60 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
              <span
                aria-hidden="true"
                className={`select-none font-mono text-xs ${
                  isLight ? 'text-[#101923]/20' : 'text-[rgba(170,181,194,0.28)]'
                }`}
              >
                ·
              </span>
            </React.Fragment>
          ))}
        </div>
      );
    }

    return (
      <div aria-hidden={duplicate || undefined} className="flex shrink-0 items-center">
        {PRODUCTS.map((product) => (
          <React.Fragment key={`${duplicate ? 'dup' : 'orig'}-${product.routeSlug}`}>
            <Link
              to={`/products/${product.routeSlug}`}
              tabIndex={duplicate ? -1 : undefined}
              className={`group inline-flex min-h-[40px] items-center gap-2.5 px-5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 ${
                isLight
                  ? 'text-[#283746] hover:text-[#101923]'
                  : 'text-[#AAB5C2] hover:text-white'
              }`}
            >
              <Layers
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:scale-110 ${
                  isLight ? 'text-[oklch(0.45_0.165_264)]' : 'text-[#91A8FF]'
                }`}
                aria-hidden="true"
              />
              <span className="font-semibold">{product.name}</span>
              <span
                className={`font-mono text-[11px] ${
                  isLight ? 'text-[#283746]/65' : 'text-[#AAB5C2]/70'
                }`}
              >
                {product.category}
              </span>
            </Link>
            <span
              aria-hidden="true"
              className={`select-none font-mono text-xs ${
                isLight ? 'text-[#101923]/20' : 'text-[rgba(170,181,194,0.28)]'
              }`}
            >
              /
            </span>
          </React.Fragment>
        ))}
      </div>
    );
  };

  return (
    <div
      aria-label={
        variant === 'group'
          ? 'Liberu Group operating divisions'
          : 'Verified Liberu Software products'
      }
      className={`liberu-marquee-container relative overflow-hidden border-y py-3 ${
        isLight
          ? 'border-[#101923]/12 bg-[#ECEAE2]'
          : 'border-[rgba(170,181,194,0.16)] bg-[#0d151e]'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r to-transparent sm:w-20 ${
          isLight ? 'from-[#ECEAE2]' : 'from-[#0d151e]'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l to-transparent sm:w-20 ${
          isLight ? 'from-[#ECEAE2]' : 'from-[#0d151e]'
        }`}
      />

      <div className="liberu-marquee-track-reverse">
        {renderSequence(false)}
        {renderSequence(true)}
      </div>
    </div>
  );
}
