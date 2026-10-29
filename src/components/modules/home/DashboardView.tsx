'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import {
  Users,
  PiggyBank,
  TrendingUp,
  Receipt,
  Landmark,
  BadgePercent,
  Banknote,
  PieChart,
  ShieldCheck,
  UserPlus,
  PlusCircle,
  CalendarCheck,
  FileText,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Wallet,
  ArrowDownRight,
  Sparkles,
  Layers,
  Activity,
  CreditCard,
  Building2,
  Award,
} from 'lucide-react';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { formatBDT, formatDate } from '@/lib/utils';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ORGANIZATION_PROFILE } from '@/data/constants';
import { Voucher } from '@/types';

interface DashboardViewProps {
  mode?: 'master' | 'today' | 'monthly';
}

export const DashboardView: React.FC<DashboardViewProps> = ({ mode = 'master' }) => {
  const { language, metrics, vouchers, navigateTo } = useErp();

  // Mode titles
  const titles = {
    master: {
      en: 'Master Operational & Financial Dashboard',
      bn: 'মূল আর্থিক ও অপারেশনাল ড্যাশবোর্ড',
      sub: 'সর্বমোট তহবিল, আমানত, বকেয়া ঋণ ও মূলধনের সমন্বিত সামগ্রিক চিত্র।',
    },
    today: {
      en: "Today's Live Collection & Disbursement Dashboard",
      bn: 'আজকের সরাসরি আদায় ও বিতরণ ড্যাশবোর্ড',
      sub: 'আজকের দিনভিত্তিক কিস্তি আদায়, সঞ্চয় জমা, নতুন সদস্য ভর্তি এবং ভাউচার হিসাব।',
    },
    monthly: {
      en: 'Monthly Performance & Progress Dashboard',
      bn: 'মাসিক সঞ্চয় ও ঋণ অগ্রগতি ড্যাশবোর্ড',
      sub: 'চলতি মাসের কিস্তি লক্ষ্যমাত্রা, সঞ্চয় প্রবৃদ্ধি এবং শাখা ভিত্তিক কর্মক্ষমতা।',
    },
  };

  const currentTitle = titles[mode];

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
      render: (v) => <span className="text-slate-500 dark:text-slate-400 font-mono text-xs">{formatDate(v.date)}</span>,
    },
    {
      key: 'category',
      header: 'খাত ও বিবরণ',
      render: (v) => (
        <div>
          <span className="font-semibold text-slate-800 dark:text-slate-200 block text-xs">{v.category}</span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">{v.customer || 'সাধারণ খাত'}</span>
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
            v.type === 'INCOME' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {v.type === 'INCOME' ? '+' : '-'} {formatBDT(v.amount)}
        </span>
      ),
    },
  ];

  // 8 High-End Production Grade Financial Metrics
  const kpiCards = [
    {
      id: 'cash-in-hand',
      titleBn: 'হাতে নগদ তহবিল',
      titleEn: 'Cash In Hand & Bank',
      amount: metrics.cashInHand,
      badge: 'নগদ রিজার্ভ',
      subtext: 'ব্যাংক ব্যালেন্স সহ নগদ ক্যাশ স্থিতি',
      icon: <Wallet className="w-6 h-6" />,
      gradient: 'from-emerald-500 via-emerald-600 to-teal-700',
      shadowColor: 'shadow-emerald-500/15 dark:shadow-emerald-950/40',
      badgeColor: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/80',
      accentIndicator: 'bg-emerald-500',
      route: '/credits/common_collection',
    },
    {
      id: 'loan-outstanding',
      titleBn: 'মোট ঋণ বকেয়া স্থিতি',
      titleEn: 'Loan Outstanding Portfolio',
      amount: metrics.loanBalance,
      badge: 'সক্রিয় ঋণ',
      subtext: `সক্রিয় ঋণগ্রহীতা: ${metrics.activeCustomers} টি হিসাব`,
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: 'from-rose-500 via-rose-600 to-red-700',
      shadowColor: 'shadow-rose-500/15 dark:shadow-rose-950/40',
      badgeColor: 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/80',
      accentIndicator: 'bg-rose-500',
      route: '/accounts/loan_list',
    },
    {
      id: 'general-savings',
      titleBn: 'সাধারণ সঞ্চয় আমানত',
      titleEn: 'General Savings Deposit',
      amount: metrics.generalSavings,
      badge: 'নিয়মিত আমানত',
      subtext: 'দৈনিক ও সাপ্তাহিক সঞ্চয় কিস্তি',
      icon: <PiggyBank className="w-6 h-6" />,
      gradient: 'from-teal-500 via-teal-600 to-emerald-700',
      shadowColor: 'shadow-teal-500/15 dark:shadow-teal-950/40',
      badgeColor: 'bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800/80',
      accentIndicator: 'bg-teal-500',
      route: '/savings/general_savings_list',
    },
    {
      id: 'special-savings',
      titleBn: 'বিশেষ সঞ্চয় স্থিতি',
      titleEn: 'Special Savings Reserve',
      amount: metrics.specialSavings,
      badge: 'ঐচ্ছিক সঞ্চয়',
      subtext: 'সদস্যদের মেয়াদী ও ঐচ্ছিক আমানত',
      icon: <Banknote className="w-6 h-6" />,
      gradient: 'from-sky-500 via-sky-600 to-blue-700',
      shadowColor: 'shadow-sky-500/15 dark:shadow-sky-950/40',
      badgeColor: 'bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800/80',
      accentIndicator: 'bg-sky-500',
      route: '/credits/special_savings_collection',
    },
    {
      id: 'dps-balance',
      titleBn: 'ডিপিএস আমানত তহবিল',
      titleEn: 'DPS Deposit Scheme',
      amount: metrics.dpsBalance,
      badge: 'মাসিক কিস্তি',
      subtext: 'মাসিক সঞ্চয় প্রকল্প আমানত স্থিতি',
      icon: <BadgePercent className="w-6 h-6" />,
      gradient: 'from-blue-600 via-blue-700 to-indigo-800',
      shadowColor: 'shadow-blue-500/15 dark:shadow-blue-950/40',
      badgeColor: 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/80',
      accentIndicator: 'bg-blue-500',
      route: '/dps/dps_list',
    },
    {
      id: 'fdr-balance',
      titleBn: 'স্থায়ী আমানত (FDR)',
      titleEn: 'Fixed Deposit Receipts',
      amount: metrics.fdrDeposited,
      badge: 'স্থায়ী আমানত',
      subtext: 'মাসিক মুনাফা প্রদানযোগ্য এফডিআর',
      icon: <Landmark className="w-6 h-6" />,
      gradient: 'from-indigo-600 via-indigo-700 to-purple-800',
      shadowColor: 'shadow-indigo-500/15 dark:shadow-indigo-950/40',
      badgeColor: 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/80',
      accentIndicator: 'bg-indigo-500',
      route: '/fdr/fdr_list',
    },
    {
      id: 'share-capital',
      titleBn: 'শেয়ার মূলধন (Share)',
      titleEn: 'Member Share Capital',
      amount: metrics.shareBalance,
      badge: 'পেইড-আপ মূলধন',
      subtext: 'সমিতির নিজস্ব মালিকানা মূলধন',
      icon: <PieChart className="w-6 h-6" />,
      gradient: 'from-purple-600 via-purple-700 to-pink-800',
      shadowColor: 'shadow-purple-500/15 dark:shadow-purple-950/40',
      badgeColor: 'bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/80',
      accentIndicator: 'bg-purple-500',
      route: '/shares/share_list',
    },
    {
      id: 'profit-on-loan',
      titleBn: 'অর্জিত ঋণ মুনাফা',
      titleEn: 'Accumulated Loan Profit',
      amount: metrics.profitOnLoan,
      badge: 'পরিচালন আয়',
      subtext: 'বিতরণকৃত ঋণ হতে মোট অর্জিত আয়',
      icon: <Receipt className="w-6 h-6" />,
      gradient: 'from-amber-500 via-amber-600 to-orange-700',
      shadowColor: 'shadow-amber-500/15 dark:shadow-amber-950/40',
      badgeColor: 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/80',
      accentIndicator: 'bg-amber-500',
      route: '/vouchers/vouchers_list',
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Official Header & Brand Showcase */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs transition-colors duration-200">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <span className="p-1 rounded-md bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/60 inline-flex items-center justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            </span>
            <span className="font-extrabold">{ORGANIZATION_PROFILE.nameBn}</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="text-slate-500 dark:text-slate-400 font-mono font-medium">রেজিঃ {ORGANIZATION_PROFILE.regNumber}</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium">{ORGANIZATION_PROFILE.headOffice}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
            {language === 'bn' ? currentTitle.bn : currentTitle.en}
          </h2>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl">
            {currentTitle.sub}
          </p>
        </div>

        {/* Quick Launch Production Actions */}
        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <Button
            size="sm"
            onClick={() => navigateTo('/credits/common_collection')}
            className="gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white shadow-xs font-semibold px-3.5 py-1.5"
          >
            <Banknote className="w-3.5 h-3.5" />
            <span>কমন আদায় স্লিপ</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => navigateTo('/accounts/add_member')}
            className="gap-1.5 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold px-3 py-1.5"
          >
            <UserPlus className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>নতুন সদস্য</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => navigateTo('/accounts/add_loan_ac')}
            className="gap-1.5 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold px-3 py-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>ঋণ বিতরণ</span>
          </Button>
        </div>
      </div>

      {/* 2. Primary 8 Financial KPI Cards (Compact & Balanced Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
        {kpiCards.map((card) => (
          <div
            key={card.id}
            onClick={() => navigateTo(card.route)}
            className="group relative bg-white dark:bg-[#0f172a] rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs hover:shadow-xs dark:hover:border-slate-700/80 p-3.5 sm:p-4 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between overflow-hidden"
          >
            {/* Top Accent Indicator Strip */}
            <div className={`absolute top-0 left-0 right-0 h-1 ${card.accentIndicator} opacity-90`} />

            <div>
              {/* Header: Icon & Category Micro-Badge */}
              <div className="flex items-center justify-between gap-2.5 mb-2.5">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-105 transition-transform duration-150`}
                >
                  {card.icon}
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border tracking-tight ${card.badgeColor}`}
                >
                  {card.badge}
                </span>
              </div>

              {/* Title & English Subtitle */}
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-xs sm:text-sm tracking-tight leading-snug group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {language === 'bn' ? card.titleBn : card.titleEn}
                </h3>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium block">
                  {card.titleEn}
                </span>
              </div>

              {/* Main Financial Figure */}
              <div className="mt-2.5">
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-50 font-mono tracking-tight tabular-nums">
                  {formatBDT(card.amount)}
                </div>
              </div>
            </div>

            {/* Bottom Status / Trend Subtext */}
            <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px]">
              <span className="text-slate-500 dark:text-slate-400 font-medium truncate pr-1">
                {card.subtext}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </div>
          </div>
        ))}
      </div>

      {/* 3. Universal 2-Step Gatekeeper Member Lookup Showcase */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>২-ধাপ গেটকিপার সদস্য যাচাই (Universal 2-Step Gatekeeper)</span>
          </h3>
          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            সমিতি কেন্দ্র নির্বাচন ➔ সদস্য পাশবই ও বকেয়া হিসাব
          </span>
        </div>
        <GatekeeperLookup />
      </div>

      {/* 4. Bottom Grid: Recent Transactions Ledger (2/3) + Somity Demographics (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions DataGrid (2 Columns on Desktop) */}
        <div className="lg:col-span-2">
          <DataGrid
            title="সর্বশেষ লেনদেন ভাউচার রেজিস্টার (Recent Ledger Entries)"
            data={vouchers}
            columns={voucherColumns}
            searchPlaceholder="ভাউচার নম্বর বা খাত দিয়ে খুঁজুন..."
            exportFilename="recent_vouchers_ledger"
          />
        </div>

        {/* Membership Demographics & Official Somity Charter (1 Column) */}
        <div className="space-y-5">
          {/* Demographics Card */}
          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-card p-5 sm:p-6 space-y-5 transition-colors">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>সদস্য শ্রেণীভিত্তিক বিন্যাস</span>
              </h3>
              <span className="text-[11px] font-mono font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/80">
                মোট {metrics.activeCustomers} সদস্য
              </span>
            </div>

            <div className="space-y-4 text-xs">
              {/* Weekly */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300">
                  <span>সাপ্তাহিক কিস্তি সদস্য (Weekly)</span>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">৬৫%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-600 h-1.5 rounded-full w-[65%]" />
                </div>
              </div>

              {/* Daily */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300">
                  <span>দৈনিক কিস্তি ব্যবসায়ী (Daily)</span>
                  <span className="font-mono font-bold text-sky-700 dark:text-sky-400">২৫%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5">
                  <div className="bg-gradient-to-r from-sky-500 to-blue-600 h-1.5 rounded-full w-[25%]" />
                </div>
              </div>

              {/* Monthly */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300">
                  <span>মাসিক আমানতকারী (Monthly / DPS)</span>
                  <span className="font-mono font-bold text-purple-700 dark:text-purple-400">১০%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-600 h-1.5 rounded-full w-[10%]" />
                </div>
              </div>
            </div>

            {/* Somity Operations Vitals */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-2">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>শাখা ও কার্য্যালয় কোড:</span>
                </span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">MB-01 (Main Branch)</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-slate-400" />
                  <span>সক্রিয় সমিতি কেন্দ্র:</span>
                </span>
                <span className="font-bold text-slate-800 dark:text-slate-200">৬ টি কেন্দ্র</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-500" />
                  <span>সদস্য রিকভারি হার:</span>
                </span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">৯৬.৫% (Standard)</span>
              </div>
            </div>
          </div>

          {/* Official Somity Charter & Trust Banner */}
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-950 text-white rounded-2xl p-5 sm:p-6 shadow-card space-y-3 border border-emerald-800/50">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider bg-emerald-800/50 px-2 py-0.5 rounded border border-emerald-700/60 font-mono">
                {ORGANIZATION_PROFILE.regGovt}
              </span>
              <Award className="w-5 h-5 text-emerald-400" />
            </div>

            <h4 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
              {ORGANIZATION_PROFILE.nameBn}
            </h4>

            <p className="text-xs text-emerald-100/80 leading-relaxed">
              সদস্যগণের নিয়মিত সঞ্চয় ও ঋণের নির্ভুল হিসাব পরিচালনায় শতভাগ বিশ্বস্ত ও স্বচ্ছ সমবায় সফটওয়্যার সিস্টেম।
            </p>

            <div className="pt-2 border-t border-emerald-800/40 flex items-center justify-between text-[11px] text-emerald-300/80">
              <span>রেজিঃ নং: {ORGANIZATION_PROFILE.regNumber}</span>
              <span>টাঙ্গাইল, বাংলাদেশ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
