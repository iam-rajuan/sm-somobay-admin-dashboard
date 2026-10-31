'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ChevronDown,
  ChevronRight,
  X,
  ShieldCheck,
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
} from 'lucide-react';
import { NAVIGATION_MODULES } from '@/types/navigation';
import { useErp } from '@/context/ErpContext';
import { ORGANIZATION_PROFILE } from '@/data/constants';
import { cn } from '@/lib/utils';

const MODULE_ICONS: Record<string, React.ReactNode> = {
  'mod-1': <LayoutDashboard className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-2': <Users className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-3': <Wallet className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-4': <Banknote className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-5': <Receipt className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-6': <BarChart3 className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-7': <Building2 className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-8': <Settings className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-9': <Printer className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-10': <MessageSquare className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
  'mod-11': <Bell className="w-4.5 h-4.5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" />,
};

export const Sidebar: React.FC = () => {
  const { language, currentRoute, navigateTo, isSidebarOpen, closeSidebar } = useErp();
  const [filterText, setFilterText] = useState('');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const activeMod = NAVIGATION_MODULES.find((m) =>
      m.items.some((i) => i.route === currentRoute)
    );
    return activeMod ? { [activeMod.id]: true } : { 'mod-1': true };
  });

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-expand module containing the active route
  useEffect(() => {
    const activeMod = NAVIGATION_MODULES.find((m) =>
      m.items.some((i) => i.route === currentRoute)
    );
    if (activeMod) {
      setExpandedModules((prev) => ({ ...prev, [activeMod.id]: true }));
    }
  }, [currentRoute]);

  const toggleModule = (id: string) => {
    setExpandedModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExpandAll = () => {
    const allExpanded: Record<string, boolean> = {};
    NAVIGATION_MODULES.forEach((m) => {
      allExpanded[m.id] = true;
    });
    setExpandedModules(allExpanded);
  };

  const handleCollapseAll = () => {
    setExpandedModules({});
  };

  const q = filterText.trim().toLowerCase();

  return (
    <>
      {/* Mobile backdrop overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar: Clean Banking Tree Architecture */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 h-screen w-72 sm:w-80 lg:w-[280px] bg-white dark:bg-[#0b1324] text-slate-800 dark:text-slate-200 flex flex-col border-r border-slate-200 dark:border-slate-800 shadow-md transition-transform duration-200 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 shrink-0 select-none overflow-hidden',
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* 1. Header & Organization Title */}
        <div className="h-16 shrink-0 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1324]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-emerald-800 dark:bg-emerald-700 text-white flex items-center justify-center font-semibold text-sm tracking-tight shrink-0">
              {language === 'bn' ? 'সমিতি' : 'SMS'}
            </div>
            <div className="min-w-0">
              <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100 truncate leading-tight">
                {language === 'bn' ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}
              </span>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                {language === 'bn' ? 'কোর ব্যাংকিং ইআরপি' : 'Core Banking ERP'}
              </span>
            </div>
          </div>

          <button
            onClick={closeSidebar}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2. Routes Search & Quick Controls */}
        <div className="p-3 shrink-0 border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 space-y-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              placeholder={language === 'bn' ? 'মেনু খুঁজুন...' : 'Filter routes...'}
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md pl-9 pr-7 py-2 text-[13px] text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
            />
            {filterText && (
              <button
                onClick={() => setFilterText('')}
                className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
            <span className="font-medium">{language === 'bn' ? '১১ মডিউল (৮৮ রুট)' : '11 Modules (88 Routes)'}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExpandAll}
                className="hover:text-emerald-700 dark:hover:text-emerald-400 font-semibold cursor-pointer"
              >
                {language === 'bn' ? 'প্রসারিত' : 'Expand'}
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="hover:text-emerald-700 dark:hover:text-emerald-400 font-semibold cursor-pointer"
              >
                {language === 'bn' ? 'সংকুচিত' : 'Collapse'}
              </button>
            </div>
          </div>
        </div>

        {/* 3. Sleek Continuous Navigation Tree */}
        <div
          ref={scrollContainerRef}
          className="flex-1 min-h-0 overflow-y-auto p-2.5 space-y-1 custom-scrollbar text-[13px]"
        >
          {NAVIGATION_MODULES.map((mod) => {
            const filteredItems = mod.items.filter(
              (it) =>
                !q ||
                it.label.toLowerCase().includes(q) ||
                it.bn.toLowerCase().includes(q) ||
                it.route.toLowerCase().includes(q)
            );

            if (filteredItems.length === 0) return null;

            const isCurrentModule = filteredItems.some((i) => i.route === currentRoute);
            const isExpanded = q.length > 0 || Boolean(expandedModules[mod.id]);

            return (
              <div key={mod.id} className="space-y-0.5">
                {/* Module Header Button */}
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="group w-full flex items-center justify-between px-3 py-2 rounded-md text-left font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="shrink-0">{MODULE_ICONS[mod.id] || <LayoutDashboard className="w-4.5 h-4.5" />}</span>
                    <span className="truncate text-[13.5px] font-semibold">
                      {language === 'bn' ? mod.bn : mod.module}
                    </span>
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[11px] text-slate-400 font-mono px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 font-semibold">
                      {filteredItems.length}
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Subroutes List */}
                {isExpanded && (
                  <div className="ml-5 pl-2.5 border-l-2 border-slate-200 dark:border-slate-800 space-y-1 py-1">
                    {filteredItems.map((it) => {
                      const isActive = it.route === currentRoute;
                      return (
                        <button
                          key={it.route}
                          type="button"
                          suppressHydrationWarning
                          onClick={() => {
                            navigateTo(it.route);
                            if (window.innerWidth < 1024) closeSidebar();
                          }}
                          className={cn(
                            'w-full text-left px-2.5 py-2 rounded text-[13px] flex items-center justify-between transition-colors cursor-pointer relative leading-normal',
                            isActive
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-semibold border-l-2 border-emerald-600 dark:border-emerald-500 pl-2.5'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
                          )}
                        >
                          <span className="truncate pr-1">
                            {language === 'bn' ? it.bn : it.label}
                          </span>
                          {it.badge && (
                            <span className="text-[10px] bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 px-1.5 py-0.2 rounded uppercase font-bold shrink-0">
                              {it.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 4. Footer System Online Status */}
        <div className="h-11 shrink-0 px-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-xs text-slate-500 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-slate-700 dark:text-slate-300 font-semibold text-xs">
              {language === 'bn' ? 'সিস্টেম সক্রিয়' : 'System Online'}
            </span>
          </div>

          <span className="text-slate-500 font-mono text-[11px] font-semibold">
            v2.4.0 Core ERP
          </span>
        </div>
      </aside>
    </>
  );
};
