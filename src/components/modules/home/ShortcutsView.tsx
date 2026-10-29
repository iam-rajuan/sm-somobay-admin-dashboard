'use client';

import React from 'react';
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
} from 'lucide-react';

interface ShortcutDef {
  label: string;
  bn: string;
  route: string;
  icon: React.ReactNode;
  color: string;
  darkColor: string;
}

export const ShortcutsView: React.FC = () => {
  const { language, navigateTo } = useErp();

  // Exactly the 27 Shortcuts from prototype HTML (lines 884-913) with senior design icons & colors
  const shortcuts: ShortcutDef[] = [
    { label: 'Common Collection', bn: 'কমন কালেকশন', route: '/credits/common_collection', icon: <Wallet className="w-5 h-5" />, color: 'bg-emerald-600', darkColor: 'dark:bg-emerald-700' },
    { label: 'Installment Collection', bn: 'কিস্তি আদায়', route: '/credits/installment_collection', icon: <Receipt className="w-5 h-5" />, color: 'bg-sky-700', darkColor: 'dark:bg-sky-800' },
    { label: 'Somity Wise Installment', bn: 'সমিতি ভিত্তিক কিস্তি আদায়', route: '/credits/somity_wise_installment_collection', icon: <FileSpreadsheet className="w-5 h-5" />, color: 'bg-indigo-600', darkColor: 'dark:bg-indigo-800' },
    { label: 'General Savings Collection', bn: 'সাধারণ সঞ্চয় আদায়', route: '/credits/general_savings_collection', icon: <PiggyBank className="w-5 h-5" />, color: 'bg-teal-600', darkColor: 'dark:bg-teal-800' },
    { label: 'Somity Wise General Savings', bn: 'সমিতি ভিত্তিক সাধারণ সঞ্চয়', route: '/credits/somity_wise_general_savings', icon: <FolderKanban className="w-5 h-5" />, color: 'bg-cyan-700', darkColor: 'dark:bg-cyan-800' },
    { label: 'DPS Collection', bn: 'ডিপিএস আদায়', route: '/credits/dps_collection', icon: <TrendingUp className="w-5 h-5" />, color: 'bg-blue-700', darkColor: 'dark:bg-blue-800' },
    { label: 'Somity Wise DPS Collection', bn: 'সমিতি ভিত্তিক ডিপিএস আদায়', route: '/credits/somity_wise_dps_collection', icon: <BarChart3 className="w-5 h-5" />, color: 'bg-violet-600', darkColor: 'dark:bg-violet-800' },
    { label: 'Add New Member', bn: 'নতুন সদস্য যোগ', route: '/accounts/add_member', icon: <UserPlus className="w-5 h-5" />, color: 'bg-emerald-700', darkColor: 'dark:bg-emerald-800' },
    { label: 'Member List', bn: 'সদস্য তালিকা', route: '/accounts/members', icon: <Users className="w-5 h-5" />, color: 'bg-slate-700', darkColor: 'dark:bg-slate-700' },
    { label: 'Add New Loan Account', bn: 'নতুন ঋণ অ্যাকাউন্ট', route: '/accounts/add_loan_ac', icon: <CreditCard className="w-5 h-5" />, color: 'bg-amber-600', darkColor: 'dark:bg-amber-700' },
    { label: 'Loan Account List', bn: 'ঋণ অ্যাকাউন্ট তালিকা', route: '/accounts/loan_ac_list', icon: <Scroll className="w-5 h-5" />, color: 'bg-orange-600', darkColor: 'dark:bg-orange-700' },
    { label: 'Add New DPS Account', bn: 'নতুন ডিপিএস অ্যাকাউন্ট', route: '/accounts/add_dps_ac', icon: <Lock className="w-5 h-5" />, color: 'bg-sky-600', darkColor: 'dark:bg-sky-700' },
    { label: 'DPS Account List', bn: 'ডিপিএস তালিকা', route: '/accounts/dps_ac_list', icon: <BadgePercent className="w-5 h-5" />, color: 'bg-blue-600', darkColor: 'dark:bg-blue-700' },
    { label: 'Delete Account', bn: 'অ্যাকাউন্ট মুছুন', route: '/accounts/delete_ac', icon: <Trash2 className="w-5 h-5" />, color: 'bg-rose-600', darkColor: 'dark:bg-rose-700' },
    { label: 'General Expense', bn: 'সাধারণ ব্যয়', route: '/voucher/general_expense', icon: <DollarSign className="w-5 h-5" />, color: 'bg-red-600', darkColor: 'dark:bg-red-700' },
    { label: 'Collection Report', bn: 'আদায় রিপোর্ট', route: '/reports/collection_report', icon: <FileText className="w-5 h-5" />, color: 'bg-emerald-800', darkColor: 'dark:bg-emerald-900' },
    { label: 'Daily Due Loan Report', bn: 'দৈনিক বকেয়া ঋণ', route: '/reports/daily_due_loan_report', icon: <Calendar className="w-5 h-5" />, color: 'bg-amber-700', darkColor: 'dark:bg-amber-800' },
    { label: 'Weekly Due Loan Report', bn: 'সাপ্তাহিক বকেয়া ঋণ', route: '/reports/weekly_due_loan_report', icon: <CalendarDays className="w-5 h-5" />, color: 'bg-amber-800', darkColor: 'dark:bg-amber-900' },
    { label: 'Monthly Due Loan Report', bn: 'মাসিক বকেয়া ঋণ', route: '/reports/monthly_due_loan_report', icon: <CalendarRange className="w-5 h-5" />, color: 'bg-orange-700', darkColor: 'dark:bg-orange-800' },
    { label: 'Loan Due Report', bn: 'মোট বকেয়া ঋণ রিপোর্ট', route: '/reports/loan_due_report', icon: <AlertTriangle className="w-5 h-5" />, color: 'bg-rose-700', darkColor: 'dark:bg-rose-800' },
    { label: 'Member Balance', bn: 'সদস্য ব্যালেন্স', route: '/reports/member_balance', icon: <Scale className="w-5 h-5" />, color: 'bg-teal-700', darkColor: 'dark:bg-teal-900' },
    { label: 'General Ledger', bn: 'জেনারেল লেজার', route: '/reports/general_ledger', icon: <BookOpen className="w-5 h-5" />, color: 'bg-slate-800', darkColor: 'dark:bg-slate-800' },
    { label: 'Profit & Loss Report', bn: 'লাভ-ক্ষতি রিপোর্ট', route: '/reports/profit_loss_report', icon: <LineChart className="w-5 h-5" />, color: 'bg-indigo-700', darkColor: 'dark:bg-indigo-900' },
    { label: 'Balance Sheet', bn: 'ব্যালেন্স শীট', route: '/reports/balance_sheet', icon: <Landmark className="w-5 h-5" />, color: 'bg-sky-900', darkColor: 'dark:bg-sky-950' },
    { label: 'Voucher Report', bn: 'ভাউচার রিপোর্ট', route: '/reports/voucher_report', icon: <FileCheck className="w-5 h-5" />, color: 'bg-purple-700', darkColor: 'dark:bg-purple-900' },
    { label: 'Change Password', bn: 'পাসওয়ার্ড পরিবর্তন', route: '/user/change-password', icon: <KeyRound className="w-5 h-5" />, color: 'bg-slate-600', darkColor: 'dark:bg-slate-700' },
    { label: 'Logout', bn: 'লগআউট', route: '/login', icon: <LogOut className="w-5 h-5" />, color: 'bg-rose-800', darkColor: 'dark:bg-rose-900' },
  ];

  const handleShortcutClick = (route: string) => {
    if (route === '/logout' || route === '/login') {
      navigateTo('/login');
    } else {
      navigateTo(route);
    }
  };

  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-2xl shadow-card border border-slate-200/90 dark:border-slate-800 p-5 sm:p-7 space-y-6 transition-colors duration-200">
      {/* Header matching prototype */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>অপারেশনাল কন্ট্রোল হাব (Operational Control Hub)</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-1">
            {language === 'bn' ? '২৭ টি দ্রুত অপারেশনাল শর্টকাট (/home)' : '27 Quick Operational Shortcuts (/home)'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {language === 'bn'
              ? 'যেকোনো কার্ডে ক্লিক করে সরাসরি সংশ্লিষ্ট অপারেশনাল মডিউলে প্রবেশ করুন।'
              : 'Click any card to launch specific operational accounting module.'}
          </p>
        </div>
        <span className="text-xs font-mono font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 px-3.5 py-1.5 rounded-full border border-emerald-200/80 dark:border-emerald-800 shadow-2xs">
          {ORGANIZATION_PROFILE.shortName} • {ORGANIZATION_PROFILE.regNumber}
        </span>
      </div>

      {/* 27 Shortcut Cards Grid - full page spread with 5 responsive columns */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-3.5 sm:gap-4.5">
        {shortcuts.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleShortcutClick(s.route)}
            className="group p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 hover:border-emerald-500 dark:hover:border-emerald-400/80 bg-slate-50/70 hover:bg-white dark:bg-[#131c31] dark:hover:bg-[#18233c] shadow-2xs hover:shadow-elevated transition-all duration-200 flex flex-col items-start gap-3 text-left active:scale-[0.98] cursor-pointer"
          >
            <div
              className={`w-10 h-10 rounded-xl ${s.color} ${s.darkColor} text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform duration-200`}
            >
              {s.icon}
            </div>
            <div className="min-w-0 w-full space-y-1">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 leading-snug block truncate transition-colors">
                {language === 'bn' ? s.bn : s.label}
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono block truncate">
                {s.route}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
