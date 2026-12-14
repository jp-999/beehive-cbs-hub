import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/site.config';
import { buildSearchIndex } from '@/lib/search-index';
import { buildClassicSearchIndex } from '@/lib/search-index-classic';
import Nav, { type TaskTypeNav } from '@/components/Nav';
import TaskTypePopup from '@/components/TaskTypePopup';
import Footer from '@/components/Footer';
import BeeLoader from '@/components/BeeLoader';
import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;

  if (!hasLocale(routing.locales, rawLocale)) {
    notFound();
  }

  const locale = rawLocale;
  setRequestLocale(locale);

  const messages = await getMessages();
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const tNavC = await getTranslations({ locale, namespace: 'classic.nav' });
  const tTask = await getTranslations({ locale, namespace: 'taskSwitch' });
  const tSkip = await getTranslations({ locale, namespace: 'skipLink' });
  const tLang = await getTranslations({ locale, namespace: 'languageSwitcher' });

  // AIM (new task type) grouped nav — lives at the root paths
  const aimGroups = [
    {
      id: 'start',
      label: tNav('groupStart'),
      items: [
        { label: tNav('onboarding'), href: '/onboarding' as const },
        { label: tNav('webinars'), href: '/webinars' as const },
      ],
    },
    {
      id: 'task',
      label: tNav('groupTask'),
      items: [
        { label: tNav('guide'), href: '/materials/ai-mode-vs-gemini-app' as const },
        { label: tNav('aimQcSpec'), href: '/materials/aim-qc-spec' as const },
      ],
    },
    {
      id: 'quality',
      label: tNav('groupQuality'),
      items: [
        { label: tNav('commonErrors'), href: '/common-errors' as const },
        { label: tNav('examples'), href: '/examples' as const },
      ],
    },
    {
      id: 'help',
      label: tNav('groupHelp'),
      items: [
        { label: tNav('troubleshooting'), href: '/troubleshooting' as const },
        { label: tNav('contact'), href: '/contact' as const },
      ],
    },
  ];

  // Classic (old 3-model comparison task type) grouped nav — lives under /classic
  const classicGroups = [
    {
      id: 'start',
      label: tNavC('groupStart'),
      items: [
        { label: tNavC('onboarding'), href: '/classic/onboarding' as const },
        { label: tNavC('accounts'), href: '/classic/accounts' as const },
      ],
    },
    {
      id: 'guidelines',
      label: tNavC('groupGuidelines'),
      items: [
        { label: tNavC('materials'), href: '/classic/materials' as const },
        { label: tNavC('qcSpec'), href: '/classic/materials/qc-spec' as const },
        { label: tNavC('commonErrors'), href: '/classic/common-errors' as const },
        { label: tNavC('examples'), href: '/classic/examples' as const },
        { label: tNavC('memoryGuide'), href: '/classic/materials/memory-guide' as const },
      ],
    },
    {
      id: 'help',
      label: tNavC('groupHelp'),
      items: [
        { label: tNavC('troubleshooting'), href: '/classic/troubleshooting' as const },
        { label: tNavC('contact'), href: '/classic/contact' as const },
      ],
    },
  ];

  const wr = siteConfig.links.warRoom;
  const aimCommunity = wr.status === 'ready' ? { label: tNav('warRoom'), href: wr.value } : null;
  const oc = siteConfig.links.outlierCommunity;
  const classicCommunity = oc.status === 'ready' ? { label: tNavC('outlierCommunity'), href: oc.value } : null;
  const hiveTool = { label: 'Hive Tool', href: 'https://jp-999.github.io/hive-tool/?project=beehive' };

  const taskTypes: TaskTypeNav[] = [
    { id: 'aim', label: tTask('aimLabel'), homeHref: '/', groups: aimGroups, hiveTool, community: aimCommunity, searchEntries: buildSearchIndex() },
    { id: 'classic', label: tTask('classicLabel'), homeHref: '/classic', groups: classicGroups, hiveTool, community: classicCommunity, searchEntries: buildClassicSearchIndex() },
  ];

  const searchStrings = {
    triggerLabel: tNav('searchLabel'),
    placeholder: tNav('searchPlaceholder'),
    hint: tNav('searchHint'),
    noResults: tNav('searchNoResults'),
  };

  const currentLocaleName =
    siteConfig.locales.find((l) => l.code === locale)?.label ?? locale;

  const languageSwitcherLabel = tLang('label', { locale: currentLocaleName });

  return (
    <html lang={locale}>
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--color-bg-base)',
        }}
      >
        <NextIntlClientProvider messages={messages}>
          <BeeLoader />
          <a href="#main" className="skip-link">
            {tSkip('label')}
          </a>
          <Nav
            brandLabel="🐝 Beehive CBs Hub"
            homeLabel={tNav('home')}
            taskTypes={taskTypes}
            switchLabel={tTask('label')}
            locales={siteConfig.locales}
            currentLocale={locale}
            languageSwitcherLabel={languageSwitcherLabel}
            searchStrings={searchStrings}
          />
          <TaskTypePopup
            heading={tTask('chooseHeading')}
            subheading={tTask('chooseSubheading')}
            switchHint={tTask('switchHint')}
            options={[
              { id: 'aim', label: tTask('aimLabel'), description: tTask('aimDesc'), href: '/' },
              { id: 'classic', label: tTask('classicLabel'), description: tTask('classicDesc'), href: '/classic' },
            ]}
          />
          <main
            id="main"
            style={{
              flex: 1,
              maxWidth: '1280px',
              margin: '0 auto',
              width: '100%',
              padding: '0 var(--spacing-4)',
            }}
          >
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
