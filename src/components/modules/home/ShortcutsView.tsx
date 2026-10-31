'use client';

import React, { useState, useMemo } from 'react';
import { useErp } from '@/context/ErpContext';
import { toBengaliDigits } from '@/lib/localization';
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
  ShieldCheck,
} from 'lucide-react';

interface ShortcutDef {
  label: string;
  bn: string;
  desc: string;
  cat: 'কালেকশন' | 'সদস্য ও ঋণ' | 'ভাউচার' | 'রিপোর্ট ও লেজার' | 'নিরাপত্তা';
  route: string;
  icon: React.ReactNode;
}

export const ShortcutsView: React.FC = () => {
  const { language, navigateTo } = useErp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('ALL');

  const shortcuts: ShortcutDef[] = [
    // 1. Collections (7)
    {
      label: 'Common Collection',
      bn: 'কমন কালেকশন',
      desc: 'সমন্বিত আদায় স্লিপ',
      cat: 'কালেকশন',
      route: '/credits/common_collection',
      icon: <Wallet className="w-4 h-4" />,
    },
    {
      label: 'Installment Collection',
      bn: 'কিস্তি আদায়',
      desc: 'ঋণ কিস্তি জমা',
      cat: 'কালেকশন',
      route: '/credits/installment_collection',
      icon: <Receipt className="w-4 h-4" />,
    },
    {
      label: 'Somity Wise Installment',
      bn: 'সমিতি ভিত্তিক কিস্তি',
      desc: 'ব্যাচ কিস্তি এন্ট্রি',
      cat: 'কালেকশন',
      route: '/credits/somity_wise_installment_collection',
      icon: <FileSpreadsheet className="w-4 h-4" />,
    },
    {
      label: 'General Savings Collection',
      bn: 'সাধারণ সঞ্চয় আদায়',
      desc: 'নিয়মিত সঞ্চয় জমা',
      cat: 'কালেকশন',
      route: '/credits/general_savings_collection',
      icon: <PiggyBank className="w-4 h-4" />,
    },
    {
      label: 'Somity Wise General Savings',
      bn: 'সমিতি সাধারণ সঞ্চয়',
      desc: 'ব্যাচ সঞ্চয় আদায়',
      cat: 'কালেকশন',
      route: '/credits/somity_wise_general_savings',
      icon: <FolderKanban className="w-4 h-4" />,
    },
    {
      label: 'DPS Collection',
      bn: 'ডিপিএস আদায়',
      desc: 'মাসিক ডিপিএস জমা',
      cat: 'কালেকশন',
      route: '/credits/dps_collection',
      icon: <BadgePercent className="w-4 h-4" />,
    },
    {
      label: 'Share Collection',
      bn: 'শেয়ার আদায়',
      desc: 'সদস্য শেয়ার মূলধন',
      cat: 'কালেকশন',
      route: '/credits/share_collection',
      icon: <CreditCard className="w-4 h-4" />,
    },

    // 2. Member & Loans (6)
    {
      label: 'Add New Member',
      bn: 'নতুন সদস্য ভর্তি',
      desc: 'কেওয়াইসি ও ফরম এন্ট্রি',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/add_member',
      icon: <UserPlus className="w-4 h-4" />,
    },
    {
      label: 'Member List',
      bn: 'সদস্য তালিকা',
      desc: 'ডিজিটাল পাসবই রেজিস্টার',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/members',
      icon: <Users className="w-4 h-4" />,
    },
    {
      label: 'Add Loan Account',
      bn: 'নতুন ঋণ হিসাব',
      desc: 'ঋণ বিতরণ ও শিডিউল',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/add_loan_ac',
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      label: 'Loan Account List',
      bn: 'ঋণ হিসাব তালিকা',
      desc: 'সক্রিয় ঋণ পোর্টফোলিও',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/loan_ac_list',
      icon: <Scroll className="w-4 h-4" />,
    },
    {
      label: 'Add DPS Account',
      bn: 'নতুন ডিপিএস একাউন্ট',
      desc: 'মেয়াদী আমানত স্কিম',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/add_dps_ac',
      icon: <BadgePercent className="w-4 h-4" />,
    },
    {
      label: 'DPS Account List',
      bn: 'ডিপিএস একাউন্ট তালিকা',
      desc: 'ডিপিএস আমানত রেজিস্টার',
      cat: 'সদস্য ও ঋণ',
      route: '/accounts/dps_ac_list',
      icon: <Lock className="w-4 h-4" />,
    },

    // 3. Vouchers & Cash (1)
    {
      label: 'General Expense',
      bn: 'সাধারণ ব্যয়',
      desc: 'অফিস খরচ ভাউচার',
      cat: 'ভাউচার',
      route: '/voucher/general_expense',
      icon: <DollarSign className="w-4 h-4" />,
    },

    // 4. Reports & Ledgers (10)
    {
      label: 'Collection Report',
      bn: 'আদায় রিপোর্ট',
      desc: 'তারিখভিত্তিক আদায় অডিট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/collection_report',
      icon: <FileText className="w-4 h-4" />,
    },
    {
      label: 'Daily Due Loan Report',
      bn: 'দৈনিক বকেয়া ঋণ',
      desc: 'আজকের বকেয়া কিস্তি',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/daily_due_loan_report',
      icon: <Calendar className="w-4 h-4" />,
    },
    {
      label: 'Weekly Due Loan Report',
      bn: 'সাপ্তাহিক বকেয়া ঋণ',
      desc: 'সাপ্তাহিক বকেয়া অডিট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/weekly_due_loan_report',
      icon: <CalendarDays className="w-4 h-4" />,
    },
    {
      label: 'Monthly Due Loan Report',
      bn: 'মাসিক বকেয়া ঋণ',
      desc: 'মাসিক বকেয়া স্টেটমেন্ট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/monthly_due_loan_report',
      icon: <CalendarRange className="w-4 h-4" />,
    },
    {
      label: 'Loan Due Report',
      bn: 'মোট বকেয়া ঋণ রিপোর্ট',
      desc: 'সার্বিক বকেয়া পোর্টফোলিও',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/loan_due_report',
      icon: <AlertTriangle className="w-4 h-4" />,
    },
    {
      label: 'Member Balance',
      bn: 'সদস্য ব্যালেন্স',
      desc: 'সদস্যভিত্তিক লেজার',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/member_balance',
      icon: <Scale className="w-4 h-4" />,
    },
    {
      label: 'General Ledger',
      bn: 'জেনারেল লেজার',
      desc: 'প্রধান খতিয়ান ব্যালেন্স',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/general_ledger',
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      label: 'Profit & Loss Report',
      bn: 'লাভ-ক্ষতি রিপোর্ট',
      desc: 'পরিচালন আয় ও নিট মুনাফা',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/profit_loss_report',
      icon: <LineChart className="w-4 h-4" />,
    },
    {
      label: 'Balance Sheet',
      bn: 'ব্যালেন্স শীট',
      desc: 'দায়, পরিসম্পদ ও স্থিতিপত্র',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/balance_sheet',
      icon: <Landmark className="w-4 h-4" />,
    },
    {
      label: 'Voucher Report',
      bn: 'ভাউচার রিপোর্ট',
      desc: 'অনুমোদিত ভাউচার অডিট',
      cat: 'রিপোর্ট ও লেজার',
      route: '/reports/voucher_report',
      icon: <FileCheck className="w-4 h-4" />,
    },

    // 5. Security & Admin (3)
    {
      label: 'Delete Account',
      bn: 'অ্যাকাউন্ট মুছন',
      desc: 'হিসাব অবলোপন',
      cat: 'নিরাপত্তা',
      route: '/accounts/delete_ac',
      icon: <Trash2 className="w-4 h-4" />,
    },
    {
      label: 'Change Password',
      bn: 'পাসওয়ার্ড পরিবর্তন',
      desc: 'সিকিউরিটি পাসওয়ার্ড',
      cat: 'নিরাপত্তা',
      route: '/user/change-password',
      icon: <KeyRound className="w-4 h-4" />,
    },
    {
      label: 'Logout',
      bn: 'লগআউট',
      desc: 'সেশন সমাপ্তি',
      cat: 'নিরাপত্তা',
      route: '/login',
      icon: <LogOut className="w-4 h-4" />,
    },
  ];

  const categories = [
    { key: 'ALL', label: language === 'bn' ? 'সকল' : 'All', count: shortcuts.length },
    { key: 'কালেকশন', label: language === 'bn' ? 'কালেকশন' : 'Collections', count: shortcuts.filter((s) => s.cat === 'কালেকশন').length },
    { key: 'সদস্য ও ঋণ', label: language === 'bn' ? 'সদস্য ও ঋণ' : 'Members & Loans', count: shortcuts.filter((s) => s.cat === 'সদস্য ও ঋণ').length },
    { key: 'ভাউচার', label: language === 'bn' ? 'ভাউচার' : 'Vouchers', count: shortcuts.filter((s) => s.cat === 'ভাউচার').length },
    { key: 'রিপোর্ট ও লেজার', label: language === 'bn' ? 'রিপোর্ট' : 'Reports', count: shortcuts.filter((s) => s.cat === 'রিপোর্ট ও লেজার').length },
    { key: 'নিরাপত্তা', label: language === 'bn' ? 'নিরাপত্তা' : 'Security', count: shortcuts.filter((s) => s.cat === 'নিরাপত্তা').length },
  ];

  const filteredShortcuts = useMemo(() => {
    return shortcuts.filter((sc) => {
      const matchCat = selectedCat === 'ALL' || sc.cat === selectedCat;
      const q = searchTerm.toLowerCase().trim();
      const matchSearch =
        !q ||
        sc.label.toLowerCase().includes(q) ||
        sc.bn.toLowerCase().includes(q) ||
        sc.desc.toLowerCase().includes(q) ||
        sc.route.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCat, searchTerm]);

  return (
    <div className="space-y-4">
      {/* Filter Ribbon: Categories + Search */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none py-0.5">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelectedCat(cat.key)}
              className={`px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-medium whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
                selectedCat === cat.key
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[11px] px-1.5 py-0.2 rounded font-semibold ${selectedCat === cat.key ? 'bg-emerald-900 text-emerald-200' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'}`}>
                {language === 'bn' ? toBengaliDigits(cat.count) : cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder={language === 'bn' ? 'অ্যাকশন বা শর্টকাট খুঁজুন...' : 'Search shortcuts or modules...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-10 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md pl-9 pr-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
          />
        </div>
      </div>

      {/* 27 Banking Action Cards (Balanced visual proportion & typography) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4.5">
        {filteredShortcuts.map((sc) => (
          <div
            key={sc.route}
            onClick={() => navigateTo(sc.route)}
            className="group relative bg-white dark:bg-[#0b1324] hover:bg-slate-50 dark:hover:bg-slate-800/80 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 p-4 sm:p-5 flex flex-col justify-between transition-all shadow-sm hover:shadow-md cursor-pointer"
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="w-10 h-10 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-emerald-100 group-hover:text-emerald-800 dark:group-hover:bg-emerald-950 dark:group-hover:text-emerald-300 flex items-center justify-center transition-colors shrink-0">
                {sc.icon}
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors" />
            </div>

            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-[13.5px] sm:text-sm truncate leading-snug group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors">
                {language === 'bn' ? sc.bn : sc.label}
              </h3>
              <p className="text-xs sm:text-[12.5px] text-slate-400 dark:text-slate-500 truncate mt-1">
                {sc.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
