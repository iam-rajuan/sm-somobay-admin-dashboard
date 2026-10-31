'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { FixedAsset } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Button } from '@/components/ui/Button';
import { normalizeNumericInput } from '@/lib/localization';
import { PlusCircle, Printer } from 'lucide-react';

interface FixedAssetsViewProps {
  route?: string;
}

export const FixedAssetsView: React.FC<FixedAssetsViewProps> = ({
  route = '/fixed_assets/fixed_asset_list',
}) => {
  const { language, assets, addAsset, openModal, closeModal, showToast, formatMoney, formatNum } = useErp();
  const isBn = language === 'bn';

  // Dynamic Modal based on operation type
  const handleOpenAssetModal = (type: 'add' | 'purchase' | 'sale' | 'damage' | 'profit' = 'add') => {
    let title = isBn ? 'নতুন স্থায়ী সম্পদ তালিকাভুক্তি' : 'Add New Fixed Asset';
    if (type === 'purchase') title = isBn ? 'স্থায়ী সম্পদ ক্রয় এন্ট্রি' : 'Asset Purchase Entry';
    if (type === 'sale') title = isBn ? 'স্থায়ী সম্পদ বিক্রয় / নিষ্পত্তি' : 'Asset Sale / Disposal';
    if (type === 'damage') title = isBn ? 'সম্পদ অবচয় ও ক্ষতিসাধন' : 'Asset Depreciation / Write-off';
    if (type === 'profit') title = isBn ? 'সম্পদের মূল্যবৃদ্ধি বা লাভ' : 'Asset Revaluation Profit';

    openModal(
      title,
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const name = (document.getElementById('assetName') as HTMLInputElement)?.value || '';
          const rawVal = (document.getElementById('assetPurchase') as HTMLInputElement)?.value || '0';
          const val = parseFloat(normalizeNumericInput(rawVal)) || 0;
          const desc = (document.getElementById('assetDesc') as HTMLTextAreaElement)?.value || '';

          if (!name) {
            showToast(isBn ? 'সম্পদের নাম আবশ্যক' : 'Asset name is required', 'warning');
            return;
          }

          if (type === 'add' || type === 'purchase') {
            addAsset({
              name,
              purchase: val,
              sale: 0,
              damage: 0,
              balance: val,
              description: desc || (isBn ? 'অফিস ফার্নিচার ও প্রযুক্তি সামগ্রী' : 'Office equipment and technology assets'),
            });
            showToast(
              isBn ? `সম্পদ "${name}" সফলভাবে রেজিস্টারে অন্তর্ভুক্ত হয়েছে!` : `Asset "${name}" added to register!`,
              'success'
            );
          } else if (type === 'damage') {
            const assetToDamage = assets.find((a) => a.name === name) || assets[0];
            if (assetToDamage) {
              assetToDamage.damage += val;
              assetToDamage.balance = Math.max(0, assetToDamage.balance - val);
            }
            showToast(
              isBn ? `সম্পদ "${name}"-এর অবচয় ${formatMoney(val)} সমন্বয় করা হয়েছে।` : `Depreciation of ${formatMoney(val)} adjusted for "${name}".`,
              'info'
            );
          } else if (type === 'sale') {
            const assetToSale = assets.find((a) => a.name === name) || assets[0];
            if (assetToSale) {
              assetToSale.sale += val;
              assetToSale.balance = Math.max(0, assetToSale.balance - val);
            }
            showToast(
              isBn ? `সম্পদ "${name}" বিক্রয় বাবদ ${formatMoney(val)} আদায় হয়েছে।` : `Disposal recovery of ${formatMoney(val)} recorded for "${name}".`,
              'success'
            );
          }

          closeModal();
        }}
        className="space-y-4 sm:space-y-5 text-xs sm:text-[13px] font-sans dark:text-slate-200"
      >
        <div>
          <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            {isBn ? 'স্থায়ী সম্পদের নাম ও মডেল *' : 'Asset Name & Model *'}
          </label>
          <input
            type="text"
            id="assetName"
            required
            placeholder={isBn ? 'যেমন: ডেল ডেস্কটপ কম্পিউটার বা অফিস আসবাবপত্র' : 'e.g. Dell Workstation or Office Furniture'}
            className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
        </div>

        <div>
          <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            {type === 'damage'
              ? (isBn ? 'অবচয় বা ক্ষতির পরিমাণ (৳) *' : 'Depreciation / Loss Amount (৳) *')
              : type === 'sale'
              ? (isBn ? 'বিক্রয়মূল্য (৳) *' : 'Sale Value (৳) *')
              : (isBn ? 'ক্রয়মূল্য / বাজারমূল্য (৳) *' : 'Purchase / Market Value (৳) *')}
          </label>
          <input
            type="text"
            inputMode="numeric"
            id="assetPurchase"
            defaultValue={type === 'damage' ? 2000 : 35000}
            required
            className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-lg font-mono font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
        </div>

        <div>
          <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            {isBn ? 'বিবরণ / স্পেসিফিকেশন ও অবস্থান' : 'Description / Location'}
          </label>
          <textarea
            id="assetDesc"
            rows={2}
            placeholder={isBn ? 'মডেল নম্বর, সিরিয়াল ও অফিস রুমের অবস্থান...' : 'Serial number, model & location...'}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
        </div>

        <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" type="button" onClick={closeModal} className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-lg">
            {isBn ? 'বাতিল' : 'Cancel'}
          </Button>
          <Button type="submit" size="sm" className="h-10 px-6 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg text-xs sm:text-[13px] cursor-pointer shadow-xs">
            {isBn ? '✓ সংরক্ষণ ও অনুমোদন' : '✓ Confirm & Save'}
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
      header: isBn ? 'সম্পদ কোড' : 'Asset Code',
      render: (a) => <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-[13px]">{a.id}</span>,
    },
    {
      key: 'name',
      header: isBn ? 'সম্পদের নাম ও বিবরণ' : 'Asset Name & Details',
      render: (a) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-[13.5px]">{a.name}</div>
          <div className="text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs truncate max-w-xs">{a.description}</div>
        </div>
      ),
    },
    {
      key: 'purchase',
      header: isBn ? 'মোট ক্রয়মূল্য' : 'Cost of Acquisition',
      align: 'right',
      render: (a) => <span className="font-financial font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">{formatMoney(a.purchase)}</span>,
    },
    {
      key: 'sale',
      header: isBn ? 'বিক্রয় / আদায়' : 'Disposal Value',
      align: 'right',
      render: (a) => <span className="font-financial text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm">{formatMoney(a.sale)}</span>,
    },
    {
      key: 'damage',
      header: isBn ? 'অবচয় / ক্ষয়ক্ষতি' : 'Depreciation',
      align: 'right',
      render: (a) => <span className="font-financial text-rose-600 dark:text-rose-400 text-xs sm:text-sm">{formatMoney(a.damage)}</span>,
    },
    {
      key: 'balance',
      header: isBn ? 'বর্তমান বাজারমূল্য (Valuation)' : 'Current Book Valuation',
      align: 'right',
      render: (a) => (
        <span className="font-financial font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">
          {formatMoney(a.balance)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Valuation Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-xs sm:text-sm">
        <div className="p-3.5 sm:p-4 bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm">
          <div className="text-xs uppercase font-bold text-slate-500 mb-1">
            {isBn ? 'মোট ক্রয়মূল্য' : 'Total Acquisition Cost'}
          </div>
          <div className="text-base sm:text-lg font-financial font-semibold text-slate-900 dark:text-white">{formatMoney(totalPurchase)}</div>
        </div>
        <div className="p-3.5 sm:p-4 bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm">
          <div className="text-xs uppercase font-bold text-emerald-700 dark:text-emerald-400 mb-1">
            {isBn ? 'বিক্রয় আদায়' : 'Total Disposal Value'}
          </div>
          <div className="text-base sm:text-lg font-financial font-semibold text-emerald-700 dark:text-emerald-400">{formatMoney(totalSale)}</div>
        </div>
        <div className="p-3.5 sm:p-4 bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm">
          <div className="text-xs uppercase font-bold text-rose-700 dark:text-rose-400 mb-1">
            {isBn ? 'অবচয় ও ক্ষতি' : 'Total Depreciation'}
          </div>
          <div className="text-base sm:text-lg font-financial font-semibold text-rose-600 dark:text-rose-400">{formatMoney(totalDamage)}</div>
        </div>
        <div className="p-3.5 sm:p-4 bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm">
          <div className="text-xs uppercase font-bold text-teal-800 dark:text-teal-300 mb-1">
            {isBn ? 'নিট সম্পদ মূল্যায়ন' : 'Net Book Value'}
          </div>
          <div className="text-base sm:text-lg font-financial font-semibold text-teal-700 dark:text-teal-300">{formatMoney(totalValuation)}</div>
        </div>
      </div>

      {/* Action Shortcut Pills & Add Button */}
      <div className="bg-white dark:bg-[#0b1324] p-3 sm:p-3.5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm flex items-center justify-between gap-3 overflow-x-auto text-xs sm:text-[13px]">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleOpenAssetModal('purchase')}
            className="h-9 px-3.5 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium transition cursor-pointer"
          >
            + {isBn ? 'ক্রয় এন্ট্রি' : 'Purchase'}
          </button>
          <button
            onClick={() => handleOpenAssetModal('sale')}
            className="h-9 px-3.5 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium transition cursor-pointer"
          >
            + {isBn ? 'বিক্রয় এন্ট্রি' : 'Disposal'}
          </button>
          <button
            onClick={() => handleOpenAssetModal('damage')}
            className="h-9 px-3.5 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium transition cursor-pointer"
          >
            + {isBn ? 'অবচয় এন্ট্রি' : 'Depreciation'}
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-lg gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{isBn ? 'প্রিন্ট' : 'Print'}</span>
          </Button>

          <Button
            size="sm"
            onClick={() => handleOpenAssetModal('add')}
            className="h-10 px-5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-[13px] rounded-lg gap-2 shadow-xs cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{isBn ? '+ নতুন সম্পদ যোগ' : '+ Add Asset'}</span>
          </Button>
        </div>
      </div>

      {/* Data Grid */}
      <DataGrid
        data={assets}
        columns={columns}
        searchPlaceholder={isBn ? 'স্থায়ী সম্পদের নাম বা বিবরণ দিয়ে খুঁজুন...' : 'Search asset name or description...'}
        exportFilename="fixed_assets_register"
      />
    </div>
  );
};
