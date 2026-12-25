import React from 'react';
import type { TechnologyId } from '../types/catalog';

export interface TechIconProps {
  className?: string;
}

const STROKE_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.65,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

export function PhpIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <ellipse cx="12" cy="12" rx="10" ry="6.2" />
      <path d="M6.2 14.4V9.8h1.9a1.3 1.3 0 0 1 0 2.6H6.2" />
      <path d="M10.8 14.4V8.8" />
      <path d="M10.8 11.4c.5-.8 1.9-.9 2.2 0v3" />
      <path d="M15.4 14.4V9.8h1.9a1.3 1.3 0 0 1 0 2.6h-1.9" />
    </svg>
  );
}

export function LaravelIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M4 6.5 8 4.2 12 6.5v5.2l4-2.3 4 2.3v4.6l-8 4.5-8-4.5V6.5Z" />
      <path d="M4 6.5 8 8.8l4-2.3" />
      <path d="M8 8.8v7.6l4 2.3" />
      <path d="M12 11.7 16 14l4-2.3" />
      <path d="M16 14v4.6" />
    </svg>
  );
}

export function FilamentIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
      <path d="M8.5 4v16" />
      <path d="M12 9h5" />
      <path d="M12 13h3.5" />
      <path d="M12 16.5h5" />
    </svg>
  );
}

export function LivewireIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M13.2 3.2 6.4 13h5.2l-.8 7.8 6.8-9.8h-5.2l.8-7.8Z" />
    </svg>
  );
}

export function SanctumIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M12 3 5 6v5.8c0 4.5 3 8.1 7 9.2 4-1.1 7-4.7 7-9.2V6l-7-3Z" />
      <path d="M9.5 12.2 11.3 14l3.6-3.8" />
    </svg>
  );
}

export function OctaneIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M12 3a9 9 0 1 0 9 9" />
      <path d="M12 12 18.5 5.5" />
      <circle cx="12" cy="12" r="1.8" />
    </svg>
  );
}

export function HorizonIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M3 15.5h18" />
      <path d="M6.5 15.5a5.5 5.5 0 0 1 11 0" />
      <path d="M12 5.5v2" />
      <path d="m6.8 8.3 1.4 1.4" />
      <path d="m17.2 8.3-1.4 1.4" />
      <path d="M5 19h14" />
    </svg>
  );
}

export function ReverbIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <circle cx="12" cy="12" r="2" />
      <path d="M8.5 8.5a5 5 0 0 0 0 7" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M5.7 5.7a9 9 0 0 0 0 12.6" />
      <path d="M18.3 5.7a9 9 0 0 1 0 12.6" />
    </svg>
  );
}

export function InertiaIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="m4.5 7.5 4.5 4.5-4.5 4.5" />
      <path d="m11.5 7.5 4.5 4.5-4.5 4.5" />
      <path d="M19.5 7.5v9" />
    </svg>
  );
}

export function ReactIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
    </svg>
  );
}

export function NextJsIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 16V8.5l7.8 9.2" />
      <path d="M15.5 8.5v4.3" />
    </svg>
  );
}

export function VueIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M3.5 5.5 12 20 20.5 5.5" />
      <path d="M7.8 5.5 12 12.8 16.2 5.5" />
    </svg>
  );
}

export function NuxtIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M3 18.5 9.8 6.5l5.4 9.5H3Z" />
      <path d="M11.6 18.5 15.6 11l5.4 7.5h-9.4Z" />
    </svg>
  );
}

export function TypeScriptIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path d="M7.5 11.2h4.6" />
      <path d="M9.8 11.2v5.6" />
      <path d="M16.8 12.1c-.4-.7-1.1-1-1.9-1-1 0-1.7.5-1.7 1.3 0 .8.6 1.1 1.8 1.4 1.2.3 1.9.7 1.9 1.6 0 .9-.8 1.5-2 1.5-.9 0-1.7-.3-2.1-1" />
    </svg>
  );
}

export function FlutterIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M13.5 3.5 5 12l2.8 2.8 11.3-11.3h-5.6Z" />
      <path d="M13.5 11.5 9.2 15.8 13.9 20.5h5.2l-4.7-4.7 4.3-4.3h-5.2Z" />
    </svg>
  );
}

export function DartIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M6.5 6.5h9l4.5 4.5v6.5l-2.5 2.5H11L6.5 15.5v-9Z" />
      <path d="M6.5 6.5 17.5 17.5" />
      <path d="M6.5 6.5 4 9v6.5L8.5 20" />
    </svg>
  );
}

export function TailwindIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M4 10.5c1-2.5 2.8-3.8 5.2-3.8 2.8 0 3.6 2.1 5 2.5 1.3.3 2.5-.1 3.6-1.4-1 2.5-2.8 3.8-5.2 3.8-2.8 0-3.6-2.1-5-2.5-1.3-.3-2.5.1-3.6 1.4Z" />
      <path d="M6.2 16.5c1-2.5 2.8-3.8 5.2-3.8 2.8 0 3.6 2.1 5 2.5 1.3.3 2.5-.1 3.6-1.4-1 2.5-2.8 3.8-5.2 3.8-2.8 0-3.6-2.1-5-2.5-1.3-.3-2.5.1-3.6 1.4Z" />
    </svg>
  );
}

export function ComposerIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M12 3.5 4.5 7.7v8.6L12 20.5l7.5-4.2V7.7L12 3.5Z" />
      <path d="M4.5 7.7 12 12l7.5-4.3" />
      <path d="M12 12v8.5" />
    </svg>
  );
}

export function OpenApiIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M9.5 8.8c-1.1 0-1.5.5-1.5 1.4v.6c0 .7-.4 1.2-1 1.2.6 0 1 .5 1 1.2v.6c0 .9.4 1.4 1.5 1.4" />
      <path d="M14.5 8.8c1.1 0 1.5.5 1.5 1.4v.6c0 .7.4 1.2 1 1.2-.6 0-1 .5-1 1.2v.6c0 .9-.4 1.4-1.5 1.4" />
    </svg>
  );
}

export function LaravelApiIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M9.5 9.2 7 12l2.5 2.8" />
      <path d="M14.5 9.2 17 12l-2.5 2.8" />
      <path d="m12.8 8.8-1.6 6.4" />
    </svg>
  );
}

export function ReactNativeIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.2" />
      <circle cx="12" cy="11" r="1" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="11" rx="3.4" ry="1.4" />
      <ellipse cx="12" cy="11" rx="3.4" ry="1.4" transform="rotate(60 12 11)" />
      <ellipse cx="12" cy="11" rx="3.4" ry="1.4" transform="rotate(120 12 11)" />
      <path d="M10.8 18h2.4" />
    </svg>
  );
}

export function DartMobileIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.2" />
      <path d="M9.5 8.5h3.8l2 2v3l-1.2 1.2h-3.4l-1.2-1.2v-5Z" />
      <path d="m9.5 8.5 4.8 4.8" />
      <path d="M10.8 18h2.4" />
    </svg>
  );
}

export function DartDesktopIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <rect x="3" y="4" width="18" height="12.5" rx="2" />
      <path d="M9.2 7.4h4.2l2.1 2.1v2.9l-1.1 1.1h-3.9l-1.3-1.3V7.4Z" />
      <path d="m9.2 7.4 5.2 5.2" />
      <path d="M8.5 20h7" />
      <path d="M12 16.5V20" />
    </svg>
  );
}

export function GoIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <path d="M2.8 9.2h2.4" />
      <path d="M2.2 12h2.8" />
      <path d="M3.2 14.8h2" />
      <path d="M12.5 9.2a3.3 3.3 0 1 0 .2 5.4V12h-2.5" />
      <circle cx="18.3" cy="12" r="3.1" />
    </svg>
  );
}

export function RustIcon({ className = 'h-4 w-4' }: TechIconProps) {
  return (
    <svg {...STROKE_PROPS} className={className}>
      <circle cx="12" cy="12" r="7.2" />
      <path d="M12 2.6v2.1" />
      <path d="M12 19.3v2.1" />
      <path d="M2.6 12h2.1" />
      <path d="M19.3 12h2.1" />
      <path d="m5.4 5.4 1.5 1.5" />
      <path d="m17.1 17.1 1.5 1.5" />
      <path d="m18.6 5.4-1.5 1.5" />
      <path d="m6.9 17.1-1.5 1.5" />
      <path d="M9.4 15.2V8.8h3.1a1.8 1.8 0 0 1 0 3.6H9.4" />
      <path d="m12.5 12.4 2.1 2.8" />
    </svg>
  );
}

const TECH_ID_ICON_MAP: Record<TechnologyId, React.ComponentType<TechIconProps>> = {
  'laravel-filament': LaravelIcon,
  'laravel-api': LaravelApiIcon,
  'laravel-inertia-react': ReactIcon,
  'laravel-inertia-vue': VueIcon,
  'next-react': NextJsIcon,
  'nuxt-vue': NuxtIcon,
  'mobile-react': ReactNativeIcon,
  'mobile-flutter': FlutterIcon,
  'dart-mobile': DartMobileIcon,
  'dart-desktop': DartDesktopIcon,
};

export function TechStackIcon({
  techId,
  className = 'h-4 w-4',
}: {
  techId: TechnologyId;
  className?: string;
}) {
  const Icon = TECH_ID_ICON_MAP[techId];
  return <Icon className={className} />;
}
