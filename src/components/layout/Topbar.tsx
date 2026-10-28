'use client';

import React from 'react';
import {
  Menu,
  Calculator,
  Bell,
  Globe,
  Building,
  UserCircle,
  Search,
} from 'lucide-react';
import { Language } from '@/types';

interface TopbarProps {
  language: Language;
  onLanguageToggle: () => void;
  onCalculatorToggle: () => void;
  onMenuToggle: () => void;
  selectedBranch: string;
  onBranchChange: (branch: string) => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  language,
  onLanguageToggle,
  onCalculatorToggle,
  onMenuToggle,
  selectedBranch,
  onBranchChange,
}) => {
  const branches = [
    'HO-001 (Main Head Office)',
    'BR-002 (Mirpur Branch)',
    'BR-003 (Uttara Branch)',
    'BR-004 (Motijheel Branch)',
    'BR-005 (Chittagong Sadar Branch)',
  ];

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between">
      {/* Left: Mobile hamburger & Branch Switcher */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Branch Context Switcher */}
        <div className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/80 px-3 py-1.5 rounded-lg transition cursor-pointer">
          <Building className="w-4 h-4 text-emerald-600" />
          <select
            value={selectedBranch}
            onChange={(e) => onBranchChange(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
          >
            {branches.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center: Global Search Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder={
              language === 'bn'
                ? 'দ্রুত সদস্য/হিসাব নম্বর খুঁজুন (Alt+K)...'
                : 'Quick search Member / Account No (Alt+K)...'
            }
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Bilingual Switcher */}
        <button
          onClick={onLanguageToggle}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
          title="Switch Language / ভাষা পরিবর্তন"
        >
          <Globe className="w-3.5 h-3.5 text-emerald-600" />
          <span>{language === 'en' ? 'বাংলা' : 'English'}</span>
        </button>

        {/* Quick Calculator Bar Trigger */}
        <button
          onClick={onCalculatorToggle}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 hover:bg-emerald-100/70 text-xs font-semibold text-emerald-700 transition"
          title="Quick Loan & Interest Calculator"
        >
          <Calculator className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">
            {language === 'bn' ? 'ক্যালকুলেটর' : 'Calculator'}
          </span>
        </button>

        {/* Notifications */}
        <button
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 relative transition"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-1.5 right-1.5" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
            SA
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-semibold text-slate-800 leading-tight">Super Admin</div>
            <div className="text-[10px] text-emerald-600 font-medium">Head Office</div>
          </div>
        </div>
      </div>
    </header>
  );
};

