'use client';

import React, { useState } from 'react';
import { X, Calculator, Zap, TrendingUp, Equal, RotateCcw } from 'lucide-react';
import { useErp } from '@/context/ErpContext';
import { calculateLoanAmortization } from '@/lib/calculations';
import { formatBDT } from '@/lib/utils';

export const CalculatorBar: React.FC = () => {
  const { isCalculatorOpen, toggleCalculator, language } = useErp();

  // Mode: 'quick' | 'amortization'
  const [activeTab, setActiveTab] = useState<'quick' | 'amortization'>('quick');

  // Quick Expression Calculator State
  const [expression, setExpression] = useState<string>('50000 * 1.15 / 45');
  const [evalResult, setEvalResult] = useState<string>('Result: 1,277.78');

  // Loan Amortization Calculator State
  const [principal, setPrincipal] = useState<number>(50000);
  const [profitRate, setProfitRate] = useState<number>(15);
  const [installments, setInstallments] = useState<number>(46);

  if (!isCalculatorOpen) return null;

  // Safe Math Expression Evaluator
  const handleEvaluate = (exprToEval?: string) => {
    const raw = (exprToEval !== undefined ? exprToEval : expression).trim();
    if (!raw) {
      setEvalResult('Result: 0.00');
      return;
    }
    const sanitized = raw.replace(/[^0-9+\-*/().\s]/g, '');
    try {
      // Safe math evaluator without eval()
      const val = Function('"use strict";return (' + sanitized + ')')();
      if (typeof val === 'number' && !isNaN(val) && isFinite(val)) {
        setEvalResult(`Result: ${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
      } else {
        setEvalResult('Invalid Expression');
      }
    } catch {
      setEvalResult('Invalid Expression');
    }
  };

  const amortResult = calculateLoanAmortization({
    principal,
    profitPercent: profitRate,
    installmentCount: installments,
  });

  return (
    <div className="bg-slate-900 text-white border-b border-slate-700/80 px-4 py-3.5 sm:px-6 shadow-2xl transition-all animate-in slide-in-from-top-2 duration-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs sm:text-[13px]">
        {/* Left: Tab Switcher & Title */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-sm">
            <Calculator className="w-4.5 h-4.5" />
          </div>

          <div className="flex rounded-lg bg-slate-800/90 p-1 border border-slate-700">
            <button
              onClick={() => setActiveTab('quick')}
              className={`px-3.5 py-1.5 rounded-md font-semibold text-xs sm:text-[13px] transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'quick'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>{language === 'bn' ? 'কুইক ক্যালকুলেটর' : 'Quick Calculator'}</span>
            </button>

            <button
              onClick={() => setActiveTab('amortization')}
              className={`px-3.5 py-1.5 rounded-md font-semibold text-xs sm:text-[13px] transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'amortization'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>{language === 'bn' ? 'ঋণ ও কিস্তি ইঞ্জিন' : 'Amortization Engine'}</span>
            </button>
          </div>
        </div>

        {/* Center: Dynamic Mode View */}
        {activeTab === 'quick' ? (
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 flex-1 max-w-2xl w-full">
            <span className="font-bold text-amber-400 shrink-0 hidden sm:inline text-xs sm:text-[13px]">
              ⚡ {language === 'bn' ? 'এক্সপ্রেশন:' : 'Expression:'}
            </span>
            <input
              type="text"
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleEvaluate();
              }}
              placeholder="e.g. 50000 * 1.15 / 45"
              className="flex-1 min-w-[150px] h-10 rounded-lg bg-slate-800/90 border border-slate-600 px-3.5 py-2 text-sm text-white font-mono focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
            />
            <button
              type="button"
              onClick={() => handleEvaluate()}
              className="h-10 px-4 rounded-md bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer text-xs sm:text-[13px] shadow-xs"
            >
              <Equal className="w-4 h-4" />
              <span>{language === 'bn' ? 'হিসাব করুন' : 'Calculate'}</span>
            </button>
            <span className="h-10 flex items-center text-xs sm:text-[13px] font-financial tabular-nums font-semibold text-emerald-400 bg-slate-800/95 px-3.5 rounded-md border border-slate-700 shrink-0">
              {evalResult}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 flex-1 max-w-3xl w-full justify-between sm:justify-start">
            {/* Inputs */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <div>
                <span className="text-[11px] text-slate-300 block font-semibold mb-0.5">{language === 'bn' ? 'আসল (৳)' : 'Principal (৳)'}</span>
                <input
                  type="number"
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className="h-9 sm:h-10 w-24 sm:w-28 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-financial tabular-nums font-bold text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <span className="text-[11px] text-slate-300 block font-semibold mb-0.5">{language === 'bn' ? 'লাভ %' : 'Profit %'}</span>
                <input
                  type="number"
                  value={profitRate}
                  onChange={(e) => setProfitRate(Number(e.target.value))}
                  className="h-9 sm:h-10 w-16 sm:w-20 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-financial tabular-nums font-bold text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <span className="text-[11px] text-slate-300 block font-semibold mb-0.5">{language === 'bn' ? 'কিস্তি' : 'Tenure'}</span>
                <input
                  type="number"
                  value={installments}
                  onChange={(e) => setInstallments(Number(e.target.value))}
                  className="h-9 sm:h-10 w-16 sm:w-20 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-financial tabular-nums font-bold text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Results */}
            <div className="flex items-center gap-3 bg-slate-800/90 px-3.5 py-1.5 rounded-lg border border-slate-700 text-xs sm:text-[13px] shrink-0">
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold uppercase">{language === 'bn' ? 'মোট ঋণ' : 'Total'}</span>
                <span className="font-semibold font-financial tabular-nums text-emerald-400 text-xs sm:text-sm">{formatBDT(amortResult.totalAmount)}</span>
              </div>
              <div className="h-5 w-px bg-slate-700" />
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold uppercase">{language === 'bn' ? 'প্রতি কিস্তি' : 'Per Inst'}</span>
                <span className="font-semibold font-financial tabular-nums text-sky-400 text-xs sm:text-sm">{formatBDT(amortResult.installmentAmount)}</span>
              </div>
            </div>

            <span className="text-xs font-financial tabular-nums text-slate-400 truncate hidden 2xl:inline">
              {amortResult.installmentSequence}
            </span>
          </div>
        )}

        {/* Right: Close button */}
        <button
          onClick={toggleCalculator}
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 shrink-0 cursor-pointer transition-colors"
          title={language === 'bn' ? 'ক্যালকুলেটর বন্ধ করুন' : 'Close Calculator'}
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
