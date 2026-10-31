'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { ShareAccount } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { normalizeNumericInput } from '@/lib/localization';
import { Save, Search } from 'lucide-react';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';

interface ShareModuleViewProps {
  route?: string;
}

export const ShareModuleView: React.FC<ShareModuleViewProps> = ({
  route = '/accounts/share_ac_list',
}) => {
  const { language, shareList, addShare, gatekeeperMember, showToast, formatMoney, formatNum } = useErp();
  const isBn = language === 'bn';

  const [activeTab, setActiveTab] = useState<'list' | 'add'>(
    route === '/accounts/add_share_ac' ? 'add' : 'list'
  );
  const [inlineDepositStr, setInlineDepositStr] = useState<string>('1000');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (route === '/accounts/add_share_ac') {
      setActiveTab('add');
    } else {
      setActiveTab('list');
    }
  }, [route]);

  const inlineDeposit = parseFloat(normalizeNumericInput(inlineDepositStr)) || 0;

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast(isBn ? 'দয়া করে একজন সদস্য নির্বাচন করুন' : 'Please select a member first', 'error');
      return;
    }
    if (inlineDeposit <= 0) {
      showToast(
        isBn ? 'শেয়ার জমার পরিমাণ শূন্য হতে পারে না' : 'Share deposit amount cannot be zero',
        'error'
      );
      return;
    }

    addShare({
      accountNo: gatekeeperMember.accountNo,
      customerName: gatekeeperMember.name,
      somity: gatekeeperMember.somity,
      deposit: inlineDeposit,
      nominee: gatekeeperMember.nomineeName,
    });

    showToast(
      isBn
        ? `সদস্য ${gatekeeperMember.name}-এর শেয়ার মূলধন ${formatMoney(inlineDeposit)} সফলভাবে জমা হয়েছে!`
        : `Share capital ${formatMoney(inlineDeposit)} credited for ${gatekeeperMember.name}!`,
      'success'
    );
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
      header: isBn ? 'শেয়ার আইডি' : 'Share ID',
      render: (s) => <span className="font-mono font-bold text-slate-900 dark:text-white text-xs sm:text-[13px]">{s.shareId}</span>,
    },
    {
      key: 'accountNo',
      header: isBn ? 'সদস্য হিসাব নং' : 'Account No.',
      render: (s) => <span className="font-mono font-bold text-emerald-800 dark:text-emerald-400 text-xs sm:text-[13px]">{s.accountNo}</span>,
    },
    {
      key: 'customerName',
      header: isBn ? 'সদস্যের নাম ও কেন্দ্র' : 'Member & Center',
      render: (s) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-[13.5px]">{s.customerName}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">{s.somity}</div>
        </div>
      ),
    },
    {
      key: 'balance',
      header: isBn ? 'শেয়ার মূলধন স্থিতি' : 'Share Capital',
      align: 'right',
      render: (s) => <span className="font-bold font-financial tabular-nums text-slate-900 dark:text-white text-xs sm:text-sm">{formatMoney(s.balance)}</span>,
    },
    {
      key: 'profitGet',
      header: isBn ? 'লভ্যাংশ স্থিতি' : 'Dividend Balance',
      align: 'right',
      render: (s) => <span className="font-financial tabular-nums font-semibold text-emerald-800 dark:text-emerald-400 text-xs sm:text-sm">{formatMoney(s.profitGet)}</span>,
    },
    {
      key: 'status',
      header: isBn ? 'অবস্থা' : 'Status',
      align: 'center',
      render: (s) => (
        <Badge variant={s.status === 'Active' ? 'success' : 'neutral'}>
          {isBn ? (s.status === 'Active' ? 'সক্রিয়' : 'নিষ্ক্রিয়') : s.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-3.5">
      {/* Tab Switcher & Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-lg self-start text-xs sm:text-[13px]">
          <button
            type="button"
            onClick={() => setActiveTab('list')}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition cursor-pointer ${
              activeTab === 'list'
                ? 'bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            {isBn ? 'শেয়ার তালিকা' : 'Share Accounts'} ({formatNum(shareList.length)})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('add')}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition cursor-pointer ${
              activeTab === 'add'
                ? 'bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            + {isBn ? 'নতুন শেয়ার এন্ট্রি' : 'New Share Entry'}
          </button>
        </div>

        {activeTab === 'list' && (
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder={isBn ? 'শেয়ার আইডি বা নাম খুঁজুন...' : 'Search share ID or member...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-10 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 shadow-sm"
              />
            </div>
            <span className="text-xs sm:text-[13px] font-financial tabular-nums font-bold text-slate-700 dark:text-slate-300 hidden md:inline">
              {isBn ? 'মোট:' : 'Total:'} {formatMoney(totalShareCapital)}
            </span>
          </div>
        )}
      </div>

      {activeTab === 'add' ? (
        <div className="space-y-4">
          <GatekeeperLookup />

          <form onSubmit={handleInlineSubmit} className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm p-5 sm:p-6 space-y-5">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base sm:text-lg pb-2 border-b border-slate-100 dark:border-slate-800">
              {isBn ? 'শেয়ার মূলধন সার্টিফিকেট এন্ট্রি' : 'Share Capital Certificate Entry'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isBn ? 'শেয়ার জমার পরিমাণ (৳)' : 'Share Deposit Amount (৳)'} <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={inlineDepositStr}
                  onChange={(e) => setInlineDepositStr(normalizeNumericInput(e.target.value))}
                  required
                  className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 font-financial tabular-nums font-bold text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-sm"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isBn ? 'নমিনীর নাম' : 'Nominee Name'}
                </label>
                <input
                  type="text"
                  value={gatekeeperMember?.nomineeName || ''}
                  disabled
                  className="w-full h-10 rounded-lg border border-slate-200 dark:border-slate-800 px-3.5 py-2 bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs sm:text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <Button type="button" variant="outline" size="sm" onClick={() => setActiveTab('list')} className="h-10 px-5 font-bold rounded-lg text-xs sm:text-[13px]">
                {isBn ? 'বাতিল' : 'Cancel'}
              </Button>
              <Button type="submit" size="sm" className="h-10 px-6 gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs sm:text-[13px] shadow-md">
                <Save className="w-4 h-4" />
                <span>{isBn ? '✓ শেয়ার ইস্যু নিশ্চিত করুন' : '✓ Confirm Share Issue'}</span>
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
