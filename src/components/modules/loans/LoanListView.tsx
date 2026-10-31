'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { LoanAccount } from '@/types';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import {
  TrendingUp,
  PlusCircle,
  CalendarCheck,
  Filter,
  FileText,
  Printer,
  ShieldCheck,
  ArrowRight,
  Search,
} from 'lucide-react';

interface LoanListViewProps {
  route?: string;
}

export const LoanListView: React.FC<LoanListViewProps> = ({ route }) => {
  const { language, loans, members, setGatekeeperAccount, navigateTo, openModal, t, formatMoney, formatNum } = useErp();
  const [selectedSomity, setSelectedSomity] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredLoans = loans.filter((l) => {
    const matchSomity = selectedSomity === 'ALL' || l.somity === selectedSomity;
    const q = searchTerm.toLowerCase().trim();
    const matchSearch =
      !q ||
      l.id.toLowerCase().includes(q) ||
      l.accountNo.toLowerCase().includes(q) ||
      l.customerName.toLowerCase().includes(q);
    return matchSomity && matchSearch;
  });

  // Portfolio aggregates
  const sumP = filteredLoans.reduce((acc, l) => acc + l.principal, 0);
  const sumI = filteredLoans.reduce((acc, l) => acc + l.profit, 0);
  const sumT = filteredLoans.reduce((acc, l) => acc + l.totalLoan, 0);
  const sumPaid = filteredLoans.reduce((acc, l) => acc + l.totalPaid, 0);
  const sumDue = filteredLoans.reduce((acc, l) => acc + l.due, 0);

  const handleOpenSchedule = (loan: LoanAccount) => {
    const P = loan.principal;
    const I = loan.profit;
    const N = Math.max(1, loan.installmentCount);
    const pPerInst = (P / N).toFixed(1);
    const iPerInst = (I / N).toFixed(1);

    openModal(
      `ঋণ পরিশোধ বিবরণী ও কিস্তি শিডিউল — ${loan.id}`,
      <div className="space-y-4 text-xs font-sans">
        <div className="bg-slate-900 text-white rounded-lg p-3.5 border border-slate-800">
          <div className="text-[10px] text-emerald-400 uppercase font-semibold">
            {ORGANIZATION_PROFILE.nameBn}
          </div>
          <h3 className="text-sm font-bold text-white mt-0.5">
            {loan.customerName} (হিসাব নং: {loan.accountNo})
          </h3>
          <p className="text-[11px] text-slate-300">
            কেন্দ্র: {loan.somity} • ঋণ স্কিম: {loan.scheme} • খাত: {loan.category}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
          <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] text-slate-500 block">আসল ঋণ</span>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{formatBDT(loan.principal)}</span>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] text-slate-500 block">মুনাফা ({loan.profitPercent}%)</span>
            <span className="font-mono font-bold text-amber-800 dark:text-amber-400">{formatBDT(loan.profit)}</span>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] text-slate-500 block">পরিশোধিত</span>
            <span className="font-mono font-bold text-emerald-800 dark:text-emerald-400">{formatBDT(loan.totalPaid)}</span>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] text-slate-500 block">বকেয়া স্থিতি</span>
            <span className="font-mono font-bold text-rose-700 dark:text-rose-400">{formatBDT(loan.due)}</span>
          </div>
        </div>

        <div className="border border-slate-200 dark:border-slate-800 rounded overflow-hidden">
          <div className="bg-slate-100 dark:bg-slate-800 px-3 py-2 font-bold text-xs flex justify-between">
            <span>কিস্তি শিডিউল বিশ্লেষণ ({loan.installmentCount} টি কিস্তি)</span>
            <span className="font-mono text-emerald-800 dark:text-emerald-400">প্রতি কিস্তি: {formatBDT(loan.installmentAmount)}</span>
          </div>
          <div className="p-3 text-xs space-y-1.5 bg-white dark:bg-slate-900 font-mono">
            <div className="flex justify-between">
              <span>মূল ঋণ অনুপাত (Principal Split):</span>
              <span>৳ {pPerInst}</span>
            </div>
            <div className="flex justify-between">
              <span>মুনাফা অনুপাত (Profit Split):</span>
              <span>৳ {iPerInst}</span>
            </div>
            <div className="flex justify-between border-t border-slate-100 dark:border-slate-800 pt-1 font-bold text-slate-900 dark:text-white">
              <span>মোট কিস্তি পরিমাণ:</span>
              <span>৳ {loan.installmentAmount}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const columns: Column<LoanAccount>[] = [
    {
      key: 'id',
      header: t('loans.col_loan_id'),
      render: (l) => (
        <span className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-[13px]">
          {l.id}
        </span>
      ),
    },
    {
      key: 'actions' as any,
      header: t('common.actions'),
      align: 'center',
      render: (l) => (
        <div className="flex items-center justify-center gap-1.5">
          <button
            onClick={() => handleOpenSchedule(l)}
            className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-emerald-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            title={t('loans.action_schedule')}
          >
            <CalendarCheck className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setGatekeeperAccount(l.accountNo);
              navigateTo('/credits/installment_collection');
            }}
            className="p-1.5 rounded-lg text-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition cursor-pointer"
            title={t('loans.action_repay')}
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: t('loans.col_member_name'),
      render: (l) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-[13.5px] block">{l.customerName}</span>
          <span className="text-[11px] text-slate-400 font-mono">
            {language === 'bn' ? 'হিসাব:' : 'A/C:'} {l.accountNo}
          </span>
        </div>
      ),
    },
    {
      key: 'somity',
      header: t('loans.col_somity'),
      render: (l) => (
        <div>
          <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-[13px] block">{l.somity}</span>
          <span className="text-[11px] text-slate-400">{l.scheme}</span>
        </div>
      ),
    },
    {
      key: 'installmentAmount',
      header: t('loans.col_installment_amt'),
      align: 'right',
      render: (l) => (
        <span className="font-financial font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">
          {formatMoney(l.installmentAmount)}
        </span>
      ),
    },
    {
      key: 'principal',
      header: t('loans.col_principal'),
      align: 'right',
      render: (l) => (
        <span className="font-financial text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
          {formatMoney(l.principal)}
        </span>
      ),
    },
    {
      key: 'profit',
      header: t('loans.col_profit'),
      align: 'right',
      render: (l) => (
        <span className="font-financial text-amber-800 dark:text-amber-400 text-xs sm:text-sm">
          {formatMoney(l.profit)}
        </span>
      ),
    },
    {
      key: 'totalPaid',
      header: t('loans.col_recovered'),
      align: 'right',
      render: (l) => (
        <span className="font-financial font-bold text-emerald-800 dark:text-emerald-400 text-xs sm:text-sm">
          {formatMoney(l.totalPaid)}
        </span>
      ),
    },
    {
      key: 'due',
      header: t('loans.col_due'),
      align: 'right',
      render: (l) => (
        <span className="font-financial font-semibold text-rose-700 dark:text-rose-400 text-xs sm:text-sm">
          {formatMoney(l.due)}
        </span>
      ),
    },
    {
      key: 'status',
      header: t('loans.col_status'),
      align: 'center',
      render: (l) => (
        <Badge variant={l.status === 'Active' ? 'success' : 'neutral'}>
          {l.status === 'Active'
            ? (language === 'bn' ? 'সক্রিয়' : 'Active')
            : (language === 'bn' ? 'স্থগিত' : 'Inactive')}
        </Badge>
      ),
    },
  ];

  const tableFooter = (
    <tr className="bg-slate-100 dark:bg-slate-800/80 border-t-2 border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-white text-xs sm:text-[13px]">
      <td colSpan={5} className="px-4 py-3.5 text-right uppercase tracking-wider text-slate-600 dark:text-slate-400">
        {t('loans.portfolio_total')}
      </td>
      <td className="px-4 py-3.5 text-right font-financial text-xs sm:text-sm">{formatMoney(sumP)}</td>
      <td className="px-4 py-3.5 text-right text-amber-800 dark:text-amber-400 font-financial text-xs sm:text-sm">{formatMoney(sumI)}</td>
      <td className="px-4 py-3.5 text-right text-emerald-800 dark:text-emerald-400 font-financial text-xs sm:text-sm">{formatMoney(sumPaid)}</td>
      <td className="px-4 py-3.5 text-right text-rose-700 dark:text-rose-400 font-financial font-semibold text-sm sm:text-base">{formatMoney(sumDue)}</td>
      <td></td>
    </tr>
  );

  return (
    <div className="space-y-4">
      {/* 5 Compact Financial Summary Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">{t('loans.kpi_principal')}</span>
          <span className="text-base sm:text-lg font-financial font-semibold text-slate-900 dark:text-white mt-1.5 block">{formatMoney(sumP)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">{t('loans.kpi_profit')}</span>
          <span className="text-base sm:text-lg font-financial font-semibold text-amber-800 dark:text-amber-400 mt-1.5 block">{formatMoney(sumI)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">{t('loans.kpi_total')}</span>
          <span className="text-base sm:text-lg font-financial font-semibold text-slate-900 dark:text-white mt-1.5 block">{formatMoney(sumT)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">{t('loans.kpi_recovered')}</span>
          <span className="text-base sm:text-lg font-financial font-semibold text-emerald-800 dark:text-emerald-400 mt-1.5 block">{formatMoney(sumPaid)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs col-span-2 sm:col-span-1">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">{t('loans.kpi_due')}</span>
          <span className="text-base sm:text-lg font-financial font-semibold text-rose-700 dark:text-rose-400 mt-1.5 block">{formatMoney(sumDue)}</span>
        </div>
      </div>

      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder={t('loans.search_placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-10 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 text-[13.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 shadow-2xs"
          />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <select
            value={selectedSomity}
            onChange={(e) => setSelectedSomity(e.target.value)}
            className="h-10 text-xs sm:text-[13px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 font-semibold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer max-w-[180px] truncate shadow-2xs"
          >
            <option value="ALL">{language === 'bn' ? 'সকল কেন্দ্র (All)' : 'All Centers (All)'}</option>
            {SOMITY_LIST.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <Button
            size="sm"
            onClick={() => navigateTo('/accounts/add_loan_ac')}
            className="gap-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold h-10 px-4 text-xs sm:text-[13px] shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ {t('loans.btn_disburse_loan')}</span>
          </Button>
        </div>
      </div>

      {/* Loan Accounts DataGrid */}
      <DataGrid
        data={filteredLoans}
        columns={columns}
        footer={tableFooter}
        hideHeader={true}
      />
    </div>
  );
};
