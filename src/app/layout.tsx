'use client';

import React, { useState } from 'react';
import './globals.css';
import { ErpProvider, useErp } from '@/context/ErpContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { CalculatorBar } from '@/components/layout/CalculatorBar';
import { RouteHeaderBanner } from '@/components/layout/RouteHeaderBanner';
import { ModalContainer } from '@/components/layout/ModalContainer';
import { Toast } from '@/components/ui/Toast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ORGANIZATION_PROFILE } from '@/data/constants';

function AppShell({ children }: { children: React.ReactNode }) {
  const { modal, closeModal, currentRoute, language } = useErp();

  // Dynamic Browser Tab Title based on active language
  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title =
        language === 'en'
          ? 'S.M. Khudra Sanchay O Rindan Samabay Samity Limited'
          : `${ORGANIZATION_PROFILE.nameBn} — ERP Enterprise Portal`;
    }
  }, [language]);

  // If on login route, render standalone login without ERP frame
  if (currentRoute === '/login') {
    return (
      <div className="min-h-screen bg-slate-950 font-sans text-slate-100">
        {children}
        <Toast />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50/90 dark:bg-[#060911] text-slate-900 dark:text-slate-100 w-full font-sans antialiased selection:bg-emerald-500 selection:text-white transition-colors duration-200">
      {/* 11-Module Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <CalculatorBar />

        <main className="flex-1 min-w-0 w-full p-4 sm:p-6 lg:p-7 max-w-[1700px] mx-auto space-y-4 sm:space-y-5">
          <RouteHeaderBanner />
          {children}
        </main>
      </div>

      {/* Global Toast & Modal Overlays */}
      <Toast />
      <ModalContainer
        isOpen={modal.isOpen}
        onClose={closeModal}
        title={modal.title}
        maxWidth="2xl"
      >
        {modal.content}
      </ModalContainer>
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <html lang="bn" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <title>{`${ORGANIZATION_PROFILE.nameBn} — ERP Enterprise Portal`}</title>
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
      </head>
      <body
        suppressHydrationWarning
        className="antialiased min-h-screen text-slate-900 dark:text-slate-100 bg-slate-50/90 dark:bg-[#060911] transition-colors duration-200"
      >
        <QueryClientProvider client={queryClient}>
          <ErpProvider>
            <AppShell>{children}</AppShell>
          </ErpProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
