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
    <div className="bg-slate-900 text-white border-b border-slate-700 px-4 py-3 sm:px-6 shadow-2xl transition-all animate-in slide-in-from-top-2 duration-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        {/* Left: Tab Switcher & Title */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-md">
            <Calculator className="w-4 h-4" />
          </div>

          <div className="flex rounded-lg bg-slate-800 p-0.5 border border-slate-700">
            <button
              onClick={() => setActiveTab('quick')}
              className={`px-3 py-1 rounded-md font-semibold text-xs transition flex items-center gap-1.5 ${
                activeTab === 'quick'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'কুইক ক্যালকুলেটর' : 'Quick Calculator'}</span>
            </button>

            <button
              onClick={() => setActiveTab('amortization')}
              className={`px-3 py-1 rounded-md font-semibold text-xs transition flex items-center gap-1.5 ${
                activeTab === 'amortization'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'ঋণ ও কিস্তি ইঞ্জিন' : 'Amortization Engine'}</span>
            </button>
          </div>
        </div>

        {/* Center: Dynamic Mode View */}
        {activeTab === 'quick' ? (
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 flex-1 max-w-2xl w-full">
            <span className="font-bold text-amber-400 shrink-0 hidden sm:inline">
              ⚡ এক্সপ্রেশন:
            </span>
            <input
              type="text"
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleEvaluate();
              }}
              placeholder="e.g. 50000 * 1.15 / 45"
              className="flex-1 min-w-[140px] rounded-lg bg-slate-800 border border-slate-600 px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
            />
            <button
              type="button"
              onClick={() => handleEvaluate()}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold flex items-center gap-1 shrink-0"
            >
              <Equal className="w-3.5 h-3.5" />
              <span>Calculate</span>
            </button>
            <span className="text-xs font-mono font-bold text-emerald-400 bg-slate-800/90 px-3 py-1.5 rounded-lg border border-slate-700 shrink-0">
              {evalResult}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-1 max-w-3xl w-full justify-between sm:justify-start">
            {/* Inputs */}
            <div className="flex items-center gap-2 flex-wrap">
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">আসল (৳)</span>
                <input
                  type="number"
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className="w-20 sm:w-24 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs font-mono"
                />
              </div>

              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">লাভ %</span>
                <input
                  type="number"
                  value={profitRate}
                  onChange={(e) => setProfitRate(Number(e.target.value))}
                  className="w-14 sm:w-16 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs font-mono"
                />
              </div>

              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">কিস্তি</span>
                <input
                  type="number"
                  value={installments}
                  onChange={(e) => setInstallments(Number(e.target.value))}
                  className="w-14 sm:w-16 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs font-mono"
                />
              </div>
            </div>

            {/* Results */}
            <div className="flex items-center gap-2.5 bg-slate-800 px-3 py-1 rounded-lg border border-slate-700 text-[11px] shrink-0">
              <div>
                <span className="text-[9px] text-slate-400 block">মোট ঋণ</span>
                <span className="font-bold text-emerald-400">{formatBDT(amortResult.totalAmount)}</span>
              </div>
              <div className="h-4 w-px bg-slate-700" />
              <div>
                <span className="text-[9px] text-slate-400 block">প্রতি কিস্তি</span>
                <span className="font-bold text-sky-400">{formatBDT(amortResult.installmentAmount)}</span>
              </div>
            </div>

            <span className="text-[10px] font-mono text-slate-400 truncate hidden 2xl:inline">
              {amortResult.installmentSequence}
            </span>
          </div>
        )}

        {/* Right: Close button */}
        <button
          onClick={toggleCalculator}
          className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 shrink-0"
          title="ক্যালকুলেটর বন্ধ করুন"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
