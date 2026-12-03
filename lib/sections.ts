import type { Placeholder } from '@/site.config';

export type SectionId =
  | 'onboarding'
  | 'guide'
  | 'qc-spec'
  | 'common-errors'
  | 'examples'
  | 'webinars'
  | 'troubleshooting'
  | 'war-room'
  | 'contact'
  // classic (old task type) ids
  | 'materials'
  | 'accounts'
  | 'outlier-community';

export type IconName = string; // emoji or identifier

export type SectionTarget =
  | { kind: 'internal'; href: `/${string}` }
  | { kind: 'external'; link: Placeholder<string> };

export interface Section {
  id: SectionId;
  target: SectionTarget;
  icon: IconName;
  inNav: boolean;
  inGrid: true;
}

import { siteConfig } from '@/site.config';

export const SECTIONS: Section[] = [
  {
    id: 'onboarding',
    target: { kind: 'internal', href: '/onboarding' },
    icon: '🚀',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'guide',
    target: { kind: 'internal', href: '/materials/ai-mode-vs-gemini-app' },
    icon: '📋',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'qc-spec',
    target: { kind: 'internal', href: '/materials/aim-qc-spec' },
    icon: '✅',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'common-errors',
    target: { kind: 'internal', href: '/common-errors' },
    icon: '⚠️',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'examples',
    target: { kind: 'internal', href: '/examples' },
    icon: '📝',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'webinars',
    target: { kind: 'internal', href: '/webinars' },
    icon: '🎥',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'troubleshooting',
    target: { kind: 'internal', href: '/troubleshooting' },
    icon: '🛠️',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'war-room',
    target: { kind: 'external', link: siteConfig.links.warRoom },
    icon: '🚨',
    inNav: false,
    inGrid: true,
  },
  {
    id: 'contact',
    target: { kind: 'internal', href: '/contact' },
    icon: '📬',
    inNav: true,
    inGrid: true,
  },
];

export const HERO_CTAS: SectionId[] = ['guide', 'common-errors', 'examples'];
