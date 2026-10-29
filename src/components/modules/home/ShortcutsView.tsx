'use client';

import React, { useState, useMemo } from 'react';
import { useErp } from '@/context/ErpContext';
import { ORGANIZATION_PROFILE } from '@/data/constants';
import {
  Wallet,
  Receipt,
  FileSpreadsheet,
  PiggyBank,
  TrendingUp,
  UserPlus,
  Users,
  CreditCard,
  Scroll,
  Lock,
  BarChart3,
  Trash2,
  DollarSign,
  FileText,
  Calendar,
  CalendarDays,
  CalendarRange,
  AlertTriangle,
  Scale,
  BookOpen,
  LineChart,
  Landmark,
  FileCheck,
  KeyRound,
  LogOut,
  FolderKanban,
  BadgePercent,
  Search,
  ArrowUpRight,
  Sparkles,
  Layers,
} from 'lucide-react';

interface ShortcutDef {
  label: string;
  bn: string;
  desc: string;
  cat: 'কালেকশন' | 'সদস্য ও ঋণ' | 'ভাউচার' | 'রিপোর্ট ও লেজার' | 'নিরাপত্তা';
  route: string;
  icon: React.ReactNode;
  gradient: string;
  darkGradient: string;
  accentColor: string;
}

export const ShortcutsView: React.FC = () => {
  const { language, navigateTo } = useErp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('ALL');

  // Exactly the 27 Shortcuts from prototype HTML (lines 884-913) with 20yr senior designer finish
  const shortcuts: ShortcutDef[] = [
    // 1. Collections (7)
    {
      label: 'Common Collection',
      bn: 'কমন কালেকশন',
      desc: 'সঞ্চয় ও ঋণের সমন্বিত আদায় স্লিপ',
      cat: 'কালেকশন',
      route: '/credits/common_collection',
      icon: <Wallet className="w-5 h-5" />,
      gradient: 'from-emerald-500 to-teal-700',
      darkGradient: 'dark:from-emerald-600 dark:to-teal-800',
      accentColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Installment Collection',
      bn: 'কিস্তি আদায়',
      desc: 'সদস্যের নিয়মিত ঋণ কিস্তি আদায়',
      cat: 'কালেকশন',
      route: '/credits/installment_collection',
      icon: <Receipt className="w-5 h-5" />,
      gradient: 'from-sky-500 to-blue-700',
      darkGradient: 'dark:from-sky-600 dark:to-blue-800',
      accentColor: 'text-sky-600 dark:text-sky-400',
    },
    {
      label: 'Somity Wise Installment',
      bn: 'সমিতি ভিত্তিক কিস্তি আদায়',
      desc: 'কেন্দ্রভিত্তিক স্প্রেডশীট ব্যাচ কালেকশন',
      cat: 'কালেকশন',
      route: '/credits/somity_wise_installment_collection',
      icon: <FileSpreadsheet className="w-5 h-5" />,
      gradient: 'from-indigo-500 to-blue-700',
      darkGradient: 'dark:from-indigo-600 dark:to-blue-800',
      accentColor: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      label: 'General Savings Collection',
      bn: 'সাধারণ সঞ্চয় আদায়',
      desc: 'নিয়মিত সাধারণ সঞ্চয় জমা গ্রহণ',
      cat: 'কালেকশন',
      route: '/credits/general_savings_collection',
      icon: <PiggyBank className="w-5 h-5" />,
      gradient: 'from-teal-500 to-emerald-700',
      darkGradient: 'dark:from-teal-600 dark:to-emerald-800',
      accentColor: 'text-teal-600 dark:text-teal-400',
    },
    {
      label: 'Somity Wise General Savings',
      bn: 'সমিতি ভিত্তিক সাধারণ সঞ্চয়',
      desc: 'কেন্দ্রভিত্তিক সাধারণ সঞ্চয় ব্যাচ এন্ট্রি',
      cat: 'কালেকশন',
      route: '/credits/somity_wise_general_savings',
      icon: <FolderKanban className="w-5 h-5" />,
      gradient: 'from-cyan-500 to-teal-700',
      darkGradient: 'dark:from-cyan-600 dark:to-teal-800',
      accentColor: 'text-cyan-600 dark:text-cyan-400',
    },
    {
      label: 'DPS Collection',
      bn: 'ডিপিএস আদায়',
      desc: 'মাসিক ডিপিএস আমানতের কিস্তি জমা',
      cat: 'কালেকশন',
      route: '/credits/dps_collection',
      icon: <TrendingUp className="w-5 h-5" />,
      gradient: 'from-blue-500 to-indigo-700',
      darkGradient: 'dark:from-blue-600 dark:to-indigo-800',
      accentColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Somity Wise DPS Collection',
      bn: 'সমিতি ভিত্তিক ডিপিএস আদায়',
      desc: 'কেন্দ্রভিত্তিক ডিপিএস ব্যাচ কালেকশন',
      cat: 'কালেকশন',
      route: '/credits/somity_wise_dps_collection',
      icon: <BarChart3 className="w-5 h-5" />,
      gradient: 'from-violet-500 to-purple-700',
      darkGradient: 'dark:from-violet-600 dark:to-purple-800',
      accentColor: 'text-violet-600 dark:text-violet-400',
    },

    // 2. Members & Loans (6)
    {
      label: 'Add New Member',
      bn: 'নতুন সদস্য যোগ',
      desc: '৭-সেকশনের ১০০% পূর্ণাঙ্গ সদস্য ভর্তি',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/add_member',
      icon: <UserPlus className="w-5 h-5" />,
      gradient: 'from-emerald-600 to-green-800',
      darkGradient: 'dark:from-emerald-700 dark:to-green-900',
      accentColor: 'text-emerald-700 dark:text-emerald-400',
    },
    {
      label: 'Member List',
      bn: 'সদস্য তালিকা',
      desc: 'সদস্য ডিরেক্টরি, আইডি কার্ড ও পাশবুক',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/members',
      icon: <Users className="w-5 h-5" />,
      gradient: 'from-slate-600 to-slate-800',
      darkGradient: 'dark:from-slate-700 dark:to-slate-900',
      accentColor: 'text-slate-700 dark:text-slate-300',
    },
    {
      label: 'Add New Loan Account',
      bn: 'নতুন ঋণ অ্যাকাউন্ট',
      desc: 'দ্বিমুখী মুনাফা ও ঋণ বিতরণ অনুমোদন',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/add_loan_ac',
      icon: <CreditCard className="w-5 h-5" />,
      gradient: 'from-amber-500 to-orange-700',
      darkGradient: 'dark:from-amber-600 dark:to-orange-800',
      accentColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      label: 'Loan Account List',
      bn: 'ঋণ অ্যাকাউন্ট তালিকা',
      desc: 'সক্রিয় ঋণ রেজিস্টার ও কিস্তি শিডিউল',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/loan_ac_list',
      icon: <Scroll className="w-5 h-5" />,
      gradient: 'from-orange-500 to-amber-700',
      darkGradient: 'dark:from-orange-600 dark:to-amber-800',
      accentColor: 'text-orange-600 dark:text-orange-400',
    },
    {
      label: 'Add New DPS Account',
      bn: 'নতুন ডিপিএস অ্যাকাউন্ট',
      desc: 'মেয়াদী ডিপিএস আমানত কর্মসূচি ওপেন',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/add_dps_ac',
      icon: <Lock className="w-5 h-5" />,
      gradient: 'from-sky-600 to-blue-800',
      darkGradient: 'dark:from-sky-700 dark:to-blue-900',
      accentColor: 'text-sky-600 dark:text-sky-400',
    },
    {
      label: 'DPS Account List',
      bn: 'ডিপিএস তালিকা',
      desc: 'ডিপিএস আমানত রেজিস্টার ও ক্লোজিং',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/dps_ac_list',
      icon: <BadgePercent className="w-5 h-5" />,
      gradient: 'from-blue-600 to-indigo-800',
      darkGradient: 'dark:from-blue-700 dark:to-indigo-900',
      accentColor: 'text-blue-600 dark:text-blue-400',
    },

    // 3. Vouchers (1)
    {
      label: 'General Expense',
      bn: 'সাধারণ ব্যয়',
      desc: 'অফিস পরিচালনা ও খরচ ভাউচার এন্ট্রি',
      cat: 'ভাউচার',
      route: '/voucher/general_expense',
      icon: <DollarSign className="w-5 h-5" />,
      gradient: 'from-red-500 to-rose-700',
      darkGradient: 'dark:from-red-600 dark:to-rose-800',
      accentColor: 'text-red-600 dark:text-red-400',
    },

    // 4. Reports & Financials (10)
    {
      label: 'Collection Report',
      bn: 'আদায় রিপোর্ট',
      desc: 'তারিখ ও কর্মীভিত্তিক মোট আদায় বিবরণী',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/collection_report',
      icon: <FileText className="w-5 h-5" />,
      gradient: 'from-emerald-600 to-teal-800',
      darkGradient: 'dark:from-emerald-700 dark:to-teal-900',
      accentColor: 'text-emerald-700 dark:text-emerald-400',
    },
    {
      label: 'Daily Due Loan Report',
      bn: 'দৈনিক বকেয়া ঋণ',
      desc: 'আজকের অনাদায়ী বকেয়া কিস্তি তালিকা',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/daily_due_loan_report',
      icon: <Calendar className="w-5 h-5" />,
      gradient: 'from-amber-600 to-yellow-700',
      darkGradient: 'dark:from-amber-700 dark:to-yellow-800',
      accentColor: 'text-amber-700 dark:text-amber-400',
    },
    {
      label: 'Weekly Due Loan Report',
      bn: 'সাপ্তাহিক বকেয়া ঋণ',
      desc: 'চলতি সপ্তাহের বকেয়া কিস্তি অডিট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/weekly_due_loan_report',
      icon: <CalendarDays className="w-5 h-5" />,
      gradient: 'from-amber-700 to-orange-800',
      darkGradient: 'dark:from-amber-800 dark:to-orange-900',
      accentColor: 'text-amber-700 dark:text-amber-400',
    },
    {
      label: 'Monthly Due Loan Report',
      bn: 'মাসিক বকেয়া ঋণ',
      desc: 'মাসিক বকেয়া ও ওভারডিউ কিস্তি স্টেটমেন্ট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/monthly_due_loan_report',
      icon: <CalendarRange className="w-5 h-5" />,
      gradient: 'from-orange-600 to-red-700',
      darkGradient: 'dark:from-orange-700 dark:to-red-800',
      accentColor: 'text-orange-600 dark:text-orange-400',
    },
    {
      label: 'Loan Due Report',
      bn: 'মোট বকেয়া ঋণ রিপোর্ট',
      desc: 'সমগ্র কেন্দ্রের সামগ্রিক বকেয়া পোর্টফোলিও',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/loan_due_report',
      icon: <AlertTriangle className="w-5 h-5" />,
      gradient: 'from-rose-600 to-red-800',
      darkGradient: 'dark:from-rose-700 dark:to-red-900',
      accentColor: 'text-rose-600 dark:text-rose-400',
    },
    {
      label: 'Member Balance',
      bn: 'সদস্য ব্যালেন্স',
      desc: 'সদস্যভিত্তিক সঞ্চয়, ডিপিএস ও ঋণ লেজার',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/member_balance',
      icon: <Scale className="w-5 h-5" />,
      gradient: 'from-teal-600 to-emerald-800',
      darkGradient: 'dark:from-teal-700 dark:to-emerald-900',
      accentColor: 'text-teal-600 dark:text-teal-400',
    },
    {
      label: 'General Ledger',
      bn: 'জেনারেল লেজার',
      desc: 'প্রধান খতিয়ান ও ডাবল এন্ট্রি ব্যালেন্স',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/general_ledger',
      icon: <BookOpen className="w-5 h-5" />,
      gradient: 'from-slate-700 to-slate-900',
      darkGradient: 'dark:from-slate-800 dark:to-slate-950',
      accentColor: 'text-slate-700 dark:text-slate-300',
    },
    {
      label: 'Profit & Loss Report',
      bn: 'লাভ-ক্ষতি রিপোর্ট',
      desc: 'সমিতির পরিচালন আয়-ব্যয় ও নিট মুনাফা',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/profit_loss_report',
      icon: <LineChart className="w-5 h-5" />,
      gradient: 'from-indigo-600 to-purple-800',
      darkGradient: 'dark:from-indigo-700 dark:to-purple-900',
      accentColor: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      label: 'Balance Sheet',
      bn: 'ব্যালেন্স শীট',
      desc: 'দায়, পরিসম্পদ ও মূলধনের সার্বিক স্থিতিপত্র',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/balance_sheet',
      icon: <Landmark className="w-5 h-5" />,
      gradient: 'from-sky-700 to-cyan-900',
      darkGradient: 'dark:from-sky-800 dark:to-cyan-950',
      accentColor: 'text-sky-700 dark:text-sky-400',
    },
    {
      label: 'Voucher Report',
      bn: 'ভাউচার রিপোর্ট',
      desc: 'অনুমোদিত ডেবিট ও ক্রেডিট ভাউচার অডিট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/voucher_report',
      icon: <FileCheck className="w-5 h-5" />,
      gradient: 'from-purple-600 to-violet-800',
      darkGradient: 'dark:from-purple-700 dark:to-violet-900',
      accentColor: 'text-purple-600 dark:text-purple-400',
    },

    // 5. Security & System (3)
    {
      label: 'Delete Account',
      bn: 'অ্যাকাউন্ট মুছুন',
      desc: 'শূন্য ব্যালেন্সের হিসাব স্থায়ী অবলোপন',
      cat: 'নিরাপত্তা',
      route: '/accounts/delete_ac',
      icon: <Trash2 className="w-5 h-5" />,
      gradient: 'from-rose-600 to-red-700',
      darkGradient: 'dark:from-rose-700 dark:to-red-800',
      accentColor: 'text-rose-600 dark:text-rose-400',
    },
    {
      label: 'Change Password',
      bn: 'পাসওয়ার্ড পরিবর্তন',
      desc: 'অপারেটর ও অ্যাডমিন পাসওয়ার্ড পরিবর্তন',
      cat: 'নিরাপত্তা',
      route: '/user/change-password',
      icon: <KeyRound className="w-5 h-5" />,
      gradient: 'from-slate-600 to-zinc-800',
      darkGradient: 'dark:from-slate-700 dark:to-zinc-900',
      accentColor: 'text-slate-600 dark:text-slate-400',
    },
    {
      label: 'Logout',
      bn: 'লগআউট',
      desc: 'নিরাপদে অ্যাডমিন সেশন সমাপ্ত করুন',
      cat: 'নিরাপত্তা',
      route: '/login',
      icon: <LogOut className="w-5 h-5" />,
      gradient: 'from-rose-700 to-red-900',
      darkGradient: 'dark:from-rose-800 dark:to-red-950',
      accentColor: 'text-rose-700 dark:text-rose-400',
    },
  ];

  const categories = [
    { id: 'ALL', label: 'সকল ২৭টি অ্যাকশন (All 27)' },
    { id: 'কালেকশন', label: 'আদায় ও কালেকশন (7)' },
    { id: 'সদস্য ও ঋণ', label: 'সদস্য ও ঋণ (6)' },
    { id: 'ভাউচার', label: 'ভাউচার ও ব্যয় (1)' },
    { id: 'রিপোর্ট ও লেজার', label: 'রিপোর্ট ও লেজার (10)' },
    { id: 'নিরাপত্তা', label: 'নিরাপত্তা ও সেশন (3)' },
  ];

  const filteredShortcuts = useMemo(() => {
    return shortcuts.filter((s) => {
      const matchCat = selectedCat === 'ALL' || s.cat === selectedCat;
      const q = searchTerm.trim().toLowerCase();
      const matchSearch =
        !q ||
        s.bn.toLowerCase().includes(q) ||
        s.label.toLowerCase().includes(q) ||
        s.route.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [shortcuts, selectedCat, searchTerm]);

  return (
    <div className="space-y-6 w-full">
      {/* Top Banner with Full Page Spread */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl sm:rounded-3xl shadow-card border border-slate-200/90 dark:border-slate-800 p-5 sm:p-7 space-y-6 transition-colors duration-200">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>{ORGANIZATION_PROFILE.nameBn}</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-slate-500 dark:text-slate-400 font-medium font-mono">রেজিঃ {ORGANIZATION_PROFILE.regNumber}</span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white mt-1.5 tracking-tight">
              {language === 'bn' ? 'অপারেশনাল কন্ট্রোল হাব — ২৭ টি দ্রুত শর্টকাট' : 'Operational Control Hub — 27 Quick Shortcuts'}
            </h2>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed max-w-3xl">
              {language === 'bn'
                ? 'দৈনন্দিন ঋণ বিতরণ, কিস্তি আদায়, সঞ্চয় জমা, ডাবল এন্ট্রি ভাউচার পোস্টিং ও ব্যালেন্স শীট নিরীক্ষার সার্বিক প্রবেশদ্বার।'
                : 'Central launchpad for microcredit disbursements, daily collections, general savings, double-entry vouchers, and audit reports.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xs font-mono font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 px-4 py-2 rounded-xl border border-emerald-200/80 dark:border-emerald-800 shadow-2xs">
              {ORGANIZATION_PROFILE.headOffice}
            </span>
          </div>
        </div>

        {/* Filter Bar & Quick Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none flex-wrap">
            {categories.map((c) => {
              const isActive = selectedCat === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCat(c.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 border ${
                    isActive
                      ? 'bg-emerald-700 border-emerald-700 text-white shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px] md:min-w-[300px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="অ্যাকশন নাম বা রুট দিয়ে দ্রুত খুঁজুন..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium"
            />
          </div>
        </div>
      </div>

      {/* 27 Shortcut Cards Grid — Designed for full page spread with balanced gaps & senior finish */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5 gap-4 sm:gap-5">
        {filteredShortcuts.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => navigateTo(s.route)}
            className="group relative bg-white dark:bg-[#0f172a] hover:bg-slate-50/70 dark:hover:bg-[#141f35] rounded-2xl border border-slate-200/90 dark:border-slate-800/90 hover:border-emerald-500/80 dark:hover:border-emerald-400/70 shadow-card hover:shadow-ambient dark:hover:shadow-[0_12px_28px_-6px_rgba(16,185,129,0.18)] p-5 text-left transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer active:scale-[0.985]"
          >
            {/* Card Header: Icon & Category Tag */}
            <div className="flex items-start justify-between gap-2 w-full">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.gradient} ${s.darkGradient} text-white flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform duration-200`}
              >
                {s.icon}
              </div>

              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700/80 tracking-wide shrink-0">
                {s.cat}
              </span>
            </div>

            {/* Card Body: Title & Business Description */}
            <div className="space-y-1.5 min-w-0 w-full">
              <h4 className="text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 leading-snug tracking-tight transition-colors line-clamp-1">
                {language === 'bn' ? s.bn : s.label}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {s.desc}
              </p>
            </div>

            {/* Card Footer: Route Pill & Arrow Indicator */}
            <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between w-full text-[11px]">
              <code className="text-[10px] text-slate-400 dark:text-slate-500 font-mono truncate max-w-[170px]">
                {s.route}
              </code>

              <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-all duration-200 shrink-0">
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {filteredShortcuts.length === 0 && (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
          <Layers className="w-10 h-10 text-slate-400 mx-auto" />
          <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">কোনো শর্টকাট পাওয়া যায়নি</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            অনুগ্রহ করে অন্য কোনো শব্দ দিয়ে খুঁজুন অথবা ক্যাটাগরি ফিল্টার পরিবর্তন করুন।
          </p>
        </div>
      )}
    </div>
  );
};
