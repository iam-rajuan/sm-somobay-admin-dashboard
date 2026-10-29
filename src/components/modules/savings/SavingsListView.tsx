'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { Member } from '@/types';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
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
  Search,
  Download,
} from 'lucide-react';

interface SavingsListViewProps {
  savingsType?: 'GENERAL' | 'SPECIAL';
}

export const SavingsListView: React.FC<SavingsListViewProps> = ({ savingsType = 'GENERAL' }) => {
  const { language, members, updateMember, collectSavings, withdrawSavings, openModal, closeModal, showToast, navigateTo } = useErp();
  const [selectedSomity, setSelectedSomity] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const isSpecial = savingsType === 'SPECIAL';

  const filtered = members.filter((m) => {
    const matchSomity = selectedSomity === 'ALL' || m.somity === selectedSomity;
    const q = searchTerm.toLowerCase().trim();
    const matchSearch =
      !q ||
      m.accountNo.toLowerCase().includes(q) ||
      m.name.toLowerCase().includes(q) ||
      m.mobile.includes(q);
    return matchSomity && matchSearch;
  });

  // Aggregate totals
  const totalTarget = filtered.reduce((acc, m) => acc + (isSpecial ? m.specialTarget : m.generalTarget), 0);
  const totalDeposit = filtered.reduce((acc, m) => acc + (isSpecial ? m.specialDeposit : m.generalDeposit), 0);
  const totalWithdraw = filtered.reduce((acc, m) => acc + (isSpecial ? m.specialWithdraw : m.generalWithdraw), 0);
  const totalBalance = filtered.reduce((acc, m) => acc + (isSpecial ? m.specialBalance : m.generalBalance), 0);

  const handleDepositModal = (m: Member) => {
    let depositAmt = isSpecial ? (m.specialTarget || 100) : (m.generalTarget || 200);

    openModal(
      `${isSpecial ? 'বিশেষ' : 'সাধারণ'} সঞ্চয় জমা গ্রহণ — ${m.name}`,
      <div className="space-y-4 text-xs font-sans">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="font-bold text-slate-800 dark:text-slate-100">{m.name} ({m.accountNo})</div>
          <div className="text-slate-500 dark:text-slate-400 mt-0.5">বর্তমান স্থিতি: {formatBDT(isSpecial ? m.specialBalance : m.generalBalance)}</div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">জমার পরিমাণ (টাকা)</label>
          <input
            type="number"
            defaultValue={depositAmt}
            id="depositAmountInput"
            className="w-full rounded border border-slate-300 dark:border-slate-700 p-2 text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold"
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
    const curBal = isSpecial ? m.specialBalance : m.generalBalance;

    openModal(
      `${isSpecial ? 'বিশেষ' : 'সাধারণ'} সঞ্চয় উত্তোলন — ${m.name}`,
      <div className="space-y-4 text-xs font-sans">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="font-bold text-slate-800 dark:text-slate-100">{m.name} ({m.accountNo})</div>
          <div className="text-slate-500 dark:text-slate-400 mt-0.5">সর্বোচ্চ উত্তোলনযোগ্য স্থিতি: {formatBDT(curBal)}</div>
          {!isSpecial && m.generalLocked && (
            <div className="text-rose-600 dark:text-rose-400 font-semibold mt-1">⚠️ এই হিসাবটি ঋণ জামানতের জন্য লকড রয়েছে (Withdraw Off)।</div>
          )}
        </div>

        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">উত্তোলনের পরিমাণ (টাকা)</label>
          <input
            type="number"
            defaultValue={100}
            id="withdrawAmountInput"
            className="w-full rounded border border-slate-300 dark:border-slate-700 p-2 text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-rose-700 hover:bg-rose-800 text-white font-bold"
            onClick={() => {
              const el = document.getElementById('withdrawAmountInput') as HTMLInputElement;
              const val = Number(el?.value) || 0;
              if (val > 0) {
                withdrawSavings(m.accountNo, val, isSpecial);
                closeModal();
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
      render: (m) => (
        <span className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs">
          {m.accountNo}
        </span>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      align: 'center',
      render: (m) => (
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={() => handleDepositModal(m)}
            className="p-1 rounded text-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition"
            title="জমা গ্রহণ"
          >
            <PlusCircle className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleWithdrawModal(m)}
            className="p-1 rounded text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition"
            title="সঞ্চয় উত্তোলন"
          >
            <MinusCircle className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
    {
      key: 'name',
      header: 'সদস্যের নাম',
      render: (m) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-slate-100 text-xs block">{m.name}</span>
          <span className="text-[10px] text-slate-400 font-mono">{m.mobile}</span>
        </div>
      ),
    },
    {
      key: 'somity',
      header: 'সমিতি / কেন্দ্র',
      render: (m) => (
        <div>
          <span className="font-medium text-slate-800 dark:text-slate-200 text-xs block">{m.somity}</span>
          <span className="text-[10px] text-slate-400">{m.type} কিস্তি</span>
        </div>
      ),
    },
    {
      key: 'target' as any,
      header: 'লক্ষ্যমাত্রা (Target)',
      align: 'right',
      render: (m) => (
        <span className="font-mono text-slate-600 dark:text-slate-400 text-xs">
          {formatBDT(isSpecial ? m.specialTarget : m.generalTarget)}
        </span>
      ),
    },
    {
      key: 'deposit' as any,
      header: 'মোট জমা (Deposit)',
      align: 'right',
      render: (m) => (
        <span className="font-mono font-medium text-emerald-800 dark:text-emerald-400 text-xs">
          {formatBDT(isSpecial ? m.specialDeposit : m.generalDeposit)}
        </span>
      ),
    },
    {
      key: 'withdraw' as any,
      header: 'মোট উত্তোলন (Withdraw)',
      align: 'right',
      render: (m) => (
        <span className="font-mono text-rose-600 dark:text-rose-400 text-xs">
          {formatBDT(isSpecial ? m.specialWithdraw : m.generalWithdraw)}
        </span>
      ),
    },
    {
      key: 'balance' as any,
      header: 'বর্তমান স্থিতি (Balance)',
      align: 'right',
      render: (m) => (
        <span className="font-mono font-extrabold text-emerald-800 dark:text-emerald-300 text-xs">
          {formatBDT(isSpecial ? m.specialBalance : m.generalBalance)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'অবস্থা',
      align: 'center',
      render: (m) => (
        <Badge variant={m.status === 'Active' ? 'success' : 'neutral'}>
          {m.status}
        </Badge>
      ),
    },
  ];

  const savingsFooter = (
    <tr className="bg-slate-100 dark:bg-slate-800/80 border-t-2 border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-white text-xs">
      <td colSpan={4} className="px-3.5 py-2 text-right uppercase tracking-wider text-slate-600 dark:text-slate-400">
        মোট সঞ্চয় স্থিতি যোগফল:
      </td>
      <td className="px-3 py-2 text-right font-mono">{formatBDT(totalTarget)}</td>
      <td className="px-3 py-2 text-right text-emerald-800 dark:text-emerald-400 font-mono">{formatBDT(totalDeposit)}</td>
      <td className="px-3 py-2 text-right text-rose-600 dark:text-rose-400 font-mono">{formatBDT(totalWithdraw)}</td>
      <td className="px-3 py-2 text-right text-emerald-800 dark:text-emerald-300 font-mono font-extrabold">{formatBDT(totalBalance)}</td>
      <td></td>
    </tr>
  );

  return (
    <div className="space-y-3">
      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 sm:p-3 shadow-2xs space-y-2">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
            <input
              type="text"
              placeholder="হিসাব নং বা নাম দিয়ে খুঁজুন..."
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
              onClick={() => navigateTo('/credits/common_collection')}
              className="gap-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-3 py-1 text-xs shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ জমা গ্রহণ</span>
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800">
          <span>মোট হিসাব: <strong className="text-slate-800 dark:text-slate-200">{filtered.length} টি</strong></span>
          <span className="font-mono">সর্বমোট স্থিতি: <strong className="text-emerald-800 dark:text-emerald-400">{formatBDT(totalBalance)}</strong></span>
        </div>
      </div>

      {/* Savings Ledger DataGrid */}
      <DataGrid
        data={filtered}
        columns={columns}
        footer={savingsFooter}
        hideHeader={true}
      />
    </div>
  );
};
