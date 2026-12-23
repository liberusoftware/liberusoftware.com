import { useEffect } from 'react';
import { TECH_MAP, findProductBySlug } from '../data/catalog';
import { ORGANIZATION } from '../data/organization';
import type { TechnologyId } from '../types/catalog';

export interface RouteMetaDescriptor {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  robots?: string;
  keywords?: string;
}

function upsertMetaByName(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetaByName(name: string) {
  const el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (el) {
    el.remove();
  }
}

function upsertMetaByProperty(property: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function resolveRouteMeta(pathname: string, search = ''): RouteMetaDescriptor {
  if (pathname === '/') {
    return {
      title: 'Liberu Software | Open-Source Product Catalogue & Technical Directory',
      description:
        'Open-source software ecosystem by Liberu Group Ltd. Explore 16 modular products across Laravel Filament, headless Laravel API, Inertia, Next.js, Nuxt, React Native, Flutter, and Dart.',
      canonicalPath: '/',
      ogType: 'website',
      robots: 'index, follow',
      keywords:
        'Liberu Software, Liberu Group, open-source ERP, Laravel Filament, headless Laravel API, modular software',
    };
  }

  if (pathname === '/products') {
    const params = new URLSearchParams(search);
    const category = params.get('category');
    const tech = params.get('tech') as TechnologyId | null;
    const techDef = tech ? TECH_MAP[tech] : undefined;

    if (category) {
      return {
        title: `${category} Products | Product Catalogue | Liberu Software`,
        description: `Explore open-source ${category} software products and verified GitHub implementations maintained by Liberu Software.`,
        canonicalPath: `/products?category=${encodeURIComponent(category)}`,
        ogType: 'website',
        robots: 'index, follow',
      };
    }

    if (techDef) {
      return {
        title: `${techDef.name} Implementations | Product Catalogue | Liberu Software`,
        description: `Browse Liberu Software products built on ${techDef.stack}, with verified GitHub repositories and documentation.`,
        canonicalPath: `/products?tech=${encodeURIComponent(techDef.id)}`,
        ogType: 'website',
        robots: 'index, follow',
      };
    }

    return {
      title: 'Product Catalogue & Technology Matrix | Liberu Software',
      description:
        'Browse all 16 open-source software products and compare all 10 verified technology implementations across Laravel Filament, Headless API, Inertia, Next.js, Nuxt, React Native, Flutter, and Dart.',
      canonicalPath: '/products',
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  if (pathname.startsWith('/products/')) {
    const slug = pathname.slice('/products/'.length);
    const product = findProductBySlug(slug);

    if (product) {
      return {
        title: `${product.name} | Open-Source ${product.category} | Liberu Software`,
        description: `${product.tagline}. Explore verified GitHub implementations, capabilities, and documentation for Liberu ${product.name}.`,
        canonicalPath: `/products/${product.routeSlug}`,
        ogType: 'article',
        robots: 'index, follow',
        keywords: `${product.name}, ${product.category}, ${product.replaces}, Liberu Software, open-source`,
      };
    }

    return {
      title: 'Product Not Found (404) | Liberu Software',
      description: `No verified Liberu Software product matched /products/${slug}. Browse all 16 open-source software products in the catalogue.`,
      canonicalPath: pathname,
      ogType: 'website',
      robots: 'noindex, nofollow',
    };
  }

  if (pathname === '/documentation') {
    return {
      title: 'Central Documentation Directory | Liberu Software',
      description:
        'Verified technical documentation, scope specifications, API modules, presentation guides, and user manuals from github.com/liberusoftware/documentation.',
      canonicalPath: '/documentation',
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  if (pathname === '/about') {
    return {
      title: 'About Liberu Software | Liberu Group Ltd',
      description:
        'Learn about Liberu Software, the non-profit open-source engineering initiative of Liberu Group Ltd headquartered in Swindon, United Kingdom.',
      canonicalPath: '/about',
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  if (pathname === '/contact') {
    return {
      title: 'Contact Engineering & Commercial Support | Liberu Software',
      description: `Get in touch with Liberu Software and ${ORGANIZATION.legalEntity} in Swindon, UK for technical support, custom development, or commercial deployment enquiries.`,
      canonicalPath: '/contact',
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  if (pathname === '/privacy-policy') {
    return {
      title: 'Privacy Policy | Liberu Software',
      description:
        'Privacy notice and UK GDPR data protection commitments for Liberu Software and Liberu Group Ltd.',
      canonicalPath: '/privacy-policy',
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  if (pathname === '/cookies') {
    return {
      title: 'Cookie Policy | Liberu Software',
      description:
        'Cookie usage, strictly necessary storage, and privacy preference controls for Liberu Software.',
      canonicalPath: '/cookies',
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  if (pathname === '/terms') {
    return {
      title: 'Terms & Conditions | Liberu Software',
      description:
        'Website terms of use, MIT open-source repository licensing, and Liberu Group SLA terms.',
      canonicalPath: '/terms',
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  if (pathname === '/refund-policy') {
    return {
      title: 'Refund & Commercial Terms Policy | Liberu Software',
      description:
        'Licensing transparency for free MIT open-source repositories and commercial service agreements delivered by Liberu Group Ltd.',
      canonicalPath: '/refund-policy',
      ogType: 'website',
      robots: 'index, follow',
    };
  }

  return {
    title: 'Page Not Found (404) | Liberu Software',
    description:
      'The requested page could not be found in the Liberu Software product catalogue and technical directory.',
    canonicalPath: pathname,
    ogType: 'website',
    robots: 'noindex, nofollow',
  };
}

export function applyDocumentMeta(meta: RouteMetaDescriptor): void {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : ORGANIZATION.websiteUrl;
  const canonicalUrl = `${origin}${meta.canonicalPath}`;

  document.title = meta.title;

  upsertMetaByName('description', meta.description);
  upsertMetaByName('robots', meta.robots ?? 'index, follow');
  upsertMetaByName('twitter:title', meta.title);
  upsertMetaByName('twitter:description', meta.description);

  if (meta.keywords) {
    upsertMetaByName('keywords', meta.keywords);
  } else {
    removeMetaByName('keywords');
  }

  upsertMetaByProperty('og:title', meta.title);
  upsertMetaByProperty('og:description', meta.description);
  upsertMetaByProperty('og:type', meta.ogType ?? 'website');
  upsertMetaByProperty('og:url', canonicalUrl);

  upsertCanonicalLink(canonicalUrl);
}

export function useRouteDocumentMeta(pathname: string, search = ''): RouteMetaDescriptor {
  const meta = resolveRouteMeta(pathname, search);

  useEffect(() => {
    applyDocumentMeta(meta);
  }, [
    meta.title,
    meta.description,
    meta.canonicalPath,
    meta.ogType,
    meta.robots,
    meta.keywords,
  ]);

  return meta;
}
