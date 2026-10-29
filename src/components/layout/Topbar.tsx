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
  ArrowLeft,
  Sun,
  Moon,
} from 'lucide-react';
import { useErp } from '@/context/ErpContext';
import { BRANCHES, ORGANIZATION_PROFILE } from '@/data/constants';

export const Topbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    language,
    toggleLanguage,
    branch,
    setBranch,
    toggleCalculator,
    toggleSidebar,
    currentRoute,
    navigateTo,
    navigateBack,
    canGoBack,
  } = useErp();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 bg-white/95 dark:bg-[#090e1a]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 sticky top-0 z-30 px-3 sm:px-6 flex items-center justify-between shadow-2xs transition-colors duration-200">
      {/* Left: Mobile hamburger & Universal Back Button & Branch Switcher & Quick Links */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white lg:hidden cursor-pointer transition-colors"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Universal Back Button */}
        {canGoBack && (
          <button
            onClick={navigateBack}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 hover:border-emerald-500 text-slate-800 dark:text-slate-200 hover:text-emerald-800 dark:hover:text-emerald-300 text-xs font-bold transition-all active:scale-95 shadow-2xs group cursor-pointer"
            title={language === 'bn' ? 'পূর্ববর্তী পৃষ্ঠায় ফিরে যান (Back)' : 'Navigate back to previous page'}
          >
            <ArrowLeft className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 group-hover:-translate-x-0.5 transition-transform" />
            <span className="hidden xs:inline">{language === 'bn' ? 'পেছনে' : 'Back'}</span>
          </button>
        )}

        {/* Branch Context Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 px-2 sm:px-2.5 py-1.5 rounded-xl transition cursor-pointer shadow-2xs">
          <Building className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="bg-transparent text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[95px] xs:max-w-[130px] sm:max-w-[200px] md:max-w-[260px] truncate"
          >
            {BRANCHES.map((b) => (
              <option key={b.code} value={b.code} className="dark:bg-slate-900 dark:text-slate-200">
                {language === 'bn' ? b.nameBn : b.name}
              </option>
            ))}
          </select>
        </div>

        {/* Quick nav icons */}
        <div className="hidden sm:flex items-center gap-1 border-l border-slate-200/80 dark:border-slate-800 pl-3">
          <button
            onClick={() => navigateTo('/home')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              currentRoute === '/home'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800 font-bold shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{language === 'bn' ? 'শর্টকাট' : 'Shortcuts'}</span>
          </button>

          <button
            onClick={() => navigateTo('/home/dashboard')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              currentRoute === '/home/dashboard'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800 font-bold shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>{language === 'bn' ? 'ড্যাশবোর্ড' : 'Dashboard'}</span>
          </button>
        </div>
      </div>

      {/* Center: Live Clock & Brand Subtitle */}
      <div className="hidden xl:flex flex-col items-center justify-center text-center">
        <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
          {ORGANIZATION_PROFILE.nameBn}
        </span>
        <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
          <span>{ORGANIZATION_PROFILE.headOffice}</span>
          <span>•</span>
          <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold">{timeStr}</span>
        </div>
      </div>

      {/* Right: Actions (Theme Toggle, Language, Calculator, Profile) */}
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {/* Dark / Light Mode Switcher */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200/90 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer shadow-2xs group"
          title={theme === 'dark' ? 'সুইচ করুন: লাইট মোড (Switch to Light Mode)' : 'সুইচ করুন: ডার্ক মোড (Switch to Dark Mode)'}
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-45 transition-transform" />
              <span className="hidden sm:inline text-amber-300 font-bold text-[11px]">লাইট মোড</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-indigo-600 group-hover:-rotate-12 transition-transform" />
              <span className="hidden sm:inline text-slate-700 font-bold text-[11px]">ডার্ক মোড</span>
            </>
          )}
        </button>

        {/* Bilingual Switcher */}
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200/90 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer shadow-2xs"
          title="Switch Language / ভাষা পরিবর্তন"
        >
          <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span className="font-bold">{language === 'en' ? 'বাংলা' : 'EN'}</span>
        </button>

        {/* Quick Calculator Trigger */}
        <button
          onClick={toggleCalculator}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/60 dark:to-teal-950/60 border border-emerald-200/80 dark:border-emerald-800 hover:from-emerald-100 hover:to-teal-100 text-xs font-bold text-emerald-800 dark:text-emerald-300 transition cursor-pointer shadow-2xs"
          title="Quick Loan & Expression Calculator (Alt+C)"
        >
          <Calculator className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
          <span className="hidden md:inline">
            {language === 'bn' ? 'ক্যালকুলেটর' : 'Calculator'}
          </span>
        </button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 transition border border-transparent hover:border-slate-200/80 dark:hover:border-slate-700 cursor-pointer"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-700 to-teal-600 text-white flex items-center justify-center font-black text-xs shadow-xs border border-white dark:border-slate-800">
                A
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-800" />
            </div>
            <div className="hidden sm:block text-left">
              <span className="block font-bold text-slate-900 dark:text-slate-100 leading-tight">Admin User</span>
              <span className="text-[10px] text-slate-400 block font-mono">কালিহাতী প্রধান শাখা</span>
            </div>
          </button>

          {isProfileOpen && (
            <div
              className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 rounded-2xl shadow-dropdown py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150"
              onClick={() => setIsProfileOpen(false)}
            >
              <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-extrabold text-slate-900 dark:text-slate-100">System Administrator</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">admin@sm-somobay.com</p>
                <span className="inline-block mt-1 text-[9px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">
                  Super Admin
                </span>
              </div>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() => navigateTo('/user/change-password')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5 text-slate-400" />
                  <span>{language === 'bn' ? 'পাসওয়ার্ড পরিবর্তন' : 'Change Password'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('/login')}
                  className="w-full text-left px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-2.5 border-t border-slate-100 dark:border-slate-800 transition cursor-pointer font-semibold"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
                  <span>{language === 'bn' ? 'লগআউট (Logout)' : 'Logout'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
