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
  const { language, loans, members, setGatekeeperAccount, navigateTo, openModal } = useErp();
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
      header: 'ঋণ আইডি',
      render: (l) => (
        <span className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs">
          {l.id}
        </span>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      align: 'center',
      render: (l) => (
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={() => handleOpenSchedule(l)}
            className="p-1 rounded text-slate-600 dark:text-slate-400 hover:text-emerald-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="কিস্তি শিডিউল"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setGatekeeperAccount(l.accountNo);
              navigateTo('/credits/installment_collection');
            }}
            className="p-1 rounded text-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition"
            title="কিস্তি আদায়"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম',
      render: (l) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-slate-100 text-xs block">{l.customerName}</span>
          <span className="text-[10px] text-slate-400 font-mono">হিসাব: {l.accountNo}</span>
        </div>
      ),
    },
    {
      key: 'somity',
      header: 'সমিতি / কেন্দ্র',
      render: (l) => (
        <div>
          <span className="font-medium text-slate-800 dark:text-slate-200 text-xs block">{l.somity}</span>
          <span className="text-[10px] text-slate-400">{l.scheme} স্কিম</span>
        </div>
      ),
    },
    {
      key: 'installmentAmount',
      header: 'কিস্তি পরিমাণ',
      align: 'right',
      render: (l) => (
        <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs">
          {formatBDT(l.installmentAmount)}
        </span>
      ),
    },
    {
      key: 'principal',
      header: 'আসল ঋণ',
      align: 'right',
      render: (l) => (
        <span className="font-mono text-slate-700 dark:text-slate-300 text-xs">
          {formatBDT(l.principal)}
        </span>
      ),
    },
    {
      key: 'profit',
      header: 'মুনাফা',
      align: 'right',
      render: (l) => (
        <span className="font-mono text-amber-800 dark:text-amber-400 text-xs">
          {formatBDT(l.profit)}
        </span>
      ),
    },
    {
      key: 'totalPaid',
      header: 'মোট আদায়কৃত',
      align: 'right',
      render: (l) => (
        <span className="font-mono font-bold text-emerald-800 dark:text-emerald-400 text-xs">
          {formatBDT(l.totalPaid)}
        </span>
      ),
    },
    {
      key: 'due',
      header: 'বকেয়া স্থিতি',
      align: 'right',
      render: (l) => (
        <span className="font-mono font-extrabold text-rose-700 dark:text-rose-400 text-xs">
          {formatBDT(l.due)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'অবস্থা',
      align: 'center',
      render: (l) => (
        <Badge variant={l.status === 'Active' ? 'success' : 'neutral'}>
          {l.status}
        </Badge>
      ),
    },
  ];

  const tableFooter = (
    <tr className="bg-slate-100 dark:bg-slate-800/80 border-t-2 border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-white text-xs">
      <td colSpan={5} className="px-3.5 py-2 text-right uppercase tracking-wider text-slate-600 dark:text-slate-400">
        মোট পোর্টফোলিও যোগফল:
      </td>
      <td className="px-3.5 py-2 text-right font-mono">{formatBDT(sumP)}</td>
      <td className="px-3.5 py-2 text-right text-amber-800 dark:text-amber-400 font-mono">{formatBDT(sumI)}</td>
      <td className="px-3.5 py-2 text-right text-emerald-800 dark:text-emerald-400 font-mono">{formatBDT(sumPaid)}</td>
      <td className="px-3.5 py-2 text-right text-rose-700 dark:text-rose-400 font-mono font-extrabold">{formatBDT(sumDue)}</td>
      <td></td>
    </tr>
  );

  return (
    <div className="space-y-3">
      {/* 5 Compact Financial Summary Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">আসল ঋণ (Principal)</span>
          <span className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5 block">{formatBDT(sumP)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">অর্জিত মুনাফা (Profit)</span>
          <span className="text-sm font-mono font-bold text-amber-800 dark:text-amber-400 mt-0.5 block">{formatBDT(sumI)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">মোট ঋণ স্থিতি</span>
          <span className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5 block">{formatBDT(sumT)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">আদায়কৃত (Recovered)</span>
          <span className="text-sm font-mono font-bold text-emerald-800 dark:text-emerald-400 mt-0.5 block">{formatBDT(sumPaid)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs col-span-2 sm:col-span-1">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">বকেয়া (Due Balance)</span>
          <span className="text-sm font-mono font-bold text-rose-700 dark:text-rose-400 mt-0.5 block">{formatBDT(sumDue)}</span>
        </div>
      </div>

      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 sm:p-3 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
          <input
            type="text"
            placeholder="ঋণ আইডি, হিসাব নং বা নাম দিয়ে খুঁজুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded pl-8 pr-3 py-1 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={selectedSomity}
            onChange={(e) => setSelectedSomity(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 font-medium text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer max-w-[170px] truncate"
          >
            <option value="ALL">সকল কেন্দ্র (All)</option>
            {SOMITY_LIST.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <Button
            size="sm"
            onClick={() => navigateTo('/accounts/add_loan_ac')}
            className="gap-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-3 py-1 text-xs shadow-xs"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ নতুন ঋণ বিতরণ</span>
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
