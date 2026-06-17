import { Injectable } from '@angular/core';
import { createClient } from '@sanity/client';

export interface NavItem {
  label: string;
  href: string;
}

export interface Pathway {
  country: string;
  image: string;
  summary: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Consultant {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Review {
  name: string;
  quote: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  title: string;
  category: string;
  description: string;
  tags: string[];
}

export interface EducationScoreOption {
  label: string;
  value: number;
}

export interface FormOptions {
  assessmentGoals?: string[];
  assessmentDestinations?: string[];
  assessmentStatuses?: string[];
  assessmentTimelines?: string[];
  educationScores?: EducationScoreOption[];
}

export interface WhyItem {
  title: string;
  description: string;
}

export interface FeeItem {
  service: string;
  range: string;
  note: string;
}

export interface InsightItem {
  type: string;
  title: string;
  description: string;
}

export interface SiteContent {
  strings?: Array<{ key: string; value: string }>;
  contact?: {
    phoneDisplay?: string;
    phoneHref?: string;
    googleReviewUrl?: string;
    facebookUrl?: string;
    whatsappUrl?: string;
  };
  assets?: {
    logoUrl?: string;
    credentialImage?: string;
    contactImage?: string;
  };
  navItems?: NavItem[];
  serviceCategories?: string[];
  formOptions?: FormOptions;
  services?: ServiceItem[];
  whyItems?: WhyItem[];
  fees?: FeeItem[];
  insights?: InsightItem[];
  pathways?: Pathway[];
  workProcess?: ProcessStep[];
  consultants?: Consultant[];
  reviews?: Review[];
  faqs?: Faq[];
}

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET ?? 'production';
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION ?? '2025-08-15';

const siteContentQuery = `*[_type == "siteContent" && slug.current == "sun-unity"][0]{
  strings[]{key, value},
  contact,
  "assets": {
    "logoUrl": coalesce(logo.asset->url, logoUrl),
    "credentialImage": coalesce(credentialImage.asset->url, credentialImageUrl),
    "contactImage": coalesce(contactImage.asset->url, contactImageUrl)
  },
  navItems[]{label, href},
  serviceCategories,
  formOptions,
  services[]{title, category, description, tags},
  whyItems[]{title, description},
  fees[]{service, range, note},
  insights[]{type, title, description},
  pathways[]{
    country,
    "image": coalesce(image.asset->url, imageUrl),
    summary
  },
  workProcess[]{number, title, description},
  consultants[]{
    name,
    role,
    "image": coalesce(image.asset->url, imageUrl),
    bio
  },
  reviews[]{name, quote},
  faqs[]{question, answer}
}`;

@Injectable({ providedIn: 'root' })
export class SanityContentService {
  async loadSiteContent(): Promise<SiteContent | null> {
    if (!projectId) {
      return null;
    }

    const client = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
    });

    return client.fetch<SiteContent | null>(siteContentQuery);
  }
}
