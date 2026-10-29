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
  CheckCircle2,
  Filter,
  FileText,
  Printer,
  ShieldCheck,
} from 'lucide-react';

interface LoanListViewProps {
  route?: string;
}

export const LoanListView: React.FC<LoanListViewProps> = ({ route }) => {
  const { language, loans, navigateTo, openModal } = useErp();
  const [selectedSomity, setSelectedSomity] = useState<string>('ALL');

  const filteredLoans =
    selectedSomity === 'ALL'
      ? loans
      : loans.filter((l) => l.somity === selectedSomity);

  const handleOpenSchedule = (loan: LoanAccount) => {
    openModal(
      `ঋণ পরিশোধ বিবরণী ও শিডিউল — ${loan.id}`,
      <div className="space-y-4 text-xs">
        <div className="bg-slate-900 text-white rounded-xl p-4">
          <div className="text-[10px] text-emerald-400 uppercase font-semibold">
            {ORGANIZATION_PROFILE.nameBn}
          </div>
          <h3 className="text-base font-bold text-white mt-0.5">
            {loan.customerName} (হিসাব নং: {loan.accountNo})
          </h3>
          <p className="text-[11px] text-slate-300">
            কেন্দ্র: {loan.somity} • ঋণ স্কিম: {loan.scheme}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
          <div>
            <span className="text-slate-500 block text-[10px]">আসল ঋণ:</span>
            <span className="font-bold text-slate-900 text-xs">{formatBDT(loan.principal)}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">মুনাফা ({loan.profitPercent}%):</span>
            <span className="font-bold text-amber-700 text-xs">{formatBDT(loan.profit)}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">মোট ঋণ:</span>
            <span className="font-bold text-slate-900 text-xs">{formatBDT(loan.totalLoan)}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">অবশিষ্ট বকেয়া:</span>
            <span className="font-bold text-rose-700 text-xs">{formatBDT(loan.due)}</span>
          </div>
        </div>

        <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-900 mb-1">
            <span>পরিশোধের অগ্রগতি (Paid Progress)</span>
            <span>{Math.round((loan.totalPaid / loan.totalLoan) * 100)}%</span>
          </div>
          <div className="w-full bg-emerald-200 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-2.5 rounded-full"
              style={{ width: `${Math.min(100, (loan.totalPaid / loan.totalLoan) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-600 mt-1.5">
            <span>পরিশোধিত আসল: {formatBDT(loan.paidPrincipal)}</span>
            <span>পরিশোধিত মুনাফা: {formatBDT(loan.paidProfit)}</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2">
          <span className="text-[11px] text-slate-500 font-mono">
            প্রতি কিস্তি: {formatBDT(loan.installmentAmount)} × {loan.installmentCount} টি
          </span>
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট শিডিউল</span>
          </button>
        </div>
      </div>
    );
  };

  const columns: Column<LoanAccount>[] = [
    {
      key: 'id',
      header: 'ঋণ আইডি / হিসাব নং',
      render: (l) => (
        <div>
          <div className="font-mono font-bold text-slate-900 text-xs">{l.id}</div>
          <div className="text-[11px] text-emerald-700 font-mono font-semibold">{l.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'সদস্য ও কেন্দ্র',
      render: (l) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{l.customerName}</div>
          <div className="text-[11px] text-slate-500">{l.somity}</div>
        </div>
      ),
    },
    {
      key: 'principal',
      header: 'আসল টাকা',
      render: (l) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{formatBDT(l.principal)}</div>
          <div className="text-[10px] text-slate-500">মুনাফা: ৳{l.profit} ({l.profitPercent}%)</div>
        </div>
      ),
    },
    {
      key: 'installmentAmount',
      header: 'কিস্তি ও মেয়াদ',
      render: (l) => (
        <div>
          <div className="font-bold text-sky-700 text-xs">{formatBDT(l.installmentAmount)}</div>
          <div className="text-[10px] text-slate-500">{l.scheme} ({l.installmentCount}টি)</div>
        </div>
      ),
    },
    {
      key: 'due',
      header: 'অবশিষ্ট বকেয়া (Due)',
      render: (l) => (
        <div>
          <div className="font-bold text-rose-700 text-xs">{formatBDT(l.due)}</div>
          <div className="text-[10px] text-emerald-600 font-medium">জমা: ৳{l.totalPaid}</div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'অবস্থা',
      render: (l) => (
        <Badge variant={l.status === 'Active' ? 'success' : l.status === 'Closed' ? 'neutral' : 'danger'}>
          {l.status}
        </Badge>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      render: (l) => (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => handleOpenSchedule(l)}
            className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1"
            title="কিস্তির শিডিউল দেখুন"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>শিডিউল</span>
          </button>

          {l.status === 'Active' && (
            <button
              onClick={() => navigateTo('/credits/installment_collection')}
              className="px-2 py-1 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold flex items-center gap-1"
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

  return (
    <div className="space-y-6">
      {/* Title & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {language === 'bn' ? 'ঋণ হিসাব ও কিস্তি স্থিতি রেজিস্টার' : 'Loan Accounts Ledger'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            মোট সক্রিয় ঋণ: {loans.filter((l) => l.status === 'Active').length} টি • মোট বকেয়া স্থিতি:{' '}
            {formatBDT(loans.reduce((acc, curr) => acc + curr.due, 0))}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={selectedSomity}
              onChange={(e) => setSelectedSomity(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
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
            className="gap-1.5 bg-emerald-700 hover:bg-emerald-800 shadow-xs"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'নতুন ঋণ বিতরণ' : 'Disburse Loan'}</span>
          </Button>
        </div>
      </div>

      <DataGrid
        title={`অনুমোদিত ঋণ অ্যাকাউন্ট তালিকা (${filteredLoans.length} টি)`}
        data={filteredLoans}
        columns={columns}
        searchPlaceholder="ঋণ আইডি, হিসাব নং বা সদস্যের নাম দিয়ে খুঁজুন..."
      />
    </div>
  );
};

