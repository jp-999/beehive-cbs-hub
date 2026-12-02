import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getPageMd } from '@/lib/content/page-md';
import PageHeader from '@/components/PageHeader';
import Prose from '@/components/Prose';

export default async function CommonErrorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'commonErrors' });
  const body = getPageMd(locale, 'common-errors-aim.md');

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

      <div className="doc-card" style={{ maxWidth: '860px', marginBottom: '48px' }}>
        <Prose html={body} />
      </div>
    </>
  );
}
