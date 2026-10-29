'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { LoanAccount } from '@/types';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT } from '@/lib/utils';
import {
  TrendingUp,
  PlusCircle,
  CalendarCheck,
  Filter,
  FileText,
  Printer,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

interface LoanListViewProps {
  route?: string;
}

export const LoanListView: React.FC<LoanListViewProps> = ({ route }) => {
  const { language, loans, members, setGatekeeperAccount, navigateTo, openModal } = useErp();
  const [selectedSomity, setSelectedSomity] = useState<string>('ALL');

  const filteredLoans =
    selectedSomity === 'ALL'
      ? loans
      : loans.filter((l) => l.somity === selectedSomity);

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
      <div className="space-y-4 text-xs">
        <div className="bg-slate-900 dark:bg-slate-950 text-white rounded-xl p-4 border border-slate-800">
          <div className="text-[10px] text-emerald-400 uppercase font-semibold">
            {ORGANIZATION_PROFILE.nameBn}
          </div>
          <h3 className="text-base font-bold text-white mt-0.5">
            {loan.customerName} (হিসাব নং: {loan.accountNo})
          </h3>
          <p className="text-[11px] text-slate-300">
            কেন্দ্র: {loan.somity} • ঋণ স্কিম: {loan.scheme} • খাত: {loan.category}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">আসল ঋণ (P):</span>
            <span className="font-bold text-slate-900 dark:text-white text-xs">{formatBDT(loan.principal)}</span>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">মুনাফা ({loan.profitPercent}%):</span>
            <span className="font-bold text-amber-700 dark:text-amber-400 text-xs">{formatBDT(loan.profit)}</span>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">মোট ঋণ (P+I):</span>
            <span className="font-bold text-slate-900 dark:text-white text-xs">{formatBDT(loan.totalLoan)}</span>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">অবশিষ্ট বকেয়া:</span>
            <span className="font-bold text-rose-700 dark:text-rose-400 text-xs">{formatBDT(loan.due)}</span>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="text-slate-700 dark:text-slate-300 font-semibold mb-1">স্বয়ংক্রিয় কিস্তি বিভাজন সূত্র:</div>
          <p className="font-mono text-slate-600 dark:text-slate-400 text-[11px]">
            প্রতি কিস্তি {formatBDT(loan.installmentAmount)} বিভক্ত হয়: <strong>৳{pPerInst} আসল</strong> + <strong>৳{iPerInst} লাভ</strong> হিসাবে। (মোট {loan.installmentCount}টি কিস্তি)।
          </p>
        </div>

        <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-xl p-3 border border-emerald-200 dark:border-emerald-900/60">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-900 dark:text-emerald-200 mb-1">
            <span>পরিশোধের অগ্রগতি (Paid Progress)</span>
            <span>{Math.round((loan.totalPaid / loan.totalLoan) * 100)}%</span>
          </div>
          <div className="w-full bg-emerald-200 dark:bg-emerald-900/60 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-2.5 rounded-full"
              style={{ width: `${Math.min(100, (loan.totalPaid / loan.totalLoan) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-600 dark:text-slate-400 mt-1.5">
            <span>পরিশোধিত আসল: {formatBDT(loan.paidPrincipal)}</span>
            <span>পরিশোধিত মুনাফা: {formatBDT(loan.paidProfit)}</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
            প্রতি কিস্তি: {formatBDT(loan.installmentAmount)} × {loan.installmentCount} টি
          </span>
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট শিডিউল</span>
          </button>
        </div>
      </div>
    );
  };

  const handleStartCollection = (loan: LoanAccount) => {
    setGatekeeperAccount(loan.accountNo);
    navigateTo('/credits/installment_collection');
  };

  const columns: Column<LoanAccount>[] = [
    {
      key: 'id',
      header: 'ঋণ আইডি / হিসাব নং',
      render: (l) => (
        <div>
          <div className="font-mono font-bold text-slate-900 dark:text-white text-xs">{l.id}</div>
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-mono font-semibold">{l.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'সদস্য ও কেন্দ্র',
      render: (l) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{l.customerName}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">{l.somity}</div>
        </div>
      ),
    },
    {
      key: 'scheme',
      header: 'স্কিম ও খাত',
      render: (l) => (
        <div>
          <div className="font-semibold text-slate-800 dark:text-slate-200 text-xs">{l.scheme}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">{l.category}</div>
        </div>
      ),
    },
    {
      key: 'installmentAmount',
      header: 'কিস্তি ও সংখ্যা',
      align: 'right',
      render: (l) => (
        <div className="text-right">
          <div className="font-bold font-mono text-slate-800 dark:text-slate-200 text-xs">{formatBDT(l.installmentAmount)}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">(@ {l.installmentCount}টি)</div>
        </div>
      ),
    },
    {
      key: 'principal',
      header: 'আসল টাকা (P)',
      align: 'right',
      render: (l) => <span className="font-bold font-mono text-slate-900 dark:text-white text-xs">{formatBDT(l.principal)}</span>,
    },
    {
      key: 'profit',
      header: 'মুনাফা (I)',
      align: 'right',
      render: (l) => (
        <span className="font-semibold font-mono text-slate-700 dark:text-slate-300 text-xs">
          {formatBDT(l.profit)} ({l.profitPercent}%)
        </span>
      ),
    },
    {
      key: 'totalLoan',
      header: 'মোট ঋণ (P+I)',
      align: 'right',
      render: (l) => <span className="font-bold font-mono text-slate-900 dark:text-white text-xs">{formatBDT(l.totalLoan)}</span>,
    },
    {
      key: 'totalPaid',
      header: 'পরিশোধিত',
      align: 'right',
      render: (l) => (
        <div className="text-right">
          <div className="font-bold font-mono text-emerald-700 dark:text-emerald-400 text-xs">{formatBDT(l.totalPaid)}</div>
          <div className="text-[9px] text-slate-400 dark:text-slate-500 font-mono">
            আসল: ৳{l.paidPrincipal} | লাভ: ৳{l.paidProfit}
          </div>
        </div>
      ),
    },
    {
      key: 'due',
      header: 'অবশিষ্ট বকেয়া (Due)',
      align: 'right',
      render: (l) => <span className="font-bold font-mono text-rose-600 dark:text-rose-400 text-xs">{formatBDT(l.due)}</span>,
    },
    {
      key: 'status',
      header: 'অবস্থা',
      align: 'center',
      render: (l) => (
        <div className="flex justify-center">
          <Badge variant={l.status === 'Active' ? 'success' : l.status === 'Paid' ? 'neutral' : 'danger'}>
            {l.status}
          </Badge>
        </div>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      align: 'center',
      render: (l) => (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => handleOpenSchedule(l)}
            className="px-2 py-1 rounded-md bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900 text-sky-800 dark:text-sky-300 text-xs font-semibold flex items-center gap-1 transition border border-sky-200 dark:border-sky-800/60 cursor-pointer"
            title="কিস্তির শিডিউল দেখুন"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>শিডিউল</span>
          </button>

          {l.status === 'Active' && (
            <button
              onClick={() => handleStartCollection(l)}
              className="px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-1 transition border border-emerald-200 dark:border-emerald-800/60 cursor-pointer"
              title="কিস্তি জমা গ্রহণ করুন"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>আদায়</span>
            </button>
          )}
        </div>
      ),
    },
  ];

  // Table summary tfoot matching prototype
  const tableFooter = (
    <tr className="bg-slate-100 dark:bg-slate-800 border-t-2 border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-white text-xs">
      <td colSpan={4} className="px-4 py-3 text-right uppercase tracking-wider text-slate-600 dark:text-slate-400">
        মোট পোর্টফোলিও যোগফল (Portfolio Aggregate Totals):
      </td>
      <td className="px-4 py-3 font-mono">{formatBDT(sumP)}</td>
      <td className="px-4 py-3 text-amber-700 dark:text-amber-400 font-mono">{formatBDT(sumI)}</td>
      <td className="px-4 py-3 text-slate-900 dark:text-white font-mono">{formatBDT(sumT)}</td>
      <td className="px-4 py-3 text-emerald-700 dark:text-emerald-400 font-mono">{formatBDT(sumPaid)}</td>
      <td className="px-4 py-3 text-rose-700 dark:text-rose-400 font-mono">{formatBDT(sumDue)}</td>
      <td colSpan={2}></td>
    </tr>
  );

  return (
    <div className="space-y-6">
      {/* Title & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {language === 'bn' ? 'সক্রিয় ঋণ পোর্টফোলিও রেজিস্টার' : 'Active Loan Portfolio Register'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            মোট সক্রিয় ঋণ: {loans.filter((l) => l.status === 'Active').length} টি • মোট বকেয়া স্থিতি:{' '}
            {formatBDT(sumDue)}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <select
              value={selectedSomity}
              onChange={(e) => setSelectedSomity(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="ALL">সকল কেন্দ্র (All Centers)</option>
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <Button
            size="sm"
            onClick={() => navigateTo('/accounts/add_loan_ac')}
            className="gap-1.5 bg-emerald-700 hover:bg-emerald-800 shadow-xs text-white"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'নতুন ঋণ বিতরণ' : '+ Add New Loan Account'}</span>
          </Button>
        </div>
      </div>

      {/* Aggregate KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট আসল ঋণ (Principal)</span>
          <span className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5 block">{formatBDT(sumP)}</span>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট অর্জিত মুনাফা (Profit)</span>
          <span className="text-base font-extrabold text-amber-700 dark:text-amber-400 mt-0.5 block">{formatBDT(sumI)}</span>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট ঋণ স্থিতি (Total Loan)</span>
          <span className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5 block">{formatBDT(sumT)}</span>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট আদায়কৃত (Recovered)</span>
          <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5 block">{formatBDT(sumPaid)}</span>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs col-span-2 sm:col-span-1">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট বকেয়া (Due Balance)</span>
          <span className="text-base font-extrabold text-rose-700 dark:text-rose-400 mt-0.5 block">{formatBDT(sumDue)}</span>
        </div>
      </div>

      <DataGrid
        title={`অনুমোদিত ঋণ অ্যাকাউন্ট তালিকা (${filteredLoans.length} টি)`}
        data={filteredLoans}
        columns={columns}
        footer={tableFooter}
        searchPlaceholder="ঋণ আইডি, হিসাব নং বা সদস্যের নাম দিয়ে খুঁজুন..."
      />
    </div>
  );
};
