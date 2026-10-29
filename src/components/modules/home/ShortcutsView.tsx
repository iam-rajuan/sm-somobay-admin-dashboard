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
} from 'lucide-react';

interface ShortcutItem {
  labelEn: string;
  labelBn: string;
  route: string;
  icon: React.ReactNode;
  bgGradient: string;
}

export const ShortcutsView: React.FC = () => {
  const { language, navigateTo } = useErp();

  const shortcuts: ShortcutItem[] = [
    {
      labelEn: 'Common Collection',
      labelBn: 'কমন আদায় রশিদ (একসাথে)',
      route: '/credits/common_collection',
      icon: <Banknote className="w-5 h-5 text-white" />,
      bgGradient: 'from-emerald-600 to-teal-700',
    },
    {
      labelEn: 'Installment Collection',
      labelBn: 'একক কিস্তি আদায়',
      route: '/credits/installment_collection',
      icon: <Receipt className="w-5 h-5 text-white" />,
      bgGradient: 'from-sky-600 to-blue-700',
    },
    {
      labelEn: 'Somity Wise Batch Sheet',
      labelBn: 'সমিতি ভিত্তিক কিস্তি আদায় শীট',
      route: '/credits/somity_wise_installment_collection',
      icon: <FileSpreadsheet className="w-5 h-5 text-white" />,
      bgGradient: 'from-indigo-600 to-purple-700',
    },
    {
      labelEn: 'General Savings Collection',
      labelBn: 'সাধারণ সঞ্চয় জমা গ্রহণ',
      route: '/credits/general_savings_collection',
      icon: <PiggyBank className="w-5 h-5 text-white" />,
      bgGradient: 'from-teal-600 to-cyan-700',
    },
    {
      labelEn: 'DPS Collection',
      labelBn: 'ডিপিএস কিস্তি জমা',
      route: '/credits/dps_collection',
      icon: <BadgePercent className="w-5 h-5 text-white" />,
      bgGradient: 'from-blue-600 to-indigo-700',
    },
    {
      labelEn: 'Add New Member',
      labelBn: 'নতুন সদস্য ভর্তি ফরম',
      route: '/accounts/add_member',
      icon: <UserPlus className="w-5 h-5 text-white" />,
      bgGradient: 'from-emerald-700 to-green-800',
    },
    {
      labelEn: 'Member List',
      labelBn: 'সদস্য তালিকা ও পাসবই',
      route: '/accounts/members',
      icon: <Users className="w-5 h-5 text-white" />,
      bgGradient: 'from-slate-700 to-slate-900',
    },
    {
      labelEn: 'Disburse Loan',
      labelBn: 'নতুন ঋণ হিসাব বিতরণ',
      route: '/accounts/add_loan_ac',
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      bgGradient: 'from-amber-600 to-orange-700',
    },
    {
      labelEn: 'Loan Accounts List',
      labelBn: 'ঋণ হিসাব তালিকা',
      route: '/accounts/loan_ac_list',
      icon: <CreditCard className="w-5 h-5 text-white" />,
      bgGradient: 'from-orange-600 to-amber-700',
    },
    {
      labelEn: 'Open DPS Account',
      labelBn: 'নতুন ডিপিএস সঞ্চয় হিসাব',
      route: '/accounts/add_dps_ac',
      icon: <BadgePercent className="w-5 h-5 text-white" />,
      bgGradient: 'from-sky-700 to-cyan-800',
    },
    {
      labelEn: 'Open FDR Account',
      labelBn: 'নতুন এফডিআর মেয়াদী আমানত',
      route: '/accounts/add_fdr_ac',
      icon: <Landmark className="w-5 h-5 text-white" />,
      bgGradient: 'from-violet-700 to-purple-800',
    },
    {
      labelEn: 'Share Capital',
      labelBn: 'শেয়ার মূলধন হিসাব',
      route: '/accounts/share_ac_list',
      icon: <PieChart className="w-5 h-5 text-white" />,
      bgGradient: 'from-pink-700 to-rose-800',
    },
    {
      labelEn: 'General Expense Voucher',
      labelBn: 'সাধারণ খরচ ভাউচার',
      route: '/voucher/general_expense',
      icon: <Receipt className="w-5 h-5 text-white" />,
      bgGradient: 'from-rose-600 to-red-700',
    },
    {
      labelEn: 'General Income Voucher',
      labelBn: 'সাধারণ আয় ভাউচার',
      route: '/voucher/general_income',
      icon: <Banknote className="w-5 h-5 text-white" />,
      bgGradient: 'from-emerald-600 to-teal-700',
    },
    {
      labelEn: 'Collection Report',
      labelBn: 'তারিখভিত্তিক আদায় রিপোর্ট',
      route: '/reports/collection_report',
      icon: <FileText className="w-5 h-5 text-white" />,
      bgGradient: 'from-slate-800 to-slate-950',
    },
    {
      labelEn: 'Loan Due Report',
      labelBn: 'সামগ্রিক ঋণ বকেয়া বিবরণী',
      route: '/reports/loan_due_report',
      icon: <FileSpreadsheet className="w-5 h-5 text-white" />,
      bgGradient: 'from-red-700 to-rose-900',
    },
    {
      labelEn: 'Print Collection Sheet',
      labelBn: 'সাপ্তাহিক কালেকশন শীট প্রিন্ট',
      route: '/sheet/collection_sheet',
      icon: <FileText className="w-5 h-5 text-white" />,
      bgGradient: 'from-cyan-700 to-blue-800',
    },
    {
      labelEn: 'Send Mobile SMS',
      labelBn: 'সদস্যদের বাল্ক এসএমএস',
      route: '/sms/send_sms',
      icon: <Send className="w-5 h-5 text-white" />,
      bgGradient: 'from-violet-600 to-indigo-700',
    },
    {
      labelEn: 'Staff Salary Sheet',
      labelBn: 'কর্মকর্তা বেতন বিতরণ শীট',
      route: '/payroll/staff_salary',
      icon: <Building className="w-5 h-5 text-white" />,
      bgGradient: 'from-teal-700 to-emerald-800',
    },
    {
      labelEn: 'Delete / Close Account',
      labelBn: 'হিসাব বন্ধ বা মোছা',
      route: '/accounts/delete_ac',
      icon: <Trash2 className="w-5 h-5 text-white" />,
      bgGradient: 'from-red-600 to-rose-700',
    },
    {
      labelEn: 'Primary System Setup',
      labelBn: 'সিস্টেম ও কেন্দ্র সেটিংস',
      route: '/primary/settings',
      icon: <Settings className="w-5 h-5 text-white" />,
      bgGradient: 'from-slate-600 to-slate-800',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 font-semibold text-xs tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>এস, এম ক্ষুদ্র সঞ্চয় ও ঋণদান সমবায় সমিতি লিঃ</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            {language === 'bn' ? 'দ্রুত শর্টকাট মেনু (Quick Shortcuts)' : 'Quick Action Shortcuts'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'bn'
              ? 'দৈনন্দিন কিস্তি আদায়, সদস্য ভর্তি, ঋণ বিতরণ ও হিসাবের প্রধান মডিউলসমূহ।'
              : 'Direct one-click access to all primary daily microfinance workflows.'}
          </p>
        </div>

        <button
          onClick={() => navigateTo('/home/dashboard')}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs flex items-center gap-2"
        >
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span>{language === 'bn' ? 'মূল ড্যাশবোর্ড দেখুন' : 'Master Dashboard'}</span>
        </button>
      </div>

      {/* Grid of Shortcuts */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
        {shortcuts.map((sc, i) => (
          <button
            key={i}
            onClick={() => navigateTo(sc.route)}
            className="group relative bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all duration-200 text-left flex flex-col justify-between h-36"
          >
            <div
              className={`w-11 h-11 rounded-xl bg-gradient-to-br ${sc.bgGradient} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
            >
              {sc.icon}
            </div>

            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition leading-snug line-clamp-2">
                {language === 'bn' ? sc.labelBn : sc.labelEn}
              </div>
              <div className="text-[10px] text-slate-400 font-mono mt-1 group-hover:text-slate-600 transition truncate">
                {sc.route}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

