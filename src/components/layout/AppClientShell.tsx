'use client';

import React, { useState } from 'react';
import { ErpProvider, useErp, Language } from '@/context/ErpContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { CalculatorBar } from '@/components/layout/CalculatorBar';
import { RouteHeaderBanner } from '@/components/layout/RouteHeaderBanner';
import { ModalContainer } from '@/components/layout/ModalContainer';
import { Toast } from '@/components/ui/Toast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

function AppShell({ children }: { children: React.ReactNode }) {
  const { modal, closeModal, currentRoute } = useErp();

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

export function AppClientShell({
  children,
  initialLanguage = 'bn',
}: {
  children: React.ReactNode;
  initialLanguage?: Language;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ErpProvider initialLanguage={initialLanguage}>
        <AppShell>{children}</AppShell>
      </ErpProvider>
    </QueryClientProvider>
  );
}

