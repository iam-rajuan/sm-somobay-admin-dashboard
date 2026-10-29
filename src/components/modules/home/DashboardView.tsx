'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import {
  Wallet,
  TrendingUp,
  PiggyBank,
  Banknote,
  Receipt,
  Landmark,
  BadgePercent,
  PieChart,
  UserPlus,
  PlusCircle,
  FileText,
  Building2,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  CalendarCheck,
} from 'lucide-react';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { formatBDT, formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { ORGANIZATION_PROFILE } from '@/data/constants';
import { Voucher } from '@/types';

interface DashboardViewProps {
  mode?: 'master' | 'today' | 'monthly';
}

export const DashboardView: React.FC<DashboardViewProps> = ({ mode = 'master' }) => {
  const { language, metrics, vouchers, navigateTo, branch } = useErp();

  const voucherColumns: Column<Voucher>[] = [
    {
      key: 'id',
      header: 'ভাউচার নং',
      render: (v) => <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs">{v.id}</span>,
    },
    {
      key: 'date',
      header: 'তারিখ',
      align: 'center',
      render: (v) => <span className="text-slate-500 font-mono text-xs">{formatDate(v.date)}</span>,
    },
    {
      key: 'category',
      header: 'খাত ও বিবরণ',
      render: (v) => (
        <div>
          <span className="font-semibold text-slate-800 dark:text-slate-200 block text-xs">{v.category}</span>
          <span className="text-[10px] text-slate-400">{v.customer || 'সাধারণ খাত'}</span>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'ধরণ',
      align: 'center',
      render: (v) => (
        <div className="flex justify-center">
          <Badge variant={v.type === 'INCOME' ? 'success' : 'danger'} dot>
            {v.type === 'INCOME' ? 'আয় (Credit)' : 'ব্যয় (Debit)'}
          </Badge>
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'টাকার পরিমাণ',
      align: 'right',
      render: (v) => (
        <span
          className={`font-mono font-bold text-xs ${
            v.type === 'INCOME' ? 'text-emerald-800 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {v.type === 'INCOME' ? '+' : '-'} {formatBDT(v.amount)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-3.5">
      {/* 1. Primary Treasury & Cash Position Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* Card 1: Cash in Hand & Bank */}
        <div
          onClick={() => navigateTo('/credits/common_collection')}
          className="bg-white dark:bg-[#0b1324] p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="font-semibold uppercase tracking-wider text-[11px]">হাতে নগদ ও ব্যাংক তহবিল</span>
            <Wallet className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
          </div>
          <div className="text-xl font-mono font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {formatBDT(metrics.cashInHand)}
          </div>
          <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
            <span>ক্যাশ ব্যালেন্স ও ব্যাংক স্থিতি</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">রিজার্ভ সক্রিয়</span>
          </div>
        </div>

        {/* Card 2: Loan Outstanding Portfolio */}
        <div
          onClick={() => navigateTo('/accounts/loan_ac_list')}
          className="bg-white dark:bg-[#0b1324] p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="font-semibold uppercase tracking-wider text-[11px]">মোট ঋণ বকেয়া স্থিতি</span>
            <TrendingUp className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          </div>
          <div className="text-xl font-mono font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {formatBDT(metrics.loanBalance)}
          </div>
          <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
            <span>সক্রিয় ঋণগ্রহীতা: {metrics.activeCustomers} টি হিসাব</span>
            <span className="text-rose-600 dark:text-rose-400 font-semibold">চলতি পোর্টফোলিও</span>
          </div>
        </div>

        {/* Card 3: General Savings Deposit */}
        <div
          onClick={() => navigateTo('/accounts/general_savings_list')}
          className="bg-white dark:bg-[#0b1324] p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="font-semibold uppercase tracking-wider text-[11px]">সাধারণ সঞ্চয় আমানত</span>
            <PiggyBank className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
          </div>
          <div className="text-xl font-mono font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {formatBDT(metrics.generalSavings)}
          </div>
          <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
            <span>দৈনিক ও সাপ্তাহিক সঞ্চয় কিস্তি</span>
            <span className="text-slate-500 font-semibold">{metrics.activeCustomers} জন সদস্য</span>
          </div>
        </div>

        {/* Card 4: Special Savings Reserve */}
        <div
          onClick={() => navigateTo('/accounts/special_savings_list')}
          className="bg-white dark:bg-[#0b1324] p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
            <span className="font-semibold uppercase tracking-wider text-[11px]">বিশেষ সঞ্চয় আমানত</span>
            <Banknote className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="text-xl font-mono font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {formatBDT(metrics.specialSavings)}
          </div>
          <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
            <span>মেয়াদী ও ঐচ্ছিক আমানত স্থিতি</span>
            <span className="text-slate-500 font-semibold">ঐচ্ছিক সঞ্চয়</span>
          </div>
        </div>
      </div>

      {/* 2. Secondary Financial Portfolios (DPS, FDR, Share, Profit) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* DPS Scheme */}
        <div
          onClick={() => navigateTo('/accounts/dps_ac_list')}
          className="bg-white dark:bg-[#0b1324] p-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer"
        >
          <div className="text-[10px] text-slate-500 uppercase font-semibold">ডিপিএস আমানত তহবিল</div>
          <div className="text-base font-mono font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            {formatBDT(metrics.dpsBalance)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">মুনাফা বণ্টন: {formatBDT(metrics.distributedDpsProfit)}</div>
        </div>

        {/* FDR Scheme */}
        <div
          onClick={() => navigateTo('/accounts/fdr_ac_list')}
          className="bg-white dark:bg-[#0b1324] p-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer"
        >
          <div className="text-[10px] text-slate-500 uppercase font-semibold">স্থায়ী আমানত (FDR)</div>
          <div className="text-base font-mono font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            {formatBDT(metrics.fdrDeposited)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">মুনাফা বণ্টন: {formatBDT(metrics.distributedFdrProfit)}</div>
        </div>

        {/* Share Capital */}
        <div
          onClick={() => navigateTo('/accounts/share_ac_list')}
          className="bg-white dark:bg-[#0b1324] p-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer"
        >
          <div className="text-[10px] text-slate-500 uppercase font-semibold">শেয়ার মূলধন (Share)</div>
          <div className="text-base font-mono font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            {formatBDT(metrics.shareBalance)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">সমিতির মালিকানা মূলধন</div>
        </div>

        {/* Profit On Loan */}
        <div
          onClick={() => navigateTo('/voucher/general_income')}
          className="bg-white dark:bg-[#0b1324] p-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition cursor-pointer"
        >
          <div className="text-[10px] text-slate-500 uppercase font-semibold">অর্জিত ঋণ মুনাফা</div>
          <div className="text-base font-mono font-bold text-amber-800 dark:text-amber-400 mt-0.5">
            {formatBDT(metrics.profitOnLoan)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">পরিচালন আয় সঞ্চিতি</div>
        </div>
      </div>

      {/* 3. Operational Quick Actions Bar */}
      <div className="bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap text-xs">
        <span className="font-bold text-slate-700 dark:text-slate-300 text-[11px] uppercase tracking-wider px-1">
          কমন ব্যাংকিং অপারেশন:
        </span>
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => navigateTo('/credits/common_collection')}
            className="px-3 py-1.5 rounded bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer transition"
          >
            <Banknote className="w-3.5 h-3.5" />
            <span>কমন আদায় স্লিপ</span>
          </button>

          <button
            onClick={() => navigateTo('/credits/installment_collection')}
            className="px-3 py-1.5 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition"
          >
            <Receipt className="w-3.5 h-3.5 text-slate-500" />
            <span>কিস্তি আদায়</span>
          </button>

          <button
            onClick={() => navigateTo('/accounts/add_member')}
            className="px-3 py-1.5 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition"
          >
            <UserPlus className="w-3.5 h-3.5 text-slate-500" />
            <span>নতুন সদস্য</span>
          </button>

          <button
            onClick={() => navigateTo('/accounts/add_loan_ac')}
            className="px-3 py-1.5 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition"
          >
            <PlusCircle className="w-3.5 h-3.5 text-slate-500" />
            <span>ঋণ বিতরণ</span>
          </button>

          <button
            onClick={() => navigateTo('/reports/collection_report')}
            className="px-3 py-1.5 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition"
          >
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            <span>আদায় রিপোর্ট</span>
          </button>
        </div>
      </div>

      {/* 4. Two-Column Banking Layout: Audit Trail (Left) + Branch Demographics (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
        {/* Left: Recent Vouchers & Transaction Audit Trail (7 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
              <FileText className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>সাম্প্রতিক ভাউচার লেনদেন রেজিস্টার (Audit Trail)</span>
            </div>
            <button
              onClick={() => navigateTo('/reports/voucher_report')}
              className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              সকল ভাউচার দেখুন →
            </button>
          </div>
          <DataGrid
            data={vouchers.slice(0, 5)}
            columns={voucherColumns}
          />
        </div>

        {/* Right: Membership Breakdown & Operational Context (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          {/* Member Frequency Breakdown */}
          <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 shadow-2xs text-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="font-bold text-slate-900 dark:text-slate-100">সদস্য ও কিস্তি বিন্যাস</span>
              <span className="font-mono font-bold text-slate-600 dark:text-slate-400">মোট: {metrics.totalCustomers} জন</span>
            </div>

            <div className="space-y-2 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">সক্রিয় সদস্য:</span>
                <span className="font-mono font-bold text-emerald-800 dark:text-emerald-400">{metrics.activeCustomers} জন (৯৮.৮%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">দৈনিক কিস্তি গ্রাহক:</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{metrics.dailyCustomers} জন</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">সাপ্তাহিক কিস্তি গ্রাহক:</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{metrics.weeklyCustomers} জন</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">মাসিক কিস্তি গ্রাহক:</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{metrics.monthlyCustomers} জন</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-1.5 text-rose-600 dark:text-rose-400">
                <span>নিষ্ক্রিয় বা স্থগিত হিসাব:</span>
                <span className="font-mono font-bold">{metrics.inactiveCustomers} জন</span>
              </div>
            </div>
          </div>

          {/* Operational Context Card */}
          <div className="bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 text-xs space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
              <Building2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>শাখা ও নিয়ন্ত্রণ কেন্দ্র</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-normal">
              {ORGANIZATION_PROFILE.nameBn} • প্রধান কার্যালয় ({ORGANIZATION_PROFILE.headOffice})। সর্বমোট ১৪টি নিয়মিত সমিতি ফিল্ড কেন্দ্র সক্রিয়।
            </p>
            <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-200/60 dark:border-slate-800">
              <span>সেশন: প্রধান এডমিন</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">সার্ভার সিঙ্কড</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
