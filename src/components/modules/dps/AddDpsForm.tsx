'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { DPS_SCHEMES, ORGANIZATION_PROFILE } from '@/data/constants';
import { calculateDpsMaturity } from '@/lib/calculations';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { BadgePercent, ShieldCheck, ArrowLeft, Save } from 'lucide-react';

export const AddDpsForm: React.FC = () => {
  const { language, gatekeeperMember, addDps, navigateTo, navigateBack } = useErp();

  const [scheme, setScheme] = useState(DPS_SCHEMES[0]);
  const [perInstallment, setPerInstallment] = useState<number>(1000);
  const [installmentCount, setInstallmentCount] = useState<number>(60);
  const [profitPercent, setProfitPercent] = useState<number>(10);
  const [nomineeName, setNomineeName] = useState('');

  const maturity = calculateDpsMaturity({
    perInstallment,
    installmentCount,
    profitPercent,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      alert('অনুগ্রহ করে সদস্য নির্বাচন ও যাচাই করুন।');
      return;
    }

    addDps({
      accountNo: gatekeeperMember.accountNo,
      customerName: gatekeeperMember.name,
      somity: gatekeeperMember.somity,
      scheme,
      perInstallment,
      installmentCount,
      profitPercent,
      totalMaturity: maturity.totalMaturity,
      deposited: perInstallment,
      balance: perInstallment,
      expireDate: new Date(Date.now() + installmentCount * 30 * 86400000).toISOString().split('T')[0],
      nomineeName: nomineeName || gatekeeperMember.nomineeName,
    });

    navigateTo('/accounts/dps_ac_list');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {language === 'bn' ? 'নতুন ডিপিএস সঞ্চয় হিসাব ফরম' : 'Open New DPS Account'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            মেয়াদী ডিপিএস আমানত হিসাব ও মেয়াদান্তে মোট পাওনা নির্ধারণ।
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={navigateBack}
          className="gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'bn' ? 'পূর্ববর্তী পৃষ্ঠায় ফিরুন' : 'Back to Previous'}</span>
        </Button>
      </div>

      <div>
        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          ধাপ ১: ডিপিএস হিসাবধারীর সদস্য যাচাই
        </h3>
        <GatekeeperLookup />
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 sm:p-6 space-y-4">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            <BadgePercent className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>ধাপ ২: ডিপিএস স্কিম ও কিস্তির পরিমাণ</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">ডিপিএস স্কিম (DPS Scheme)</label>
            <select
              value={scheme}
              onChange={(e) => setScheme(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs"
            >
              {DPS_SCHEMES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">মনোনীত নমিনীর নাম</label>
            <input
              type="text"
              placeholder="নমিনীর নাম"
              value={nomineeName}
              onChange={(e) => setNomineeName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">প্রতি কিস্তির পরিমাণ (৳)</label>
            <input
              type="number"
              value={perInstallment}
              onChange={(e) => setPerInstallment(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs font-mono font-bold"
              min="100"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">মোট কিস্তি সংখ্যা (মাস)</label>
            <input
              type="number"
              value={installmentCount}
              onChange={(e) => setInstallmentCount(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs font-mono"
              min="12"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">মুনাফা হার %</label>
            <input
              type="number"
              value={profitPercent}
              onChange={(e) => setProfitPercent(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs font-mono"
              step="0.5"
              required
            />
          </div>
        </div>

        {/* Maturity preview */}
        <div className="bg-slate-900 dark:bg-slate-950 text-white rounded-xl p-4 grid grid-cols-3 gap-3 text-center border border-slate-800">
          <div>
            <span className="text-[10px] text-slate-400 block">মোট জমা হবে</span>
            <span className="text-sm font-bold text-slate-100">{formatBDT(maturity.totalDeposit)}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">প্রত্যাশিত মুনাফা</span>
            <span className="text-sm font-bold text-amber-400">{formatBDT(maturity.profitAmount)}</span>
          </div>
          <div>
            <span className="text-[10px] text-emerald-400 block font-semibold">মেয়াদান্তে মোট পাবেন</span>
            <span className="text-base font-extrabold text-emerald-300">{formatBDT(maturity.totalMaturity)}</span>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={() => navigateTo('/accounts/dps_ac_list')}>বাতিল</Button>
          <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white gap-2">
            <Save className="w-4 h-4" />
            <span>ডিপিএস হিসাব নিশ্চিত করুন</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

