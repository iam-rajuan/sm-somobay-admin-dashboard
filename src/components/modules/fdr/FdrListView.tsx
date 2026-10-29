'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { FdrAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import { Landmark, PlusCircle, CheckCircle2 } from 'lucide-react';

export const FdrListView: React.FC = () => {
  const { language, fdrList, navigateTo, disburseFdrProfit, closeFdr } = useErp();

  const columns: Column<FdrAccount>[] = [
    {
      key: 'id',
      header: 'এফডিআর আইডি / হিসাব নং',
      render: (f) => (
        <div>
          <div className="font-mono font-bold text-slate-900 text-xs">{f.id}</div>
          <div className="text-[11px] text-emerald-700 font-mono font-semibold">{f.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম',
      render: (f) => <span className="font-bold text-slate-900 text-xs">{f.customerName}</span>,
    },
    {
      key: 'scheme',
      header: 'স্কিম ও মুনাফা হার',
      render: (f) => (
        <div>
          <div className="font-medium text-slate-800 text-xs">{f.scheme}</div>
          <div className="text-[10px] text-slate-500 font-mono">মুনাফা: {f.profitPercent}%</div>
        </div>
      ),
    },
    {
      key: 'openingAmount',
      header: 'আসল আমানত স্থিতি',
      render: (f) => <span className="font-bold text-emerald-700 text-xs">{formatBDT(f.balance)}</span>,
    },
    {
      key: 'profitGet',
      header: 'প্রদত্ত মুনাফা',
      render: (f) => <span className="font-mono text-amber-700 text-xs">{formatBDT(f.profitGet)}</span>,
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
                className="px-2 py-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold"
                title="মাসিক মুনাফা প্রদান করুন"
              >
                মুনাফা দিন
              </button>
              <button
                onClick={() => closeFdr(f.id)}
                className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <Landmark className="w-4 h-4" />
            <span>মেয়াদী স্থায়ী আমানত (FDR)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {language === 'bn' ? 'এফডিআর হিসাব তালিকা (Fixed Deposits)' : 'FDR Accounts Ledger'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            মোট এফডিআর আমানত স্থিতি: {formatBDT(fdrList.reduce((acc, curr) => acc + curr.balance, 0))}
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => navigateTo('/accounts/add_fdr_ac')}
          className="gap-1.5 bg-emerald-700 hover:bg-emerald-800"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>{language === 'bn' ? 'নতুন এফডিআর যোগ' : 'Add New FDR'}</span>
        </Button>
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

