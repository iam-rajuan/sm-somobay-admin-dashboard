'use client';

import React, { useState } from 'react';
import './globals.css';
import { ErpProvider, useErp } from '@/context/ErpContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { CalculatorBar } from '@/components/layout/CalculatorBar';
import { ModalContainer } from '@/components/layout/ModalContainer';
import { Toast } from '@/components/ui/Toast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ORGANIZATION_PROFILE } from '@/data/constants';

function AppShell({ children }: { children: React.ReactNode }) {
  const { modal, closeModal, currentRoute } = useErp();

  // If on login route, render standalone login without ERP frame
  if (currentRoute === '/login') {
    return (
      <div className="min-h-screen bg-slate-950 font-sans">
        {children}
        <Toast />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50/80 w-full font-sans antialiased selection:bg-emerald-500 selection:text-white">
      {/* 11-Module Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <CalculatorBar />

        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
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
    <html lang="bn" className="scroll-smooth">
      <head>
        <title>{ORGANIZATION_PROFILE.nameBn} — ERP Enterprise Portal</title>
        <meta
          name="description"
          content={`${ORGANIZATION_PROFILE.nameBn} (${ORGANIZATION_PROFILE.nameEn}) • ${ORGANIZATION_PROFILE.regGovt} • রেজিঃ ${ORGANIZATION_PROFILE.regNumber} • প্রধান কার্যালয়: ${ORGANIZATION_PROFILE.headOffice}`}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#065f46" />
      </head>
      <body className="antialiased min-h-screen text-slate-900 bg-slate-50/80">
        <QueryClientProvider client={queryClient}>
          <ErpProvider>
            <AppShell>{children}</AppShell>
          </ErpProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
