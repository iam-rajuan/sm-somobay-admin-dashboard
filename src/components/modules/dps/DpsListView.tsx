'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { DpsAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import { BadgePercent, PlusCircle, CheckCircle2, ShieldCheck, ArrowLeft, PiggyBank, CalendarCheck } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

export const DpsListView: React.FC = () => {
  const { language, dpsList, navigateTo, navigateBack, closeDps, openModal, closeModal } = useErp();

  const totalDpsBalance = dpsList.reduce((acc, curr) => acc + curr.balance, 0);
  const totalMaturityExpected = dpsList.reduce((acc, curr) => acc + (curr.totalMaturity || 0), 0);
  const totalMonthlyTarget = dpsList.reduce((acc, curr) => acc + (curr.perInstallment || 0), 0);

  const handleCloseModal = (dps: DpsAccount) => {
    openModal(
      `ডিপিএস হিসাব সমাপ্তি ও নিষ্পত্তি — ${dps.id}`,
      <div className="space-y-4 text-xs dark:text-slate-200">
        <div className="bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="font-bold text-slate-800 dark:text-slate-100 text-sm">{dps.customerName} ({dps.accountNo})</div>
          <div className="text-slate-500 dark:text-slate-400 mt-0.5">স্কিম: {dps.scheme} • কেন্দ্র: {dps.somity}</div>
          <div className="text-emerald-700 dark:text-emerald-400 font-bold font-mono mt-1 text-sm">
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
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-700 hover:bg-emerald-800 text-white"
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
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-mono font-semibold">{d.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম ও কেন্দ্র',
      render: (d) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{d.customerName}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">{d.somity}</div>
        </div>
      ),
    },
    {
      key: 'perInstallment',
      header: 'মাসিক কিস্তি',
      render: (d) => (
        <span className="font-bold text-slate-900 dark:text-white text-xs font-mono">
          {formatBDT(d.perInstallment)} ({d.installmentCount} মাস)
        </span>
      ),
    },
    {
      key: 'deposited',
      header: 'মোট জমা স্থিতি',
      render: (d) => <span className="font-bold text-emerald-700 dark:text-emerald-400 text-xs font-mono">{formatBDT(d.balance)}</span>,
    },
    {
      key: 'totalMaturity',
      header: 'মেয়াদান্তে দেয়',
      render: (d) => (
        <div>
          <div className="font-bold text-sky-700 dark:text-sky-400 text-xs font-mono">{formatBDT(d.totalMaturity)}</div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500">মেয়াদ: {formatDate(d.expireDate)}</div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'অবস্থা',
      render: (d) => (
        <Badge variant={d.status === 'Active' ? 'success' : 'neutral'}>
          {d.status}
        </Badge>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      render: (d) => (
        <div className="flex items-center gap-1.5">
          {d.status === 'Active' && (
            <button
              onClick={() => handleCloseModal(d)}
              className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer transition"
            >
              নিষ্পত্তি / ক্লোজ
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <BadgePercent className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {language === 'bn' ? 'ডিপিএস সঞ্চয় হিসাব তালিকা (DPS Accounts)' : 'DPS Accounts Directory'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            মেয়াদী ডিপিএস আমানত তহবিল ও সদস্য কিস্তি মনিটরিং লেজার।
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={navigateBack}
            className="gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'bn' ? 'পূর্ববর্তী' : 'Back'}</span>
          </Button>

          <Button
            size="sm"
            onClick={() => navigateTo('/accounts/add_dps_ac')}
            className="gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'নতুন ডিপিএস যোগ' : 'Add New DPS'}</span>
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট ডিপিএস অ্যাকাউন্ট</span>
          <span className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5 block">{dpsList.length} টি</span>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট সঞ্চিত ডিপিএস স্থিতি</span>
          <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5 block">{formatBDT(totalDpsBalance)}</span>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মেয়াদান্তে মোট প্রদেয়</span>
          <span className="text-base font-extrabold text-sky-700 dark:text-sky-400 mt-0.5 block">{formatBDT(totalMaturityExpected)}</span>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মাসিক সম্ভাব্য কিস্তি লক্ষ্য</span>
          <span className="text-base font-extrabold text-indigo-700 dark:text-indigo-400 mt-0.5 block">{formatBDT(totalMonthlyTarget)}</span>
        </div>
      </div>

      <DataGrid
        title={`সক্রিয় ডিপিএস অ্যাকাউন্ট তালিকা (${dpsList.length} টি)`}
        data={dpsList}
        columns={columns}
        searchPlaceholder="ডিপিএস আইডি, হিসাব নং বা নাম দিয়ে খুঁজুন..."
      />
    </div>
  );
};

