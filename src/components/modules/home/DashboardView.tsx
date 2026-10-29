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
} from 'lucide-react';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { formatBDT, formatDate } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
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
      render: (v) => (
        <Badge variant={v.type === 'INCOME' ? 'success' : 'danger'} dot>
          {v.type === 'INCOME' ? 'আয় (Credit)' : 'ব্যয় (Debit)'}
        </Badge>
      ),
    },
    {
      key: 'amount',
      header: 'টাকার পরিমাণ',
      render: (v) => (
        <span
          className={`font-mono font-bold text-xs ${
            v.type === 'INCOME' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
          }`}
        >
          {v.type === 'INCOME' ? '+' : '-'} {formatBDT(v.amount)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Official Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-card transition-colors duration-200">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium">রেজিঃ {ORGANIZATION_PROFILE.regNumber}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 mt-1 tracking-tight">
            {language === 'bn' ? currentTitle.bn : currentTitle.en}
          </h2>

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{currentTitle.sub}</p>
        </div>

        {/* Quick Launch Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            size="sm"
            onClick={() => navigateTo('/credits/common_collection')}
            className="gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs"
          >
            <Banknote className="w-3.5 h-3.5" />
            <span>কমন আদায়</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => navigateTo('/accounts/add_member')}
            className="gap-1.5"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>নতুন সদস্য</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => navigateTo('/accounts/add_loan_ac')}
            className="gap-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>ঋণ বিতরণ</span>
          </Button>
        </div>
      </div>

      {/* Primary KPI Grid (8 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* 1. Cash In Hand */}
        <Card className="border-l-4 border-l-emerald-600 dark:border-l-emerald-500">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">হাতে নগদ তহবিল</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-2 font-mono tracking-tight">
            {formatBDT(metrics.cashInHand)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>ব্যাংক ব্যালেন্স সহ নগদ রিজার্ভ</span>
          </div>
        </Card>

        {/* 2. Loan Balance */}
        <Card className="border-l-4 border-l-rose-600 dark:border-l-rose-500">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">মোট ঋণ বকেয়া স্থিতি</span>
            <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-700 dark:text-rose-400 mt-2 font-mono tracking-tight">
            {formatBDT(metrics.loanBalance)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-2">
            <span>সক্রিয় ঋণ: {metrics.activeCustomers} টি হিসাব</span>
          </div>
        </Card>

        {/* 3. General Savings */}
        <Card className="border-l-4 border-l-teal-600 dark:border-l-teal-500">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">সাধারণ সঞ্চয় আমানত</span>
            <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-400 flex items-center justify-center">
              <PiggyBank className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-teal-800 dark:text-teal-300 mt-2 font-mono tracking-tight">
            {formatBDT(metrics.generalSavings)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold mt-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>দৈনিক ও সাপ্তাহিক আমানত</span>
          </div>
        </Card>

        {/* 4. Special Savings */}
        <Card className="border-l-4 border-l-sky-600 dark:border-l-sky-500">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">বিশেষ সঞ্চয় স্থিতি</span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-400 flex items-center justify-center">
              <Banknote className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-sky-800 dark:text-sky-300 mt-2 font-mono tracking-tight">
            {formatBDT(metrics.specialSavings)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-sky-700 dark:text-sky-400 font-medium mt-2">
            <span>ঐচ্ছিক ও মেয়াদী সঞ্চয়</span>
          </div>
        </Card>

        {/* 5. DPS Balance */}
        <Card className="border-l-4 border-l-blue-600 dark:border-l-blue-500">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">ডিপিএস আমানত তহবিল</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-400 flex items-center justify-center">
              <BadgePercent className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-blue-900 dark:text-blue-300 mt-2 font-mono tracking-tight">
            {formatBDT(metrics.dpsBalance)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-2">
            <span>মাসিক কিস্তি সঞ্চয় প্রকল্প</span>
          </div>
        </Card>

        {/* 6. FDR Balance */}
        <Card className="border-l-4 border-l-indigo-600 dark:border-l-indigo-500">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">স্থায়ী আমানত (FDR)</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-400 flex items-center justify-center">
              <Landmark className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-indigo-900 dark:text-indigo-300 mt-2 font-mono tracking-tight">
            {formatBDT(metrics.fdrDeposited)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-indigo-700 dark:text-indigo-400 font-medium mt-2">
            <span>মাসিক মুনাফা প্রদানযোগ্য</span>
          </div>
        </Card>

        {/* 7. Share Capital */}
        <Card className="border-l-4 border-l-purple-600 dark:border-l-purple-500">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">শেয়ার মূলধন (Share)</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-400 flex items-center justify-center">
              <PieChart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-900 dark:text-purple-300 mt-2 font-mono tracking-tight">
            {formatBDT(metrics.shareBalance)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-purple-700 dark:text-purple-400 font-semibold mt-2">
            <span>সদস্যগণের পেইড-আপ ক্যাপিটাল</span>
          </div>
        </Card>

        {/* 8. Profit On Loan */}
        <Card className="border-l-4 border-l-amber-600 dark:border-l-amber-500">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">অর্জিত ঋণ মুনাফা</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-400 flex items-center justify-center">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-800 dark:text-amber-300 mt-2 font-mono tracking-tight">
            {formatBDT(metrics.profitOnLoan)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-amber-700 dark:text-amber-400 font-semibold mt-2">
            <span>সমিতির পরিচালন মুনাফা</span>
          </div>
        </Card>
      </div>

      {/* Gatekeeper Bar Showcase */}
      <div>
        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>২-ধাপ গেটকিপার সদস্য যাচাই (Universal 2-Step Gatekeeper)</span>
        </h3>
        <GatekeeperLookup />
      </div>

      {/* Bottom Section: Recent Vouchers & Somity Centers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions DataGrid */}
        <div className="lg:col-span-2">
          <DataGrid
            title="সর্বশেষ লেনদেন ভাউচার রেজিস্টার (Recent Ledger Entries)"
            data={vouchers}
            columns={voucherColumns}
            searchPlaceholder="ভাউচার বা খাত দিয়ে খুঁজুন..."
          />
        </div>

        {/* Membership Demographics & Performance Summary */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-card p-5 space-y-4 transition-colors">
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>সদস্য শ্রেণীভিত্তিক বিন্যাস</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>সাপ্তাহিক কিস্তি সদস্য (Weekly)</span>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">৬৫%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="bg-emerald-600 h-2 rounded-full w-[65%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>দৈনিক কিস্তি ব্যবসায়ী (Daily)</span>
                  <span className="font-mono font-bold text-sky-700 dark:text-sky-400">২৫%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="bg-sky-600 h-2 rounded-full w-[25%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  <span>মাসিক আমানতকারী (Monthly / DPS)</span>
                  <span className="font-mono font-bold text-purple-700 dark:text-purple-400">১০%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="bg-purple-600 h-2 rounded-full w-[10%]" />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
              <div className="flex justify-between">
                <span>শাখা কোড:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">MB (Main Branch)</span>
              </div>
              <div className="flex justify-between">
                <span>সক্রিয় সমিতি কেন্দ্র:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">৬ টি কেন্দ্র</span>
              </div>
              <div className="flex justify-between">
                <span>সদস্য রিকভারি হার:</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400">৯৬.৫% (Standard)</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-900 to-teal-950 text-white rounded-2xl p-5 shadow-card space-y-2.5 border border-emerald-800/40">
            <div className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
              {ORGANIZATION_PROFILE.regGovt}
            </div>
            <h4 className="text-sm font-bold">{ORGANIZATION_PROFILE.nameBn}</h4>
            <p className="text-xs text-emerald-100/80 leading-relaxed">
              সদস্যগণের নিয়মিত সঞ্চয় ও ঋণের নির্ভুল হিসাব পরিচালনায় শতভাগ বিশ্বস্ত সমবায় সফটওয়্যার।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
