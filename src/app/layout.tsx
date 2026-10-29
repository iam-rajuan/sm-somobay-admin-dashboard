import React from 'react';
import './globals.css';
import { cookies } from 'next/headers';
import { AppClientShell } from '@/components/layout/AppClientShell';
import { ORGANIZATION_PROFILE } from '@/data/constants';
import type { Language } from '@/context/ErpContext';

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get('sm_somity_lang')?.value as Language | undefined;
  const initialLanguage: Language = cookieLang === 'en' || cookieLang === 'bn' ? cookieLang : 'bn';
  const initialTitle =
    initialLanguage === 'en'
      ? 'S.M. Khudra Sanchay O Rindan Samabay Samity Limited'
      : `${ORGANIZATION_PROFILE.nameBn} — ERP Enterprise Portal`;

  return (
    <html lang={initialLanguage} data-lang={initialLanguage} className="scroll-smooth" suppressHydrationWarning>
      <head>
        <title>{initialTitle}</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta
          name="description"
          content={`${ORGANIZATION_PROFILE.nameBn} (${ORGANIZATION_PROFILE.nameEn}) • ${ORGANIZATION_PROFILE.regGovt} • রেজিঃ ${ORGANIZATION_PROFILE.regNumber} • প্রধান কার্যালয়: ${ORGANIZATION_PROFILE.headOffice}`}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#065f46" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link href="https://fonts.maateen.me/solaiman-lipi/font.css" rel="stylesheet" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var lang = localStorage.getItem('sm_somity_lang');
                  if (!lang) {
                    var m = document.cookie.match(/(?:^|;\\s*)sm_somity_lang=([^;]+)/);
                    if (m) lang = m[1];
                  }
                  if (lang === 'en' || lang === 'bn') {
                    document.documentElement.lang = lang;
                    document.documentElement.setAttribute('data-lang', lang);
                    if (lang === 'en') {
                      document.title = 'S.M. Khudra Sanchay O Rindan Samabay Samity Limited';
                    } else {
                      document.title = '${ORGANIZATION_PROFILE.nameBn} — ERP Enterprise Portal';
                    }
                  }
                  var theme = localStorage.getItem('sm_somity_theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased min-h-screen text-slate-900 dark:text-slate-100 bg-slate-50/90 dark:bg-[#060911] transition-colors duration-200"
      >
        <AppClientShell initialLanguage={initialLanguage}>
          {children}
        </AppClientShell>
      </body>
    </html>
  );
}
