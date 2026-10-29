'use client';

import React, { useState, useEffect } from 'react';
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
  Clock,
  Sparkles,
  Sun,
  Moon,
} from 'lucide-react';
import { useErp } from '@/context/ErpContext';
import { BRANCHES, ORGANIZATION_PROFILE } from '@/data/constants';
import { formatDate, formatTime } from '@/lib/localization';

export const Topbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    language,
    setLanguage,
    toggleLanguage,
    branch,
    setBranch,
    toggleCalculator,
    toggleSidebar,
    currentRoute,
    navigateTo,
    t,
  } = useErp();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [timeStr, setTimeStr] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(formatTime(now, language));
      setDateStr(formatDate(now, language, { format: 'medium' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, [language]);

  return (
    <header className="h-16 bg-white dark:bg-[#0b1324] border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 px-3.5 sm:px-6 flex items-center justify-between shadow-xs transition-colors select-none">
      {/* Left: Mobile Toggle + Brand + Branch Switcher */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden cursor-pointer transition-colors"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Institution Brand Mark */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-800 dark:bg-emerald-700 text-white flex items-center justify-center font-bold text-sm tracking-tight shadow-2xs shrink-0">
            {language === 'bn' ? 'সমিতি' : 'SMS'}
          </div>
          <div className="hidden sm:block">
            <div className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-slate-100 leading-tight">
              {language === 'bn' ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}
            </div>
            <div className="text-[11px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
              {language === 'bn' ? `রেজিঃ ${ORGANIZATION_PROFILE.regNumber}` : `Reg: ${ORGANIZATION_PROFILE.regNumber}`}
            </div>
          </div>
        </div>

        {/* Branch Context Selector */}
        <div className="flex items-center gap-2 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg text-xs sm:text-[13px] shadow-2xs">
          <Building className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="bg-transparent font-semibold text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[120px] sm:max-w-[200px] truncate text-xs sm:text-[13px]"
          >
            {BRANCHES.map((b) => (
              <option key={b.code} value={b.code} className="dark:bg-slate-900 dark:text-slate-200">
                {language === 'bn' ? b.nameBn : b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center: Live Date & Session Clock */}
      <div className="hidden md:flex items-center gap-2 text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 font-mono bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 px-3.5 py-1.5 rounded-lg shadow-2xs">
        <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        <span className="font-sans font-medium text-slate-700 dark:text-slate-300">{dateStr}</span>
        <span className="text-slate-300 dark:text-slate-600">•</span>
        <span className="font-bold text-emerald-800 dark:text-emerald-400">{timeStr}</span>
      </div>

      {/* Right: Shortcuts + Calculator + Theme + Lang + Profile */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Quick Nav: Shortcuts */}
        <button
          onClick={() => navigateTo('/home')}
          className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs ${
            currentRoute === '/home'
              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          }`}
          title="শর্টকাট হোম (Alt+H)"
        >
          <LayoutGrid className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
          <span className="hidden lg:inline">{language === 'bn' ? 'শর্টকাট' : 'Shortcuts'}</span>
        </button>

        {/* Quick Nav: Dashboard */}
        <button
          onClick={() => navigateTo('/home/dashboard')}
          className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs ${
            currentRoute === '/home/dashboard'
              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          }`}
          title="লাইভ ড্যাশবোর্ড"
        >
          <TrendingUp className="w-4 h-4 text-teal-700 dark:text-teal-400" />
          <span className="hidden lg:inline">{language === 'bn' ? 'ড্যাশবোর্ড' : 'Dashboard'}</span>
        </button>

        {/* Quick Calculator */}
        <button
          onClick={toggleCalculator}
          className="p-2 sm:px-3 sm:py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs sm:text-[13px] font-medium text-slate-700 dark:text-slate-200 transition cursor-pointer flex items-center gap-1.5 shadow-2xs"
          title="Quick Calculator (Alt+C)"
        >
          <Calculator className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
          <span className="hidden xl:inline">{language === 'bn' ? 'ক্যালকুলেটর' : 'Calculator'}</span>
        </button>

        {/* Dark / Light Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 sm:px-2.5 sm:py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer shadow-2xs"
          title={theme === 'dark' ? 'সুইচ করুন: লাইট মোড' : 'সুইচ করুন: ডার্ক মোড'}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600" />
          )}
        </button>

        {/* Language Switcher Pill */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold shadow-2xs">
          <button
            type="button"
            onClick={() => setLanguage('bn')}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              language === 'bn'
                ? 'bg-emerald-800 dark:bg-emerald-700 text-white shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="বাংলা ভাষা নির্বাচন করুন"
          >
            বাংলা
          </button>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
              language === 'en'
                ? 'bg-emerald-800 dark:bg-emerald-700 text-white shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="Switch to English"
          >
            EN
          </button>
        </div>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-[13px] font-semibold text-slate-800 dark:text-slate-200 transition cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-800 dark:bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shadow-2xs">
              A
            </div>
            <div className="hidden sm:block text-left">
              <span className="block font-bold text-slate-900 dark:text-slate-100 leading-tight text-xs sm:text-[13px]">Admin</span>
            </div>
          </button>

          {isProfileOpen && (
            <div
              className="absolute right-0 mt-1.5 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg py-1.5 z-50 text-xs"
              onClick={() => setIsProfileOpen(false)}
            >
              <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="font-bold text-slate-900 dark:text-slate-100">System Administrator</p>
                <p className="text-[10px] text-slate-400 font-mono">admin@sm-somobay.com</p>
                <span className="inline-block mt-1 text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold">
                  Super Admin
                </span>
              </div>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() => navigateTo('/user/change-password')}
                  className="w-full text-left px-3.5 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 text-slate-700 dark:text-slate-300"
                >
                  <KeyRound className="w-3.5 h-3.5 text-slate-400" />
                  <span>{language === 'bn' ? 'পাসওয়ার্ড পরিবর্তন' : 'Change Password'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('/login')}
                  className="w-full text-left px-3.5 py-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 font-medium"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-500" />
                  <span>{language === 'bn' ? 'লগআউট' : 'Logout'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
