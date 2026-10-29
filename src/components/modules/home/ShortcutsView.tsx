'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { ORGANIZATION_PROFILE } from '@/data/constants';

interface ShortcutDef {
  label: string;
  bn: string;
  route: string;
  icon: string;
  color: string;
}

export const ShortcutsView: React.FC = () => {
  const { language, navigateTo } = useErp();

  // Exactly the 27 Shortcuts from prototype HTML (lines 884-913)
  const shortcuts: ShortcutDef[] = [
    { label: 'Common Collection', bn: 'কমন কালেকশন', route: '/credits/common_collection', icon: '💰', color: 'bg-emerald-600' },
    { label: 'Installment Collection', bn: 'কিস্তি আদায়', route: '/credits/installment_collection', icon: '📥', color: 'bg-sky-700' },
    { label: 'Somity Wise Installment', bn: 'সমিতি ভিত্তিক কিস্তি আদায়', route: '/credits/somity_wise_installment_collection', icon: '📋', color: 'bg-indigo-600' },
    { label: 'General Savings Collection', bn: 'সাধারণ সঞ্চয় আদায়', route: '/credits/general_savings_collection', icon: '🏦', color: 'bg-teal-600' },
    { label: 'Somity Wise General Savings', bn: 'সমিতি ভিত্তিক সাধারণ সঞ্চয়', route: '/credits/somity_wise_general_savings', icon: '📑', color: 'bg-cyan-700' },
    { label: 'DPS Collection', bn: 'ডিপিএস আদায়', route: '/credits/dps_collection', icon: '📈', color: 'bg-blue-700' },
    { label: 'Somity Wise DPS Collection', bn: 'সমিতি ভিত্তিক ডিপিএস আদায়', route: '/credits/somity_wise_dps_collection', icon: '🗂️', color: 'bg-violet-600' },
    { label: 'Add New Member', bn: 'নতুন সদস্য যোগ', route: '/accounts/add_member', icon: '➕', color: 'bg-emerald-700' },
    { label: 'Member List', bn: 'সদস্য তালিকা', route: '/accounts/members', icon: '👥', color: 'bg-slate-700' },
    { label: 'Add New Loan Account', bn: 'নতুন ঋণ অ্যাকাউন্ট', route: '/accounts/add_loan_ac', icon: '💳', color: 'bg-amber-600' },
    { label: 'Loan Account List', bn: 'ঋণ অ্যাকাউন্ট তালিকা', route: '/accounts/loan_ac_list', icon: '📜', color: 'bg-orange-600' },
    { label: 'Add New DPS Account', bn: 'নতুন ডিপিএস অ্যাকাউন্ট', route: '/accounts/add_dps_ac', icon: '🔐', color: 'bg-sky-600' },
    { label: 'DPS Account List', bn: 'ডিপিএস তালিকা', route: '/accounts/dps_ac_list', icon: '📊', color: 'bg-blue-600' },
    { label: 'Delete Account', bn: 'অ্যাকাউন্ট মুছুন', route: '/accounts/delete_ac', icon: '🗑️', color: 'bg-rose-600' },
    { label: 'General Expense', bn: 'সাধারণ ব্যয়', route: '/voucher/general_expense', icon: '💸', color: 'bg-red-600' },
    { label: 'Collection Report', bn: 'আদায় রিপোর্ট', route: '/reports/collection_report', icon: '📑', color: 'bg-emerald-800' },
    { label: 'Daily Due Loan Report', bn: 'দৈনিক বকেয়া ঋণ', route: '/reports/daily_due_loan_report', icon: '📅', color: 'bg-amber-700' },
    { label: 'Weekly Due Loan Report', bn: 'সাপ্তাহিক বকেয়া ঋণ', route: '/reports/weekly_due_loan_report', icon: '📆', color: 'bg-amber-800' },
    { label: 'Monthly Due Loan Report', bn: 'মাসিক বকেয়া ঋণ', route: '/reports/monthly_due_loan_report', icon: '🗓️', color: 'bg-orange-700' },
    { label: 'Loan Due Report', bn: 'মোট বকেয়া ঋণ রিপোর্ট', route: '/reports/loan_due_report', icon: '⚠️', color: 'bg-rose-700' },
    { label: 'Member Balance', bn: 'সদস্য ব্যালেন্স', route: '/reports/member_balance', icon: '⚖️', color: 'bg-teal-700' },
    { label: 'General Ledger', bn: 'জেনারেল লেজার', route: '/reports/general_ledger', icon: '📒', color: 'bg-slate-800' },
    { label: 'Profit & Loss Report', bn: 'লাভ-ক্ষতি রিপোর্ট', route: '/reports/profit_loss_report', icon: '💹', color: 'bg-indigo-700' },
    { label: 'Balance Sheet', bn: 'ব্যালেন্স শীট', route: '/reports/balance_sheet', icon: '🏛️', color: 'bg-sky-900' },
    { label: 'Voucher Report', bn: 'ভাউচার রিপোর্ট', route: '/reports/voucher_report', icon: '🧾', color: 'bg-purple-700' },
    { label: 'Change Password', bn: 'পাসওয়ার্ড পরিবর্তন', route: '/user/change-password', icon: '🔑', color: 'bg-slate-600' },
    { label: 'Logout', bn: 'লগআউট', route: '/login', icon: '🚪', color: 'bg-rose-800' },
  ];

  const handleShortcutClick = (route: string) => {
    if (route === '/logout' || route === '/login') {
      navigateTo('/login');
    } else {
      navigateTo(route);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xs border border-slate-200/90 p-5 sm:p-6 space-y-4">
      {/* Header matching prototype */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 flex-wrap gap-2">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900">
            {language === 'bn' ? '২৭ টি দ্রুত অপারেশনাল শর্টকাট (/home)' : '27 Quick Operational Shortcuts (/home)'}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === 'bn' ? 'যেকোনো কার্ডে ক্লিক করে সরাসরি মডিউলে প্রবেশ করুন' : 'Click any card to launch module'}
          </p>
        </div>
        <span className="text-xs font-mono font-bold bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
          {ORGANIZATION_PROFILE.shortName}
        </span>
      </div>

      {/* 27 Shortcut Cards Grid matching prototype exactly */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {shortcuts.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleShortcutClick(s.route)}
            className="group p-3.5 rounded-xl border border-slate-200/90 hover:border-sky-500 bg-slate-50 hover:bg-white shadow-2xs hover:shadow-md transition-all flex flex-col items-start gap-2.5 text-left active:scale-[0.98]"
          >
            <span
              className={`w-9 h-9 rounded-lg ${s.color} text-white flex items-center justify-center text-base shadow-xs shrink-0 group-hover:scale-105 transition-transform`}
            >
              {s.icon}
            </span>
            <div className="min-w-0 w-full">
              <span className="text-xs font-semibold text-slate-800 group-hover:text-sky-700 leading-snug block truncate">
                {language === 'bn' ? s.bn : s.label}
              </span>
              <span className="text-[10px] text-slate-400 font-mono block truncate mt-0.5">
                {s.route}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
