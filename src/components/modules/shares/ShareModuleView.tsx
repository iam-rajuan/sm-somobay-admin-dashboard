'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { ShareAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT } from '@/lib/utils';
import { PieChart, PlusCircle, ShieldCheck, CheckCircle2, Save } from 'lucide-react';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';

interface ShareModuleViewProps {
  route?: string;
}

export const ShareModuleView: React.FC<ShareModuleViewProps> = ({
  route = '/accounts/share_ac_list',
}) => {
  const { language, shareList, addShare, gatekeeperMember, showToast } = useErp();
  const [activeTab, setActiveTab] = useState<'list' | 'add'>(
    route === '/accounts/add_share_ac' ? 'add' : 'list'
  );
  const [inlineDeposit, setInlineDeposit] = useState<number>(1000);

  useEffect(() => {
    if (route === '/accounts/add_share_ac') {
      setActiveTab('add');
    } else {
      setActiveTab('list');
    }
  }, [route]);

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast('দয়া করে একজন সদস্য নির্বাচন করুন', 'error');
      return;
    }
    if (inlineDeposit <= 0) {
      showToast('শেয়ার জমার পরিমাণ শূন্য হতে পারে না', 'error');
      return;
    }

    addShare({
      accountNo: gatekeeperMember.accountNo,
      customerName: gatekeeperMember.name,
      somity: gatekeeperMember.somity,
      deposit: inlineDeposit,
      nominee: gatekeeperMember.nomineeName,
    });

    showToast(`সদস্য ${gatekeeperMember.name}-এর শেয়ার মূলধন ৳${inlineDeposit} সফলভাবে জমা হয়েছে!`, 'success');
    setActiveTab('list');
  };

  const columns: Column<ShareAccount>[] = [
    {
      key: 'shareId',
      header: 'শেয়ার আইডি',
      render: (s) => <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">{s.shareId}</span>,
    },
    {
      key: 'accountNo',
      header: 'সদস্য হিসাব নং',
      render: (s) => <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 text-xs">{s.accountNo}</span>,
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম ও কেন্দ্র',
      render: (s) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{s.customerName}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">{s.somity}</div>
        </div>
      ),
    },
    {
      key: 'balance',
      header: 'শেয়ার মূলধন স্থিতি',
      align: 'right',
      render: (s) => <span className="font-bold font-mono text-slate-900 dark:text-white text-xs">{formatBDT(s.balance)}</span>,
    },
    {
      key: 'profitGet',
      header: 'লভ্যাংশ স্থিতি',
      align: 'right',
      render: (s) => <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 text-xs">{formatBDT(s.profitGet)}</span>,
    },
    {
      key: 'status',
      header: 'অবস্থা',
      align: 'center',
      render: (s) => (
        <div className="flex justify-center">
          <Badge variant={s.status === 'Active' ? 'success' : 'neutral'}>
            {s.status}
          </Badge>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <PieChart className="w-4 h-4" />
            <span>শেয়ার ও মালিকানা মূলধন শাখা (Share Capital Module)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {language === 'bn' ? 'শেয়ার মূলধন ও লভ্যাংশ রেজিস্টার' : 'Share Capital & Dividends'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            মোট শেয়ার মূলধন স্থিতি: <strong className="text-emerald-700 dark:text-emerald-400 font-mono">{formatBDT(shareList.reduce((acc, curr) => acc + curr.balance, 0))}</strong>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={activeTab === 'list' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('list')}
            className={activeTab === 'list' ? 'bg-slate-900 dark:bg-slate-800 text-white' : ''}
          >
            শেয়ার তালিকা ({shareList.length})
          </Button>
          <Button
            size="sm"
            variant={activeTab === 'add' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('add')}
            className={`gap-1.5 ${
              activeTab === 'add' ? 'bg-emerald-700 hover:bg-emerald-800 text-white' : ''
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ নতুন শেয়ার জমা</span>
          </Button>
        </div>
      </div>

      {/* Inline Form matching /accounts/add_share_ac */}
      {activeTab === 'add' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <PieChart className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>সদস্যের নতুন শেয়ার মূলধন জমা ফরম</span>
            </h3>
            <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
              শেয়ার প্রতি মূল্য ৳১০০
            </span>
          </div>

          <form onSubmit={handleInlineSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                ধাপ ১: সদস্যের হিসাব নির্বাচন করুন (Gatekeeper Account Lookup) *
              </label>
              <GatekeeperLookup />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  শেয়ার জমা পরিমাণ (৳) *
                </label>
                <input
                  type="number"
                  min="100"
                  step="100"
                  required
                  value={inlineDeposit}
                  onChange={(e) => setInlineDeposit(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-2.5 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                  মোট শেয়ার সংখ্যা: {(inlineDeposit / 100).toFixed(0)} টি শেয়ার
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  শাখা ও ভাউচার পোস্টিং
                </label>
                <input
                  type="text"
                  disabled
                  value="MB - প্রধান কার্যালয় ক্যাশ কাউন্টার"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-2.5 text-xs text-slate-600 dark:text-slate-400"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActiveTab('list')}
              >
                বাতিল
              </Button>
              <Button
                type="submit"
                size="sm"
                className="gap-2 bg-emerald-700 hover:bg-emerald-800 text-white"
              >
                <Save className="w-3.5 h-3.5" />
                <span>শেয়ার জমা নিশ্চিত করুন</span>
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Share Account DataGrid */}
      <DataGrid
        title={`সদস্যদের শেয়ার ও মালিকানা রেজিস্টার (${shareList.length} টি হিসাব)`}
        data={shareList}
        columns={columns}
        searchPlaceholder="শেয়ার আইডি, হিসাব নং বা নাম দিয়ে খুঁজুন..."
        exportFilename="somity_share_accounts.csv"
      />
    </div>
  );
};
