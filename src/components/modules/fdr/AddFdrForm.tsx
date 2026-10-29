'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { FDR_SCHEMES, ORGANIZATION_PROFILE } from '@/data/constants';
import { calculateFdrProfit } from '@/lib/calculations';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Landmark, ShieldCheck, ArrowLeft, Save } from 'lucide-react';

export const AddFdrForm: React.FC = () => {
  const { language, gatekeeperMember, addFdr, navigateTo, navigateBack } = useErp();

  const [scheme, setScheme] = useState(FDR_SCHEMES[0]);
  const [openingAmount, setOpeningAmount] = useState<number>(200000);
  const [profitPercent, setProfitPercent] = useState<number>(12);
  const [months, setMonths] = useState<number>(24);

  const profit = calculateFdrProfit({
    principal: openingAmount,
    profitPercent,
    months,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      alert('অনুগ্রহ করে সদস্য নির্বাচন ও যাচাই করুন।');
      return;
    }

    addFdr({
      accountNo: gatekeeperMember.accountNo,
      customerName: gatekeeperMember.name,
      scheme,
      type: 'Monthly',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + months * 30 * 86400000).toISOString().split('T')[0],
      openingAmount,
      profitPercent,
      balance: openingAmount,
    });

    navigateTo('/accounts/fdr_ac_list');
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
            {language === 'bn' ? 'নতুন এফডিআর মেয়াদী আমানত ফরম' : 'Open New FDR Fixed Deposit'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            এককালীন এক বা একাধিক বছর মেয়াদী সঞ্চয় ও মাসিক/মেয়াদান্তে মুনাফা বণ্টন।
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
          ধাপ ১: আমানতকারী সদস্য যাচাই
        </h3>
        <GatekeeperLookup />
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 sm:p-6 space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <Landmark className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>ধাপ ২: এফডিআর মেয়াদ ও টাকার অংক</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">এফডিআর স্কিম (Scheme)</label>
            <select
              value={scheme}
              onChange={(e) => setScheme(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs"
            >
              {FDR_SCHEMES.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">আমানতের পরিমাণ (৳)</label>
            <input
              type="number"
              value={openingAmount}
              onChange={(e) => setOpeningAmount(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs font-mono font-bold"
              min="10000"
              step="5000"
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

        <div className="bg-slate-900 dark:bg-slate-950 text-white rounded-xl p-4 grid grid-cols-3 gap-3 text-center border border-slate-800">
          <div>
            <span className="text-[10px] text-slate-400 block">মাসিক মুনাফা</span>
            <span className="text-sm font-bold text-amber-400">{formatBDT(profit.monthlyProfit)}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">মোট অর্জিত মুনাফা</span>
            <span className="text-sm font-bold text-sky-400">{formatBDT(profit.totalProfit)}</span>
          </div>
          <div>
            <span className="text-[10px] text-emerald-400 block font-semibold">মেয়াদান্তে মোট স্থিতি</span>
            <span className="text-base font-extrabold text-emerald-300">{formatBDT(profit.finalAmount)}</span>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={() => navigateTo('/accounts/fdr_ac_list')}>বাতিল</Button>
          <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white gap-2">
            <Save className="w-4 h-4" />
            <span>এফডিআর হিসাব সংরক্ষণ করুন</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

