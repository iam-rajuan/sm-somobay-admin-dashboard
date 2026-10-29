'use client';

import React, { useState } from 'react';
import { X, Calculator, ArrowRight } from 'lucide-react';
import { useErp } from '@/context/ErpContext';
import { calculateLoanAmortization } from '@/lib/calculations';
import { formatBDT } from '@/lib/utils';

export const CalculatorBar: React.FC = () => {
  const { isCalculatorOpen, toggleCalculator, language } = useErp();
  const [principal, setPrincipal] = useState<number>(50000);
  const [profitRate, setProfitRate] = useState<number>(15);
  const [installments, setInstallments] = useState<number>(46);

  if (!isCalculatorOpen) return null;

  const result = calculateLoanAmortization({
    principal,
    profitPercent: profitRate,
    installmentCount: installments,
  });

  return (
    <div className="bg-slate-900 text-white border-b border-slate-800 px-4 py-3 sm:px-6 shadow-2xl transition-all animate-in slide-in-from-top-2 duration-200">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Title */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-md">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {language === 'bn' ? 'ঋণ ও কিস্তি হিসাব ইঞ্জিন' : 'Loan & Installment Calculation Engine'}
            </div>
            <div className="text-[11px] text-slate-400">
              {result.installmentSequence}
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-3 gap-2.5 w-full lg:w-auto">
          <div>
            <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-0.5">
              {language === 'bn' ? 'আসল টাকা (৳)' : 'Principal (৳)'}
            </label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-0.5">
              {language === 'bn' ? 'লাভ/মুনাফা %' : 'Profit %'}
            </label>
            <input
              type="number"
              value={profitRate}
              onChange={(e) => setProfitRate(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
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
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>
        </div>

        {/* Computed Outputs */}
        <div className="flex items-center gap-3 bg-slate-800/90 px-4 py-2 rounded-xl border border-slate-700/80 w-full lg:w-auto justify-between">
          <div>
            <div className="text-[10px] text-slate-400 font-medium">
              {language === 'bn' ? 'মুনাফা' : 'Profit Amount'}
            </div>
            <div className="text-xs font-bold text-amber-400">{formatBDT(result.profitAmount)}</div>
          </div>

          <div className="h-6 w-px bg-slate-700" />

          <div>
            <div className="text-[10px] text-slate-400 font-medium">
              {language === 'bn' ? 'মোট ঋণ' : 'Total Payable'}
            </div>
            <div className="text-sm font-bold text-emerald-400">{formatBDT(result.totalAmount)}</div>
          </div>

          <div className="h-6 w-px bg-slate-700" />

          <div>
            <div className="text-[10px] text-slate-400 font-medium">
              {language === 'bn' ? 'প্রতি কিস্তি' : 'Per Installment'}
            </div>
            <div className="text-sm font-bold text-sky-400">{formatBDT(result.installmentAmount)}</div>
          </div>

          <button
            onClick={toggleCalculator}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700 ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
