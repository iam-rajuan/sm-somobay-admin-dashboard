'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { FixedAsset } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Button } from '@/components/ui/Button';
import { formatBDT } from '@/lib/utils';
import { Building, PlusCircle, Printer, ShieldCheck, ArrowDownRight, TrendingUp } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

interface FixedAssetsViewProps {
  route?: string;
}

export const FixedAssetsView: React.FC<FixedAssetsViewProps> = ({
  route = '/fixed_assets/fixed_asset_list',
}) => {
  const { language, assets, addAsset, openModal, closeModal, showToast } = useErp();

  // Dynamic Modal based on operation type
  const handleOpenAssetModal = (type: 'add' | 'purchase' | 'sale' | 'damage' | 'profit' = 'add') => {
    let title = 'নতুন স্থায়ী সম্পদ তালিকাভুক্তি (Add Fixed Asset)';
    if (type === 'purchase') title = 'স্থায়ী সম্পদ ক্রয় এন্ট্রি (Add Asset Purchase)';
    if (type === 'sale') title = 'স্থায়ী সম্পদ বিক্রয় / নিষ্পত্তি (Add Asset Sale)';
    if (type === 'damage') title = 'সম্পদ অবচয় ও ক্ষতিসাধন (Add Asset Damage/Depreciation)';
    if (type === 'profit') title = 'সম্পদের মূল্যবৃদ্ধি বা লাভ (Add Asset Profit/Appreciation)';

    openModal(
      title,
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const name = (document.getElementById('assetName') as HTMLInputElement)?.value || '';
          const val = Number((document.getElementById('assetPurchase') as HTMLInputElement)?.value || 0);
          const desc = (document.getElementById('assetDesc') as HTMLTextAreaElement)?.value || '';

          if (!name) {
            showToast('সম্পদের নাম আবশ্যক', 'warning');
            return;
          }

          if (type === 'add' || type === 'purchase') {
            addAsset({
              name,
              purchase: val,
              sale: 0,
              damage: 0,
              balance: val,
              description: desc || 'অফিস ফার্নিচার ও প্রযুক্তি সামগ্রী',
            });
            showToast(`সম্পদ "${name}" সফলভাবে রেজিস্টারে অন্তর্ভুক্ত হয়েছে!`, 'success');
          } else if (type === 'damage') {
            const assetToDamage = assets.find((a) => a.name === name) || assets[0];
            assetToDamage.damage += val;
            assetToDamage.balance = Math.max(0, assetToDamage.balance - val);
            showToast(`সম্পদ "${name}"-এর অবচয় ৳${val} সমন্বয় করা হয়েছে।`, 'info');
          } else if (type === 'sale') {
            const assetToSale = assets.find((a) => a.name === name) || assets[0];
            assetToSale.sale += val;
            assetToSale.balance = Math.max(0, assetToSale.balance - val);
            showToast(`সম্পদ "${name}" বিক্রয় বাবদ ৳${val} আদায় হয়েছে।`, 'success');
          }

          closeModal();
        }}
        className="space-y-4 text-xs"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            স্থায়ী সম্পদের নাম ও মডেল *
          </label>
          <input
            type="text"
            id="assetName"
            required
            placeholder="যেমন: ডেল ডেস্কটপ কম্পিউটার বা বাজাজ ডিসকভার মোটর সাইকেল"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {type === 'damage' ? 'অবচয় বা ক্ষতির পরিমাণ (৳) *' : type === 'sale' ? 'বিক্রয়মূল্য (৳) *' : 'ক্রয়মূল্য / বাজারমূল্য (৳) *'}
          </label>
          <input
            type="number"
            id="assetPurchase"
            defaultValue={type === 'damage' ? 2000 : 35000}
            min="100"
            required
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-sm font-mono font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">বিবরণ / স্পেসিফিকেশন ও অবস্থান</label>
          <textarea
            id="assetDesc"
            rows={2}
            placeholder="মডেল নম্বর, সিরিয়াল ও অফিস রুমের অবস্থান..."
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" type="button" onClick={closeModal}>বাতিল</Button>
          <Button type="submit" size="sm" className="bg-emerald-700 hover:bg-emerald-800">
            সংরক্ষণ ও অনুমোদন
          </Button>
        </div>
      </form>
    );
  };

  const totalPurchase = assets.reduce((s, a) => s + a.purchase, 0);
  const totalSale = assets.reduce((s, a) => s + a.sale, 0);
  const totalDamage = assets.reduce((s, a) => s + a.damage, 0);
  const totalValuation = assets.reduce((s, a) => s + a.balance, 0);

  const columns: Column<FixedAsset>[] = [
    {
      key: 'id',
      header: 'সম্পদ কোড',
      render: (a) => <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs">{a.id}</span>,
    },
    {
      key: 'name',
      header: 'সম্পদের নাম ও বিবরণ',
      render: (a) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{a.name}</div>
          <div className="text-slate-500 dark:text-slate-400 text-[11px] truncate max-w-xs">{a.description}</div>
        </div>
      ),
    },
    {
      key: 'purchase',
      header: 'মোট ক্রয়মূল্য',
      align: 'right',
      render: (a) => <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 text-xs">{formatBDT(a.purchase)}</span>,
    },
    {
      key: 'sale',
      header: 'বিক্রয় / আদায়',
      align: 'right',
      render: (a) => <span className="font-mono text-emerald-700 dark:text-emerald-400 text-xs">{formatBDT(a.sale)}</span>,
    },
    {
      key: 'damage',
      header: 'অবচয় / ক্ষয়ক্ষতি',
      align: 'right',
      render: (a) => <span className="font-mono text-rose-600 dark:text-rose-400 text-xs">{formatBDT(a.damage)}</span>,
    },
    {
      key: 'balance',
      header: 'বর্তমান বাজারমূল্য (Valuation)',
      align: 'right',
      render: (a) => (
        <span className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs">
          {formatBDT(a.balance)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      {/* Valuation Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className="p-2.5 bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-slate-500">মোট ক্রয়মূল্য</div>
          <div className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5">{formatBDT(totalPurchase)}</div>
        </div>
        <div className="p-2.5 bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-emerald-700 dark:text-emerald-400">বিক্রয় আদায়</div>
          <div className="text-sm font-mono font-bold text-emerald-800 dark:text-emerald-300 mt-0.5">{formatBDT(totalSale)}</div>
        </div>
        <div className="p-2.5 bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-rose-700 dark:text-rose-400">অবচয় ও ক্ষতি</div>
          <div className="text-sm font-mono font-bold text-rose-800 dark:text-rose-300 mt-0.5">{formatBDT(totalDamage)}</div>
        </div>
        <div className="p-2.5 bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs">
          <div className="text-[10px] uppercase font-semibold text-teal-800 dark:text-teal-300 font-bold">নিট সম্পদ মূল্যায়ন</div>
          <div className="text-sm font-mono font-bold text-teal-800 dark:text-teal-200 mt-0.5">{formatBDT(totalValuation)}</div>
        </div>
      </div>

      {/* Action Shortcut Pills & Add Button */}
      <div className="bg-white dark:bg-[#0b1324] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs flex items-center justify-between gap-2 overflow-x-auto text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => handleOpenAssetModal('purchase')}
            className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-medium transition cursor-pointer"
          >
            + ক্রয় এন্ট্রি
          </button>
          <button
            onClick={() => handleOpenAssetModal('sale')}
            className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-medium transition cursor-pointer"
          >
            + বিক্রয় এন্ট্রি
          </button>
          <button
            onClick={() => handleOpenAssetModal('damage')}
            className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-medium transition cursor-pointer"
          >
            + অবচয় এন্ট্রি
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="gap-1 text-xs h-7.5 px-2.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট</span>
          </Button>

          <Button
            size="sm"
            onClick={() => handleOpenAssetModal('add')}
            className="gap-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs h-7.5 px-3 shadow-xs"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ নতুন সম্পদ যোগ</span>
          </Button>
        </div>
      </div>

      {/* Valuation Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white dark:bg-[#0f172a] p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 dark:text-slate-400">মোট ক্রয়মূল্য (BDT)</div>
          <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">{formatBDT(totalPurchase)}</div>
        </div>
        <div className="p-3 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-xl border border-emerald-100 dark:border-emerald-900/50">
          <div className="text-xs text-emerald-700 dark:text-emerald-400">বিক্রয় আদায় (BDT)</div>
          <div className="text-lg font-black text-emerald-800 dark:text-emerald-300 mt-0.5">{formatBDT(totalSale)}</div>
        </div>
        <div className="p-3 bg-rose-50/70 dark:bg-rose-950/30 rounded-xl border border-rose-100 dark:border-rose-900/50">
          <div className="text-xs text-rose-700 dark:text-rose-400">অবচয় ও ক্ষতি (BDT)</div>
          <div className="text-lg font-black text-rose-800 dark:text-rose-300 mt-0.5">{formatBDT(totalDamage)}</div>
        </div>
        <div className="p-3 bg-teal-50/70 dark:bg-teal-950/30 rounded-xl border border-teal-100 dark:border-teal-900/50">
          <div className="text-xs text-teal-800 dark:text-teal-300 font-bold">নিট সম্পদ মূল্যায়ন</div>
          <div className="text-lg font-black text-teal-900 dark:text-teal-200 mt-0.5">{formatBDT(totalValuation)}</div>
        </div>
      </div>

      {/* Action Shortcut Pills */}
      <div className="bg-white dark:bg-[#0f172a] p-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-center gap-2 overflow-x-auto text-xs font-semibold custom-scrollbar">
        <button
          onClick={() => handleOpenAssetModal('purchase')}
          className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 whitespace-nowrap transition cursor-pointer border border-slate-200/80 dark:border-slate-700"
        >
          + সম্পদ ক্রয় এন্ট্রি
        </button>
        <button
          onClick={() => handleOpenAssetModal('sale')}
          className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 whitespace-nowrap transition cursor-pointer border border-slate-200/80 dark:border-slate-700"
        >
          + সম্পদ বিক্রয় এন্ট্রি
        </button>
        <button
          onClick={() => handleOpenAssetModal('damage')}
          className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 whitespace-nowrap transition cursor-pointer border border-slate-200/80 dark:border-slate-700"
        >
          + অবচয় ও ক্ষয়ক্ষতি
        </button>
      </div>

      {/* Data Grid */}
      <DataGrid
        data={assets}
        columns={columns}
        searchPlaceholder="স্থায়ী সম্পদের নাম বা বিবরণ দিয়ে খুঁজুন..."
        exportFilename="fixed_assets_register"
      />
    </div>
  );
};
