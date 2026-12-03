import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import GithubSlugger from 'github-slugger';
import { EXAMPLES } from '@/lib/examples-data';
import type { SearchEntry } from '@/lib/search-index';

const SRC = path.join(process.cwd(), 'content', 'source');

function headingsFrom(file: string, basePath: string, group: string): SearchEntry[] {
  try {
    const text = fs.readFileSync(path.join(SRC, file), 'utf8');
    const slugger = new GithubSlugger();
    const out: SearchEntry[] = [];
    let inFence = false;
    for (const raw of text.split('\n')) {
      if (/^```/.test(raw)) { inFence = !inFence; continue; }
      if (inFence) continue;
      const m = raw.match(/^(#{1,6})\s+(.+?)\s*$/);
      if (!m) continue;
      const clean = m[2].replace(/[*_`]/g, '').trim();
      const slug = slugger.slug(clean);
      if (m[1].length < 2 || m[1].length > 4) continue;
      out.push({ title: clean, group, href: `${basePath}#${slug}` });
    }
    return out;
  } catch {
    return [];
  }
}

/** Search index for the classic (3-model comparison) task-type hub, under /classic. */
export function buildClassicSearchIndex(): SearchEntry[] {
  const pages: SearchEntry[] = [
    { title: 'Onboarding', group: 'Page', href: '/classic/onboarding', snippet: 'webinar video, getting started' },
    { title: 'Materials — Beehive Instructions', group: 'Page', href: '/classic/materials', snippet: 'guidelines, rating template, task types' },
    { title: 'QC Spec Rubric', group: 'Page', href: '/classic/materials/qc-spec', snippet: 'rubric dimensions, bands, scoring' },
    { title: 'Turn off memory', group: 'Page', href: '/classic/materials/memory-guide', snippet: 'ChatGPT Claude Gemini memory off' },
    { title: 'Accounts & Setup', group: 'Page', href: '/classic/accounts', snippet: 'email, Claude Max, ChatGPT Plus, demo account, task types' },
    { title: 'Common Errors', group: 'Page', href: '/classic/common-errors', snippet: 'send-backs, quick reference, quiz' },
    { title: 'Examples', group: 'Page', href: '/classic/examples', snippet: 'worked tasks, clean passes, common failures' },
    { title: 'Troubleshooting', group: 'Page', href: '/classic/troubleshooting', snippet: 'demo account, credit card, courses' },
    { title: 'Who to Contact', group: 'Page', href: '/classic/contact', snippet: 'QMs, War Room, dashboard, community' },
  ];

  const headings = [
    ...headingsFrom('instructions.md', '/classic/materials', 'Materials'),
    ...headingsFrom('common-errors-latest.md', '/classic/common-errors', 'Common Errors'),
    ...headingsFrom('common-errors-quickref.md', '/classic/common-errors', 'Common Errors'),
    ...headingsFrom('task-types.md', '/classic/accounts', 'Accounts & Setup'),
    ...headingsFrom('troubleshooting-classic.md', '/classic/troubleshooting', 'Troubleshooting'),
    ...headingsFrom('memory-guide.md', '/classic/materials/memory-guide', 'Materials'),
  ];

  const examples: SearchEntry[] = EXAMPLES.map((e) => ({
    title: e.title,
    group: 'Examples',
    href: `/classic/examples/${e.slug}`,
    snippet: e.finding,
  }));

  return [...pages, ...headings, ...examples];
}
