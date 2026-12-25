import type {
  DocumentationGuide,
  ProductCategory,
  ProductImplementation,
  SoftwareProduct,
  StandalonePackage,
  TechnologyDefinition,
  TechnologyId,
} from '../types/catalog.ts';
import { ORGANIZATION } from './organization.ts';

const DOC_BASE = ORGANIZATION.documentationBlobBase;
const GH_ORG = ORGANIZATION.githubOrgUrl;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Finance & ERP',
  'Commerce & Customer',
  'Operations & Cloud',
  'Content & Community',
  'Developer Foundations',
  'Creative & Interactive',
];

export const TECHNOLOGIES: TechnologyDefinition[] = [
  {
    id: 'laravel-filament',
    name: 'Laravel + Filament',
    shortName: 'Laravel Filament',
    tier: 'fullstack',
    tierLabel: 'Primary Full-Stack Host',
    language: 'PHP 8.5',
    stack: 'PHP 8.5 · Laravel 13 · Filament 5 · Livewire 4',
    description:
      'Primary full-stack application combining domain backend logic, Eloquent models, Filament administration panels, and Livewire interactive interfaces.',
    presentationGuideUrl: `${DOC_BASE}/guides/presentation/BLADE_LIVEWIRE_FILAMENT.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/laravel-filament.md`,
  },
  {
    id: 'laravel-api',
    name: 'Laravel API (Headless)',
    shortName: 'Laravel API',
    tier: 'api',
    tierLabel: 'Headless HTTP/JSON Backend',
    language: 'PHP 8.5',
    stack: 'PHP 8.5 · Laravel 13 · Sanctum · Octane · Horizon · Reverb',
    description:
      'Dedicated headless backend exposing Sanctum-authenticated REST APIs and webhooks without Filament or Livewire UI dependencies.',
    presentationGuideUrl: `${DOC_BASE}/guides/ARCHITECTURE.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/laravel-api.md`,
  },
  {
    id: 'laravel-inertia-react',
    name: 'Laravel Inertia + React',
    shortName: 'Inertia React',
    tier: 'presentation',
    tierLabel: 'Web Presentation Skeleton',
    language: 'PHP / TypeScript',
    stack: 'Laravel · Inertia 3 · React 19 · Tailwind CSS',
    description:
      'Server-driven Inertia 3 presentation layer rendered with React 19 components, configured to consume the product domain modules.',
    presentationGuideUrl: `${DOC_BASE}/guides/presentation/INERTIA.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/laravel-inertia-react.md`,
  },
  {
    id: 'laravel-inertia-vue',
    name: 'Laravel Inertia + Vue',
    shortName: 'Inertia Vue',
    tier: 'presentation',
    tierLabel: 'Web Presentation Skeleton',
    language: 'PHP / TypeScript',
    stack: 'Laravel · Inertia 3 · Vue 3 · Tailwind CSS',
    description:
      'Server-driven Inertia 3 presentation layer built with Vue 3 Composition API and Tailwind CSS over the Laravel host.',
    presentationGuideUrl: `${DOC_BASE}/guides/presentation/INERTIA.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/laravel-inertia-vue.md`,
  },
  {
    id: 'next-react',
    name: 'Next.js (React)',
    shortName: 'Next.js',
    tier: 'presentation',
    tierLabel: 'SSR Web Client Skeleton',
    language: 'TypeScript',
    stack: 'Next.js · React · TypeScript',
    description:
      'Decoupled SSR and App Router frontend client skeleton built to connect directly to the product headless Laravel API implementation.',
    presentationGuideUrl: `${DOC_BASE}/guides/presentation/NEXTJS.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/next-react.md`,
  },
  {
    id: 'nuxt-vue',
    name: 'Nuxt (Vue 3)',
    shortName: 'Nuxt',
    tier: 'presentation',
    tierLabel: 'SSR Web Client Skeleton',
    language: 'TypeScript',
    stack: 'Nuxt 4 · Vue 3 · TypeScript',
    description:
      'Decoupled universal Vue frontend client skeleton designed to consume the product REST API endpoints via Nuxt 4.',
    presentationGuideUrl: `${DOC_BASE}/guides/presentation/NUXT.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/nuxt-vue.md`,
  },
  {
    id: 'mobile-react',
    name: 'React Native (Expo)',
    shortName: 'React Native',
    tier: 'presentation',
    tierLabel: 'Mobile Client Skeleton',
    language: 'TypeScript',
    stack: 'React Native · Expo · TypeScript',
    description:
      'Cross-platform iOS and Android Expo client skeleton connecting to the headless Laravel API via bearer token authentication.',
    presentationGuideUrl: `${DOC_BASE}/guides/presentation/REACT_NATIVE.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/mobile-react.md`,
  },
  {
    id: 'mobile-flutter',
    name: 'Flutter Mobile Client',
    shortName: 'Flutter Mobile',
    tier: 'presentation',
    tierLabel: 'Mobile Client Skeleton',
    language: 'Dart',
    stack: 'Flutter · Dart · iOS / Android',
    description:
      'Mobile-first Flutter application skeleton engineered for consuming the product Laravel REST API on iOS and Android devices.',
    presentationGuideUrl: `${DOC_BASE}/guides/presentation/FLUTTER.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/mobile-flutter.md`,
  },
  {
    id: 'dart-mobile',
    name: 'Dart Mobile Host',
    shortName: 'Dart Mobile',
    tier: 'presentation',
    tierLabel: 'Dart Mobile Target',
    language: 'Dart',
    stack: 'Dart · Flutter Mobile Runtime',
    description:
      'Pure Dart mobile target host scaffold aligned with the Liberu cross-platform client architecture and API contracts.',
    presentationGuideUrl: `${DOC_BASE}/guides/presentation/DART.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/dart-mobile.md`,
  },
  {
    id: 'dart-desktop',
    name: 'Dart Desktop Host',
    shortName: 'Dart Desktop',
    tier: 'presentation',
    tierLabel: 'Desktop Client Skeleton',
    language: 'Dart / C++',
    stack: 'Dart · Flutter Desktop · Linux / macOS / Windows',
    description:
      'Multi-OS desktop client scaffold targeting Linux, macOS, and Windows workspaces via native Flutter desktop runners.',
    presentationGuideUrl: `${DOC_BASE}/guides/presentation/DART.md`,
    wayfinderUrl: `${DOC_BASE}/projects/wayfinders/dart-desktop.md`,
  },
];

export const TECH_MAP: Record<TechnologyId, TechnologyDefinition> = TECHNOLOGIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<TechnologyId, TechnologyDefinition>
);

interface RawProductSeed {
  routeSlug: string;
  repoSlug: string;
  docSlug: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  maturity: SoftwareProduct['maturity'];
  license: string;
  filamentStars: number | null;
  replaces: string;
  summary: string;
  problemSolved: string;
  features: string[];
  scopeDocFile: string;
  hasUserGuide: boolean;
  extraArchitectureUrl?: string;
  extraArchitectureLabel?: string;
  backendStatusOverride?: {
    filamentStatus: ProductImplementation['status'];
    filamentLabel: string;
    filamentSummary: string;
    apiStatus: ProductImplementation['status'];
    apiLabel: string;
    apiSummary: string;
  };
}

const TECH_DOC_PATH_MAP: Record<TechnologyId, string> = {
  'laravel-filament': 'filament/README.md',
  'laravel-api': 'api/README.md',
  'laravel-inertia-react': 'react/README.md',
  'laravel-inertia-vue': 'vue/README.md',
  'next-react': 'nextjs/README.md',
  'nuxt-vue': 'nuxt/README.md',
  'mobile-react': 'react-native/README.md',
  'mobile-flutter': 'flutter/README.md',
  'dart-mobile': 'flutter/README.md',
  'dart-desktop': 'flutter/README.md',
};

function buildImplementations(seed: RawProductSeed): ProductImplementation[] {
  return TECHNOLOGIES.map((tech): ProductImplementation => {
    const repoName = `project-${seed.repoSlug}-${tech.id}`;
    const repoUrl = `${GH_ORG}/${repoName}`;
    const cloneCommand = `git clone ${repoUrl}.git`;

    // Verified doc path overrides from documentation repo inspection
    let docUrl = `${DOC_BASE}/projects/${seed.docSlug}/${TECH_DOC_PATH_MAP[tech.id]}`;
    if (
      seed.routeSlug === 'ecommerce' &&
      (tech.id === 'dart-mobile' || tech.id === 'dart-desktop')
    ) {
      docUrl = `${DOC_BASE}/projects/ecommerce/${tech.id}/README.md`;
    } else if (tech.id === 'dart-mobile' || tech.id === 'dart-desktop') {
      docUrl = `${DOC_BASE}/guides/presentation/DART.md`;
    }

    if (tech.id === 'laravel-filament') {
      const status = seed.backendStatusOverride?.filamentStatus ?? 'active';
      const statusLabel = seed.backendStatusOverride?.filamentLabel ?? 'Primary Full-Stack';
      const summary =
        seed.backendStatusOverride?.filamentSummary ??
        `Full-stack Laravel 13 and Filament 5 application for ${seed.name}, providing domain models, admin panels, Livewire UI, and modular business logic.`;

      return {
        techId: tech.id,
        repoName,
        repoUrl,
        cloneCommand,
        status,
        statusLabel,
        summary,
        docUrl,
        secondaryDocUrl: `${DOC_BASE}/projects/${seed.docSlug}/livewire/README.md`,
        secondaryDocLabel: 'Livewire Docs',
        wayfinderUrl: tech.wayfinderUrl,
        isAvailable: status !== 'unpublished-404',
      };
    }

    if (tech.id === 'laravel-api') {
      const status = seed.backendStatusOverride?.apiStatus ?? 'active';
      const statusLabel = seed.backendStatusOverride?.apiLabel ?? 'Headless API';
      const summary =
        seed.backendStatusOverride?.apiSummary ??
        `Headless Laravel 13 HTTP/JSON backend for ${seed.name} with Sanctum auth, Octane, Horizon, and Reverb endpoints for external clients.`;

      return {
        techId: tech.id,
        repoName,
        repoUrl,
        cloneCommand,
        status,
        statusLabel,
        summary,
        docUrl,
        wayfinderUrl: tech.wayfinderUrl,
        isAvailable: status !== 'unpublished-404',
      };
    }

    return {
      techId: tech.id,
      repoName,
      repoUrl,
      cloneCommand,
      status: 'skeleton',
      statusLabel: 'Presentation Skeleton',
      summary: `${tech.name} client scaffold for ${seed.name}. Connects to ${seed.repoSlug} domain services via the Wayfinder setup guide.`,
      docUrl,
      secondaryDocUrl: tech.presentationGuideUrl,
      secondaryDocLabel: `${tech.shortName} Guide`,
      wayfinderUrl: `${repoUrl}/issues/1`,
      isAvailable: true,
    };
  });
}

const RAW_PRODUCTS: RawProductSeed[] = [
  {
    routeSlug: 'accounting',
    repoSlug: 'accounting-erp',
    docSlug: 'accounting',
    name: 'Accounting ERP',
    tagline: 'Double-entry general ledger, invoicing, payroll, and statutory compliance',
    category: 'Finance & ERP',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 173,
    replaces: 'QuickBooks, Xero, FreeAgent',
    summary:
      'Complete double-entry accounting and financial ERP featuring general ledger, bank reconciliation, multi-currency transactions, payroll, and UK HMRC integration.',
    problemSolved:
      'Eliminates proprietary per-seat accounting lock-in for SMEs, accountants, and multi-entity groups needing auditable general ledgers and OpenAPI financial integrations.',
    features: [
      'Double-entry general ledger and customizable chart of accounts',
      'Customer invoicing, supplier bills, and automated payment reconciliation',
      'Live banking feeds, statement imports, and multi-currency FX handling',
      'Payroll processing, tax rules, and UK HMRC statutory integrations',
      'Fixed asset depreciation schedules and financial audit reporting',
      'OpenAPI v1 JSON endpoints for external billing and ERP sync',
    ],
    scopeDocFile: 'ACCOUNTING.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'automation',
    repoSlug: 'automation',
    docSlug: 'automation',
    name: 'Automation',
    tagline: 'Governed business workflows, rules engine, approvals, and AI gateways',
    category: 'Operations & Cloud',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 40,
    replaces: 'Zapier Self-Hosted, n8n Enterprise Workflows',
    summary:
      'Governed automation and orchestration platform uniting deterministic workflow triggers, multi-step approval gates, prompt registries, and external connectors.',
    problemSolved:
      'Brings auditability, role-based approvals, and structured state machines to cross-system automation where fragile ad-hoc scripts fail compliance checks.',
    features: [
      'Visual & declarative workflow orchestration with deterministic rules engine',
      'Human-in-the-loop approval checkpoints and escalation policies',
      'Governed AI gateways, versioned prompt registry, and evaluation suites',
      'Media and structured data transformation pipelines',
      'Webhook & connector adapters for ERP, CRM, and cloud provisioning',
      'Execution telemetry, retry queues, and provisioning automation',
    ],
    scopeDocFile: 'AUTOMATION.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'billing',
    repoSlug: 'billing',
    docSlug: 'billing',
    name: 'Billing',
    tagline: 'Subscriptions, usage metering, dunning, and hosting provisioning',
    category: 'Finance & ERP',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 68,
    replaces: 'WHMCS, Blesta, HostBill',
    summary:
      'Subscription and recurring revenue engine supporting usage metering, quotes, checkout flows, Stripe & Paddle adapters, tax calculation, and ISP/hosting provisioning.',
    problemSolved:
      'Replaces legacy proprietary hosting and SaaS billing suites with an extensible MIT-licensed codebase designed for metered subscriptions and automated service provisioning.',
    features: [
      'Recurring subscription lifecycles, upgrades, proration, and cancellations',
      'Event-based usage metering and tiered billing plans',
      'Hosted checkout flows, commercial quotes, and automated PDF invoicing',
      'Native Stripe & Paddle payment gateway adapters',
      'Automated dunning workflows and multi-jurisdiction tax rules',
      'Hosting, domain, and cloud infrastructure provisioning hooks',
    ],
    scopeDocFile: 'BILLING.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'boilerplate',
    repoSlug: 'boilerplate',
    docSlug: 'boilerplate',
    name: 'Boilerplate',
    tagline: 'Multi-tenant SaaS Laravel foundation with teams, RBAC, and modular runtime',
    category: 'Developer Foundations',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 210,
    replaces: 'Custom SaaS Starter Kits',
    summary:
      'The core single and multi-tenant Laravel foundation powering the Liberu ecosystem: Jetstream, Socialstream, 2FA/passkeys, Filament Shield RBAC, and module discovery.',
    problemSolved:
      'Removes months of repetitive SaaS scaffolding—authentication, tenancy isolation, team permissions, and module/theme loading—so engineering teams ship domain logic immediately.',
    features: [
      'Single-tenant and multi-tenant architecture with team switching',
      'Jetstream, Socialstream OAuth, 2FA, and passkey authentication',
      'Filament Shield role-based access control (RBAC) across panels',
      'Tracked /modules and /themes composition architecture',
      'Pre-wired Horizon queues, Octane performance, and Reverb WebSockets',
      'Strict PHP 8.5, PHPStan/Larastan, and Pest testing baseline',
    ],
    scopeDocFile: 'BOILERPLATE.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'browser-game',
    repoSlug: 'browser-game',
    docSlug: 'browser-game',
    name: 'Browser Game',
    tagline: 'Persistent browser-based RPG engine with quests, arena combat, and PvP',
    category: 'Creative & Interactive',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 26,
    replaces: 'Legacy PHP PBBG Engines',
    summary:
      'Persistent browser-based game (PBBG) v8.0.0 shipping with guided setup, 8 character classes, 39 story quests, 97 example items, 60 arena NPCs, and opt-in PvP duels.',
    problemSolved:
      'Provides game developers and online communities with a modern, database-backed RPG engine built on clean Laravel models rather than unmaintained legacy PHP scripts.',
    features: [
      'Guided installer and balanced starter universe out of the box',
      '8 distinct character classes with progression and stat scaling',
      '39 authored story quests and 97 structured game items',
      'Tactical turn-based combat arena featuring 60 balanced NPC opponents',
      'Opt-in player-vs-player (PvP) duel matchmaking and leaderboards',
      'Filament admin panel for live world balancing and item authoring',
    ],
    scopeDocFile: 'BROWSER-GAME.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'cms',
    repoSlug: 'cms',
    docSlug: 'cms',
    name: 'CMS',
    tagline: 'Modular content management with custom types, Livewire previews, and SEO',
    category: 'Content & Community',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 125,
    replaces: 'WordPress, Drupal, OctoberCMS',
    summary:
      'Modern Laravel and Filament content management system supporting custom content schemas, multimedia asset pipelines, Livewire real-time previews, and multi-language publishing.',
    problemSolved:
      'Delivers structured content modelling, strict PHP typing, and editorial previews without plugin bloat or vulnerable legacy theming ecosystems.',
    features: [
      'Custom content types, taxonomies, and dynamic field builders',
      'Multimedia library with responsive image handling and storage drivers',
      'Livewire real-time editorial page previews before publishing',
      'Modular theme & template rendering engine with multi-language support',
      'Built-in canonical URLs, sitemaps, OpenGraph metadata, and SEO tools',
      'Granular editorial workflow roles and revision history',
    ],
    scopeDocFile: 'CMS.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'control-panel',
    repoSlug: 'control-panel',
    docSlug: 'control-panel',
    name: 'Control Panel',
    tagline: 'Self-hosted cloud infrastructure panel for Docker, Kubernetes, DNS, and mail',
    category: 'Operations & Cloud',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 42,
    replaces: 'cPanel, Plesk, DirectAdmin',
    summary:
      'Open-source hosting and cloud infrastructure control panel orchestrating Docker containers, Kubernetes workloads, DNS zones, mail servers, databases, and customer self-service.',
    problemSolved:
      'Frees hosting providers and DevOps teams from escalating per-server control panel licensing fees while unifying container orchestration and traditional shared hosting workflows.',
    features: [
      'Docker container and Kubernetes cluster workload orchestration',
      'Automated DNS zone, SSL certificate, and virtual host provisioning',
      'Managed database instances, backup schedules, and snapshot restores',
      'Mail server administration with domain routing and quota policies',
      'Multi-tier reseller and end-customer self-service portals',
      'Direct integration hooks for Liberu Billing provisioning lifecycles',
    ],
    scopeDocFile: 'CONTROL-PANEL.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'crm',
    repoSlug: 'crm',
    docSlug: 'crm',
    name: 'CRM',
    tagline: 'Contacts, deal pipelines, marketing campaigns, ad sync, and help desk',
    category: 'Commerce & Customer',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 130,
    replaces: 'HubSpot, Salesforce, Pipedrive',
    summary:
      'Full-lifecycle customer relationship and revenue suite covering contacts, leads, deal pipelines, forecasting, ad network integrations, help desk ticketing, and messaging.',
    problemSolved:
      'Consolidates sales pipelines, omnichannel customer support, and campaign attribution inside a single self-hosted database you own completely.',
    features: [
      'Contacts, companies, lead scoring, and visual Kanban deal pipelines',
      'Revenue forecasting and sales team activity tracking',
      'Campaign attribution & ad sync (Google, Facebook, Instagram, LinkedIn)',
      'Integrated customer help desk, ticket queues, and SLA tracking',
      'Twilio SMS/voice, WhatsApp, Mailchimp, and Stripe integrations',
      'Full Laravel Sanctum REST API for mobile and third-party CRM clients',
    ],
    scopeDocFile: 'CRM.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'ecommerce',
    repoSlug: 'ecommerce',
    docSlug: 'ecommerce',
    name: 'E-Commerce',
    tagline: 'Headless & full-stack commerce for D2C, B2B, POS, and dropshipping',
    category: 'Commerce & Customer',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 194,
    replaces: 'Magento, WooCommerce, Shopify Plus',
    summary:
      'MIT-licensed commerce platform built for high-throughput D2C storefronts, B2B wholesale ordering, multi-gateway checkout, inventory warehouses, POS, and catering extensions.',
    problemSolved:
      'Gives merchants enterprise multi-channel commerce capabilities across web, mobile, and desktop Dart clients without SaaS transaction commissions.',
    features: [
      'Product catalogue, variants, pricing tiers, and promotional rules engine',
      'Persistent cart, multi-step checkout, and multi-gateway payment drivers',
      'B2B wholesale portals, D2C storefronts, POS, and catering extensions',
      'Multi-warehouse inventory tracking and automated dropshipping routing',
      'Customer order history, returns/RMA management, and commercial analytics',
      'Dedicated Flutter, React Native, and Dart Desktop/Mobile client specs',
    ],
    scopeDocFile: 'ECOMMERCE.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'enterprise-sap',
    repoSlug: 'enterprise-sap',
    docSlug: 'sap',
    name: 'Enterprise SAP',
    tagline: 'SAP-inspired multi-company enterprise ERP foundation composing 40 core modules',
    category: 'Finance & ERP',
    maturity: 'Foundation Host',
    license: 'MIT',
    filamentStars: 1,
    replaces: 'Proprietary Mid-Market ERP Suites',
    summary:
      'Multi-company enterprise ERP foundation host currently composing 40 core Liberu modules, structured toward integrated supply chain, finance, manufacturing, and HR domains.',
    problemSolved:
      'Establishes a composable, open-source PHP/Laravel architectural baseline for complex multi-company enterprise resource planning without proprietary ERP vendor lock-in.',
    features: [
      'Host repository composing 40 foundational Liberu ERP and core modules',
      'Multi-company organizational hierarchy and cross-entity permissions',
      'Modular domain boundaries defined in SAP.md & COMPOSITION.md specifications',
      'Shared Ledger, Inventory, Procurement, and Workforce module contracts',
      'Clean API surface across headless Laravel API and web client skeletons',
      'Designed for incremental enterprise domain module activation',
    ],
    scopeDocFile: 'SAP.md',
    hasUserGuide: true,
    extraArchitectureUrl: `${DOC_BASE}/projects/sap/COMPOSITION.md`,
    extraArchitectureLabel: 'Composition Spec (COMPOSITION.md)',
    backendStatusOverride: {
      filamentStatus: 'foundation',
      filamentLabel: '40-Module Foundation Host',
      filamentSummary:
        'Enterprise SAP host composition currently wiring 40 core foundation modules. Full enterprise functional domains are tracked in SAP.md and COMPOSITION.md.',
      apiStatus: 'foundation',
      apiLabel: 'Foundation API Host',
      apiSummary:
        'Headless API host wired to the 40-module Enterprise SAP composition layer with Sanctum authentication and modular route registration.',
    },
  },
  {
    routeSlug: 'genealogy',
    repoSlug: 'genealogy',
    docSlug: 'genealogy',
    name: 'Genealogy',
    tagline: 'Collaborative family trees, GEDCOM/Gramps import, and DNA triangulation',
    category: 'Content & Community',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 195,
    replaces: 'Webtrees, Legacy Family Tree Platforms',
    summary:
      'Collaborative family history and genetic genealogy platform supporting individuals, families, hierarchical places, sources, GEDCOM & Gramps XML engines, and DNA segment matching.',
    problemSolved:
      'Combines modern collaborative web UX with rigorous genealogical standards (GEDCOM 5.5/7, Gramps XML) and native PHP DNA kit triangulation packages.',
    features: [
      'People, families, events, citations, and hierarchical geographical places',
      'Streaming GEDCOM & Gramps XML import/export powered by Liberu packages',
      'Interactive pedigree charts, descendant trees, and family timelines',
      'DNA kit management, chromosome matching, and segment triangulation',
      'Media attachments, source repositories, and collaborative permissions',
      'Backed by standalone php-gedcom, laravel-gedcom, and php-dna libraries',
    ],
    scopeDocFile: 'GENEALOGY.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'liberu-platform',
    repoSlug: 'liberu-official',
    docSlug: 'liberu',
    name: 'Liberu Business Platform',
    tagline: 'Unified group platform linking Software, Hosting, Services, and Group portals',
    category: 'Developer Foundations',
    maturity: 'Architecture & Clients',
    license: 'MIT',
    filamentStars: null,
    replaces: 'Fragmented Corporate & Service Portals',
    summary:
      'Unified multi-brand business platform blueprint connecting liberusoftware.com, liberuhosting.com, liberuservices.com, and liberugroup.com. Client skeletons are live; primary backend repos are referenced in docs.',
    problemSolved:
      'Defines a single shared customer identity, service catalogue, and multi-portal architecture across all operating divisions of Liberu Group Ltd.',
    features: [
      'Cross-brand portal scope for Software, Hosting, Services, and Group domains',
      'Central architectural specification documented in projects/LIBERU.md',
      'All 8 decoupled web, mobile, and desktop presentation skeletons published live',
      'Shared user-guide, core module, API, and Filament technical documentation',
      'Explicit transparency: backend filament & api repos currently return HTTP 404',
    ],
    scopeDocFile: '../LIBERU.md',
    hasUserGuide: true,
    backendStatusOverride: {
      filamentStatus: 'unpublished-404',
      filamentLabel: 'Unpublished (HTTP 404)',
      filamentSummary:
        'Referenced in central documentation (projects/liberu/filament/README.md), but the GitHub repository project-liberu-official-laravel-filament is not yet published (returns HTTP 404).',
      apiStatus: 'unpublished-404',
      apiLabel: 'Unpublished (HTTP 404)',
      apiSummary:
        'Referenced in central documentation (projects/liberu/api/README.md), but the GitHub repository project-liberu-official-laravel-api is not yet published (returns HTTP 404).',
    },
  },
  {
    routeSlug: 'maintenance',
    repoSlug: 'maintenance',
    docSlug: 'maintenance',
    name: 'Maintenance (CMMS)',
    tagline: 'Asset register, preventative work orders, inspections, and compliance logs',
    category: 'Operations & Cloud',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 74,
    replaces: 'Fiix, UpKeep, MaintainX',
    summary:
      'Computerised Maintenance Management System for tracking physical assets, preventative maintenance schedules, reactive work orders, safety inspections, and audit trails.',
    problemSolved:
      'Replaces spreadsheet maintenance logs and expensive per-technician CMMS tools with an auditable system tailored for facilities, fleets, and industrial sites.',
    features: [
      'Hierarchical asset register with service histories and spare parts',
      'Preventative maintenance calendars and recurring schedule triggers',
      'Reactive work order dispatch, technician assignment, and time tracking',
      'Mobile-ready field inspection checklists and defect reporting',
      'Regulatory compliance logs and immutable maintenance audit trails',
      'Filament operational dashboards for MTTR and asset uptime',
    ],
    scopeDocFile: 'MAINTENANCE.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'music-daw',
    repoSlug: 'music-daw',
    docSlug: 'music',
    name: 'Music DAW',
    tagline: 'Modular digital audio workstation architecture for recording, MIDI, and mixing',
    category: 'Creative & Interactive',
    maturity: 'Under Development',
    license: 'MIT',
    filamentStars: 1,
    replaces: 'Proprietary Desktop-Only DAW Toolchains',
    summary:
      'Proposed modular Digital Audio Workstation host skeleton under active architectural development for multi-track recording, arrangement, MIDI, sound design, mixing, and live playback.',
    problemSolved:
      'Explores an open, cross-platform modular DAW architecture pairing structured session/project backends with dedicated Dart desktop and web interfaces.',
    features: [
      'Published architectural blueprint in MUSIC.md & ARCHITECTURE.md',
      'Multi-track recording, non-linear arrangement, and MIDI sequencing scope',
      'Modular sound design, mixing console, mastering, and live playback concepts',
      'Laravel Filament & Laravel API host skeletons currently marked under development',
      'Full suite of 8 cross-platform web, mobile, and Dart desktop client skeletons',
    ],
    scopeDocFile: 'MUSIC.md',
    hasUserGuide: false,
    extraArchitectureUrl: `${DOC_BASE}/projects/music/ARCHITECTURE.md`,
    extraArchitectureLabel: 'DAW Architecture (ARCHITECTURE.md)',
    backendStatusOverride: {
      filamentStatus: 'proposed',
      filamentLabel: 'Under Development Skeleton',
      filamentSummary:
        'Host skeleton explicitly marked "under development / proposed design" in repository docs, pairing Filament session metadata management with DAW architecture specs.',
      apiStatus: 'proposed',
      apiLabel: 'Under Development API',
      apiSummary:
        'Early-stage headless API skeleton aligned with the proposed Music DAW domain architecture and session contracts.',
    },
  },
  {
    routeSlug: 'real-estate',
    repoSlug: 'real-estate',
    docSlug: 'real-estate',
    name: 'Real Estate',
    tagline: 'Property listings, lettings, viewings, sales progression, and portal sync',
    category: 'Commerce & Customer',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 117,
    replaces: 'Reapit, Alto, Proprietary Agency CRMs',
    summary:
      'End-to-end estate agency and property management software handling residential/commercial listings, lettings, applicant matching, viewings, valuations, and UK portal feeds.',
    problemSolved:
      'Eliminates costly legacy agency software contracts while automating property syndication to Rightmove, Zoopla, and OnTheMarket.',
    features: [
      'Sales and lettings property portfolio management with media galleries',
      'Applicant registration, automated requirement matching, and viewings calendar',
      'Property valuations, offer negotiation, and milestone sales progression',
      'Automated XML/BLM syndication to Rightmove, Zoopla, and OnTheMarket',
      'Landlord, tenant, and tenancy compliance record keeping',
      'Headless API & Next.js/Nuxt skeletons for public agency storefront portals',
    ],
    scopeDocFile: 'REAL-ESTATE.md',
    hasUserGuide: true,
  },
  {
    routeSlug: 'social-network',
    repoSlug: 'social-network',
    docSlug: 'social-network',
    name: 'Social Network',
    tagline: 'Self-hostable communities, social graphs, groups, events, and messaging',
    category: 'Content & Community',
    maturity: 'Production Active',
    license: 'MIT',
    filamentStars: 26,
    replaces: 'Circle, Mighty Networks, Closed Platforms',
    summary:
      'Self-hostable community and social networking platform featuring member profiles, bidirectional social graphs, algorithmic or chronological feeds, groups, events, and real-time chat.',
    problemSolved:
      'Empowers organizations, alumni networks, and niche communities to run full-featured social platforms with zero algorithmic manipulation or third-party data harvesting.',
    features: [
      'Member profiles, privacy controls, and follow/friend social graphs',
      'Interactive activity feeds with media posts, reactions, and threaded replies',
      'Topic-based community groups, event RSVPs, and calendars',
      'Real-time direct and group messaging powered by Laravel Reverb',
      'Content moderation queues, reporting tools, and community guidelines',
      'Federation architecture and native mobile client skeletons (React Native & Flutter)',
    ],
    scopeDocFile: 'SOCIAL-NETWORK.md',
    hasUserGuide: true,
  },
];

export const PRODUCTS: SoftwareProduct[] = RAW_PRODUCTS.map((seed) => {
  const scopeDocUrl =
    seed.scopeDocFile === '../LIBERU.md'
      ? `${DOC_BASE}/projects/LIBERU.md`
      : `${DOC_BASE}/projects/${seed.docSlug}/${seed.scopeDocFile}`;

  return {
    routeSlug: seed.routeSlug,
    repoSlug: seed.repoSlug,
    docSlug: seed.docSlug,
    name: seed.name,
    tagline: seed.tagline,
    category: seed.category,
    maturity: seed.maturity,
    license: seed.license,
    filamentStars: seed.filamentStars,
    replaces: seed.replaces,
    summary: seed.summary,
    problemSolved: seed.problemSolved,
    features: seed.features,
    documentation: {
      mainIndexUrl: `${DOC_BASE}/projects/${seed.docSlug}/README.md`,
      scopeDocUrl,
      scopeDocLabel:
        seed.scopeDocFile === '../LIBERU.md'
          ? 'Scope Spec (projects/LIBERU.md)'
          : `Canonical Scope (${seed.scopeDocFile})`,
      coreModuleUrl: `${DOC_BASE}/projects/${seed.docSlug}/core/README.md`,
      featuresDocUrl: `${DOC_BASE}/projects/${seed.docSlug}/features/README.md`,
      apiDocUrl: `${DOC_BASE}/projects/${seed.docSlug}/api/README.md`,
      filamentDocUrl: `${DOC_BASE}/projects/${seed.docSlug}/filament/README.md`,
      livewireDocUrl: `${DOC_BASE}/projects/${seed.docSlug}/livewire/README.md`,
      userGuideUrl: seed.hasUserGuide
        ? `${DOC_BASE}/user-guides/projects/${seed.docSlug}/README.md`
        : null,
      extraArchitectureUrl: seed.extraArchitectureUrl,
      extraArchitectureLabel: seed.extraArchitectureLabel,
    },
    implementations: buildImplementations(seed),
  };
});

export const PRODUCT_SLUG_ALIASES: Record<string, string> = {
  'accounting-erp': 'accounting',
  sap: 'enterprise-sap',
  'liberu-official': 'liberu-platform',
  liberu: 'liberu-platform',
  music: 'music-daw',
};

export function findProductBySlug(slug: string): SoftwareProduct | undefined {
  const normalized = PRODUCT_SLUG_ALIASES[slug] ?? slug;
  return PRODUCTS.find((p) => p.routeSlug === normalized);
}

export const STANDALONE_PACKAGES: StandalonePackage[] = [
  {
    name: 'laravel-gedcom',
    repoUrl: `${GH_ORG}/laravel-gedcom`,
    stack: 'PHP · Laravel 10–13 Package',
    stars: 79,
    category: 'Genealogy & DNA',
    description:
      'Laravel Eloquent integration and streaming importer/exporter bridging GEDCOM genealogy files directly into database tables.',
  },
  {
    name: 'php-gedcom',
    repoUrl: `${GH_ORG}/php-gedcom`,
    stack: 'PHP 8.4 Library',
    stars: 78,
    category: 'Genealogy & DNA',
    description:
      'Framework-agnostic PHP 8.4 parser and writer for the GEDCOM genealogical data interchange standard.',
  },
  {
    name: 'php-dna',
    repoUrl: `${GH_ORG}/php-dna`,
    stack: 'PHP 8.3 / 8.4 Library',
    stars: 36,
    category: 'Genealogy & DNA',
    description:
      'Genetic genealogy algorithms in PHP for DNA kit parsing, chromosome comparison, and segment triangulation.',
  },
  {
    name: 'laravel-gramps-xml',
    repoUrl: `${GH_ORG}/laravel-gramps-xml`,
    stack: 'PHP · Laravel Package',
    stars: 3,
    category: 'Genealogy & DNA',
    description:
      'Laravel package supporting Gramps XML genealogical database import and export pipelines.',
  },
  {
    name: 'laravel-dna',
    repoUrl: `${GH_ORG}/laravel-dna`,
    stack: 'PHP · Laravel Package',
    stars: 2,
    category: 'Genealogy & DNA',
    description:
      'Laravel service provider, migrations, and models wrapping php-dna for storing kits and segment matches.',
  },
  {
    name: 'composer-installer',
    repoUrl: `${GH_ORG}/composer-installer`,
    stack: 'PHP · Composer Plugin',
    stars: null,
    category: 'Developer Tooling',
    description:
      'Custom Composer installer routing Liberu modular packages into /modules and /themes inside host repositories.',
  },
  {
    name: 'package-testbench',
    repoUrl: `${GH_ORG}/package-testbench`,
    stack: 'PHP · Pest / Orchestra',
    stars: null,
    category: 'Developer Tooling',
    description:
      'Shared continuous integration and Orchestra Testbench harness used to test modular Liberu packages.',
  },
  {
    name: 'documentation',
    repoUrl: `${GH_ORG}/documentation`,
    stack: 'Markdown · Central Docs',
    stars: 6,
    category: 'Documentation & Web',
    description:
      'Single source of truth for all 16 product scopes, per-stack module docs, presentation guides, and user guides.',
  },
];

export const DOCUMENTATION_GUIDES: DocumentationGuide[] = [
  {
    title: 'Architecture & Modular Composition',
    category: 'Architecture & Standards',
    url: `${DOC_BASE}/guides/ARCHITECTURE.md`,
    description:
      'How Liberu separates thin host repositories, tracked /modules and /themes, and shared REST APIs.',
  },
  {
    title: 'Documentation Index & Navigation',
    category: 'Architecture & Standards',
    url: `${DOC_BASE}/README.md`,
    description:
      'Root documentation index covering all 16 products, architecture guides, and user manual trees.',
  },
  {
    title: 'Cross-Product Wayfinder Directory',
    category: 'Architecture & Standards',
    url: `${DOC_BASE}/projects/wayfinders`,
    description:
      'Setup and repository mapping checklists linking each presentation skeleton back to its product domain.',
  },
  {
    title: 'Blade, Livewire & Filament Guide',
    category: 'Presentation Guides',
    url: `${DOC_BASE}/guides/presentation/BLADE_LIVEWIRE_FILAMENT.md`,
    description:
      'Standards for primary full-stack Laravel 13, Filament 5, and Livewire 4 administrative and public interfaces.',
  },
  {
    title: 'Inertia 3 (React & Vue) Guide',
    category: 'Presentation Guides',
    url: `${DOC_BASE}/guides/presentation/INERTIA.md`,
    description:
      'Wiring React 19 or Vue 3 Inertia frontends inside Laravel host repositories without duplicating backend logic.',
  },
  {
    title: 'Next.js & Nuxt Decoupled Web Guides',
    category: 'Presentation Guides',
    url: `${DOC_BASE}/guides/presentation/NEXTJS.md`,
    description:
      'Patterns for connecting TypeScript Next.js and Nuxt 4 universal frontends to headless Sanctum Laravel APIs.',
  },
  {
    title: 'React Native & Expo Guide',
    category: 'Presentation Guides',
    url: `${DOC_BASE}/guides/presentation/REACT_NATIVE.md`,
    description:
      'Authentication, API client setup, and mobile navigation patterns for project-*-mobile-react repositories.',
  },
  {
    title: 'Flutter & Dart Multi-Platform Guide',
    category: 'Presentation Guides',
    url: `${DOC_BASE}/guides/presentation/DART.md`,
    description:
      'Shared conventions for mobile-flutter, dart-mobile, and Linux/macOS/Windows dart-desktop host runners.',
  },
  {
    title: 'Nuxt Presentation Guide',
    category: 'Presentation Guides',
    url: `${DOC_BASE}/guides/presentation/NUXT.md`,
    description:
      'Nuxt 4 client architecture, composables, and Laravel API integration contracts.',
  },
];

export const ECOSYSTEM_STATS = {
  totalProducts: PRODUCTS.length,
  totalTechnologyTracks: TECHNOLOGIES.length,
  liveProjectRepos: 158,
  referencedUnpublishedRepos: 2,
  totalStarsAcrossFilamentHosts: PRODUCTS.reduce((sum, p) => sum + (p.filamentStars ?? 0), 0),
};
