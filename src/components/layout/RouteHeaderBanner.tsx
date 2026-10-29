'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { NAVIGATION_MODULES } from '@/types/navigation';
import {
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
  ChevronRight,
  Shield,
} from 'lucide-react';

const MODULE_ICONS: Record<string, React.ReactNode> = {
  'mod-1': <LayoutDashboard className="w-4 h-4" />,
  'mod-2': <Users className="w-4 h-4" />,
  'mod-3': <Wallet className="w-4 h-4" />,
  'mod-4': <Banknote className="w-4 h-4" />,
  'mod-5': <Receipt className="w-4 h-4" />,
  'mod-6': <BarChart3 className="w-4 h-4" />,
  'mod-7': <Building2 className="w-4 h-4" />,
  'mod-8': <Settings className="w-4 h-4" />,
  'mod-9': <Printer className="w-4 h-4" />,
  'mod-10': <MessageSquare className="w-4 h-4" />,
  'mod-11': <Bell className="w-4 h-4" />,
};

export const RouteHeaderBanner: React.FC = () => {
  const { currentRoute, language, branch } = useErp();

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

  let moduleName = language === 'bn' ? activeModule.bn : activeModule.module;
  let pageTitle = language === 'bn' ? activeSubItem.bn : activeSubItem.label;

  if (currentRoute === '/user/change-password') {
    moduleName = language === 'bn' ? 'অপারেটর সিকিউরিটি' : 'Operator Security';
    pageTitle = language === 'bn' ? 'পাসওয়ার্ড পরিবর্তন' : 'Change Operator Password';
  } else if (currentRoute === '/accounts/delete_ac') {
    moduleName = language === 'bn' ? 'সদস্য ও অ্যাকাউন্টস' : 'Accounts Management';
    pageTitle = language === 'bn' ? 'হিসাব ক্লোজ ও অবলোপন' : 'Delete Member Account';
  }

  return (
    <div className="bg-white dark:bg-[#0b1324] rounded-xl shadow-xs border border-slate-200 dark:border-slate-800 px-4 py-3 sm:px-6 sm:py-3.5 flex items-center justify-between gap-4 no-print transition-colors">
      {/* Left: Module Breadcrumb + Page Title */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-500 dark:text-slate-400">
          <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 shadow-2xs">
            {MODULE_ICONS[activeModule.id] || <ShieldCheck className="w-4 h-4" />}
          </span>
          <span className="font-semibold text-slate-600 dark:text-slate-400 hidden sm:inline">{moduleName}</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
        </div>
        <h1 className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 truncate tracking-tight">
          {pageTitle}
        </h1>
      </div>

      {/* Right: Operational Status Indicator */}
      <div className="flex items-center gap-2.5 shrink-0">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-xs border border-emerald-200 dark:border-emerald-800 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
          <span>{language === 'bn' ? 'অনলাইন কার্যবিবরণী' : 'Live Operational Status'}</span>
        </span>
      </div>
    </div>
  );
};
