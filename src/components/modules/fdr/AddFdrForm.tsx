'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { FDR_SCHEMES, ORGANIZATION_PROFILE } from '@/data/constants';
import { calculateFdrProfit } from '@/lib/calculations';
import { normalizeNumericInput } from '@/lib/localization';
import { Button } from '@/components/ui/Button';
import { Landmark, ShieldCheck, Save, ArrowLeft } from 'lucide-react';

export const AddFdrForm: React.FC = () => {
  const { language, gatekeeperMember, addFdr, navigateTo, showToast, formatMoney, formatNum } = useErp();
  const isBn = language === 'bn';

  const [scheme, setScheme] = useState(FDR_SCHEMES[0]);
  const [openingAmountStr, setOpeningAmountStr] = useState<string>('200000');
  const [profitPercentStr, setProfitPercentStr] = useState<string>('12');
  const [monthsStr, setMonthsStr] = useState<string>('24');

  const openingAmount = Math.max(10000, parseFloat(normalizeNumericInput(openingAmountStr)) || 0);
  const profitPercent = Math.max(0, parseFloat(normalizeNumericInput(profitPercentStr)) || 0);
  const months = Math.max(1, parseInt(normalizeNumericInput(monthsStr), 10) || 1);

  const profit = calculateFdrProfit({
    principal: openingAmount,
    profitPercent,
    months,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast(
        isBn ? 'অনুগ্রহ করে সদস্য নির্বাচন ও যাচাই করুন।' : 'Please select and verify a member first.',
        'error'
      );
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

    showToast(
      isBn
        ? `এফডিআর মেয়াদী আমানত হিসাব সফলভাবে খোলা হয়েছে! সদস্য: ${gatekeeperMember.name}, স্থিতি: ${formatMoney(openingAmount)}`
        : `FDR Account opened successfully for ${gatekeeperMember.name}: ${formatMoney(openingAmount)}!`,
      'success'
    );

    navigateTo('/accounts/fdr_ac_list');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs sm:text-[13px] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4.5 h-4.5" />
            <span>{isBn ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {isBn ? 'নতুন এফডিআর মেয়াদী আমানত ফরম' : 'Open New FDR Fixed Deposit'}
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            {isBn
              ? 'এককালীন এক বা একাধিক বছর মেয়াদী সঞ্চয় ও মাসিক/মেয়াদান্তে মুনাফা বণ্টন।'
              : 'Term fixed deposit opening and profit schedule simulation.'}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => navigateTo('/accounts/fdr_ac_list')}
          className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-xl gap-2 text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isBn ? 'এফডিআর তালিকায় ফিরুন' : 'Back to FDR List'}</span>
        </Button>
      </div>

      <div>
        <h3 className="text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
          {isBn ? 'ধাপ ১: আমানতকারী সদস্য যাচাই' : 'Step 1: Member Verification'}
        </h3>
        <GatekeeperLookup />
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-5">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3.5">
          <Landmark className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
          <span>{isBn ? 'ধাপ ২: এফডিআর মেয়াদ ও টাকার অংক' : 'Step 2: FDR Scheme & Terms'}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'এফডিআর স্কিম' : 'FDR Scheme'}
            </label>
            <select
              value={scheme}
              onChange={(e) => setScheme(e.target.value)}
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-semibold shadow-2xs"
            >
              {FDR_SCHEMES.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'আমানতের পরিমাণ (৳)' : 'Deposit Amount (৳)'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={openingAmountStr}
              onChange={(e) => setOpeningAmountStr(normalizeNumericInput(e.target.value))}
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono font-bold shadow-2xs"
              required
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'মুনাফা হার %' : 'Profit Rate %'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={profitPercentStr}
              onChange={(e) => setProfitPercentStr(normalizeNumericInput(e.target.value))}
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
              required
            />
          </div>
        </div>

        <div className="bg-slate-900 dark:bg-slate-950 text-white rounded-2xl p-5 sm:p-6 grid grid-cols-3 gap-4 text-center border border-slate-800 shadow-md">
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
            <span className="text-xs text-slate-400 block font-bold mb-1">{isBn ? 'মাসিক মুনাফা' : 'Monthly Profit'}</span>
            <span className="text-base sm:text-lg font-bold font-mono text-amber-400">{formatMoney(profit.monthlyProfit)}</span>
          </div>
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
            <span className="text-xs text-slate-400 block font-bold mb-1">{isBn ? 'মোট অর্জিত মুনাফা' : 'Total Profit'}</span>
            <span className="text-base sm:text-lg font-bold font-mono text-sky-400">{formatMoney(profit.totalProfit)}</span>
          </div>
          <div className="bg-emerald-950/60 p-3.5 rounded-xl border border-emerald-500/40">
            <span className="text-xs text-emerald-300 block font-bold mb-1">{isBn ? 'মেয়াদান্তে মোট স্থিতি' : 'Total at Maturity'}</span>
            <span className="text-base sm:text-lg font-extrabold font-mono text-emerald-300">{formatMoney(profit.finalAmount)}</span>
          </div>
        </div>

        <div className="flex justify-end gap-3.5 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" onClick={() => navigateTo('/accounts/fdr_ac_list')} className="h-11 px-5 text-xs sm:text-[13px] font-bold rounded-xl">
            {isBn ? 'বাতিল' : 'Cancel'}
          </Button>
          <Button type="submit" className="h-11 px-8 bg-emerald-700 hover:bg-emerald-800 text-white gap-2 font-bold rounded-xl text-xs sm:text-sm cursor-pointer shadow-md">
            <Save className="w-4 h-4" />
            <span>{isBn ? '✓ এফডিআর হিসাব সংরক্ষণ করুন' : '✓ Confirm FDR Account'}</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
