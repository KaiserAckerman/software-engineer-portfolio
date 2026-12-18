import { Language } from '../core/services/language.service';
import { SITE_CONTENT_EN } from './site-content.en';
import { SITE_CONTENT_ES } from './site-content.es';

export interface CaseStudy {
  id: string;
  name: string;
  kind: string;
  period: string;
  problem: string;
  results: { label: string; value: string }[];
  work: string[];
  stack: string;
  url: string;
  urlLabel: string;
  images: { src: string; width: number; height: number; alt: string }[];
}

export interface OtherProject {
  name: string;
  meta: string;
  description: string;
  url: string;
  urlLabel: string;
}

export interface SiteContent {
  header: {
    navLabel: string;
    nav: { id: string; label: string }[];
    switchLanguage: string;
    darkMode: string;
    lightMode: string;
  };
  hero: {
    title: string;
    intro: string;
    evidence: string;
    contact: string;
    cv: string;
    mainImageAlt: string;
    phoneImageAlt: string;
  };
  work: {
    title: string;
    cases: CaseStudy[];
    otherTitle: string;
    personalCases: CaseStudy[];
    others: OtherProject[];
  };
  experience: {
    title: string;
    entries: { period: string; title: string; description: string }[];
  };
  skills: {
    title: string;
    productionTitle: string;
    production: { area: string; items: string }[];
    learning: { title: string; items: string }[];
  };
  contact: {
    title: string;
    intro: string;
    name: string;
    email: string;
    message: string;
    honeypot: string;
    send: string;
    sending: string;
    sent: string;
    invalid: string;
    failed: string;
  };
  footer: { builtWith: string };
}

export const SITE_CONTENT: Record<Language, SiteContent> = {
  es: SITE_CONTENT_ES,
  en: SITE_CONTENT_EN,
};
