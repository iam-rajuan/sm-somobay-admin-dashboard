'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { DpsAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import { BadgePercent, PlusCircle, CheckCircle2, ShieldCheck } from 'lucide-react';

export const DpsListView: React.FC = () => {
  const { language, dpsList, navigateTo, closeDps, openModal, closeModal } = useErp();

  const handleCloseModal = (dps: DpsAccount) => {
    openModal(
      `ডিপিএস হিসাব সমাপ্তি ও নিষ্পত্তি — ${dps.id}`,
      <div className="space-y-4 text-xs">
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div className="font-bold text-slate-800">{dps.customerName} ({dps.accountNo})</div>
          <div className="text-slate-500">স্কিম: {dps.scheme}</div>
          <div className="text-emerald-700 font-bold mt-1">জমা ব্যালেন্স: {formatBDT(dps.balance)}</div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">মোট নিষ্পত্তি প্রদেয় টাকা (৳)</label>
          <input
            type="number"
            defaultValue={dps.balance}
            id="settleDpsInput"
            className="w-full rounded-lg border border-slate-300 p-2 font-mono"
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-700 hover:bg-emerald-800"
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
          <div className="font-mono font-bold text-slate-900 text-xs">{d.id}</div>
          <div className="text-[11px] text-emerald-700 font-mono font-semibold">{d.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম ও কেন্দ্র',
      render: (d) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{d.customerName}</div>
          <div className="text-[11px] text-slate-500">{d.somity}</div>
        </div>
      ),
    },
    {
      key: 'perInstallment',
      header: 'মাসিক কিস্তি',
      render: (d) => (
        <span className="font-bold text-slate-900 text-xs">
          {formatBDT(d.perInstallment)} ({d.installmentCount} মাস)
        </span>
      ),
    },
    {
      key: 'deposited',
      header: 'মোট জমা স্থিতি',
      render: (d) => <span className="font-bold text-emerald-700 text-xs">{formatBDT(d.balance)}</span>,
    },
    {
      key: 'totalMaturity',
      header: 'মেয়াদান্তে দেয়',
      render: (d) => (
        <div>
          <div className="font-bold text-sky-700 text-xs">{formatBDT(d.totalMaturity)}</div>
          <div className="text-[10px] text-slate-400">মেয়াদ: {formatDate(d.expireDate)}</div>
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
              className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <BadgePercent className="w-4 h-4" />
            <span>ডিপিএস আমানত কর্মসূচি</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {language === 'bn' ? 'ডিপিএস সঞ্চয় হিসাব তালিকা (DPS Accounts)' : 'DPS Accounts Directory'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            মোট ডিপিএস স্থিতি: {formatBDT(dpsList.reduce((acc, curr) => acc + curr.balance, 0))}
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => navigateTo('/accounts/add_dps_ac')}
          className="gap-1.5 bg-emerald-700 hover:bg-emerald-800"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>{language === 'bn' ? 'নতুন ডিপিএস যোগ' : 'Add New DPS'}</span>
        </Button>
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

