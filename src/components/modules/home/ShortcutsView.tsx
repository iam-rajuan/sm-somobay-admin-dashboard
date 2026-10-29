'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import {
  Banknote,
  PiggyBank,
  TrendingUp,
  Receipt,
  UserPlus,
  Users,
  CreditCard,
  FileSpreadsheet,
  Trash2,
  CalendarCheck,
  Send,
  Building,
  ShieldCheck,
  Settings,
  BadgePercent,
  Landmark,
  FileText,
  PieChart,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

interface ShortcutItem {
  labelEn: string;
  labelBn: string;
  route: string;
  icon: React.ReactNode;
  bgGradient: string;
  category: 'counters' | 'accounts' | 'loans' | 'finance';
}

export const ShortcutsView: React.FC = () => {
  const { language, navigateTo } = useErp();

  const shortcuts: ShortcutItem[] = [
    // 1. Daily Collections
    {
      labelEn: 'Common Collection',
      labelBn: 'কমন আদায় রশিদ (একসাথে)',
      route: '/credits/common_collection',
      icon: <Banknote className="w-5 h-5 text-white" />,
      bgGradient: 'from-emerald-600 to-teal-700',
      category: 'counters',
    },
    {
      labelEn: 'Installment Collection',
      labelBn: 'একক কিস্তি আদায়',
      route: '/credits/installment_collection',
      icon: <Receipt className="w-5 h-5 text-white" />,
      bgGradient: 'from-sky-600 to-blue-700',
      category: 'counters',
    },
    {
      labelEn: 'Somity Wise Batch Sheet',
      labelBn: 'সমিতি ভিত্তিক কিস্তি আদায় শীট',
      route: '/credits/somity_wise_installment_collection',
      icon: <FileSpreadsheet className="w-5 h-5 text-white" />,
      bgGradient: 'from-indigo-600 to-purple-700',
      category: 'counters',
    },
    {
      labelEn: 'General Savings Collection',
      labelBn: 'সাধারণ সঞ্চয় জমা গ্রহণ',
      route: '/credits/general_savings_collection',
      icon: <PiggyBank className="w-5 h-5 text-white" />,
      bgGradient: 'from-teal-600 to-emerald-700',
      category: 'counters',
    },
    {
      labelEn: 'Somity Wise General Savings',
      labelBn: 'সমিতি ভিত্তিক সঞ্চয় জমা',
      route: '/credits/somity_wise_general_savings',
      icon: <FileSpreadsheet className="w-5 h-5 text-white" />,
      bgGradient: 'from-cyan-600 to-teal-700',
      category: 'counters',
    },
    {
      labelEn: 'DPS Installment Collection',
      labelBn: 'ডিপিএস কিস্তি জমা গ্রহণ',
      route: '/credits/dps_collection',
      icon: <BadgePercent className="w-5 h-5 text-white" />,
      bgGradient: 'from-blue-600 to-indigo-700',
      category: 'counters',
    },
    {
      labelEn: 'Somity Wise DPS Collection',
      labelBn: 'সমিতি ভিত্তিক ডিপিএস আদায়',
      route: '/credits/somity_wise_dps_collection',
      icon: <FileSpreadsheet className="w-5 h-5 text-white" />,
      bgGradient: 'from-violet-600 to-indigo-800',
      category: 'counters',
    },

    // 2. Accounts & Members
    {
      labelEn: 'Add New Member',
      labelBn: 'নতুন সদস্য ভর্তি ফরম',
      route: '/accounts/add_member',
      icon: <UserPlus className="w-5 h-5 text-white" />,
      bgGradient: 'from-emerald-700 to-green-800',
      category: 'accounts',
    },
    {
      labelEn: 'Member List & Passbook',
      labelBn: 'সদস্য তালিকা ও পাসবই',
      route: '/accounts/members',
      icon: <Users className="w-5 h-5 text-white" />,
      bgGradient: 'from-slate-700 to-slate-900',
      category: 'accounts',
    },
    {
      labelEn: 'Add New DPS Account',
      labelBn: 'নতুন ডিপিএস হিসাব খুলুন',
      route: '/accounts/add_dps_ac',
      icon: <BadgePercent className="w-5 h-5 text-white" />,
      bgGradient: 'from-sky-700 to-blue-800',
      category: 'accounts',
    },
    {
      labelEn: 'DPS Account List',
      labelBn: 'ডিপিএস হিসাব রেজিস্টার',
      route: '/accounts/dps_ac_list',
      icon: <PiggyBank className="w-5 h-5 text-white" />,
      bgGradient: 'from-blue-700 to-slate-900',
      category: 'accounts',
    },
    {
      labelEn: 'Close / Delete Account',
      labelBn: 'সদস্য হিসাব ক্লোজ ও বাতিল',
      route: '/accounts/delete_ac',
      icon: <Trash2 className="w-5 h-5 text-white" />,
      bgGradient: 'from-rose-600 to-red-800',
      category: 'accounts',
    },

    // 3. Loans & Credit
    {
      labelEn: 'Add New Loan Account',
      labelBn: 'নতুন ঋণ হিসাব বিতরণ',
      route: '/accounts/add_loan_ac',
      icon: <CreditCard className="w-5 h-5 text-white" />,
      bgGradient: 'from-amber-600 to-orange-700',
      category: 'loans',
    },
    {
      labelEn: 'Loan Account List',
      labelBn: 'ঋণ হিসাব খতিয়ান রেজিস্টার',
      route: '/accounts/loan_ac_list',
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      bgGradient: 'from-orange-600 to-amber-800',
      category: 'loans',
    },
    {
      labelEn: 'Loan Close & Clearance',
      labelBn: 'ঋণ ক্লোজ ও দায়মুক্তি সনদ',
      route: '/credits/loan_close',
      icon: <CalendarCheck className="w-5 h-5 text-white" />,
      bgGradient: 'from-emerald-700 to-teal-800',
      category: 'loans',
    },
    {
      labelEn: 'Loan Due Report',
      labelBn: 'খেলাপী ও বকেয়া ঋণ খতিয়ান',
      route: '/reports/loan_due_report',
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      bgGradient: 'from-rose-700 to-red-900',
      category: 'loans',
    },

    // 4. Financial & Vouchers
    {
      labelEn: 'General Expense Voucher',
      labelBn: 'সাধারণ ব্যয় ভাউচার এন্ট্রি',
      route: '/voucher/general_expense',
      icon: <Receipt className="w-5 h-5 text-white" />,
      bgGradient: 'from-rose-600 to-pink-700',
      category: 'finance',
    },
    {
      labelEn: 'General Income Voucher',
      labelBn: 'সাধারণ আয় ভাউচার এন্ট্রি',
      route: '/voucher/general_income',
      icon: <Banknote className="w-5 h-5 text-white" />,
      bgGradient: 'from-emerald-600 to-green-700',
      category: 'finance',
    },
    {
      labelEn: 'Daily Collection Report',
      labelBn: 'দৈনিক আদায় প্রতিবেদন',
      route: '/reports/collection_report',
      icon: <FileText className="w-5 h-5 text-white" />,
      bgGradient: 'from-emerald-800 to-slate-900',
      category: 'finance',
    },
    {
      labelEn: 'Balance Sheet & Cash Book',
      labelBn: 'উদ্বৃত্তপত্র ও ক্যাশ বুক',
      route: '/reports/balance_sheet',
      icon: <PieChart className="w-5 h-5 text-white" />,
      bgGradient: 'from-indigo-700 to-slate-900',
      category: 'finance',
    },
    {
      labelEn: 'Collection Sheet Print',
      labelBn: 'মাঠ কালেকশন শীট ডাউনলোড',
      route: '/sheet/weekly_collection_sheet',
      icon: <FileSpreadsheet className="w-5 h-5 text-white" />,
      bgGradient: 'from-teal-700 to-slate-800',
      category: 'finance',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Official Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 text-white rounded-2xl p-6 sm:p-7 border border-emerald-900/60 shadow-elevated relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-96 bg-gradient-to-l from-emerald-600/10 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-wide">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{ORGANIZATION_PROFILE.regGovt} • রেজিঃ {ORGANIZATION_PROFILE.regNumber}</span>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight">
            {language === 'bn' ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {language === 'bn'
              ? 'দৈনিক ও সাপ্তাহিক ক্যাশ কাউন্টার, কিস্তি আদায়, ঋণ বিতরণ ও ব্যাংকিং লেনদেনের দ্রুত কার্য পরিচালনা ড্যাশবোর্ড।'
              : 'Direct operational dispatch portal for field officers and counter managers.'}
          </p>

          <div className="pt-2 flex items-center gap-4 text-xs text-emerald-300/90 font-medium">
            <span>প্রধান কার্যালয়: {ORGANIZATION_PROFILE.headOffice}</span>
            <span>•</span>
            <span className="font-mono text-white">২১ টি দ্রুত শর্টকাট মডিউল</span>
          </div>
        </div>
      </div>

      {/* Shortcuts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
        {shortcuts.map((sc, idx) => (
          <div
            key={idx}
            onClick={() => navigateTo(sc.route)}
            className="group relative bg-white rounded-2xl border border-slate-200/90 p-4 shadow-card hover:shadow-elevated hover:border-emerald-300 transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-start justify-between gap-3">
              <div
                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${sc.bgGradient} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200 shrink-0`}
              >
                {sc.icon}
              </div>
              <span className="p-1.5 rounded-lg text-slate-400 group-hover:text-emerald-700 group-hover:bg-emerald-50 transition-colors">
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>

            <div className="mt-4 space-y-1">
              <h3 className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-emerald-800 transition-colors line-clamp-1">
                {language === 'bn' ? sc.labelBn : sc.labelEn}
              </h3>
              <p className="text-[11px] text-slate-400 font-mono truncate">{sc.route}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
