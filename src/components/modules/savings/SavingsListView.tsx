'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { Member } from '@/types';
import { SOMITY_LIST } from '@/data/constants';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT } from '@/lib/utils';
import {
  PiggyBank,
  PlusCircle,
  MinusCircle,
  Filter,
  Lock,
  Unlock,
  ShieldCheck,
} from 'lucide-react';

interface SavingsListViewProps {
  savingsType?: 'GENERAL' | 'SPECIAL';
}

export const SavingsListView: React.FC<SavingsListViewProps> = ({ savingsType = 'GENERAL' }) => {
  const { language, members, collectSavings, withdrawSavings, openModal, closeModal } = useErp();
  const [selectedSomity, setSelectedSomity] = useState<string>('ALL');

  const isSpecial = savingsType === 'SPECIAL';

  const filtered =
    selectedSomity === 'ALL'
      ? members
      : members.filter((m) => m.somity === selectedSomity);

  const handleDepositModal = (m: Member) => {
    let depositAmt = m.generalTarget || 200;

    openModal(
      `${isSpecial ? 'বিশেষ' : 'সাধারণ'} সঞ্চয় জমা গ্রহণ — ${m.name}`,
      <div className="space-y-4">
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
          <div className="font-bold text-slate-800">{m.name} ({m.accountNo})</div>
          <div className="text-slate-500">বর্তমান স্থিতি: {formatBDT(isSpecial ? m.specialBalance : m.generalBalance)}</div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">জমার পরিমাণ (টাকা)</label>
          <input
            type="number"
            defaultValue={depositAmt}
            id="depositAmountInput"
            className="w-full rounded-lg border border-slate-300 p-2.5 text-sm font-mono"
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-700 hover:bg-emerald-800"
            onClick={() => {
              const el = document.getElementById('depositAmountInput') as HTMLInputElement;
              const val = Number(el?.value) || 0;
              if (val > 0) {
                collectSavings(m.accountNo, val, isSpecial);
                closeModal();
              }
            }}
          >
            জমা নিশ্চিত করুন
          </Button>
        </div>
      </div>
    );
  };

  const handleWithdrawModal = (m: Member) => {
    openModal(
      `${isSpecial ? 'বিশেষ' : 'সাধারণ'} সঞ্চয় উত্তোলন — ${m.name}`,
      <div className="space-y-4">
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
          <div className="font-bold text-slate-800">{m.name} ({m.accountNo})</div>
          <div className="text-slate-500">সর্বোচ্চ উত্তোলনযোগ্য স্থিতি: {formatBDT(isSpecial ? m.specialBalance : m.generalBalance)}</div>
          {!isSpecial && m.generalLocked && (
            <div className="text-amber-600 font-semibold mt-1">⚠️ এই হিসাবটি ঋণ জামানতের জন্য লকড রয়েছে।</div>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">উত্তোলনের পরিমাণ (টাকা)</label>
          <input
            type="number"
            defaultValue={500}
            id="withdrawAmountInput"
            className="w-full rounded-lg border border-slate-300 p-2.5 text-sm font-mono"
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-rose-700 hover:bg-rose-800"
            onClick={() => {
              const el = document.getElementById('withdrawAmountInput') as HTMLInputElement;
              const val = Number(el?.value) || 0;
              if (val > 0) {
                const ok = withdrawSavings(m.accountNo, val, isSpecial);
                if (ok) closeModal();
              }
            }}
          >
            উত্তোলন নিশ্চিত করুন
          </Button>
        </div>
      </div>
    );
  };

  const columns: Column<Member>[] = [
    {
      key: 'accountNo',
      header: 'হিসাব নম্বর',
      render: (m) => <span className="font-mono font-bold text-emerald-800 text-xs">{m.accountNo}</span>,
    },
    {
      key: 'name',
      header: 'সদস্যের নাম',
      render: (m) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{m.name}</div>
          <div className="text-[11px] text-slate-500">{m.somity}</div>
        </div>
      ),
    },
    {
      key: 'target' as any,
      header: 'কিস্তি লক্ষ্যমাত্রা',
      render: (m) => (
        <span className="font-mono font-medium text-slate-700 text-xs">
          {formatBDT(isSpecial ? m.specialTarget : m.generalTarget)} ({m.type})
        </span>
      ),
    },
    {
      key: 'balance' as any,
      header: 'বর্তমান স্থিতি (Balance)',
      render: (m) => {
        const bal = isSpecial ? m.specialBalance : m.generalBalance;
        return <span className="font-bold text-emerald-700 text-xs">{formatBDT(bal)}</span>;
      },
    },
    {
      key: 'actions' as any,
      header: 'দ্রুত লেনদেন',
      render: (m) => (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => handleDepositModal(m)}
            className="px-2 py-1 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold flex items-center gap-1"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>জমা</span>
          </button>

          <button
            onClick={() => handleWithdrawModal(m)}
            className="px-2 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold flex items-center gap-1"
          >
            <MinusCircle className="w-3.5 h-3.5" />
            <span>উত্তোলন</span>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <PiggyBank className="w-4 h-4" />
            <span>{isSpecial ? 'বিশেষ সঞ্চয় হিসাব' : 'সাধারণ সঞ্চয় হিসাব'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {isSpecial ? 'বিশেষ সঞ্চয় তালিকা (Special Savings List)' : 'সাধারণ সঞ্চয় তালিকা (General Savings List)'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            সদস্যদের নিয়মিত দৈনিক ও সাপ্তাহিক সঞ্চয় আমানত হিসাব তালিকা।
          </p>
        </div>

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
      </div>

      <DataGrid
        title={`${isSpecial ? 'বিশেষ' : 'সাধারণ'} সঞ্চয় অ্যাকাউন্ট ডাটাগ্রিড (${filtered.length} টি)`}
        data={filtered}
        columns={columns}
        searchPlaceholder="হিসাব নং বা নাম দিয়ে খুঁজুন..."
      />
    </div>
  );
};

