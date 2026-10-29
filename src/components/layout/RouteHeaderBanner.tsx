'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { NAVIGATION_MODULES } from '@/types/navigation';
import {
  Sparkles,
  LayoutDashboard,
  Users,
  Wallet,
  Banknote,
  Receipt,
  BarChart3,
  Building2,
  Settings,
  Printer,
  MessageSquare,
  Bell,
  ShieldCheck,
} from 'lucide-react';

const MODULE_ICONS: Record<string, React.ReactNode> = {
  'mod-1': <LayoutDashboard className="w-3.5 h-3.5" />,
  'mod-2': <Users className="w-3.5 h-3.5" />,
  'mod-3': <Wallet className="w-3.5 h-3.5" />,
  'mod-4': <Banknote className="w-3.5 h-3.5" />,
  'mod-5': <Receipt className="w-3.5 h-3.5" />,
  'mod-6': <BarChart3 className="w-3.5 h-3.5" />,
  'mod-7': <Building2 className="w-3.5 h-3.5" />,
  'mod-8': <Settings className="w-3.5 h-3.5" />,
  'mod-9': <Printer className="w-3.5 h-3.5" />,
  'mod-10': <MessageSquare className="w-3.5 h-3.5" />,
  'mod-11': <Bell className="w-3.5 h-3.5" />,
};

export const RouteHeaderBanner: React.FC = () => {
  const { currentRoute, navigateTo, language } = useErp();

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
    <div className="bg-white dark:bg-[#0f172a] rounded-xl shadow-xs border border-slate-200/90 dark:border-slate-800 px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-3 flex-wrap no-print transition-colors duration-200">
      {/* Left: Breadcrumbs + Page Title */}
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200/80 dark:border-emerald-800 text-[11px]">
              <span>{MODULE_ICONS[activeModule.id] || <ShieldCheck className="w-3.5 h-3.5" />}</span>
              <span>{moduleName}</span>
            </span>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="text-slate-700 dark:text-slate-300 font-semibold text-xs">
              {pageTitle}
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 mt-0.5 truncate tracking-tight">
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
          <span>{language === 'bn' ? 'শর্টকাট হাব' : 'Shortcuts Hub'}</span>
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
