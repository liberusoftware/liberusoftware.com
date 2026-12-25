export type ProductCategory =
  | 'Finance & ERP'
  | 'Commerce & Customer'
  | 'Operations & Cloud'
  | 'Content & Community'
  | 'Developer Foundations'
  | 'Creative & Interactive';

export type ImplementationTier = 'fullstack' | 'api' | 'presentation';

export type TechnologyId =
  | 'laravel-filament'
  | 'laravel-api'
  | 'laravel-inertia-react'
  | 'laravel-inertia-vue'
  | 'next-react'
  | 'nuxt-vue'
  | 'mobile-react'
  | 'mobile-flutter'
  | 'dart-mobile'
  | 'dart-desktop';

export type ImplementationStatus =
  | 'active'
  | 'foundation'
  | 'proposed'
  | 'skeleton'
  | 'unpublished-404';

export type ProductMaturity = 'Production Active' | 'Foundation Host' | 'Under Development' | 'Architecture & Clients';

export interface TechnologyDefinition {
  id: TechnologyId;
  name: string;
  shortName: string;
  tier: ImplementationTier;
  tierLabel: string;
  language: string;
  stack: string;
  description: string;
  presentationGuideUrl: string;
  wayfinderUrl: string;
}

export interface ProductImplementation {
  techId: TechnologyId;
  repoName: string;
  repoUrl: string;
  cloneCommand: string;
  status: ImplementationStatus;
  statusLabel: string;
  summary: string;
  docUrl: string;
  secondaryDocUrl?: string;
  secondaryDocLabel?: string;
  wayfinderUrl?: string;
  isAvailable: boolean;
}

export interface ProductDocumentationLinks {
  mainIndexUrl: string;
  scopeDocUrl: string;
  scopeDocLabel: string;
  coreModuleUrl: string;
  featuresDocUrl: string;
  apiDocUrl: string;
  filamentDocUrl: string;
  livewireDocUrl: string;
  userGuideUrl: string | null;
  extraArchitectureUrl?: string;
  extraArchitectureLabel?: string;
}

export interface SoftwareProduct {
  routeSlug: string;
  repoSlug: string;
  docSlug: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  maturity: ProductMaturity;
  license: string;
  filamentStars: number | null;
  replaces: string;
  summary: string;
  problemSolved: string;
  features: string[];
  documentation: ProductDocumentationLinks;
  implementations: ProductImplementation[];
}

export interface StandalonePackage {
  name: string;
  repoUrl: string;
  stack: string;
  stars: number | null;
  category: 'Genealogy & DNA' | 'Developer Tooling' | 'Documentation & Web';
  description: string;
}

export interface DocumentationGuide {
  title: string;
  category: 'Architecture & Standards' | 'Presentation Guides' | 'Developer Operations';
  url: string;
  description: string;
}
