import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from '../lib/router';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  rightSlot?: React.ReactNode;
  surface?: 'dark' | 'light';
  className?: string;
}

export function Breadcrumb({
  items,
  rightSlot,
  surface = 'dark',
  className = '',
}: BreadcrumbProps) {
  const isLight = surface === 'light';

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-4 border-b pb-5 ${
        isLight ? 'border-[#101923]/12' : 'border-[rgba(170,181,194,0.18)]'
      } ${className}`}
    >
      <nav aria-label="Breadcrumb">
        <ol
          itemScope
          itemType="https://schema.org/BreadcrumbList"
          className={`flex flex-wrap items-center gap-1.5 font-mono text-xs ${
            isLight ? 'text-[#283746]/80' : 'text-[#AAB5C2]'
          }`}
        >
          <li
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
            className="inline-flex items-center"
          >
            <Link
              to="/"
              itemProp="item"
              className={`inline-flex items-center gap-1.5 rounded px-1 py-0.5 transition-colors ${
                isLight
                  ? 'text-[#283746] hover:text-[#101923]'
                  : 'text-[#AAB5C2] hover:text-[#91A8FF]'
              }`}
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span itemProp="name">Home</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>

          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            const position = String(idx + 2);

            return (
              <li
                key={`${item.label}-${idx}`}
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
                className="inline-flex items-center gap-1.5"
              >
                <ChevronRight
                  className={`h-3.5 w-3.5 ${isLight ? 'text-[#283746]/45' : 'text-[#AAB5C2]/45'}`}
                  aria-hidden="true"
                />
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    itemProp="item"
                    className={`rounded px-1 py-0.5 transition-colors ${
                      isLight
                        ? 'text-[#283746] hover:text-[#101923]'
                        : 'text-[#AAB5C2] hover:text-[#91A8FF]'
                    }`}
                  >
                    <span itemProp="name">{item.label}</span>
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    itemProp="name"
                    className={`px-1 py-0.5 font-medium ${
                      isLight ? 'text-[#101923]' : 'text-[#F5F4EF]'
                    }`}
                  >
                    {item.label}
                  </span>
                )}
                <meta itemProp="position" content={position} />
              </li>
            );
          })}
        </ol>
      </nav>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
