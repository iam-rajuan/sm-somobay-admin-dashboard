'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { FdrAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import { Landmark, PlusCircle, CheckCircle2, Search } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

export const FdrListView: React.FC = () => {
  const { language, fdrList, navigateTo, disburseFdrProfit, closeFdr } = useErp();
  const [searchTerm, setSearchTerm] = useState('');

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
      header: 'এফডিআর আইডি / হিসাব নং',
      render: (f) => (
        <div>
          <div className="font-mono font-bold text-slate-900 dark:text-white text-xs">{f.id}</div>
          <div className="text-[10px] text-emerald-800 dark:text-emerald-400 font-mono font-semibold">{f.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম',
      render: (f) => <span className="font-bold text-slate-900 dark:text-white text-xs">{f.customerName}</span>,
    },
    {
      key: 'scheme',
      header: 'স্কিম ও মুনাফা হার',
      render: (f) => (
        <div>
          <div className="font-medium text-slate-800 dark:text-slate-200 text-xs">{f.scheme}</div>
          <div className="text-[10px] text-slate-400 font-mono">মুনাফা: {f.profitPercent}%</div>
        </div>
      ),
    },
    {
      key: 'openingAmount',
      header: 'আসল আমানত স্থিতি',
      align: 'right',
      render: (f) => <span className="font-bold text-emerald-800 dark:text-emerald-400 text-xs font-mono">{formatBDT(f.balance)}</span>,
    },
    {
      key: 'profitGet',
      header: 'প্রদত্ত মুনাফা',
      align: 'right',
      render: (f) => <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 text-xs">{formatBDT(f.profitGet)}</span>,
    },
    {
      key: 'status',
      header: 'অবস্থা',
      align: 'center',
      render: (f) => (
        <Badge variant={f.status === 'Active' ? 'success' : 'neutral'}>
          {f.status}
        </Badge>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      align: 'center',
      render: (f) => (
        <div className="flex items-center justify-center gap-1.5">
          {f.status === 'Active' && (
            <>
              <button
                onClick={() => disburseFdrProfit(f.id, (f.openingAmount * f.profitPercent) / 1200)}
                className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 text-amber-800 dark:text-amber-300 text-xs font-semibold border border-amber-200 dark:border-amber-800/60 cursor-pointer transition"
                title="মাসিক মুনাফা প্রদান করুন"
              >
                মুনাফা দিন
              </button>
              <button
                onClick={() => closeFdr(f.id)}
                className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer transition"
              >
                ক্লোজ
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      {/* 2-Tile Financial Summary */}
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">মোট এফডিআর আমানত স্থিতি</span>
          <span className="text-sm font-mono font-bold text-emerald-800 dark:text-emerald-400 mt-0.5 block">{formatBDT(totalFdrBalance)}</span>
        </div>

        <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-slate-500 text-[10px] block uppercase font-semibold">সর্বমোট বণ্টিত মুনাফা</span>
          <span className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200 mt-0.5 block">{formatBDT(totalProfitPaid)}</span>
        </div>
      </div>

      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 sm:p-3 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
          <input
            type="text"
            placeholder="এফডিআর আইডি, হিসাব নং বা নাম দিয়ে খুঁজুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded pl-8 pr-3 py-1 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <Button
          size="sm"
          onClick={() => navigateTo('/accounts/add_fdr_ac')}
          className="gap-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-3 py-1 text-xs shadow-xs"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>+ নতুন এফডিআর একাউন্ট</span>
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
