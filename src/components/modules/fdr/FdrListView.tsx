'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { FdrAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import { Landmark, PlusCircle, CheckCircle2, ArrowLeft } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

export const FdrListView: React.FC = () => {
  const { language, fdrList, navigateTo, navigateBack, disburseFdrProfit, closeFdr } = useErp();

  const totalFdrBalance = fdrList.reduce((acc, curr) => acc + curr.balance, 0);
  const totalProfitPaid = fdrList.reduce((acc, curr) => acc + (curr.profitGet || 0), 0);

  const columns: Column<FdrAccount>[] = [
    {
      key: 'id',
      header: 'এফডিআর আইডি / হিসাব নং',
      render: (f) => (
        <div>
          <div className="font-mono font-bold text-slate-900 dark:text-white text-xs">{f.id}</div>
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-mono font-semibold">{f.accountNo}</div>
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
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">মুনাফা: {f.profitPercent}%</div>
        </div>
      ),
    },
    {
      key: 'openingAmount',
      header: 'আসল আমানত স্থিতি',
      render: (f) => <span className="font-bold text-emerald-700 dark:text-emerald-400 text-xs font-mono">{formatBDT(f.balance)}</span>,
    },
    {
      key: 'profitGet',
      header: 'প্রদত্ত মুনাফা',
      render: (f) => <span className="font-mono font-bold text-amber-700 dark:text-amber-400 text-xs">{formatBDT(f.profitGet)}</span>,
    },
    {
      key: 'status',
      header: 'অবস্থা',
      render: (f) => (
        <Badge variant={f.status === 'Active' ? 'success' : 'neutral'}>
          {f.status}
        </Badge>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      render: (f) => (
        <div className="flex items-center gap-1.5">
          {f.status === 'Active' && (
            <>
              <button
                onClick={() => disburseFdrProfit(f.id, (f.openingAmount * f.profitPercent) / 1200)}
                className="px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900 text-amber-800 dark:text-amber-300 text-xs font-semibold border border-amber-200 dark:border-amber-800/60 cursor-pointer transition"
                title="মাসিক মুনাফা প্রদান করুন"
              >
                মুনাফা দিন
              </button>
              <button
                onClick={() => closeFdr(f.id)}
                className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer transition"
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
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Landmark className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {language === 'bn' ? 'এফডিআর হিসাব তালিকা (Fixed Deposits)' : 'FDR Accounts Ledger'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            মেয়াদী স্থায়ী আমানত (FDR) সংরক্ষণ ও মাসিক মুনাফা প্রদান ব্যবস্থাপনা।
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
            onClick={() => navigateTo('/accounts/add_fdr_ac')}
            className="gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'নতুন এফডিআর যোগ' : 'Add New FDR'}</span>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট এফডিআর অ্যাকাউন্ট</span>
          <span className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5 block">{fdrList.length} টি</span>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট স্থায়ী আমানত স্থিতি</span>
          <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5 block">{formatBDT(totalFdrBalance)}</span>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
          <span className="text-slate-500 dark:text-slate-400 text-[11px] block">মোট প্রদত্ত সঞ্চিত মুনাফা</span>
          <span className="text-base font-extrabold text-amber-700 dark:text-amber-400 mt-0.5 block">{formatBDT(totalProfitPaid)}</span>
        </div>
      </div>

      <DataGrid
        title={`সক্রিয় এফডিআর অ্যাকাউন্ট তালিকা (${fdrList.length} টি)`}
        data={fdrList}
        columns={columns}
        searchPlaceholder="এফডিআর আইডি, হিসাব নং বা নাম দিয়ে খুঁজুন..."
      />
    </div>
  );
};

