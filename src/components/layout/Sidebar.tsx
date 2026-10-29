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
  'mod-1': <LayoutDashboard className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
  'mod-2': <Users className="w-4 h-4 text-teal-600 dark:text-teal-400" />,
  'mod-3': <Wallet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
  'mod-4': <Banknote className="w-4 h-4 text-sky-600 dark:text-sky-400" />,
  'mod-5': <Receipt className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
  'mod-6': <BarChart3 className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
  'mod-7': <Building2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
  'mod-8': <Settings className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
  'mod-9': <Printer className="w-4 h-4 text-slate-600 dark:text-slate-400" />,
  'mod-10': <MessageSquare className="w-4 h-4 text-teal-600 dark:text-teal-400" />,
  'mod-11': <Bell className="w-4 h-4 text-rose-600 dark:text-rose-400" />,
};

export const Sidebar: React.FC = () => {
  const { language, currentRoute, navigateTo, isSidebarOpen, closeSidebar } = useErp();
  const [filterText, setFilterText] = useState('');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'mod-1': true,
    'mod-2': true,
    'mod-3': true,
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
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-xs lg:hidden transition-opacity duration-200"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container: White in Light mode, Deep Obsidian in Dark mode */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 h-screen w-72 sm:w-80 max-w-[85vw] bg-white dark:bg-[#090e1a] text-slate-800 dark:text-slate-200 flex flex-col border-r border-slate-200/90 dark:border-slate-800/80 shadow-xl transition-transform duration-200 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 shrink-0 select-none overflow-hidden',
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* 1. Brand Header (Fixed Top) */}
        <div className="h-16 shrink-0 flex items-center justify-between px-4 border-b border-slate-200/90 dark:border-slate-800/80 bg-white dark:bg-slate-950/90 gap-3">
          <div
            className="flex items-center gap-3 cursor-pointer group min-w-0"
            onClick={() => {
              navigateTo('/home/dashboard');
              if (window.innerWidth < 1024) closeSidebar();
            }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md font-black text-sm tracking-tight shrink-0 border border-emerald-400/40 group-hover:scale-105 transition-transform duration-150">
              এস,এম
            </div>
            <div className="min-w-0">
              <h1 className="font-extrabold text-slate-900 dark:text-white text-[13px] sm:text-sm tracking-tight truncate leading-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                {language === 'bn' ? ORGANIZATION_PROFILE.shortName : 'S.M. Somobay Somity'}
              </h1>
              <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium tracking-wide block font-mono truncate">
                রেজিঃ {ORGANIZATION_PROFILE.regNumber}
              </span>
            </div>
          </div>

          <button
            onClick={closeSidebar}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/80 lg:hidden cursor-pointer transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2. Routes Search Filter & Expand/Collapse Toggle (Fixed) */}
        <div className="p-3 shrink-0 border-b border-slate-200/90 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-950/50 space-y-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              placeholder={
                language === 'bn' ? '৮৮টি মেন্যু অপশন খুঁজুন...' : 'Search 88 menu items...'
              }
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="w-full bg-white dark:bg-slate-900/90 border border-slate-300/80 dark:border-slate-700/80 rounded-xl pl-9 pr-8 py-2 text-xs sm:text-[13px] text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all shadow-inner"
            />
            {filterText && (
              <button
                onClick={() => setFilterText('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-700 dark:hover:text-white text-xs p-0.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800"
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1 pt-0.5">
            <span className="font-medium text-slate-600 dark:text-slate-400">
              {q ? `খুঁজে পাওয়া গেছে: ${NAVIGATION_MODULES.reduce((acc, m) => acc + m.items.filter(i => !q || i.label.toLowerCase().includes(q) || i.bn.toLowerCase().includes(q) || i.route.toLowerCase().includes(q)).length, 0)} টি` : '১১টি প্রধান মডিউল (88 Routes)'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExpandAll}
                className="text-slate-600 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition cursor-pointer font-semibold"
                title="সকল মডিউল খুলুন"
              >
                Expand
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="text-slate-600 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition cursor-pointer font-semibold"
                title="সকল মডিউল বন্ধ করুন"
              >
                Collapse
              </button>
            </div>
          </div>
        </div>

        {/* 3. Independently Scrollable 11 Modules List */}
        <div
          ref={scrollContainerRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-2.5 space-y-1.5 custom-scrollbar text-xs sm:text-[13px]"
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
            const isExpanded = q.length > 0 || expandedModules[mod.id] || isCurrentModule;

            return (
              <div
                key={mod.id}
                className="rounded-xl overflow-hidden border border-slate-200/90 dark:border-slate-800/80 bg-white dark:bg-slate-950/40 shadow-2xs transition-colors"
              >
                {/* Module Header Button */}
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-left font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-emerald-700 dark:hover:text-white transition cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="shrink-0 p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs flex items-center justify-center">
                      {MODULE_ICONS[mod.id] || <LayoutDashboard className="w-4 h-4 text-emerald-600" />}
                    </span>
                    <span className="truncate text-xs sm:text-[13px] font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                      {language === 'bn' ? mod.bn : mod.module}
                    </span>
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded-full font-mono font-semibold">
                      {filteredItems.length}
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400 transition-transform duration-150" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 transition-transform duration-150" />
                    )}
                  </div>
                </button>

                {/* Subroutes List */}
                {isExpanded && (
                  <div className="bg-slate-50/70 dark:bg-slate-950/80 py-1 space-y-0.5 border-t border-slate-100 dark:border-slate-800/60">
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
                            'w-full text-left pl-8 pr-3 py-2 text-xs sm:text-[13px] flex items-center justify-between transition-all cursor-pointer relative leading-normal',
                            isActive
                              ? 'bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-700 text-white font-bold shadow-xs'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white font-medium'
                          )}
                        >
                          {isActive && (
                            <span className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-300 rounded-r shadow-sm" />
                          )}
                          <span className="truncate pr-1">
                            {language === 'bn' ? it.bn : it.label}
                          </span>
                          {it.badge && (
                            <span className="text-[10px] bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30 px-1.5 py-0.5 rounded uppercase font-semibold shrink-0">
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

        {/* 4. Footer info (Fixed Bottom) */}
        <div className="h-13 shrink-0 p-3 border-t border-slate-200/90 dark:border-slate-800/80 bg-slate-50/90 dark:bg-slate-950/95 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600" />
            </span>
            <span className="text-slate-700 dark:text-slate-300 font-semibold text-[11px] sm:text-xs">
              {language === 'bn' ? 'সিস্টেম সক্রিয়' : 'System Online'}
            </span>
          </div>

          <span className="text-slate-600 dark:text-slate-500 font-mono text-[11px] font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded-md shadow-2xs">
            v2.4.0 Prod
          </span>
        </div>
      </aside>
    </>
  );
};
