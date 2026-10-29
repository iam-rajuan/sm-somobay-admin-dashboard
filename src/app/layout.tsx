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
      <div className="min-h-screen bg-slate-900">
        {children}
        <Toast />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50 w-full">
      {/* 11-Module Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <CalculatorBar />

        <main className="flex-1 p-3 sm:p-5 lg:p-7 max-w-7xl w-full mx-auto">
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
    <html lang="bn">
      <head>
        <title>{ORGANIZATION_PROFILE.nameBn} — ERP Admin Portal</title>
        <meta
          name="description"
          content={`${ORGANIZATION_PROFILE.nameBn} (রেজিঃ ${ORGANIZATION_PROFILE.regNumber}) • ${ORGANIZATION_PROFILE.headOffice}`}
        />
      </head>
      <body className="antialiased min-h-screen">
        <QueryClientProvider client={queryClient}>
          <ErpProvider>
            <AppShell>{children}</AppShell>
          </ErpProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
