export interface OrganizationProfile {
  name: string;
  legalEntity: string;
  registration: string;
  organizationalStatus: string;
  headquarters: string;
  street: string;
  city: string;
  county: string;
  postcode: string;
  country: string;
  phone: string;
  rawPhone: string;
  whatsappUrl: string;
  whatsappDisplay: string;
  logoPath: string;
  supportEmail: string;
  salesEmail: string;
  generalEmail: string;
  githubOrgUrl: string;
  documentationRepoUrl: string;
  documentationBlobBase: string;
  websiteUrl: string;
  groupWebsiteUrl: string;
  socials: {
    github: string;
    linkedin: string;
    x: string;
    youtube: string;
    facebook: string;
    instagram: string;
  };
  groupDivisions: Array<{
    name: string;
    domain: string;
    url: string;
    role: string;
    status: string;
  }>;
}

interface LaravelSiteSettingsOverride {
  site_name?: string | null;
  site_phone?: string | null;
  site_address?: string | null;
  whatsapp_url?: string | null;
  youtube_url?: string | null;
  facebook_url?: string | null;
  instagram_url?: string | null;
  twitter_url?: string | null;
  linkedin_url?: string | null;
  github_url?: string | null;
  footer_copyright?: string | null;
}

declare global {
  interface Window {
    __LIBERU_SITE_SETTINGS__?: LaravelSiteSettingsOverride;
  }
}

const siteOverrides: LaravelSiteSettingsOverride =
  typeof window !== 'undefined' && window.__LIBERU_SITE_SETTINGS__
    ? window.__LIBERU_SITE_SETTINGS__
    : {};

const pickNonEmpty = (override: string | null | undefined, fallback: string): string =>
  typeof override === 'string' && override.trim().length > 0 ? override.trim() : fallback;

const resolvedPhone = pickNonEmpty(siteOverrides.site_phone, '+44 1793 200 950');

export const ORGANIZATION: OrganizationProfile = {
  name: 'Liberu Software',
  legalEntity: 'Liberu Group Ltd',
  registration: 'Registered in England & Wales',
  organizationalStatus: 'Non-Profit Open-Source Software Initiative',
  headquarters: pickNonEmpty(
    siteOverrides.site_address,
    '15 Commercial Road, Swindon, Wiltshire, United Kingdom SN1 5NF'
  ),
  street: '15 Commercial Road',
  city: 'Swindon',
  county: 'Wiltshire',
  postcode: 'SN1 5NF',
  country: 'United Kingdom',
  phone: resolvedPhone,
  rawPhone: resolvedPhone.replace(/[^+\d]/g, '') || '+441793200950',
  whatsappUrl: pickNonEmpty(siteOverrides.whatsapp_url, 'https://wa.me/441793200950'),
  whatsappDisplay: resolvedPhone,
  logoPath: '/images/website/liberu-emblem.jpg',
  supportEmail: 'support@liberu.co.uk',
  salesEmail: 'sales@liberu.co.uk',
  generalEmail: 'info@liberugroup.com',
  githubOrgUrl: pickNonEmpty(siteOverrides.github_url, 'https://github.com/liberusoftware'),
  documentationRepoUrl: 'https://github.com/liberusoftware/documentation',
  documentationBlobBase: 'https://github.com/liberusoftware/documentation/blob/main',
  websiteUrl: 'https://liberusoftware.com',
  groupWebsiteUrl: 'https://liberugroup.com',
  socials: {
    github: pickNonEmpty(siteOverrides.github_url, 'https://www.github.com/liberusoftware'),
    linkedin: pickNonEmpty(siteOverrides.linkedin_url, 'https://www.linkedin.com/company/liberugroup'),
    x: pickNonEmpty(siteOverrides.twitter_url, 'https://www.x.com/liberusoftware'),
    youtube: pickNonEmpty(siteOverrides.youtube_url, 'https://www.youtube.com/@liberusoftware'),
    facebook: pickNonEmpty(siteOverrides.facebook_url, 'https://www.facebook.com/liberusoftware'),
    instagram: pickNonEmpty(siteOverrides.instagram_url, 'https://www.instagram.com/liberusoftware'),
  },
  groupDivisions: [
    {
      name: 'Liberu Software',
      domain: 'liberusoftware.com',
      url: 'https://liberusoftware.com',
      role: 'Open-source business software, ERP suites, and modular developer foundations.',
      status: 'Open-Source Product Ecosystem',
    },
    {
      name: 'Liberu Hosting',
      domain: 'liberuhosting.com',
      url: 'https://liberuhosting.com',
      role: 'Managed cloud infrastructure, dedicated hosting, and automated deployment stacks.',
      status: 'Infrastructure Division',
    },
    {
      name: 'Liberu Services',
      domain: 'liberuservices.com',
      url: 'https://liberuservices.com',
      role: 'Custom software engineering, enterprise systems integration, and advisory.',
      status: 'Engineering Consultancy',
    },
    {
      name: 'Liberu Group',
      domain: 'liberugroup.com',
      url: 'https://liberugroup.com',
      role: 'UK holding company uniting open-source engineering, cloud operations, and services.',
      status: 'Parent Organisation',
    },
  ],
};
