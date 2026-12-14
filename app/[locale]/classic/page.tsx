import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { CLASSIC_SECTIONS, CLASSIC_HERO_CTAS } from '@/lib/sections-classic';
import { siteConfig } from '@/site.config';
import Hero from '@/components/Hero';
import CardGrid from '@/components/CardGrid';

export default async function ClassicHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale;
  setRequestLocale(locale);

  const tHero = await getTranslations({ locale, namespace: 'classic.hero' });
  const tSections = await getTranslations({ locale, namespace: 'classic.sections' });
  const tHome = await getTranslations({ locale, namespace: 'classic.home' });

  // Build hero CTAs from CLASSIC_HERO_CTAS
  const ctaLabels = [tHero('ctaMaterials'), tHero('ctaCommonErrors'), tHero('ctaExamples')];
  const ctas = CLASSIC_HERO_CTAS.map((id, i) => {
    const section = CLASSIC_SECTIONS.find((s) => s.id === id)!;
    return {
      label: ctaLabels[i],
      href: (section.target.kind === 'internal' ? section.target.href : '/classic') as `/${string}`,
    };
  });

  // Build card data from CLASSIC_SECTIONS
  const cards = CLASSIC_SECTIONS.map((s) => ({
    id: s.id,
    title: tSections(`${s.id}.title` as Parameters<typeof tSections>[0]),
    description: tSections(`${s.id}.description` as Parameters<typeof tSections>[0]),
    icon: s.icon,
    target: s.target,
  }));

  return (
    <div style={{ padding: '32px 0' }}>
      <Hero
        title={tHero('title')}
        mascotName={siteConfig.mascot.name}
        intro={tHero('intro')}
        ctas={ctas}
      />
      <section aria-label="Hive Tool" style={{ marginTop: '32px' }}>
        <a
          href="https://jp-999.github.io/hive-tool/?project=beehive"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
            padding: '18px 22px',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--color-bg-surface)',
            border: '1px solid var(--color-amber-400)',
            textDecoration: 'none',
            color: 'var(--color-text-primary)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span aria-hidden="true" style={{ fontSize: '1.6rem' }}>🐝</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                Hive Tool <span aria-hidden="true">↗</span>
              </div>
              <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', marginTop: '2px' }}>
                Build every column in the exact format and lint your row before submitting — catches QC send-backs automatically.
              </div>
            </div>
          </div>
          <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-amber-400)', whiteSpace: 'nowrap' }}>
            Open Hive Tool ↗
          </span>
        </a>
      </section>
      <section
        aria-labelledby="cards-heading"
        style={{ marginTop: '48px', paddingBottom: '48px' }}
      >
        <h2
          id="cards-heading"
          style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            color: 'var(--color-text-secondary)',
            marginBottom: '24px',
            marginTop: 0,
          }}
        >
          {tHome('cardGridLabel')}
        </h2>
        <CardGrid cards={cards} headingId="cards-heading" />
      </section>
    </div>
  );
}
