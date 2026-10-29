'use client';

import React, { useState } from 'react';
import {
  Menu,
  Calculator,
  Globe,
  Building,
  UserCircle,
  Search,
  LogOut,
  KeyRound,
  LayoutGrid,
  TrendingUp,
} from 'lucide-react';
import { useErp } from '@/context/ErpContext';
import { BRANCHES, ORGANIZATION_PROFILE } from '@/data/constants';

export const Topbar: React.FC = () => {
  const {
    language,
    toggleLanguage,
    branch,
    setBranch,
    toggleCalculator,
    toggleSidebar,
    currentRoute,
    navigateTo,
  } = useErp();

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-3 sm:px-6 flex items-center justify-between shadow-xs">
      {/* Left: Mobile hamburger & Branch Switcher */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Branch Context Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1.5 rounded-lg transition cursor-pointer">
          <Building className="w-4 h-4 text-emerald-600 shrink-0" />
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer max-w-[150px] sm:max-w-[260px] truncate"
          >
            {BRANCHES.map((b) => (
              <option key={b.code} value={b.code}>
                {language === 'bn' ? b.nameBn : b.name}
              </option>
            ))}
          </select>
        </div>

        {/* Quick nav icons */}
        <div className="hidden sm:flex items-center gap-1 border-l border-slate-200 pl-3">
          <button
            onClick={() => navigateTo('/home')}
            className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 ${
              currentRoute === '/home'
                ? 'bg-emerald-100 text-emerald-800 font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'শর্টকাট' : 'Shortcuts'}</span>
          </button>
          <button
            onClick={() => navigateTo('/home/dashboard')}
            className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 ${
              currentRoute === '/home/dashboard'
                ? 'bg-emerald-100 text-emerald-800 font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'ড্যাশবোর্ড' : 'Dashboard'}</span>
          </button>
        </div>
      </div>

      {/* Center: Brand Subtitle */}
      <div className="hidden xl:block text-center">
        <span className="text-xs font-bold text-slate-800">
          {ORGANIZATION_PROFILE.nameBn}
        </span>
        <span className="text-[10px] text-slate-500 block">
          প্রধান কার্যালয়: {ORGANIZATION_PROFILE.headOffice}
        </span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {/* Bilingual Switcher */}
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
          title="Switch Language / ভাষা পরিবর্তন"
        >
          <Globe className="w-3.5 h-3.5 text-emerald-600" />
          <span>{language === 'en' ? 'বাংলা' : 'English'}</span>
        </button>

        {/* Quick Calculator Trigger */}
        <button
          onClick={toggleCalculator}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 hover:bg-emerald-100/70 text-xs font-semibold text-emerald-700 transition"
          title="Quick Loan & Interest Calculator"
        >
          <Calculator className="w-3.5 h-3.5" />
          <span className="hidden md:inline">
            {language === 'bn' ? 'ক্যালকুলেটর' : 'Calculator'}
          </span>
        </button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-1.5 pl-2 pr-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-xs font-semibold text-slate-800 transition border border-transparent hover:border-slate-200"
          >
            <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              A
            </div>
            <span className="hidden sm:inline">admin</span>
          </button>

          {isProfileOpen && (
            <div
              className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-150"
              onClick={() => setIsProfileOpen(false)}
            >
              <div className="px-3.5 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900">System Admin</p>
                <p className="text-[10px] text-slate-500 font-mono">admin@sm-somobay.com</p>
              </div>

              <button
                type="button"
                onClick={() => navigateTo('/user/change-password')}
                className="w-full text-left px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"
              >
                <KeyRound className="w-3.5 h-3.5 text-slate-500" />
                <span>{language === 'bn' ? 'পাসওয়ার্ড পরিবর্তন' : 'Change Password'}</span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('/login')}
                className="w-full text-left px-3.5 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 border-t border-slate-100"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'লগআউট' : 'Logout'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
