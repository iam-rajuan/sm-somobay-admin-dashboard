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
  CreditCard,
} from 'lucide-react';

interface SavingsListViewProps {
  savingsType?: 'GENERAL' | 'SPECIAL';
}

export const SavingsListView: React.FC<SavingsListViewProps> = ({ savingsType = 'GENERAL' }) => {
  const { language, members, updateMember, collectSavings, withdrawSavings, openModal, closeModal, showToast, navigateTo } = useErp();
  const [selectedSomity, setSelectedSomity] = useState<string>('ALL');

  const isSpecial = savingsType === 'SPECIAL';

  const filtered =
    selectedSomity === 'ALL'
      ? members
      : members.filter((m) => m.somity === selectedSomity);

  // Aggregate totals
  const totalTarget = filtered.reduce((acc, m) => acc + (isSpecial ? m.specialTarget : m.generalTarget), 0);
  const totalDeposit = filtered.reduce((acc, m) => acc + (isSpecial ? m.specialDeposit : m.generalDeposit), 0);
  const totalWithdraw = filtered.reduce((acc, m) => acc + (isSpecial ? m.specialWithdraw : m.generalWithdraw), 0);
  const totalBalance = filtered.reduce((acc, m) => acc + (isSpecial ? m.specialBalance : m.generalBalance), 0);

  const handleDepositModal = (m: Member) => {
    let depositAmt = isSpecial ? m.specialTarget : m.generalTarget;

    openModal(
      `${isSpecial ? 'বিশেষ' : 'সাধারণ'} সঞ্চয় জমা গ্রহণ — ${m.name}`,
      <div className="space-y-4 text-xs">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="font-bold text-slate-800 dark:text-slate-100">{m.name} ({m.accountNo})</div>
          <div className="text-slate-500 dark:text-slate-400 mt-0.5">বর্তমান স্থিতি: {formatBDT(isSpecial ? m.specialBalance : m.generalBalance)}</div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">জমার পরিমাণ (টাকা)</label>
          <input
            type="number"
            defaultValue={depositAmt}
            id="depositAmountInput"
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-2.5 text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-700 hover:bg-emerald-800 text-white"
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
      <div className="space-y-4 text-xs">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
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
            defaultValue={500}
            id="withdrawAmountInput"
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-2.5 text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-rose-700 hover:bg-rose-800 text-white"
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
      render: (m) => <span className="font-mono font-bold text-emerald-800 dark:text-emerald-400 text-xs">{m.accountNo}</span>,
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      align: 'center',
      render: (m) => (
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={() => handleDepositModal(m)}
            className="px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 font-semibold text-xs border border-emerald-200 dark:border-emerald-800/60 transition cursor-pointer"
          >
            Deposit
          </button>
          <button
            onClick={() => handleWithdrawModal(m)}
            className="px-2 py-1 rounded-md bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900 text-amber-800 dark:text-amber-300 font-semibold text-xs border border-amber-200 dark:border-amber-800/60 transition cursor-pointer"
          >
            Withdraw
          </button>
        </div>
      ),
    },
    {
      key: 'withdrawLock' as any,
      header: 'Withdraw (On/Off)',
      align: 'center',
      render: (m) => (
        <div className="flex justify-center">
          <button
            onClick={() => {
              const newLocked = !m.generalLocked;
              updateMember(m.accountNo, { generalLocked: newLocked });
              showToast(
                `A/C ${m.accountNo} সঞ্চয় উত্তোলন ${newLocked ? 'লকড (Off)' : 'অনুমোদিত (On)'}`
              );
            }}
            className={`px-2 py-0.5 rounded font-bold text-xs flex items-center gap-1 transition cursor-pointer border ${
              m.generalLocked
                ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900 border-rose-200 dark:border-rose-900/60'
                : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900 border-emerald-200 dark:border-emerald-900/60'
            }`}
          >
            {m.generalLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
            <span>{m.generalLocked ? 'Withdraw Off' : 'Withdraw On'}</span>
          </button>
        </div>
      ),
    },
    {
      key: 'name',
      header: 'সদস্যের নাম',
      render: (m) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{m.name}</div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">{m.mobile}</div>
        </div>
      ),
    },
    {
      key: 'somity',
      header: 'সমিতি / কেন্দ্র',
      render: (m) => <span className="font-medium text-slate-700 dark:text-slate-300 text-xs">{m.somity}</span>,
    },
    {
      key: 'target' as any,
      header: 'নিয়মিত লক্ষ্যমাত্রা',
      align: 'right',
      render: (m) => (
        <span className="font-mono font-medium text-slate-700 dark:text-slate-300 text-xs">
          {formatBDT(isSpecial ? m.specialTarget : m.generalTarget)}
        </span>
      ),
    },
    {
      key: 'deposit' as any,
      header: 'মোট জমা',
      align: 'right',
      render: (m) => (
        <span className="font-mono text-emerald-700 dark:text-emerald-400 text-xs">
          {formatBDT(isSpecial ? m.specialDeposit : m.generalDeposit)}
        </span>
      ),
    },
    {
      key: 'withdraw' as any,
      header: 'মোট উত্তোলন',
      align: 'right',
      render: (m) => (
        <span className="font-mono text-rose-600 dark:text-rose-400 text-xs">
          {formatBDT(isSpecial ? m.specialWithdraw : m.generalWithdraw)}
        </span>
      ),
    },
    {
      key: 'balance' as any,
      header: 'বর্তমান স্থিতি',
      align: 'right',
      render: (m) => (
        <span className="font-mono font-bold text-emerald-800 dark:text-emerald-300 text-xs">
          {formatBDT(isSpecial ? m.specialBalance : m.generalBalance)}
        </span>
      ),
    },
    {
      key: 'balance' as any,
      header: 'বর্তমান স্থিতি (Balance)',
      render: (m) => {
        const bal = isSpecial ? m.specialBalance : m.generalBalance;
        return <span className="font-bold text-emerald-800 dark:text-emerald-400 text-xs font-mono">{formatBDT(bal)}</span>;
      },
    },
    {
      key: 'status',
      header: 'অবস্থা',
      render: (m) => (
        <Badge variant={m.status === 'Active' ? 'success' : 'neutral'}>
          {m.status}
        </Badge>
      ),
    },
  ];

  const savingsFooter = (
    <tr className="bg-slate-100 dark:bg-slate-800 border-t-2 border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-white text-xs">
      <td colSpan={5} className="px-4 py-3 text-right uppercase tracking-wider text-slate-600 dark:text-slate-400">
        মোট সঞ্চয় স্থিতি যোগফল (Savings Aggregate Totals):
      </td>
      <td className="px-4 py-3 font-mono">{formatBDT(totalTarget)}</td>
      <td className="px-4 py-3 text-emerald-700 dark:text-emerald-400 font-mono">{formatBDT(totalDeposit)}</td>
      <td className="px-4 py-3 text-rose-700 dark:text-rose-400 font-mono">{formatBDT(totalWithdraw)}</td>
      <td className="px-4 py-3 text-emerald-800 dark:text-emerald-300 font-mono font-extrabold">{formatBDT(totalBalance)}</td>
      <td></td>
    </tr>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <PiggyBank className="w-4 h-4" />
            <span>{isSpecial ? 'বিশেষ সঞ্চয় হিসাব' : 'সাধারণ সঞ্চয় হিসাব'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {isSpecial
              ? 'বিশেষ সঞ্চয় হিসাব তালিকা'
              : 'সাধারণ সঞ্চয় হিসাব তালিকা'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            মোট হিসাব: {filtered.length} টি • সর্বমোট জমা স্থিতি: {formatBDT(totalBalance)}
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
            onClick={() => navigateTo('/credits/common_collection')}
            className="gap-1.5 bg-emerald-700 hover:bg-emerald-800 shadow-xs text-white"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ Post Deposit</span>
          </Button>
        </div>
      </div>

      <DataGrid
        title={`${isSpecial ? 'বিশেষ' : 'সাধারণ'} সঞ্চয় অ্যাকাউন্ট ডাটাগ্রিড (${filtered.length} টি)`}
        data={filtered}
        columns={columns}
        footer={savingsFooter}
        searchPlaceholder="হিসাব নং বা নাম দিয়ে খুঁজুন..."
      />
    </div>
  );
};
