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
  const { language, metrics, vouchers, navigateTo, branch, t, formatMoney, formatNum, formatDt } = useErp();

  const voucherColumns: Column<Voucher>[] = [
    {
      key: 'id',
      header: t('dashboard.col_voucher_no'),
      render: (v) => <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs">{v.id}</span>,
    },
    {
      key: 'date',
      header: t('dashboard.col_date'),
      align: 'center',
      render: (v) => <span className="text-slate-500 font-mono text-xs">{formatDt(v.date)}</span>,
    },
    {
      key: 'category',
      header: t('dashboard.col_head_desc'),
      render: (v) => (
        <div>
          <span className="font-semibold text-slate-800 dark:text-slate-200 block text-xs">{v.category}</span>
          <span className="text-[10px] text-slate-500">{v.customer || (language === 'bn' ? 'সাধারণ খাত' : 'General Ledger')}</span>
        </div>
      ),
    },
    {
      key: 'type',
      header: t('dashboard.col_type'),
      align: 'center',
      render: (v) => (
        <div className="flex justify-center">
          <Badge variant={v.type === 'INCOME' ? 'success' : 'danger'} dot>
            {v.type === 'INCOME' ? t('dashboard.type_credit') : t('dashboard.type_debit')}
          </Badge>
        </div>
      ),
    },
    {
      key: 'amount',
      header: t('dashboard.col_amount'),
      align: 'right',
      render: (v) => (
        <span
          className={`font-financial font-bold text-xs sm:text-[13px] ${
            v.type === 'INCOME' ? 'text-emerald-800 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {v.type === 'INCOME' ? '+' : '-'} {formatMoney(v.amount)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* 1. Primary Treasury & Cash Position Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: Cash in Hand & Bank */}
        <div
          onClick={() => navigateTo('/credits/common_collection')}
          className="bg-white dark:bg-[#0b1324] p-5 sm:p-6 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="font-bold uppercase tracking-wider text-xs sm:text-[13px]">{t('dashboard.cash_in_hand')}</span>
            <Wallet className="w-5.5 h-5.5 text-emerald-700 dark:text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-financial font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            {formatMoney(metrics.cashInHand)}
          </div>
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-2 flex items-center justify-between">
            <span>{t('dashboard.cash_in_hand_sub')}</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">{t('dashboard.reserve_active')}</span>
          </div>
        </div>

        {/* Card 2: Loan Outstanding Portfolio */}
        <div
          onClick={() => navigateTo('/accounts/loan_ac_list')}
          className="bg-white dark:bg-[#0b1324] p-5 sm:p-6 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="font-bold uppercase tracking-wider text-xs sm:text-[13px]">{t('dashboard.loan_outstanding')}</span>
            <TrendingUp className="w-5.5 h-5.5 text-rose-600 dark:text-rose-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-financial font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            {formatMoney(metrics.loanBalance)}
          </div>
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-2 flex items-center justify-between">
            <span>{t('dashboard.loan_outstanding_sub')}: {formatNum(metrics.activeCustomers)} {language === 'bn' ? 'টি হিসাব' : 'Accounts'}</span>
            <span className="text-rose-600 dark:text-rose-400 font-bold">{t('dashboard.current_portfolio')}</span>
          </div>
        </div>

        {/* Card 3: General Savings Deposit */}
        <div
          onClick={() => navigateTo('/accounts/general_savings_list')}
          className="bg-white dark:bg-[#0b1324] p-5 sm:p-6 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="font-bold uppercase tracking-wider text-xs sm:text-[13px]">{t('dashboard.general_savings')}</span>
            <PiggyBank className="w-5.5 h-5.5 text-emerald-700 dark:text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-financial font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            {formatMoney(metrics.generalSavings)}
          </div>
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-2 flex items-center justify-between">
            <span>{t('dashboard.general_savings_sub')}</span>
            <span className="text-slate-600 dark:text-slate-300 font-semibold">{formatNum(metrics.activeCustomers)} {language === 'bn' ? 'জন সদস্য' : 'Members'}</span>
          </div>
        </div>

        {/* Card 4: Special Savings Reserve */}
        <div
          onClick={() => navigateTo('/accounts/special_savings_list')}
          className="bg-white dark:bg-[#0b1324] p-5 sm:p-6 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="font-bold uppercase tracking-wider text-xs sm:text-[13px]">{t('dashboard.special_savings')}</span>
            <Banknote className="w-5.5 h-5.5 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-financial font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            {formatMoney(metrics.specialSavings)}
          </div>
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-2 flex items-center justify-between">
            <span>{t('dashboard.special_savings_sub')}</span>
            <span className="text-slate-600 dark:text-slate-300 font-semibold">{t('dashboard.voluntary_savings')}</span>
          </div>
        </div>
      </div>

      {/* 2. Secondary Financial Portfolios (DPS, FDR, Share, Profit) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* DPS Scheme */}
        <div
          onClick={() => navigateTo('/accounts/dps_ac_list')}
          className="bg-white dark:bg-[#0b1324] p-4.5 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition cursor-pointer"
        >
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">{t('dashboard.dps_fund')}</div>
          <div className="text-xl sm:text-2xl font-financial font-semibold text-slate-900 dark:text-slate-100 mt-1.5">
            {formatMoney(metrics.dpsBalance)}
          </div>
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">{t('dashboard.dps_fund_sub')}: {formatMoney(metrics.distributedDpsProfit)}</div>
        </div>

        {/* FDR Scheme */}
        <div
          onClick={() => navigateTo('/accounts/fdr_ac_list')}
          className="bg-white dark:bg-[#0b1324] p-4.5 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition cursor-pointer"
        >
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">{t('dashboard.fdr_fund')}</div>
          <div className="text-xl sm:text-2xl font-financial font-semibold text-slate-900 dark:text-slate-100 mt-1.5">
            {formatMoney(metrics.fdrDeposited)}
          </div>
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">{t('dashboard.fdr_fund_sub')}: {formatMoney(metrics.distributedFdrProfit)}</div>
        </div>

        {/* Share Capital */}
        <div
          onClick={() => navigateTo('/accounts/share_ac_list')}
          className="bg-white dark:bg-[#0b1324] p-4.5 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition cursor-pointer"
        >
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">{t('dashboard.share_capital')}</div>
          <div className="text-xl sm:text-2xl font-financial font-semibold text-slate-900 dark:text-slate-100 mt-1.5">
            {formatMoney(metrics.shareBalance)}
          </div>
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">{t('dashboard.share_capital_sub')}</div>
        </div>

        {/* Profit On Loan */}
        <div
          onClick={() => navigateTo('/voucher/general_income')}
          className="bg-white dark:bg-[#0b1324] p-4.5 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition cursor-pointer"
        >
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">{t('dashboard.earned_profit')}</div>
          <div className="text-xl sm:text-2xl font-financial font-semibold text-amber-800 dark:text-amber-400 mt-1.5">
            {formatMoney(metrics.profitOnLoan)}
          </div>
          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">{t('dashboard.earned_profit_sub')}</div>
        </div>
      </div>

      {/* 3. Operational Quick Actions Bar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-1 h-3.5 bg-emerald-700 dark:bg-emerald-500 rounded-sm inline-block" />
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-[13px] uppercase tracking-wider">
              {t('dashboard.common_ops_title')}
            </h3>
          </div>
          <span className="text-[11.5px] text-slate-500 dark:text-slate-400 font-medium">
            {language === 'bn' ? 'দৈনন্দিন কাউন্টার ও ফিল্ড সার্ভিস কার্যক্রম' : 'Counter & Daily Field Operations'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {/* Action 1: Common Slip */}
          <button
            type="button"
            onClick={() => navigateTo('/credits/common_collection')}
            className="group px-3.5 py-2.5 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-xs sm:text-[13px] flex items-center justify-center gap-2.5 shadow-sm transition-colors cursor-pointer w-full text-center"
          >
            <Banknote className="w-4 h-4 shrink-0" />
            <span className="truncate">{t('dashboard.btn_common_slip')}</span>
          </button>

          {/* Action 2: Installment Slip */}
          <button
            type="button"
            onClick={() => navigateTo('/credits/installment_collection')}
            className="group px-3.5 py-2.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium text-xs sm:text-[13px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer w-full text-center shadow-xs"
          >
            <Receipt className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span className="truncate">{t('dashboard.btn_installment_slip')}</span>
          </button>

          {/* Action 3: New Member */}
          <button
            type="button"
            onClick={() => navigateTo('/accounts/add_member')}
            className="group px-3.5 py-2.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium text-xs sm:text-[13px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer w-full text-center shadow-xs"
          >
            <UserPlus className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
            <span className="truncate">{t('dashboard.btn_new_member')}</span>
          </button>

          {/* Action 4: Loan Disburse */}
          <button
            type="button"
            onClick={() => navigateTo('/accounts/add_loan_ac')}
            className="group px-3.5 py-2.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium text-xs sm:text-[13px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer w-full text-center shadow-xs"
          >
            <PlusCircle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span className="truncate">{t('dashboard.btn_loan_disburse')}</span>
          </button>

          {/* Action 5: Collection Report */}
          <button
            type="button"
            onClick={() => navigateTo('/reports/collection_report')}
            className="group px-3.5 py-2.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium text-xs sm:text-[13px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer w-full text-center shadow-xs"
          >
            <FileText className="w-4 h-4 text-slate-600 dark:text-slate-400 shrink-0" />
            <span className="truncate">{t('dashboard.btn_collection_report')}</span>
          </button>
        </div>
      </div>

      {/* 4. Two-Column Banking Layout: Audit Trail (Left) + Branch Demographics (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* Left: Recent Vouchers & Transaction Audit Trail (8 cols) */}
        <div className="lg:col-span-8">
          <DataGrid
            title={t('dashboard.audit_trail_title')}
            data={vouchers.slice(0, 5)}
            columns={voucherColumns}
            actionButton={
              <button
                type="button"
                onClick={() => navigateTo('/reports/voucher_report')}
                className="text-xs font-semibold text-emerald-800 dark:text-emerald-400 hover:underline cursor-pointer flex items-center gap-1 shrink-0 ml-1"
              >
                <span>{t('dashboard.view_all_vouchers')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            }
          />
        </div>

        {/* Right: Membership Breakdown & Operational Context (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Member Frequency Breakdown */}
          <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <span className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">{t('dashboard.demographics_title')}</span>
              <span className="font-mono font-bold text-slate-600 dark:text-slate-400 text-xs sm:text-[13px]">
                {t('dashboard.total_members_label')}: {formatNum(metrics.totalCustomers)} {language === 'bn' ? 'জন' : 'Members'}
              </span>
            </div>

            <div className="space-y-2.5 text-xs sm:text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">{t('dashboard.active_members')}</span>
                <span className="font-mono font-bold text-emerald-800 dark:text-emerald-400">
                  {formatNum(metrics.activeCustomers)} {language === 'bn' ? 'জন (৯৮.৮%)' : 'Members (98.8%)'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">{t('dashboard.daily_clients')}</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                  {formatNum(metrics.dailyCustomers)} {language === 'bn' ? 'জন' : 'Members'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">{t('dashboard.weekly_clients')}</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                  {formatNum(metrics.weeklyCustomers)} {language === 'bn' ? 'জন' : 'Members'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">{t('dashboard.monthly_clients')}</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                  {formatNum(metrics.monthlyCustomers)} {language === 'bn' ? 'জন' : 'Members'}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-2 text-rose-600 dark:text-rose-400">
                <span>{t('dashboard.inactive_clients')}</span>
                <span className="font-mono font-bold">
                  {formatNum(metrics.inactiveCustomers)} {language === 'bn' ? 'জন' : 'Members'}
                </span>
              </div>
            </div>
          </div>

          {/* Operational Context Card */}
          <div className="bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800 p-5 space-y-2.5">
            <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
              <Building2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>{t('dashboard.branch_control_title')}</span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">
              {t('dashboard.branch_control_desc')}
            </p>
            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/60 dark:border-slate-800">
              <span>{t('dashboard.session_badge')}</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">{t('dashboard.server_synced')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
