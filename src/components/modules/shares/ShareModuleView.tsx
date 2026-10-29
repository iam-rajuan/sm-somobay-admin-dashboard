'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { ShareAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT } from '@/lib/utils';
import { PieChart, PlusCircle, ShieldCheck, CheckCircle2, Save, Search } from 'lucide-react';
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
  const [searchTerm, setSearchTerm] = useState('');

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

  const filtered = shareList.filter((s) => {
    const q = searchTerm.toLowerCase().trim();
    return (
      !q ||
      s.shareId.toLowerCase().includes(q) ||
      s.accountNo.toLowerCase().includes(q) ||
      s.customerName.toLowerCase().includes(q)
    );
  });

  const totalShareCapital = filtered.reduce((acc, curr) => acc + curr.balance, 0);

  const columns: Column<ShareAccount>[] = [
    {
      key: 'shareId',
      header: 'শেয়ার আইডি',
      render: (s) => <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">{s.shareId}</span>,
    },
    {
      key: 'accountNo',
      header: 'সদস্য হিসাব নং',
      render: (s) => <span className="font-mono font-bold text-emerald-800 dark:text-emerald-400 text-xs">{s.accountNo}</span>,
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম ও কেন্দ্র',
      render: (s) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{s.customerName}</div>
          <div className="text-[10px] text-slate-400">{s.somity}</div>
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
      render: (s) => <span className="font-mono font-semibold text-emerald-800 dark:text-emerald-400 text-xs">{formatBDT(s.profitGet)}</span>,
    },
    {
      key: 'status',
      header: 'অবস্থা',
      align: 'center',
      render: (s) => (
        <Badge variant={s.status === 'Active' ? 'success' : 'neutral'}>
          {s.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      {/* Tab Switcher & Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 sm:p-3 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-md self-start text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('list')}
            className={`px-3 py-1 rounded font-bold transition cursor-pointer ${
              activeTab === 'list'
                ? 'bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            শেয়ার তালিকা ({shareList.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('add')}
            className={`px-3 py-1 rounded font-bold transition cursor-pointer ${
              activeTab === 'add'
                ? 'bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            + নতুন শেয়ার এন্ট্রি
          </button>
        </div>

        {activeTab === 'list' && (
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
              <input
                type="text"
                placeholder="শেয়ার আইডি বা নাম খুঁজুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded pl-8 pr-3 py-1 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
            <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 hidden md:inline">
              মোট: {formatBDT(totalShareCapital)}
            </span>
          </div>
        )}
      </div>

      {activeTab === 'add' ? (
        <div className="space-y-3">
          <GatekeeperLookup />

          <form onSubmit={handleInlineSubmit} className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs p-4 space-y-3 text-xs">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              শেয়ার মূলধন সার্টিফিকেট এন্ট্রি
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  শেয়ার জমার পরিমাণ (৳) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  value={inlineDeposit}
                  onChange={(e) => setInlineDeposit(Number(e.target.value))}
                  min="100"
                  step="100"
                  required
                  className="w-full rounded border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-mono text-sm bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  নমিনীর নাম
                </label>
                <input
                  type="text"
                  value={gatekeeperMember?.nomineeName || ''}
                  disabled
                  className="w-full rounded border border-slate-200 dark:border-slate-800 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <Button type="button" variant="outline" size="sm" onClick={() => setActiveTab('list')}>
                বাতিল
              </Button>
              <Button type="submit" size="sm" className="gap-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold">
                <Save className="w-3.5 h-3.5" />
                <span>শেয়ার ইস্যু নিশ্চিত করুন</span>
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <DataGrid
          data={filtered}
          columns={columns}
          hideHeader={true}
        />
      )}
    </div>
  );
};
