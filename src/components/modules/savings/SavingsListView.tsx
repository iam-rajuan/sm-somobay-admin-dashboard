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
  const {
    language,
    members,
    updateMember,
    collectSavings,
    withdrawSavings,
    openModal,
    closeModal,
    showToast,
    navigateTo,
    t,
    formatMoney,
    formatNum,
  } = useErp();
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
      <div className="space-y-4 text-xs sm:text-sm font-sans">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base">{m.name} ({m.accountNo})</div>
          <div className="text-slate-500 dark:text-slate-400 mt-1 text-xs sm:text-[13px]">বর্তমান স্থিতি: {formatBDT(isSpecial ? m.specialBalance : m.generalBalance)}</div>
        </div>

        <div>
          <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">জমার পরিমাণ (টাকা)</label>
          <input
            type="number"
            defaultValue={depositAmt}
            id="depositAmountInput"
            className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-2xs"
          />
        </div>

        <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal} className="h-10 px-5 font-bold rounded-lg text-xs sm:text-[13px]">বাতিল</Button>
          <Button
            size="sm"
            className="h-10 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs sm:text-[13px] shadow-md"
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
      <div className="space-y-4 text-xs sm:text-sm font-sans">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base">{m.name} ({m.accountNo})</div>
          <div className="text-slate-500 dark:text-slate-400 mt-1 text-xs sm:text-[13px]">সর্বোচ্চ উত্তোলনযোগ্য স্থিতি: {formatBDT(curBal)}</div>
          {!isSpecial && m.generalLocked && (
            <div className="text-rose-600 dark:text-rose-400 font-semibold mt-1">⚠️ এই হিসাবটি ঋণ জামানতের জন্য লকড রয়েছে (Withdraw Off)।</div>
          )}
        </div>

        <div>
          <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">উত্তোলনের পরিমাণ (টাকা)</label>
          <input
            type="number"
            defaultValue={100}
            id="withdrawAmountInput"
            className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-2xs"
          />
        </div>

        <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal} className="h-10 px-5 font-bold rounded-lg text-xs sm:text-[13px]">বাতিল</Button>
          <Button
            size="sm"
            className="h-10 px-6 bg-rose-700 hover:bg-rose-800 text-white font-bold rounded-lg text-xs sm:text-[13px] shadow-md"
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
      header: t('savings.col_account_no'),
      render: (m) => (
        <span className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs">
          {m.accountNo}
        </span>
      ),
    },
    {
      key: 'actions' as any,
      header: t('common.actions'),
      align: 'center',
      render: (m) => (
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={() => handleDepositModal(m)}
            className="p-1 rounded text-emerald-800 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition cursor-pointer"
            title={language === 'bn' ? 'জমা গ্রহণ' : 'Deposit'}
          >
            <PlusCircle className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleWithdrawModal(m)}
            className="p-1 rounded text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition cursor-pointer"
            title={language === 'bn' ? 'সঞ্চয় উত্তোলন' : 'Withdraw'}
          >
            <MinusCircle className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
    {
      key: 'name',
      header: t('savings.col_member_name'),
      render: (m) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-slate-100 text-xs block">{m.name}</span>
          <span className="text-[10px] text-slate-400 font-mono">{m.mobile}</span>
        </div>
      ),
    },
    {
      key: 'somity',
      header: t('savings.col_somity'),
      render: (m) => (
        <div>
          <span className="font-medium text-slate-800 dark:text-slate-200 text-xs block">{m.somity}</span>
          <span className="text-[10px] text-slate-400">{m.type}</span>
        </div>
      ),
    },
    {
      key: 'target' as any,
      header: t('savings.col_target'),
      align: 'right',
      render: (m) => (
        <span className="font-financial text-slate-600 dark:text-slate-400 text-xs sm:text-[13px]">
          {formatMoney(isSpecial ? m.specialTarget : m.generalTarget)}
        </span>
      ),
    },
    {
      key: 'deposit' as any,
      header: t('savings.col_total_deposit'),
      align: 'right',
      render: (m) => (
        <span className="font-financial font-semibold text-emerald-800 dark:text-emerald-400 text-xs sm:text-sm">
          {formatMoney(isSpecial ? m.specialDeposit : m.generalDeposit)}
        </span>
      ),
    },
    {
      key: 'withdraw' as any,
      header: t('savings.col_total_withdraw'),
      align: 'right',
      render: (m) => (
        <span className="font-financial text-rose-600 dark:text-rose-400 text-xs sm:text-sm">
          {formatMoney(isSpecial ? m.specialWithdraw : m.generalWithdraw)}
        </span>
      ),
    },
    {
      key: 'balance' as any,
      header: t('savings.col_balance'),
      align: 'right',
      render: (m) => (
        <span className="font-financial font-semibold text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm">
          {formatMoney(isSpecial ? m.specialBalance : m.generalBalance)}
        </span>
      ),
    },
    {
      key: 'status',
      header: t('savings.col_status'),
      align: 'center',
      render: (m) => (
        <Badge variant={m.status === 'Active' ? 'success' : 'neutral'}>
          {m.status === 'Active'
            ? (language === 'bn' ? 'সক্রিয়' : 'Active')
            : (language === 'bn' ? 'স্থগিত' : 'Inactive')}
        </Badge>
      ),
    },
  ];

  const savingsFooter = (
    <tr className="bg-slate-100 dark:bg-slate-800/80 border-t-2 border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-white text-xs sm:text-[13px]">
      <td colSpan={4} className="px-4 py-3.5 text-right uppercase tracking-wider text-slate-600 dark:text-slate-400">
        {t('savings.savings_total_sum')}
      </td>
      <td className="px-4 py-3.5 text-right font-financial text-xs sm:text-sm">{formatMoney(totalTarget)}</td>
      <td className="px-4 py-3.5 text-right text-emerald-800 dark:text-emerald-400 font-financial text-xs sm:text-sm">{formatMoney(totalDeposit)}</td>
      <td className="px-4 py-3.5 text-right text-rose-600 dark:text-rose-400 font-financial text-xs sm:text-sm">{formatMoney(totalWithdraw)}</td>
      <td className="px-4 py-3.5 text-right text-emerald-800 dark:text-emerald-300 font-financial font-semibold text-xs sm:text-sm">{formatMoney(totalBalance)}</td>
      <td></td>
    </tr>
  );

  return (
    <div className="space-y-4">
      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-2xs space-y-3.5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder={t('savings.search_placeholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 shadow-2xs"
            />
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <select
              value={selectedSomity}
              onChange={(e) => setSelectedSomity(e.target.value)}
              className="h-10 text-xs sm:text-[13px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 font-semibold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer max-w-[180px] truncate shadow-2xs"
            >
              <option value="ALL">{language === 'bn' ? 'সকল কেন্দ্র (All)' : 'All Centers (All)'}</option>
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <Button
              size="sm"
              onClick={() => navigateTo('/credits/common_collection')}
              className="gap-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold h-10 px-4.5 rounded-lg text-xs sm:text-[13px] shadow-xs"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ {t('savings.btn_deposit')}</span>
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs sm:text-[13px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span>{t('savings.total_accounts')} <strong className="text-slate-800 dark:text-slate-200 font-bold">{formatNum(filtered.length)} {language === 'bn' ? 'টি' : ''}</strong></span>
          <span className="font-mono">{t('savings.total_balance')} <strong className="text-emerald-800 dark:text-emerald-400 font-bold">{formatMoney(totalBalance)}</strong></span>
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
