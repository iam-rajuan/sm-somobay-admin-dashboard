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
  X,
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

  // Exactly the 27 Shortcuts from prototype HTML with high-density compact design
  const shortcuts: ShortcutDef[] = [
    // 1. Collections (7)
    {
      label: 'Common Collection',
      bn: 'কমন কালেকশন',
      desc: 'সমন্বিত আদায় স্লিপ',
      cat: 'কালেকশন',
      route: '/credits/common_collection',
      icon: <Wallet className="w-4 h-4" />,
      gradient: 'from-emerald-500 to-teal-700',
      darkGradient: 'dark:from-emerald-600 dark:to-teal-800',
      accentColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Installment Collection',
      bn: 'কিস্তি আদায়',
      desc: 'ঋণ কিস্তি জমা',
      cat: 'কালেকশন',
      route: '/credits/installment_collection',
      icon: <Receipt className="w-4 h-4" />,
      gradient: 'from-sky-500 to-blue-700',
      darkGradient: 'dark:from-sky-600 dark:to-blue-800',
      accentColor: 'text-sky-600 dark:text-sky-400',
    },
    {
      label: 'Somity Wise Installment',
      bn: 'সমিতি ভিত্তিক কিস্তি',
      desc: 'ব্যাচ কিস্তি এন্ট্রি',
      cat: 'কালেকশন',
      route: '/credits/somity_wise_installment_collection',
      icon: <FileSpreadsheet className="w-4 h-4" />,
      gradient: 'from-indigo-500 to-blue-700',
      darkGradient: 'dark:from-indigo-600 dark:to-blue-800',
      accentColor: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      label: 'General Savings Collection',
      bn: 'সাধারণ সঞ্চয় আদায়',
      desc: 'নিয়মিত সঞ্চয় জমা',
      cat: 'কালেকশন',
      route: '/credits/general_savings_collection',
      icon: <PiggyBank className="w-4 h-4" />,
      gradient: 'from-teal-500 to-emerald-700',
      darkGradient: 'dark:from-teal-600 dark:to-emerald-800',
      accentColor: 'text-teal-600 dark:text-teal-400',
    },
    {
      label: 'Somity Wise General Savings',
      bn: 'সমিতি সাধারণ সঞ্চয়',
      desc: 'ব্যাচ সঞ্চয় আদায়',
      cat: 'কালেকশন',
      route: '/credits/somity_wise_general_savings',
      icon: <FolderKanban className="w-4 h-4" />,
      gradient: 'from-cyan-500 to-teal-700',
      darkGradient: 'dark:from-cyan-600 dark:to-teal-800',
      accentColor: 'text-cyan-600 dark:text-cyan-400',
    },
    {
      label: 'DPS Collection',
      bn: 'ডিপিএস আদায়',
      desc: 'মাসিক ডিপিএস জমা',
      cat: 'কালেকশন',
      route: '/credits/dps_collection',
      icon: <BadgePercent className="w-4 h-4" />,
      gradient: 'from-blue-600 to-indigo-700',
      darkGradient: 'dark:from-blue-700 dark:to-indigo-800',
      accentColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Share Collection',
      bn: 'শেয়ার আদায়',
      desc: 'সদস্য শেয়ার মূলধন',
      cat: 'কালেকশন',
      route: '/credits/share_collection',
      icon: <CreditCard className="w-4 h-4" />,
      gradient: 'from-purple-500 to-indigo-700',
      darkGradient: 'dark:from-purple-600 dark:to-indigo-800',
      accentColor: 'text-purple-600 dark:text-purple-400',
    },

    // 2. Members & Loans (6)
    {
      label: 'Add Member',
      bn: 'নতুন সদস্য ভর্তি',
      desc: 'কেওয়াইসি ও ফরম এন্ট্রি',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/add_member',
      icon: <UserPlus className="w-4 h-4" />,
      gradient: 'from-emerald-600 to-green-700',
      darkGradient: 'dark:from-emerald-700 dark:to-green-800',
      accentColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Member List',
      bn: 'সদস্য তালিকা',
      desc: 'ডিজিটাল পাসবই রেজিস্টার',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/members',
      icon: <Users className="w-4 h-4" />,
      gradient: 'from-teal-600 to-emerald-800',
      darkGradient: 'dark:from-teal-700 dark:to-emerald-900',
      accentColor: 'text-teal-600 dark:text-teal-400',
    },
    {
      label: 'Add Loan Account',
      bn: 'নতুন ঋণ হিসাব',
      desc: 'ঋণ বিতরণ ও শিডিউল',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/add_loan_ac',
      icon: <TrendingUp className="w-4 h-4" />,
      gradient: 'from-rose-500 to-red-700',
      darkGradient: 'dark:from-rose-600 dark:to-red-800',
      accentColor: 'text-rose-600 dark:text-rose-400',
    },
    {
      label: 'Loan Account List',
      bn: 'ঋণ হিসাব তালিকা',
      desc: 'সক্রিয় ঋণ পোর্টফোলিও',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/loan_ac_list',
      icon: <BarChart3 className="w-4 h-4" />,
      gradient: 'from-red-600 to-rose-800',
      darkGradient: 'dark:from-red-700 dark:to-rose-900',
      accentColor: 'text-red-600 dark:text-red-400',
    },
    {
      label: 'Add DPS Account',
      bn: 'নতুন ডিপিএস একাউন্ট',
      desc: 'মেয়াদী আমানত স্কিম',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/add_dps_ac',
      icon: <Scroll className="w-4 h-4" />,
      gradient: 'from-indigo-600 to-blue-800',
      darkGradient: 'dark:from-indigo-700 dark:to-blue-900',
      accentColor: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      label: 'DPS Account List',
      bn: 'ডিপিএস একাউন্ট তালিকা',
      desc: 'ডিপিএস আমানত রেজিস্টার',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/dps_ac_list',
      icon: <BadgePercent className="w-4 h-4" />,
      gradient: 'from-blue-600 to-indigo-800',
      darkGradient: 'dark:from-blue-700 dark:to-indigo-900',
      accentColor: 'text-blue-600 dark:text-blue-400',
    },

    // 3. Vouchers (1)
    {
      label: 'General Expense',
      bn: 'সাধারণ ব্যয়',
      desc: 'অফিস খরচ ভাউচার',
      cat: 'ভাউচার',
      route: '/voucher/general_expense',
      icon: <DollarSign className="w-4 h-4" />,
      gradient: 'from-red-500 to-rose-700',
      darkGradient: 'dark:from-red-600 dark:to-rose-800',
      accentColor: 'text-red-600 dark:text-red-400',
    },

    // 4. Reports & Financials (10)
    {
      label: 'Collection Report',
      bn: 'আদায় রিপোর্ট',
      desc: 'তারিখভিত্তিক আদায় অডিট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/collection_report',
      icon: <FileText className="w-4 h-4" />,
      gradient: 'from-emerald-600 to-teal-800',
      darkGradient: 'dark:from-emerald-700 dark:to-teal-900',
      accentColor: 'text-emerald-700 dark:text-emerald-400',
    },
    {
      label: 'Daily Due Loan Report',
      bn: 'দৈনিক বকেয়া ঋণ',
      desc: 'আজকের বকেয়া কিস্তি',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/daily_due_loan_report',
      icon: <Calendar className="w-4 h-4" />,
      gradient: 'from-amber-600 to-yellow-700',
      darkGradient: 'dark:from-amber-700 dark:to-yellow-800',
      accentColor: 'text-amber-700 dark:text-amber-400',
    },
    {
      label: 'Weekly Due Loan Report',
      bn: 'সাপ্তাহিক বকেয়া ঋণ',
      desc: 'সাপ্তাহিক বকেয়া অডিট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/weekly_due_loan_report',
      icon: <CalendarDays className="w-4 h-4" />,
      gradient: 'from-amber-700 to-orange-800',
      darkGradient: 'dark:from-amber-800 dark:to-orange-900',
      accentColor: 'text-amber-700 dark:text-amber-400',
    },
    {
      label: 'Monthly Due Loan Report',
      bn: 'মাসিক বকেয়া ঋণ',
      desc: 'মাসিক বকেয়া স্টেটমেন্ট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/monthly_due_loan_report',
      icon: <CalendarRange className="w-4 h-4" />,
      gradient: 'from-orange-600 to-red-700',
      darkGradient: 'dark:from-orange-700 dark:to-red-800',
      accentColor: 'text-orange-600 dark:text-orange-400',
    },
    {
      label: 'Loan Due Report',
      bn: 'মোট বকেয়া ঋণ রিপোর্ট',
      desc: 'সার্বিক বকেয়া পোর্টফোলিও',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/loan_due_report',
      icon: <AlertTriangle className="w-4 h-4" />,
      gradient: 'from-rose-600 to-red-800',
      darkGradient: 'dark:from-rose-700 dark:to-red-900',
      accentColor: 'text-rose-600 dark:text-rose-400',
    },
    {
      label: 'Member Balance',
      bn: 'সদস্য ব্যালেন্স',
      desc: 'সদস্যভিত্তিক লেজার',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/member_balance',
      icon: <Scale className="w-4 h-4" />,
      gradient: 'from-teal-600 to-emerald-800',
      darkGradient: 'dark:from-teal-700 dark:to-emerald-900',
      accentColor: 'text-teal-600 dark:text-teal-400',
    },
    {
      label: 'General Ledger',
      bn: 'জেনারেল লেজার',
      desc: 'প্রধান খতিয়ান ব্যালেন্স',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/general_ledger',
      icon: <BookOpen className="w-4 h-4" />,
      gradient: 'from-slate-700 to-slate-900',
      darkGradient: 'dark:from-slate-800 dark:to-slate-950',
      accentColor: 'text-slate-700 dark:text-slate-300',
    },
    {
      label: 'Profit & Loss Report',
      bn: 'লাভ-ক্ষতি রিপোর্ট',
      desc: 'পরিচালন আয় ও নিট মুনাফা',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/profit_loss_report',
      icon: <LineChart className="w-4 h-4" />,
      gradient: 'from-indigo-600 to-purple-800',
      darkGradient: 'dark:from-indigo-700 dark:to-purple-900',
      accentColor: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      label: 'Balance Sheet',
      bn: 'ব্যালেন্স শীট',
      desc: 'দায়, পরিসম্পদ ও স্থিতিপত্র',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/balance_sheet',
      icon: <Landmark className="w-4 h-4" />,
      gradient: 'from-sky-700 to-cyan-900',
      darkGradient: 'dark:from-sky-800 dark:to-cyan-950',
      accentColor: 'text-sky-700 dark:text-sky-400',
    },
    {
      label: 'Voucher Report',
      bn: 'ভাউচার রিপোর্ট',
      desc: 'অনুমোদিত ভাউচার অডিট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/voucher_report',
      icon: <FileCheck className="w-4 h-4" />,
      gradient: 'from-purple-600 to-violet-800',
      darkGradient: 'dark:from-purple-700 dark:to-violet-900',
      accentColor: 'text-purple-600 dark:text-purple-400',
    },

    // 5. Security & System (3)
    {
      label: 'Delete Account',
      bn: 'অ্যাকাউন্ট মুছুন',
      desc: 'হিসাব অবলোপন',
      cat: 'নিরাপত্তা',
      route: '/accounts/delete_ac',
      icon: <Trash2 className="w-4 h-4" />,
      gradient: 'from-rose-600 to-red-700',
      darkGradient: 'dark:from-rose-700 dark:to-red-800',
      accentColor: 'text-rose-600 dark:text-rose-400',
    },
    {
      label: 'Change Password',
      bn: 'পাসওয়ার্ড পরিবর্তন',
      desc: 'সিকিউরিটি পাসওয়ার্ড',
      cat: 'নিরাপত্তা',
      route: '/user/change-password',
      icon: <KeyRound className="w-4 h-4" />,
      gradient: 'from-slate-600 to-zinc-800',
      darkGradient: 'dark:from-slate-700 dark:to-zinc-900',
      accentColor: 'text-slate-600 dark:text-slate-400',
    },
    {
      label: 'Logout',
      bn: 'লগআউট',
      desc: 'সেশন সমাপ্তি',
      cat: 'নিরাপত্তা',
      route: '/login',
      icon: <LogOut className="w-4 h-4" />,
      gradient: 'from-rose-700 to-red-900',
      darkGradient: 'dark:from-rose-800 dark:to-red-950',
      accentColor: 'text-rose-700 dark:text-rose-400',
    },
  ];

  const categories = [
    { id: 'ALL', label: 'সকল (২৭)' },
    { id: 'কালেকশন', label: 'কালেকশন (৭)' },
    { id: 'সদস্য ও ঋণ', label: 'সদস্য ও ঋণ (৬)' },
    { id: 'ভাউচার', label: 'ভাউচার (১)' },
    { id: 'রিপোর্ট ও লেজার', label: 'রিপোর্ট (১০)' },
    { id: 'নিরাপত্তা', label: 'নিরাপত্তা (৩)' },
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
    <div className="space-y-3.5 w-full">
      {/* 1. Compact Control Bar (Filters + Live Search) */}
      <div className="bg-white dark:bg-[#0f172a] rounded-xl sm:rounded-2xl border border-slate-200/90 dark:border-slate-800 px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 transition-colors duration-200">
        {/* Left: Title & Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none flex-wrap">
          <div className="flex items-center gap-1.5 pr-2 mr-1 border-r border-slate-200 dark:border-slate-800 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-black text-slate-900 dark:text-slate-100 uppercase tracking-wide">
              {language === 'bn' ? 'শর্টকাট অ্যাকশন' : 'Action Hub'}
            </span>
            <span className="text-[10px] font-mono font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
              {filteredShortcuts.length}
            </span>
          </div>

          {categories.map((c) => {
            const isActive = selectedCat === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCat(c.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 border ${
                  isActive
                    ? 'bg-emerald-700 border-emerald-700 text-white shadow-2xs'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Right: Quick Search Box */}
        <div className="relative min-w-[200px] md:w-64 shrink-0">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder="অ্যাকশন বা মেন্যু খুঁজুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8.5 pr-7 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-2 top-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Compact 27 Action Tiles Grid — Fits seamlessly within standard window viewport */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-2 sm:gap-2.5">
        {filteredShortcuts.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => navigateTo(s.route)}
            className="group relative bg-white dark:bg-[#0f172a] hover:bg-emerald-50/40 dark:hover:bg-slate-800/90 rounded-xl border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/80 dark:hover:border-emerald-400/80 shadow-2xs hover:shadow-xs p-2.5 sm:p-3 text-left transition-all duration-150 flex items-center justify-between gap-2.5 cursor-pointer active:scale-[0.985] overflow-hidden"
          >
            {/* Left: Icon & Text Info in one compact line */}
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${s.gradient} ${s.darkGradient} text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform duration-150`}
              >
                {s.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 leading-snug tracking-tight truncate transition-colors">
                    {language === 'bn' ? s.bn : s.label}
                  </h4>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  <span className="truncate">{s.desc}</span>
                </div>
              </div>
            </div>

            {/* Right: Micro Arrow Indicator */}
            <div className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-all duration-150 shrink-0">
              <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
            </div>
          </button>
        ))}
      </div>

      {filteredShortcuts.length === 0 && (
        <div className="bg-white dark:bg-[#0f172a] rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
          <Layers className="w-8 h-8 text-slate-400 mx-auto" />
          <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">কোনো শর্টকাট পাওয়া যায়নি</h4>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            অনুগ্রহ করে অন্য শব্দ দিয়ে খুঁজুন বা ক্যাটাগরি ফিল্টার পরিবর্তন করুন।
          </p>
        </div>
      )}
    </div>
  );
};
