import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import GithubSlugger from 'github-slugger';

export interface SearchEntry {
  title: string;
  group: string; // where it lives, e.g. "Task guide", "Common Errors"
  href: string; // locale-agnostic internal path, e.g. "/materials#slug"
  snippet?: string;
}

const SRC = path.join(process.cwd(), 'content', 'source');

/**
 * Extract H2–H4 headings from a content markdown file and turn them into
 * search entries pointing at `<basePath>#<slug>`. Slugs are generated with the
 * same library (github-slugger) rehype-slug uses, so the anchors match.
 */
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
      const slug = slugger.slug(clean); // always advance (matches per-doc dedup)
      if (m[1].length < 2 || m[1].length > 4) continue; // skip H1 (page title) and deep headings
      out.push({ title: clean, group, href: `${basePath}#${slug}` });
    }
    return out;
  } catch {
    return [];
  }
}

export function buildSearchIndex(): SearchEntry[] {
  const pages: SearchEntry[] = [
    { title: 'Onboarding', group: 'Page', href: '/onboarding', snippet: 'intro video, getting started, demo account' },
    { title: 'Task guide — AI Mode vs Gemini App', group: 'Page', href: '/materials/ai-mode-vs-gemini-app', snippet: 'two products, Gemini 4 Hydrogen, factuality, Q1 Q2 sources, side by side preference' },
    { title: 'QC Spec', group: 'Page', href: '/materials/aim-qc-spec', snippet: 'V16 audit rubric, dimensions, fail non-fail no issues, how QC scores the new tasks' },
    { title: 'Common Errors', group: 'Page', href: '/common-errors', snippet: 'top QC fails, send-backs, mistakes to avoid' },
    { title: 'Examples', group: 'Page', href: '/examples', snippet: 'worked examples, weak vs strong issue lines, preference, follow-ups' },
    { title: 'Webinars', group: 'Page', href: '/webinars', snippet: 'live sessions, dates, times, recordings' },
    { title: 'Help & demo account', group: 'Page', href: '/troubleshooting', snippet: 'demo account, AI Mode transcript PDF, MHTML, SafeSearch, War Room' },
    { title: 'Who to Contact', group: 'Page', href: '/contact', snippet: 'QMs, War Room, dashboard, community' },
  ];

  const headings = [
    ...headingsFrom('ai-mode-vs-app.md', '/materials/ai-mode-vs-gemini-app', 'Task guide'),
    ...headingsFrom('aim-qc-spec.md', '/materials/aim-qc-spec', 'QC Spec'),
    ...headingsFrom('common-errors-aim.md', '/common-errors', 'Common Errors'),
    ...headingsFrom('examples-aim.md', '/examples', 'Examples'),
    ...headingsFrom('webinars.md', '/webinars', 'Webinars'),
    ...headingsFrom('troubleshooting.md', '/troubleshooting', 'Help'),
  ];

  return [...pages, ...headings];
}
