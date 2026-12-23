import React from 'react';
import { ORGANIZATION } from '../data/organization';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md';
  surface?: 'dark' | 'light';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  xs: 'h-7 w-7',
  sm: 'h-9 w-9',
  md: 'h-10 w-10',
};

export function BrandLogo({ size = 'sm', surface = 'dark', className = '' }: BrandLogoProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 aspect-square items-center justify-center overflow-hidden rounded-full bg-[#0b121a] ring-1 transition-colors duration-200 ${
        surface === 'light'
          ? 'ring-[#101923]/20'
          : 'ring-[rgba(170,181,194,0.28)]'
      } ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={ORGANIZATION.logoPath}
        alt="Liberu Software official emblem"
        width={1080}
        height={1080}
        decoding="async"
        className="h-full w-full object-cover select-none"
      />
    </span>
  );
}
