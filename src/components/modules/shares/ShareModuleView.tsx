'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { ShareAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT } from '@/lib/utils';
import { PieChart, PlusCircle, ShieldCheck } from 'lucide-react';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';

export const ShareModuleView: React.FC = () => {
  const { language, shareList, addShare, gatekeeperMember, openModal, closeModal } = useErp();

  const handleAddShareModal = () => {
    let deposit = 1000;
    openModal(
      'নতুন শেয়ার মূলধন জমা (Add Share Account)',
      <div className="space-y-4 text-xs">
        <div>
          <GatekeeperLookup />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">শেয়ার মূলধন জমা পরিমাণ (৳)</label>
          <input
            type="number"
            defaultValue={deposit}
            id="shareDepositInput"
            className="w-full rounded-lg border border-slate-300 p-2 text-sm font-mono"
            step="100"
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-700 hover:bg-emerald-800"
            onClick={() => {
              const el = document.getElementById('shareDepositInput') as HTMLInputElement;
              const val = Number(el?.value) || 1000;
              if (gatekeeperMember) {
                addShare({
                  accountNo: gatekeeperMember.accountNo,
                  customerName: gatekeeperMember.name,
                  somity: gatekeeperMember.somity,
                  deposit: val,
                  nominee: gatekeeperMember.nomineeName,
                });
                closeModal();
              }
            }}
          >
            শেয়ার জমা নিশ্চিত করুন
          </Button>
        </div>
      </div>
    );
  };

  const columns: Column<ShareAccount>[] = [
    {
      key: 'shareId',
      header: 'শেয়ার আইডি',
      render: (s) => <span className="font-mono font-bold text-slate-900 text-xs">{s.shareId}</span>,
    },
    {
      key: 'accountNo',
      header: 'সদস্য হিসাব নং',
      render: (s) => <span className="font-mono font-bold text-emerald-700 text-xs">{s.accountNo}</span>,
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম ও কেন্দ্র',
      render: (s) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{s.customerName}</div>
          <div className="text-[11px] text-slate-500">{s.somity}</div>
        </div>
      ),
    },
    {
      key: 'balance',
      header: 'শেয়ার মূলধন স্থিতি',
      render: (s) => <span className="font-bold text-slate-900 text-xs">{formatBDT(s.balance)}</span>,
    },
    {
      key: 'profitGet',
      header: 'লভ্যাংশ স্থিতি',
      render: (s) => <span className="font-mono text-emerald-700 text-xs">{formatBDT(s.profitGet)}</span>,
    },
    {
      key: 'status',
      header: 'অবস্থা',
      render: (s) => (
        <Badge variant={s.status === 'Active' ? 'success' : 'neutral'}>
          {s.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <PieChart className="w-4 h-4" />
            <span>শেয়ার ও মালিকানা মূলধন</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {language === 'bn' ? 'শেয়ার মূলধন ও লভ্যাংশ রেজিস্টার' : 'Share Capital & Dividends'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            মোট শেয়ার মূলধন: {formatBDT(shareList.reduce((acc, curr) => acc + curr.balance, 0))}
          </p>
        </div>

        <Button
          size="sm"
          onClick={handleAddShareModal}
          className="gap-1.5 bg-emerald-700 hover:bg-emerald-800"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>{language === 'bn' ? 'নতুন শেয়ার জমা' : 'Add Share Capital'}</span>
        </Button>
      </div>

      <DataGrid
        title={`সদস্যদের শেয়ার তালিকা (${shareList.length} টি)`}
        data={shareList}
        columns={columns}
        searchPlaceholder="শেয়ার আইডি, হিসাব নং বা নাম দিয়ে খুঁজুন..."
      />
    </div>
  );
};

