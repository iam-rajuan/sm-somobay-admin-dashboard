'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { FdrAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PlusCircle, Search } from 'lucide-react';

export const FdrListView: React.FC = () => {
  const { language, fdrList, navigateTo, disburseFdrProfit, closeFdr, formatMoney, formatNum, showToast } = useErp();
  const [searchTerm, setSearchTerm] = useState('');
  const isBn = language === 'bn';

  const filtered = fdrList.filter((f) => {
    const q = searchTerm.toLowerCase().trim();
    return (
      !q ||
      f.id.toLowerCase().includes(q) ||
      f.accountNo.toLowerCase().includes(q) ||
      f.customerName.toLowerCase().includes(q)
    );
  });

  const totalFdrBalance = filtered.reduce((acc, curr) => acc + curr.balance, 0);
  const totalProfitPaid = filtered.reduce((acc, curr) => acc + (curr.profitGet || 0), 0);

  const columns: Column<FdrAccount>[] = [
    {
      key: 'id',
      header: isBn ? 'এফডিআর আইডি / হিসাব নং' : 'FDR ID / Account No.',
      render: (f) => (
        <div>
          <div className="font-mono font-bold text-slate-900 dark:text-white text-xs sm:text-[13px]">{f.id}</div>
          <div className="text-[11px] text-emerald-800 dark:text-emerald-400 font-mono font-bold">{f.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: isBn ? 'সদস্যের নাম' : 'Member Name',
      render: (f) => <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-[13.5px]">{f.customerName}</span>,
    },
    {
      key: 'scheme',
      header: isBn ? 'স্কিম ও মুনাফা হার' : 'Scheme & Profit Rate',
      render: (f) => (
        <div>
          <div className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-[13px]">{f.scheme}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
            {isBn ? 'মুনাফা:' : 'Profit:'} {formatNum(f.profitPercent)}%
          </div>
        </div>
      ),
    },
    {
      key: 'openingAmount',
      header: isBn ? 'আসল আমানত স্থিতি' : 'Principal Balance',
      align: 'right',
      render: (f) => <span className="font-bold text-emerald-800 dark:text-emerald-400 text-xs sm:text-sm font-financial">{formatMoney(f.balance)}</span>,
    },
    {
      key: 'profitGet',
      header: isBn ? 'প্রদত্ত মুনাফা' : 'Disbursed Profit',
      align: 'right',
      render: (f) => <span className="font-financial font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">{formatMoney(f.profitGet)}</span>,
    },
    {
      key: 'status',
      header: isBn ? 'অবস্থা' : 'Status',
      align: 'center',
      render: (f) => (
        <Badge variant={f.status === 'Active' ? 'success' : 'neutral'}>
          {isBn ? (f.status === 'Active' ? 'সক্রিয়' : 'নিষ্পন্ন') : f.status}
        </Badge>
      ),
    },
    {
      key: 'actions' as any,
      header: isBn ? 'অ্যাকশন' : 'Actions',
      align: 'center',
      render: (f) => (
        <div className="flex items-center justify-center gap-1.5">
          {f.status === 'Active' && (
            <>
              <button
                onClick={() => {
                  const amt = (f.openingAmount * f.profitPercent) / 1200;
                  disburseFdrProfit(f.id, amt);
                  showToast(
                    isBn
                      ? `মাসিক মুনাফা প্রদান সফল! এফডিআর: ${f.id}, পরিমাণ: ${formatMoney(amt)}`
                      : `Profit disbursed for FDR ${f.id}: ${formatMoney(amt)}`,
                    'success'
                  );
                }}
                className="h-8 px-3 rounded-lg bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 text-amber-800 dark:text-amber-300 text-xs font-bold border border-amber-200 dark:border-amber-800/60 cursor-pointer transition shadow-sm"
                title={isBn ? 'মাসিক মুনাফা প্রদান করুন' : 'Disburse Monthly Profit'}
              >
                {isBn ? 'মুনাফা দিন' : 'Pay Profit'}
              </button>
              <button
                onClick={() => {
                  closeFdr(f.id);
                  showToast(
                    isBn ? `এফডিআর হিসাব ${f.id} সফলভাবে ক্লোজ করা হয়েছে।` : `FDR account ${f.id} closed.`,
                    'success'
                  );
                }}
                className="h-8 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 cursor-pointer transition shadow-sm"
              >
                {isBn ? 'ক্লোজ' : 'Close'}
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* 2-Tile Financial Summary */}
      <div className="grid grid-cols-2 gap-3.5">
        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">
            {isBn ? 'মোট এফডিআর আমানত স্থিতি' : 'Total FDR Fixed Balance'}
          </span>
          <span className="text-base sm:text-lg font-financial font-semibold text-emerald-800 dark:text-emerald-400 mt-1.5 block">
            {formatMoney(totalFdrBalance)}
          </span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-slate-500 text-xs block uppercase font-bold tracking-wider">
            {isBn ? 'সর্বমোট বণ্টিত মুনাফা' : 'Total Distributed Profit'}
          </span>
          <span className="text-base sm:text-lg font-financial font-semibold text-slate-800 dark:text-slate-200 mt-1.5 block">
            {formatMoney(totalProfitPaid)}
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
                ? 'এফডিআর আইডি, হিসাব নং বা নাম দিয়ে খুঁজুন...'
                : 'Search by FDR ID, account or name...'
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-10 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm font-medium"
          />
        </div>

        <Button
          size="sm"
          onClick={() => navigateTo('/accounts/add_fdr_ac')}
          className="h-10 px-4.5 gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs sm:text-[13px] shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ {isBn ? 'নতুন এফডিআর একাউন্ট' : 'Open FDR Account'}</span>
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
