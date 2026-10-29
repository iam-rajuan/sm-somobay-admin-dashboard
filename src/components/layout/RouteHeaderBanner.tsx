'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { NAVIGATION_MODULES } from '@/types/navigation';
import { Sparkles, LayoutDashboard, ArrowLeft } from 'lucide-react';

export const RouteHeaderBanner: React.FC = () => {
  const { currentRoute, navigateTo, navigateBack, canGoBack, language } = useErp();

  // Find matching module and sub-item
  let activeModule = NAVIGATION_MODULES[0];
  let activeSubItem = activeModule.items[0];

  for (const mod of NAVIGATION_MODULES) {
    const item = mod.items.find((i) => i.route === currentRoute);
    if (item) {
      activeModule = mod;
      activeSubItem = item;
      break;
    }
  }

  // Fallbacks for sub-actions / parameterized routes
  let moduleName = language === 'bn' ? activeModule.bn : activeModule.module;
  let pageTitle = language === 'bn' ? activeSubItem.bn : activeSubItem.label;

  if (currentRoute === '/user/change-password') {
    moduleName = language === 'bn' ? 'অপারেটর সিকিউরিটি' : 'Operator Security';
    pageTitle = language === 'bn' ? 'পাসওয়ার্ড পরিবর্তন (Change Password)' : 'Change Operator Password';
  } else if (currentRoute === '/accounts/delete_ac') {
    moduleName = language === 'bn' ? 'সদস্য ও অ্যাকাউন্টস' : 'Accounts Management';
    pageTitle = language === 'bn' ? 'অ্যাকাউন্ট ক্লোজ ও বাতিল (Delete Account)' : 'Delete Member Account';
  }

  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-2xl shadow-xs border border-slate-200/90 dark:border-slate-800 px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between gap-3 flex-wrap no-print transition-colors duration-200">
      {/* Left: Back Button + Breadcrumbs + Page Title */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {canGoBack && (
          <button
            type="button"
            onClick={navigateBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-emerald-700 dark:bg-slate-800 dark:hover:bg-emerald-600 dark:border dark:border-slate-700 text-white text-xs font-bold transition-all shadow-xs active:scale-95 group shrink-0 cursor-pointer"
            title={language === 'bn' ? 'পূর্ববর্তী পৃষ্ঠায় ফিরে যান (Go to previous page)' : 'Back to previous page'}
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400 group-hover:text-white group-hover:-translate-x-0.5 transition-transform" />
            <span>{language === 'bn' ? 'পূর্ববর্তী পৃষ্ঠা' : 'Back'}</span>
          </button>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200/80 dark:border-emerald-800 text-[11px]">
              <span>{activeModule.icon}</span>
              <span>{moduleName}</span>
            </span>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <code className="text-slate-700 dark:text-slate-300 font-mono text-[11px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
              {currentRoute}
            </code>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-1 truncate">
            {pageTitle}
          </h2>
        </div>
      </div>

      {/* Right: Quick shortcuts and Live Dashboard buttons */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => navigateTo('/home')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition active:scale-[0.98] shadow-2xs cursor-pointer"
          title="Go to Quick Shortcuts"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
          <span className="hidden xs:inline">Shortcuts</span>
          <span className="text-slate-400 dark:text-slate-500 font-mono text-[10px]">(/home)</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('/home/dashboard')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white text-xs font-bold transition active:scale-[0.98] shadow-xs cursor-pointer"
          title="Go to Master Operational Dashboard"
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          <span>Live Dashboard</span>
        </button>
      </div>
    </div>
  );
};
