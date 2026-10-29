'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { DpsAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import { BadgePercent, PlusCircle, CheckCircle2, ShieldCheck, PiggyBank, Search } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

export const DpsListView: React.FC = () => {
  const { language, dpsList, navigateTo, closeDps, openModal, closeModal } = useErp();
  const [searchTerm, setSearchTerm] = useState('');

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
      `ডিপিএস হিসাব সমাপ্তি ও নিষ্পত্তি — ${dps.id}`,
      <div className="space-y-4 text-xs font-sans dark:text-slate-200">
        <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
          <div className="font-bold text-slate-800 dark:text-slate-100">{dps.customerName} ({dps.accountNo})</div>
          <div className="text-slate-500 dark:text-slate-400 mt-0.5">স্কিম: {dps.scheme} • কেন্দ্র: {dps.somity}</div>
          <div className="text-emerald-800 dark:text-emerald-400 font-bold font-mono mt-1 text-sm">
            জমা ব্যালেন্স: {formatBDT(dps.balance)}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            মোট নিষ্পত্তি প্রদেয় টাকা (৳)
          </label>
          <input
            type="number"
            defaultValue={dps.balance}
            id="settleDpsInput"
            className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-2 font-mono text-sm focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold"
            onClick={() => {
              const el = document.getElementById('settleDpsInput') as HTMLInputElement;
              const val = Number(el?.value) || dps.balance;
              closeDps(dps.id, val);
              closeModal();
            }}
          >
            নিষ্পত্তি সম্পন্ন করুন
          </Button>
        </div>
      </div>
    );
  };

  const columns: Column<DpsAccount>[] = [
    {
      key: 'id',
      header: 'ডিপিএস আইডি / হিসাব নং',
      render: (d) => (
        <div>
          <div className="font-mono font-bold text-slate-900 dark:text-white text-xs">{d.id}</div>
          <div className="text-[10px] text-emerald-800 dark:text-emerald-400 font-mono font-semibold">{d.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম ও কেন্দ্র',
      render: (d) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{d.customerName}</div>
          <div className="text-[10px] text-slate-400">{d.somity}</div>
        </div>
      ),
    },
    {
      key: 'perInstallment',
      header: 'মাসিক কিস্তি',
      align: 'right',
      render: (d) => (
        <span className="font-bold text-slate-900 dark:text-white text-xs font-mono">
          {formatBDT(d.perInstallment)} ({d.installmentCount} মাস)
        </span>
      ),
    },
    {
      key: 'deposited',
      header: 'মোট জমা স্থিতি',
      align: 'right',
      render: (d) => <span className="font-bold text-emerald-800 dark:text-emerald-400 text-xs font-mono">{formatBDT(d.balance)}</span>,
    },
    {
      key: 'totalMaturity',
      header: 'মেয়াদান্তে দেয়',
      align: 'right',
      render: (d) => (
        <div className="text-right">
          <div className="font-bold text-slate-800 dark:text-slate-200 text-xs font-mono">{formatBDT(d.totalMaturity)}</div>
          <div className="text-[10px] text-slate-400 font-mono">মেয়াদ: {formatDate(d.expireDate)}</div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'অবস্থা',
      align: 'center',
      render: (d) => (
        <Badge variant={d.status === 'Active' ? 'success' : 'neutral'}>
          {d.status}
        </Badge>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      align: 'center',
      render: (d) => (
        <div className="flex items-center justify-center gap-1.5">
          {d.status === 'Active' && (
            <button
              onClick={() => handleCloseModal(d)}
              className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700 cursor-pointer transition"
            >
              নিষ্পত্তি
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">মোট ডিপিএস একাউন্ট</span>
          <span className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5 block">{filtered.length} টি</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">মোট সঞ্চিত ডিপিএস স্থিতি</span>
          <span className="text-sm font-mono font-bold text-emerald-800 dark:text-emerald-400 mt-0.5 block">{formatBDT(totalDpsBalance)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">মেয়াদান্তে মোট প্রদেয়</span>
          <span className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200 mt-0.5 block">{formatBDT(totalMaturityExpected)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">মাসিক সম্ভাব্য কিস্তি লক্ষ্য</span>
          <span className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200 mt-0.5 block">{formatBDT(totalMonthlyTarget)}</span>
        </div>
      </div>

      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 sm:p-3 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
          <input
            type="text"
            placeholder="ডিপিএস আইডি, হিসাব নং বা নাম দিয়ে খুঁজুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded pl-8 pr-3 py-1 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <Button
          size="sm"
          onClick={() => navigateTo('/accounts/add_dps_ac')}
          className="gap-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-3 py-1 text-xs shadow-xs"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>+ নতুন ডিপিএস যোগ</span>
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
