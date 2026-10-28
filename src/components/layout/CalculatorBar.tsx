'use client';

import React, { useState } from 'react';
import { X, Calculator, RefreshCw } from 'lucide-react';
import { formatBDT } from '@/lib/utils';

interface CalculatorBarProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'bn';
}

export const CalculatorBar: React.FC<CalculatorBarProps> = ({ isOpen, onClose, language }) => {
  const [principal, setPrincipal] = useState<number>(50000);
  const [profitRate, setProfitRate] = useState<number>(12);
  const [installments, setInstallments] = useState<number>(46); // standard weekly

  if (!isOpen) return null;

  // Formula from resources: Total = Principal + (Principal * Rate / 100)
  const profitAmount = (principal * profitRate) / 100;
  const totalAmount = principal + profitAmount;
  const installmentAmount = installments > 0 ? Math.round(totalAmount / installments) : 0;

  return (
    <div className="bg-slate-900 text-white border-b border-slate-800 px-4 py-3 sm:px-6 shadow-xl transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {language === 'bn' ? 'দ্রুত ঋণ ও কিস্তি ক্যালকুলেটর' : 'Quick Loan & Installment Calculator'}
            </div>
            <div className="text-[11px] text-slate-400">
              {language === 'bn' ? 'স্বয়ংক্রিয় আসল ও লাভ বিভাজন' : 'Instant Principal + Profit Split'}
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-3 gap-3 w-full md:w-auto">
          <div>
            <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-0.5">
              {language === 'bn' ? 'আসল (টাকা)' : 'Principal (৳)'}
            </label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-0.5">
              {language === 'bn' ? 'মুনাফা / লাভ %' : 'Profit %'}
            </label>
            <input
              type="number"
              value={profitRate}
              onChange={(e) => setProfitRate(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-0.5">
              {language === 'bn' ? 'কিস্তি সংখ্যা' : 'Installments'}
            </label>
            <input
              type="number"
              value={installments}
              onChange={(e) => setInstallments(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded px-2.5 py-1 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Computed Results */}
        <div className="flex items-center gap-4 bg-slate-800/80 px-4 py-1.5 rounded-lg border border-slate-700/60 w-full md:w-auto justify-between">
          <div>
            <div className="text-[10px] text-slate-400">
              {language === 'bn' ? 'মোট দেয়' : 'Total Payable'}
            </div>
            <div className="text-sm font-bold text-emerald-400">{formatBDT(totalAmount)}</div>
          </div>

          <div className="h-6 w-px bg-slate-700" />

          <div>
            <div className="text-[10px] text-slate-400">
              {language === 'bn' ? 'প্রতি কিস্তি' : 'Per Installment'}
            </div>
            <div className="text-sm font-bold text-amber-400">{formatBDT(installmentAmount)}</div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition"
          aria-label="Close Calculator"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

