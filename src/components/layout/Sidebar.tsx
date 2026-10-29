'use client';

import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight, X, Building, ShieldCheck } from 'lucide-react';
import { NAVIGATION_MODULES } from '@/types/navigation';
import { useErp } from '@/context/ErpContext';
import { ORGANIZATION_PROFILE } from '@/data/constants';
import { cn } from '@/lib/utils';

export const Sidebar: React.FC = () => {
  const { language, currentRoute, navigateTo, isSidebarOpen, closeSidebar } = useErp();
  const [filterText, setFilterText] = useState('');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'mod-1': true,
    'mod-2': true,
    'mod-3': true,
  });

  const toggleModule = (id: string) => {
    setExpandedModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const q = filterText.trim().toLowerCase();

  return (
    <>
      {/* Mobile backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-200 flex flex-col border-r border-slate-800 shadow-2xl transition-transform duration-200 lg:static lg:translate-x-0',
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800 bg-slate-950/80 gap-3">
          <div
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => navigateTo('/home/dashboard')}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md font-bold text-xs tracking-tight shrink-0">
              এস,এম
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-white text-xs sm:text-sm tracking-tight truncate leading-tight">
                {language === 'bn' ? ORGANIZATION_PROFILE.shortName : 'S.M. Somobay Somity'}
              </h1>
              <span className="text-[10px] text-emerald-400 font-semibold tracking-wider block">
                রেজিঃ {ORGANIZATION_PROFILE.regNumber}
              </span>
            </div>
          </div>
          <button
            onClick={closeSidebar}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 88 Routes Search Filter */}
        <div className="p-3 border-b border-slate-800 bg-slate-950/40">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
            <input
              type="text"
              placeholder={
                language === 'bn' ? '৮৮টি রুট খুঁজুন...' : 'Filter 88 routes...'
              }
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="w-full bg-slate-800/90 border border-slate-700/80 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition"
            />
            {filterText && (
              <button
                onClick={() => setFilterText('')}
                className="absolute right-2.5 top-2 text-slate-400 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 11 Modules Accordion List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1.5 custom-scrollbar text-xs">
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
                className="rounded-lg overflow-hidden border border-slate-800/80 bg-slate-950/50"
              >
                {/* Module Header */}
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full flex items-center justify-between px-3 py-2 text-left font-semibold text-slate-200 hover:bg-slate-800/60 transition"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-sm">{mod.icon}</span>
                    <span className="truncate">{language === 'bn' ? mod.bn : mod.module}</span>
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded-full font-mono">
                      {filteredItems.length}
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Subroutes List */}
                {isExpanded && (
                  <div className="bg-slate-950/80 py-1 space-y-0.5 border-t border-slate-800/40">
                    {filteredItems.map((it) => {
                      const isActive = it.route === currentRoute;
                      return (
                        <button
                          key={it.route}
                          type="button"
                          onClick={() => navigateTo(it.route)}
                          className={cn(
                            'w-full text-left pl-7 pr-3 py-1.5 text-[11px] flex items-center justify-between transition-colors',
                            isActive
                              ? 'bg-emerald-600 text-white font-semibold shadow-xs'
                              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                          )}
                        >
                          <span className="truncate">{language === 'bn' ? it.bn : it.label}</span>
                          {it.badge && (
                            <span className="text-[9px] bg-rose-500/20 text-rose-300 border border-rose-500/30 px-1 rounded uppercase font-semibold">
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

        {/* Footer info */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/90 text-[11px] text-slate-400 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>সঞ্চয় ও ঋণের পাশ বই</span>
          </div>
          <span className="text-slate-500 font-mono">v1.0.0</span>
        </div>
      </aside>
    </>
  );
};
