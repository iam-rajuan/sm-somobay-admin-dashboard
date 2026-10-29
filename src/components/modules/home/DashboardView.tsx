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
} from 'lucide-react';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { formatBDT, formatDate } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ORGANIZATION_PROFILE } from '@/data/constants';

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

  // Recent transactions column definitions
  interface RecentVoucher {
    id: string;
    date: string;
    category: string;
    customer?: string;
    amount: number;
    type: 'EXPENSE' | 'INCOME';
  }

  const columns: Column<RecentVoucher>[] = [
    {
      key: 'id',
      header: 'ভাউচার নং',
      render: (v) => <span className="font-mono font-bold text-slate-800">{v.id}</span>,
    },
    {
      key: 'category',
      header: 'খাত / ক্যাটাগরি',
      render: (v) => (
        <div>
          <div className="font-medium text-slate-900 text-xs">{v.category}</div>
          {v.customer && <div className="text-[11px] text-slate-500">{v.customer}</div>}
        </div>
      ),
    },
    {
      key: 'type',
      header: 'ধরন',
      render: (v) => (
        <Badge variant={v.type === 'INCOME' ? 'success' : 'danger'}>
          {v.type === 'INCOME' ? 'আয় (Credit)' : 'ব্যয় (Debit)'}
        </Badge>
      ),
    },
    {
      key: 'amount',
      header: 'পরিমাণ',
      render: (v) => (
        <span
          className={`font-bold ${
            v.type === 'INCOME' ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {formatBDT(v.amount)}
        </span>
      ),
    },
    {
      key: 'date',
      header: 'তারিখ',
      render: (v) => <span className="text-slate-500 text-xs font-mono">{formatDate(v.date)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white rounded-2xl p-5 sm:p-7 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-0.5 rounded-full text-xs font-medium mb-2.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>রেজিঃ {ORGANIZATION_PROFILE.regNumber} • প্রধান কার্যালয় (এলেঙ্গা, কালিহাতী)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            {ORGANIZATION_PROFILE.nameBn}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            {currentTitle.sub}
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => navigateTo('/accounts/add_member')}
            className="bg-white/10 text-white border-white/20 hover:bg-white/20 gap-1.5"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'নতুন সদস্য' : 'New Member'}</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => navigateTo('/accounts/add_loan_ac')}
            className="bg-white/10 text-white border-white/20 hover:bg-white/20 gap-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'ঋণ বিতরণ' : 'Disburse Loan'}</span>
          </Button>

          <Button
            size="sm"
            variant="primary"
            onClick={() => navigateTo('/credits/somity_wise_installment_collection')}
            className="gap-1.5 shadow-md bg-emerald-600 hover:bg-emerald-700"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'সাপ্তাহিক কিস্তি শীট' : 'Weekly Sheet'}</span>
          </Button>
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => navigateTo('/home/dashboard')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            mode === 'master'
              ? 'bg-emerald-700 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          {language === 'bn' ? 'মূল ড্যাশবোর্ড' : 'Master Overview'}
        </button>
        <button
          onClick={() => navigateTo('/home/today_dashboard')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            mode === 'today'
              ? 'bg-emerald-700 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          {language === 'bn' ? 'আজকের ড্যাশবোর্ড' : 'Today Dashboard'}
        </button>
        <button
          onClick={() => navigateTo('/home/monthly_dashboard')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            mode === 'monthly'
              ? 'bg-emerald-700 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          {language === 'bn' ? 'মাসিক ড্যাশবোর্ড' : 'Monthly Dashboard'}
        </button>
      </div>

      {/* 4 Core Financial KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:border-emerald-300 transition-all border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {language === 'bn' ? 'মোট সদস্য সংখ্যা' : 'Total Members'}
            </CardTitle>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{metrics.totalCustomers} জন</div>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium mt-1">
              <ArrowUpRight className="w-3 h-3" />
              <span>সক্রিয় সদস্য: {metrics.activeCustomers} জন</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-emerald-300 transition-all border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {language === 'bn' ? 'ঋণ স্থিতি (বকেয়া আসল)' : 'Loan Outstanding'}
            </CardTitle>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{formatBDT(metrics.loanBalance)}</div>
            <div className="text-[11px] text-slate-500 mt-1">
              প্রত্যাশিত মুনাফা: {formatBDT(metrics.profitOnLoan)}
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-emerald-300 transition-all border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {language === 'bn' ? 'সাধারণ সঞ্চয় ও ডিপিএস' : 'Savings & DPS'}
            </CardTitle>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <PiggyBank className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {formatBDT(metrics.generalSavings + metrics.dpsBalance)}
            </div>
            <div className="text-[11px] text-emerald-600 font-medium mt-1">
              সঞ্চয়: {formatBDT(metrics.generalSavings)} • ডিপিএস: {formatBDT(metrics.dpsBalance)}
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-emerald-300 transition-all border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {language === 'bn' ? 'সমিতির নগদ স্থিতি (ক্যাশ)' : 'Cash In Hand'}
            </CardTitle>
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <Banknote className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-700">{formatBDT(metrics.cashInHand)}</div>
            <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>এফডিআর জমা: {formatBDT(metrics.fdrDeposited)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Comprehensive Secondary Metrics Grid (12 Prototype Financial Fields) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Landmark className="w-4 h-4 text-emerald-600" />
          <span>{language === 'bn' ? 'সমিতির সমন্বিত খতিয়ান ও হিসাব ব্যালেন্স' : 'Financial Ledger Overview'}</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="text-[11px] text-slate-500">বিশেষ সঞ্চয় স্থিতি</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">{formatBDT(metrics.specialSavings)}</div>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="text-[11px] text-slate-500">সিসি ঋণ বিতরণ</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">{formatBDT(metrics.ccLoanAmount)}</div>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="text-[11px] text-slate-500">শেয়ার মূলধন জমা</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">{formatBDT(metrics.shareBalance)}</div>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="text-[11px] text-slate-500">এফডিআর মুনাফা প্রদান</div>
            <div className="text-sm font-bold text-slate-900 mt-0.5">{formatBDT(metrics.distributedFdrProfit)}</div>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="text-[11px] text-slate-500">মোট সাধারণ আয়</div>
            <div className="text-sm font-bold text-emerald-700 mt-0.5">{formatBDT(metrics.generalIncome)}</div>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="text-[11px] text-slate-500">মোট সাধারণ ব্যয়</div>
            <div className="text-sm font-bold text-rose-700 mt-0.5">{formatBDT(metrics.generalExpense)}</div>
          </div>
        </div>
      </div>

      {/* 2-Step Gatekeeper Member Lookup Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>২-ধাপ গেটকিপার সদস্য যাচাই (2-Step Gatekeeper Member Verification)</span>
          </h3>
          <span className="text-[11px] text-slate-500 hidden sm:inline">
            যেকোনো কিস্তি বা সঞ্চয় লেনদেনের পূর্বে ব্যালেন্স যাচাই করুন
          </span>
        </div>
        <GatekeeperLookup />
      </div>

      {/* Recent Activity Table */}
      <div>
        <DataGrid
          title="সাম্প্রতিক ভাউচার ও আর্থিক লেনদেন সমূহ (Recent Vouchers)"
          data={vouchers.slice(0, 5)}
          columns={columns}
          searchPlaceholder="ভাউচার বা বিবরণ দিয়ে খুঁজুন..."
          actionButton={
            <Button
              size="sm"
              variant="outline"
              onClick={() => navigateTo('/voucher/general_expense')}
              className="gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>সকল ভাউচার</span>
            </Button>
          }
        />
      </div>
    </div>
  );
};

