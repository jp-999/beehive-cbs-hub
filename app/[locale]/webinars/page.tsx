import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/site.config';
import { getPageMd } from '@/lib/content/page-md';
import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';

export default async function WebinarsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'webinars' });
  const body = getPageMd(locale, 'webinars.md');
  const { warRoom } = siteConfig.links;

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

      <div style={{ maxWidth: '860px', paddingBottom: '48px' }}>
        {warRoom.status === 'ready' && (
          <p style={{ margin: '0 0 24px' }}>
            <a
              href={warRoom.value}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block', background: 'var(--color-amber-500)', color: '#1A1205',
                fontWeight: 700, fontSize: '0.875rem', padding: '9px 18px',
                borderRadius: 'var(--radius-md)', textDecoration: 'none',
              }}
            >
              Join the War Room <span aria-hidden="true">↗</span>
            </a>
          </p>
        )}

        <div className="doc-card">
          <Prose html={body} />
        </div>
      </div>
    </>
  );
}
