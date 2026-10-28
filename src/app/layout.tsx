'use client';

import React, { useState } from 'react';
import './globals.css';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { CalculatorBar } from '@/components/layout/CalculatorBar';
import { Language } from '@/types';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [queryClient] = useState(() => new QueryClient());
  const [language, setLanguage] = useState<Language>('en');
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState('প্রধান কার্যালয় (এলেঙ্গা, কালিহাতী, টাঙ্গাইল)');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'bn' : 'en'));
  };

  return (
    <html lang={language}>
      <head>
        <title>এস, এম সমবায় সমিতি — Admin ERP Dashboard</title>
        <meta
          name="description"
          content="এস, এম ক্ষুদ্র সঞ্চয় ও ঋণদান সমবায় সমিতি লিঃ (রেজিঃ ট-ক ২৮৪০/২১) • এলেঙ্গা, কালিহাতী, টাঙ্গাইল"
        />
      </head>
      <body className="antialiased min-h-screen flex bg-slate-50">
        <QueryClientProvider client={queryClient}>
          {/* Main ERP Sidebar */}
          <Sidebar
            language={language}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          {/* Right ERP Content Area */}
          <div className="flex-1 flex flex-col min-w-0">
            <Topbar
              language={language}
              onLanguageToggle={toggleLanguage}
              onCalculatorToggle={() => setIsCalculatorOpen(!isCalculatorOpen)}
              onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
              selectedBranch={selectedBranch}
              onBranchChange={setSelectedBranch}
            />

            <CalculatorBar
              isOpen={isCalculatorOpen}
              onClose={() => setIsCalculatorOpen(false)}
              language={language}
            />

            <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
              {children}
            </main>
          </div>
        </QueryClientProvider>
      </body>
    </html>
  );
}

