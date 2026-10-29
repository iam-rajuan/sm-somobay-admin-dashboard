'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { DPS_SCHEMES, ORGANIZATION_PROFILE } from '@/data/constants';
import { calculateDpsMaturity } from '@/lib/calculations';
import { normalizeNumericInput } from '@/lib/localization';
import { Button } from '@/components/ui/Button';
import { BadgePercent, ShieldCheck, Save, ArrowLeft } from 'lucide-react';

export const AddDpsForm: React.FC = () => {
  const { language, gatekeeperMember, addDps, navigateTo, showToast, formatMoney, formatNum } = useErp();
  const isBn = language === 'bn';

  const [scheme, setScheme] = useState(DPS_SCHEMES[0]);
  const [perInstallmentStr, setPerInstallmentStr] = useState<string>('1000');
  const [installmentCountStr, setInstallmentCountStr] = useState<string>('60');
  const [profitPercentStr, setProfitPercentStr] = useState<string>('10');
  const [nomineeName, setNomineeName] = useState('');

  const perInstallment = Math.max(100, parseFloat(normalizeNumericInput(perInstallmentStr)) || 0);
  const installmentCount = Math.max(1, parseInt(normalizeNumericInput(installmentCountStr), 10) || 1);
  const profitPercent = Math.max(0, parseFloat(normalizeNumericInput(profitPercentStr)) || 0);

  const maturity = calculateDpsMaturity({
    perInstallment,
    installmentCount,
    profitPercent,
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

    showToast(
      isBn
        ? `ডিপিএস হিসাব সফলভাবে খোলা হয়েছে! সদস্য: ${gatekeeperMember.name}`
        : `DPS Account opened successfully for ${gatekeeperMember.name}!`,
      'success'
    );

    navigateTo('/accounts/dps_ac_list');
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
            {isBn ? 'নতুন ডিপিএস সঞ্চয় হিসাব ফরম' : 'Open New DPS Account'}
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            {isBn
              ? 'মেয়াদী ডিপিএস আমানত হিসাব ও মেয়াদান্তে মোট পাওনা নির্ধারণ।'
              : 'Term DPS deposit setup and maturity calculation.'}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => navigateTo('/accounts/dps_ac_list')}
          className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-xl gap-2 text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isBn ? 'ডিপিএস তালিকায় ফিরুন' : 'Back to DPS List'}</span>
        </Button>
      </div>

      <div>
        <h3 className="text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
          {isBn ? 'ধাপ ১: ডিপিএস হিসাবধারীর সদস্য যাচাই' : 'Step 1: Member Gatekeeper Lookup'}
        </h3>
        <GatekeeperLookup />
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base flex items-center gap-2">
            <BadgePercent className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
            <span>{isBn ? 'ধাপ ২: ডিপিএস স্কিম ও কিস্তির পরিমাণ' : 'Step 2: DPS Scheme & Installment Terms'}</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'ডিপিএস স্কিম' : 'DPS Scheme'}
            </label>
            <select
              value={scheme}
              onChange={(e) => setScheme(e.target.value)}
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-semibold shadow-2xs"
            >
              {DPS_SCHEMES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'মনোনীত নমিনীর নাম' : 'Nominee Name'}
            </label>
            <input
              type="text"
              placeholder={isBn ? 'নমিনীর নাম' : 'Nominee Name'}
              value={nomineeName}
              onChange={(e) => setNomineeName(e.target.value)}
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'প্রতি কিস্তির পরিমাণ (৳)' : 'Installment Amount (৳)'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={perInstallmentStr}
              onChange={(e) => setPerInstallmentStr(normalizeNumericInput(e.target.value))}
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono font-bold shadow-2xs"
              required
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'মোট কিস্তি সংখ্যা (মাস)' : 'Total Installments (Months)'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={installmentCountStr}
              onChange={(e) => setInstallmentCountStr(normalizeNumericInput(e.target.value))}
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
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

        {/* Maturity preview */}
        <div className="bg-slate-900 dark:bg-slate-950 text-white rounded-2xl p-5 sm:p-6 grid grid-cols-3 gap-4 text-center border border-slate-800 shadow-md">
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
            <span className="text-xs text-slate-400 block font-bold mb-1">{isBn ? 'মোট জমা হবে' : 'Total Deposit'}</span>
            <span className="text-base sm:text-lg font-bold font-mono text-slate-100">{formatMoney(maturity.totalDeposit)}</span>
          </div>
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
            <span className="text-xs text-slate-400 block font-bold mb-1">{isBn ? 'প্রত্যাশিত মুনাফা' : 'Expected Profit'}</span>
            <span className="text-base sm:text-lg font-bold font-mono text-amber-400">{formatMoney(maturity.profitAmount)}</span>
          </div>
          <div className="bg-emerald-950/60 p-3.5 rounded-xl border border-emerald-500/40">
            <span className="text-xs text-emerald-300 block font-bold mb-1">{isBn ? 'মেয়াদান্তে মোট পাবেন' : 'Total Maturity'}</span>
            <span className="text-base sm:text-lg font-extrabold font-mono text-emerald-300">{formatMoney(maturity.totalMaturity)}</span>
          </div>
        </div>

        <div className="flex justify-end gap-3.5 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" onClick={() => navigateTo('/accounts/dps_ac_list')} className="h-11 px-5 text-xs sm:text-[13px] font-bold rounded-xl">
            {isBn ? 'বাতিল' : 'Cancel'}
          </Button>
          <Button type="submit" className="h-11 px-8 bg-emerald-700 hover:bg-emerald-800 text-white gap-2 font-bold rounded-xl text-xs sm:text-sm cursor-pointer shadow-md">
            <Save className="w-4 h-4" />
            <span>{isBn ? '✓ ডিপিএস হিসাব নিশ্চিত করুন' : '✓ Confirm DPS Account'}</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
