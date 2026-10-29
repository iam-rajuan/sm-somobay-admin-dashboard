'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { FixedAsset } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Button } from '@/components/ui/Button';
import { formatBDT } from '@/lib/utils';
import { Building, PlusCircle } from 'lucide-react';

export const FixedAssetsView: React.FC = () => {
  const { language, assets, addAsset, openModal, closeModal } = useErp();

  const handleAddAssetModal = () => {
    openModal(
      'নতুন স্থায়ী সম্পদ যোগ (Add Fixed Asset)',
      <div className="space-y-4 text-xs">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">সম্পদের নাম ও মডেল</label>
          <input
            type="text"
            id="assetName"
            placeholder="যেমন: ডেল ডেস্কটপ কম্পিউটার"
            className="w-full rounded-lg border border-slate-300 p-2 text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">ক্রয়মূল্য (৳)</label>
          <input
            type="number"
            id="assetPurchase"
            defaultValue={45000}
            className="w-full rounded-lg border border-slate-300 p-2 text-xs font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">বিবরণ / স্পেসিফিকেশন</label>
          <textarea
            id="assetDesc"
            rows={2}
            placeholder="বিবরণ লিখুন..."
            className="w-full rounded-lg border border-slate-300 p-2 text-xs"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-700 hover:bg-emerald-800"
            onClick={() => {
              const nameEl = document.getElementById('assetName') as HTMLInputElement;
              const purEl = document.getElementById('assetPurchase') as HTMLInputElement;
              const descEl = document.getElementById('assetDesc') as HTMLTextAreaElement;

              if (nameEl?.value) {
                addAsset({
                  name: nameEl.value,
                  purchase: Number(purEl?.value) || 0,
                  description: descEl?.value || '',
                });
                closeModal();
              }
            }}
          >
            সম্পদ সংরক্ষণ করুন
          </Button>
        </div>
      </div>
    );
  };

  const columns: Column<FixedAsset>[] = [
    { key: 'id', header: 'সম্পদ আইডি', render: (a) => <span className="font-mono font-bold text-slate-900 text-xs">{a.id}</span> },
    { key: 'name', header: 'সম্পদের নাম ও স্পেসিফিকেশন', render: (a) => (
      <div>
        <div className="font-bold text-slate-900 text-xs">{a.name}</div>
        <div className="text-[11px] text-slate-500">{a.description}</div>
      </div>
    )},
    { key: 'purchase', header: 'ক্রয়মূল্য', render: (a) => <span className="font-mono text-slate-800 text-xs">{formatBDT(a.purchase)}</span> },
    { key: 'damage', header: 'অবচয় / ক্ষতি', render: (a) => <span className="font-mono text-rose-700 text-xs">{formatBDT(a.damage)}</span> },
    { key: 'balance', header: 'বর্তমান বইমূল্য (Book Value)', render: (a) => <span className="font-mono font-bold text-emerald-700 text-xs">{formatBDT(a.balance)}</span> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <Building className="w-4 h-4" />
            <span>স্থায়ী সম্পদ ও আসবাবপত্র রেজিস্টার</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {language === 'bn' ? 'স্থায়ী সম্পদ তালিকা (Fixed Assets Registry)' : 'Fixed Assets Register'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            সমিতির অফিস যন্ত্রপাতি, ভল্ট, কম্পিউটার ও আসবাবপত্রের তালিকা ও অবচয় খতিয়ান।
          </p>
        </div>

        <Button
          size="sm"
          onClick={handleAddAssetModal}
          className="gap-1.5 bg-emerald-700 hover:bg-emerald-800"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>নতুন সম্পদ যোগ</span>
        </Button>
      </div>

      <DataGrid
        title="স্থায়ী সম্পদ খতিয়ান তালিকা"
        data={assets}
        columns={columns}
        searchPlaceholder="সম্পদের নাম দিয়ে খুঁজুন..."
      />
    </div>
  );
};

