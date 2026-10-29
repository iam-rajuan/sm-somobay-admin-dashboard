'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { TrendingUp, RefreshCw, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ProfitGeneratorView: React.FC = () => {
  const { language, generateMonthlyProfit, metrics } = useErp();
  const [running, setRunning] = useState(false);
  const [lastResult, setLastResult] = useState<{ count: number; totalProfit: number } | null>(null);

  const handleRunProfitEngine = () => {
    setRunning(true);
    setTimeout(() => {
      const res = generateMonthlyProfit();
      setLastResult(res);
      setRunning(false);
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
          <TrendingUp className="w-4 h-4" />
          <span>সঞ্চয় মুনাফা গণনা ও বণ্টন ইঞ্জিন</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
          {language === 'bn' ? 'মাসিক সঞ্চয় মুনাফা প্রসেসিং (Monthly Profit Generator)' : 'Monthly Profit Distribution Engine'}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          সকল সক্রিয় সাধারণ সঞ্চয় ও ডিপিএস হিসাবের ওপর সমবায় বিধিমালা অনুযায়ী বাৎসরিক মুনাফার মাসিক কিস্তি অটোমেশন।
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="text-xs text-slate-500 block">মোট সঞ্চয় আমানত</span>
            <span className="text-base font-bold text-slate-900 mt-1 block">{formatBDT(metrics.generalSavings)}</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="text-xs text-slate-500 block">মুনাফা প্রদানের শতকরা হার</span>
            <span className="text-base font-bold text-emerald-700 mt-1 block">৬.০০% বাৎসরিক (০.৫০% মাসিক)</span>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="text-xs text-slate-500 block">যোগ্য সঞ্চয়ী হিসাব সংখ্যা</span>
            <span className="text-base font-bold text-slate-900 mt-1 block">{metrics.activeCustomers} টি হিসাব</span>
          </div>
        </div>

        {lastResult && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div className="text-xs text-emerald-900">
              <b>মুনাফা সফলভাবে জমা হয়েছে!</b> মোট {lastResult.count} টি সদস্য হিসাবে সর্বমোট <b>{formatBDT(lastResult.totalProfit)}</b> জমা সম্পন্ন হয়েছে।
            </div>
          </div>
        )}

        <div className="text-center pt-2">
          <Button
            size="lg"
            onClick={handleRunProfitEngine}
            disabled={running}
            className="bg-emerald-700 hover:bg-emerald-800 gap-2 px-8 py-3 text-sm font-bold shadow-md"
          >
            <RefreshCw className={`w-4 h-4 ${running ? 'animate-spin' : ''}`} />
            <span>{running ? 'মুনাফা হিসাব প্রসেসিং হচ্ছে...' : 'চলতি মাসের মুনাফা স্বয়ংক্রিয় প্রসেস করুন'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

