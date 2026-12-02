import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import PageHeader from '@/components/PageHeader';

const cardStyle: React.CSSProperties = {
  display: 'block',
  background: 'var(--color-bg-surface)',
  border: '1px solid var(--color-border-default)',
  borderRadius: 'var(--radius-lg)',
  padding: '22px 24px',
  boxShadow: 'var(--shadow-card)',
  textDecoration: 'none',
};

export default async function MaterialsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'materials' });

  const cards = [
    {
      href: '/materials/ai-mode-vs-gemini-app' as const,
      icon: '📋',
      title: t('aiModeVsAppLink'),
      desc: 'The full walkthrough: the two products, running the conversation, the proof you upload, and how to rate facts (Q1) and sources (Q2).',
    },
    {
      href: '/materials/aim-qc-spec' as const,
      icon: '✅',
      title: t('aimQcSpecLink'),
      desc: 'How QC scores the new tasks — every dimension and band, in one searchable, filterable table.',
    },
  ];

  return (
    <>
      <PageHeader
        title={t('title')}
        lead={t('description')}
        breadcrumbs={[
          { label: t('breadcrumbHome'), href: '/' },
          { label: t('breadcrumbSelf') },
        ]}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
          maxWidth: '860px',
          paddingBottom: '48px',
        }}
      >
        {cards.map((c) => (
          <Link key={c.href} href={c.href} style={cardStyle}>
            <div style={{ fontSize: '1.75rem', marginBottom: '10px' }} aria-hidden="true">{c.icon}</div>
            <h2 style={{ margin: '0 0 8px', fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>{c.title}</h2>
            <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{c.desc}</p>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-amber-400)' }}>Open →</span>
          </Link>
        ))}
      </div>
    </>
  );
}
