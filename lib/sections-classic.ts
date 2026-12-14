import { siteConfig } from '@/site.config';
import type { Section, SectionId } from '@/lib/sections';

// Old "3-model comparison" (classic) task-type hub sections.
// Same shape as the AIM sections, but every internal href lives under /classic.
export const CLASSIC_SECTIONS: Section[] = [
  {
    id: 'onboarding',
    target: { kind: 'internal', href: '/classic/onboarding' },
    icon: '🚀',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'materials',
    target: { kind: 'internal', href: '/classic/materials' },
    icon: '📚',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'accounts',
    target: { kind: 'internal', href: '/classic/accounts' },
    icon: '💳',
    inNav: false,
    inGrid: true,
  },
  {
    id: 'common-errors',
    target: { kind: 'internal', href: '/classic/common-errors' },
    icon: '⚠️',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'examples',
    target: { kind: 'internal', href: '/classic/examples' },
    icon: '📝',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'troubleshooting',
    target: { kind: 'internal', href: '/classic/troubleshooting' },
    icon: '🛠️',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'outlier-community',
    target: { kind: 'external', link: siteConfig.links.outlierCommunity },
    icon: '🌐',
    inNav: true,
    inGrid: true,
  },
  {
    id: 'contact',
    target: { kind: 'internal', href: '/classic/contact' },
    icon: '📬',
    inNav: true,
    inGrid: true,
  },
];

export const CLASSIC_HERO_CTAS: SectionId[] = ['materials', 'common-errors', 'examples'];
