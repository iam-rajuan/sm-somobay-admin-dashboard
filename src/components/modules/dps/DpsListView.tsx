'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { DpsAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { normalizeNumericInput } from '@/lib/localization';
import { PlusCircle, Search } from 'lucide-react';

export const DpsListView: React.FC = () => {
  const { language, dpsList, navigateTo, closeDps, openModal, closeModal, formatMoney, formatNum, formatDt, t } = useErp();
  const [searchTerm, setSearchTerm] = useState('');
  const isBn = language === 'bn';

  const filtered = dpsList.filter((d) => {
    const q = searchTerm.toLowerCase().trim();
    return (
      !q ||
      d.id.toLowerCase().includes(q) ||
      d.accountNo.toLowerCase().includes(q) ||
      d.customerName.toLowerCase().includes(q)
    );
  });

  const totalDpsBalance = filtered.reduce((acc, curr) => acc + curr.balance, 0);
  const totalMaturityExpected = filtered.reduce((acc, curr) => acc + (curr.totalMaturity || 0), 0);
  const totalMonthlyTarget = filtered.reduce((acc, curr) => acc + (curr.perInstallment || 0), 0);

  const handleCloseModal = (dps: DpsAccount) => {
    openModal(
      isBn ? `ডিপিএস হিসাব সমাপ্তি ও নিষ্পত্তি — ${dps.id}` : `DPS Account Closure & Settlement — ${dps.id}`,
      <div className="space-y-4 text-xs sm:text-sm font-sans dark:text-slate-200">
        <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
          <div className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base">{dps.customerName} ({dps.accountNo})</div>
          <div className="text-slate-500 dark:text-slate-400 mt-1 text-xs sm:text-[13px]">
            {isBn ? 'স্কিম:' : 'Scheme:'} {dps.scheme} • {isBn ? 'কেন্দ্র:' : 'Center:'} {dps.somity}
          </div>
          <div className="text-emerald-800 dark:text-emerald-400 font-bold font-mono mt-1.5 text-base sm:text-lg">
            {isBn ? 'জমা ব্যালেন্স:' : 'Deposit Balance:'} {formatMoney(dps.balance)}
          </div>
        </div>

        <div>
          <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            {isBn ? 'মোট নিষ্পত্তি প্রদেয় টাকা (৳)' : 'Total Settlement Payout (৳)'}
          </label>
          <input
            type="text"
            inputMode="numeric"
            defaultValue={dps.balance}
            id="settleDpsInput"
            className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 font-mono text-xs sm:text-sm font-bold focus:outline-none focus:border-emerald-600 shadow-sm"
          />
        </div>

        <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal} className="h-10 px-5 font-bold rounded-lg text-xs sm:text-[13px]">
            {isBn ? 'বাতিল' : 'Cancel'}
          </Button>
          <Button
            size="sm"
            className="h-10 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs sm:text-[13px] shadow-md"
            onClick={() => {
              const el = document.getElementById('settleDpsInput') as HTMLInputElement;
              const val = parseFloat(normalizeNumericInput(el?.value || '')) || dps.balance;
              closeDps(dps.id, val);
              closeModal();
            }}
          >
            {isBn ? 'নিষ্পত্তি সম্পন্ন করুন' : 'Confirm Settlement'}
          </Button>
        </div>
      </div>
    );
  };

  const columns: Column<DpsAccount>[] = [
    {
      key: 'id',
      header: isBn ? 'ডিপিএস আইডি / হিসাব নং' : 'DPS ID / Account No.',
      render: (d) => (
        <div>
          <div className="font-mono font-bold text-slate-900 dark:text-white text-xs sm:text-[13px]">{d.id}</div>
          <div className="text-[11px] text-emerald-800 dark:text-emerald-400 font-mono font-bold">{d.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: isBn ? 'সদস্যের নাম ও কেন্দ্র' : 'Member & Center',
      render: (d) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-[13.5px]">{d.customerName}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">{d.somity}</div>
        </div>
      ),
    },
    {
      key: 'perInstallment',
      header: isBn ? 'মাসিক কিস্তি' : 'Monthly Installment',
      align: 'right',
      render: (d) => (
        <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm font-financial">
          {formatMoney(d.perInstallment)} ({formatNum(d.installmentCount)} {isBn ? 'মাস' : 'Months'})
        </span>
      ),
    },
    {
      key: 'deposited',
      header: isBn ? 'মোট জমা স্থিতি' : 'Total Balance',
      align: 'right',
      render: (d) => <span className="font-bold text-emerald-800 dark:text-emerald-400 text-xs sm:text-sm font-financial">{formatMoney(d.balance)}</span>,
    },
    {
      key: 'totalMaturity',
      header: isBn ? 'মেয়াদান্তে প্রদেয়' : 'Maturity Amount',
      align: 'right',
      render: (d) => (
        <div className="text-right">
          <div className="font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-financial">{formatMoney(d.totalMaturity)}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
            {isBn ? 'মেয়াদ:' : 'Expiry:'} {formatDt(d.expireDate)}
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: isBn ? 'অবস্থা' : 'Status',
      align: 'center',
      render: (d) => (
        <Badge variant={d.status === 'Active' ? 'success' : 'neutral'}>
          {isBn ? (d.status === 'Active' ? 'সক্রিয়' : 'নিষ্পন্ন') : d.status}
        </Badge>
      ),
    },
    {
      key: 'actions' as any,
      header: isBn ? 'অ্যাকশন' : 'Actions',
      align: 'center',
      render: (d) => (
        <div className="flex items-center justify-center gap-1.5">
          {d.status === 'Active' && (
            <button
              onClick={() => handleCloseModal(d)}
              className="h-8 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 cursor-pointer transition shadow-sm"
            >
              {isBn ? 'নিষ্পত্তি' : 'Settle'}
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">
            {isBn ? 'মোট ডিপিএস একাউন্ট' : 'Total DPS Accounts'}
          </span>
          <span className="text-base sm:text-lg font-financial font-semibold text-slate-900 dark:text-white mt-1.5 block">
            {formatNum(filtered.length)} {isBn ? 'টি' : 'Accounts'}
          </span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">
            {isBn ? 'মোট সঞ্চিত ডিপিএস স্থিতি' : 'Total DPS Deposit Balance'}
          </span>
          <span className="text-base sm:text-lg font-financial font-semibold text-emerald-800 dark:text-emerald-400 mt-1.5 block">
            {formatMoney(totalDpsBalance)}
          </span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">
            {isBn ? 'মেয়াদান্তে মোট প্রদেয়' : 'Total Maturity Expected'}
          </span>
          <span className="text-base sm:text-lg font-financial font-semibold text-slate-800 dark:text-slate-200 mt-1.5 block">
            {formatMoney(totalMaturityExpected)}
          </span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">
            {isBn ? 'মাসিক সম্ভাব্য কিস্তি লক্ষ্য' : 'Monthly Target Installments'}
          </span>
          <span className="text-base sm:text-lg font-financial font-semibold text-slate-800 dark:text-slate-200 mt-1.5 block">
            {formatMoney(totalMonthlyTarget)}
          </span>
        </div>
      </div>

      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder={
              isBn
                ? 'ডিপিএস আইডি, হিসাব নং বা নাম দিয়ে খুঁজুন...'
                : 'Search by DPS ID, account or name...'
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-10 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm font-medium"
          />
        </div>

        <Button
          size="sm"
          onClick={() => navigateTo('/accounts/add_dps_ac')}
          className="h-10 px-4.5 gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs sm:text-[13px] shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ {isBn ? 'নতুন ডিপিএস যোগ' : 'Add New DPS'}</span>
        </Button>
      </div>

      <DataGrid
        data={filtered}
        columns={columns}
        hideHeader={true}
      />
    </div>
  );
};
