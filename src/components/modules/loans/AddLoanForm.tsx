'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { LOAN_SCHEMES, LOAN_CATEGORIES, ORGANIZATION_PROFILE } from '@/data/constants';
import { calculateLoanAmortization } from '@/lib/calculations';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { TrendingUp, Calculator, ShieldCheck, ArrowLeft, Save } from 'lucide-react';

interface AddLoanFormProps {
  loanType?: 'MICRO_LOAN' | 'CC_LOAN' | 'SPECIAL_LOAN';
}

export const AddLoanForm: React.FC<AddLoanFormProps> = ({ loanType = 'MICRO_LOAN' }) => {
  const { language, gatekeeperMember, addLoan, navigateTo } = useErp();

  const [scheme, setScheme] = useState<'Daily' | 'Weekly' | 'Half Month' | 'Monthly'>('Weekly');
  const [category, setCategory] = useState(LOAN_CATEGORIES[0]);
  const [principal, setPrincipal] = useState<number>(100000);
  const [profitPercent, setProfitPercent] = useState<number>(15);
  const [installmentCount, setInstallmentCount] = useState<number>(46);
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [guarantor1Name, setGuarantor1Name] = useState('');
  const [guarantor1Mobile, setGuarantor1Mobile] = useState('');

  // Live Amortization Math
  const schedule = calculateLoanAmortization({
    principal,
    profitPercent,
    installmentCount,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      alert('অনুগ্রহ করে প্রথমে সদস্য নির্বাচন ও যাচাই করুন।');
      return;
    }

    addLoan({
      accountNo: gatekeeperMember.accountNo,
      customerName: gatekeeperMember.name,
      somity: gatekeeperMember.somity,
      scheme,
      category,
      startDate,
      endDate: new Date(Date.now() + installmentCount * 7 * 86400000).toISOString().split('T')[0],
      installmentCount: schedule.installmentCount,
      installmentAmount: schedule.installmentAmount,
      principal: schedule.principal,
      profitPercent: schedule.profitPercent,
      profit: schedule.profitAmount,
      totalLoan: schedule.totalAmount,
      loanType,
      guarantor1Name,
      guarantor1Mobile,
    });

    navigateTo('/accounts/loan_ac_list');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            {language === 'bn' ? 'নতুন ঋণ হিসাব বিতরণ ফরম' : 'Disburse New Loan Account'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            ২-ধাপ গেটকিপার যাচাই ও স্বয়ংক্রিয় আসল-মুনাফা বিভাজন বিশিষ্ট ঋণ অনুমোদন।
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => navigateTo('/accounts/loan_ac_list')}
          className="gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ঋণ তালিকায় ফিরুন</span>
        </Button>
      </div>

      {/* Step 1: Gatekeeper Member Verification */}
      <div>
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          ধাপ ১: ঋণ গ্রহীতা সদস্যের হিসাব যাচাই (Member Verification)
        </h3>
        <GatekeeperLookup />
      </div>

      {/* Step 2: Loan Disbursement Configuration */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>ধাপ ২: ঋণের স্কিম ও টাকার পরিমাণ নির্ধারণ</span>
            </h3>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              {scheme} Scheme
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ঋণের স্কিম (Loan Scheme)</label>
              <select
                value={scheme}
                onChange={(e) => {
                  const s = e.target.value as any;
                  setScheme(s);
                  if (s === 'Daily') setInstallmentCount(100);
                  if (s === 'Weekly') setInstallmentCount(46);
                  if (s === 'Monthly') setInstallmentCount(12);
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium bg-white"
              >
                {LOAN_SCHEMES.map((sc) => (
                  <option key={sc} value={sc}>
                    {sc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ঋণের উদ্দেশ্য ও খাত (Category)</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs bg-white"
              >
                {LOAN_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">বিতরণ শুরুর তারিখ</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                আসল ঋণের পরিমাণ (Principal ৳) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono font-bold text-slate-900"
                min="1000"
                step="500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                মুনাফা হার শতকরা (Profit %) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                value={profitPercent}
                onChange={(e) => setProfitPercent(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                step="0.5"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                মোট কিস্তি সংখ্যা (Installments) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                value={installmentCount}
                onChange={(e) => setInstallmentCount(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                min="1"
                required
              />
            </div>
          </div>

          {/* Dynamic Amortization Summary Box */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-xl p-4.5 space-y-3 mt-4 border border-slate-700 shadow-md">
            <div className="flex items-center justify-between text-xs border-b border-slate-700/80 pb-2">
              <span className="font-bold flex items-center gap-1.5 text-emerald-400 uppercase tracking-wider">
                <Calculator className="w-4 h-4" /> স্বয়ংক্রিয় ঋণ হিসাব ফলাফল (Live Amortization)
              </span>
              <span className="text-slate-400 font-mono text-[11px]">{schedule.installmentSequence}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block">আসল টাকা</span>
                <span className="text-sm font-bold text-slate-100">{formatBDT(schedule.principal)}</span>
              </div>

              <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block">মুনাফা / লাভ</span>
                <span className="text-sm font-bold text-amber-400">{formatBDT(schedule.profitAmount)}</span>
              </div>

              <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block">মোট ঋণ স্থিতি</span>
                <span className="text-sm font-bold text-emerald-400">{formatBDT(schedule.totalAmount)}</span>
              </div>

              <div className="bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-500/40">
                <span className="text-[10px] text-emerald-300 block font-semibold">প্রতি কিস্তি পরিমাণ</span>
                <span className="text-sm font-extrabold text-white">{formatBDT(schedule.installmentAmount)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantor Details */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4">
          <h3 className="font-bold text-slate-900 text-sm">জামিনদার বা জামানতকারীর তথ্য (Guarantor Info)</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">জামিনদারের নাম</label>
              <input
                type="text"
                placeholder="জামিনদারের নাম"
                value={guarantor1Name}
                onChange={(e) => setGuarantor1Name(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">জামিনদারের মোবাইল নম্বর</label>
              <input
                type="text"
                placeholder="০১৭০০-০০০০০০"
                value={guarantor1Mobile}
                onChange={(e) => setGuarantor1Mobile(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigateTo('/accounts/loan_ac_list')}
          >
            বাতিল
          </Button>

          <Button
            type="submit"
            size="lg"
            className="bg-emerald-700 hover:bg-emerald-800 gap-2 shadow-md px-8 text-sm"
          >
            <Save className="w-4 h-4" />
            <span>ঋণ অনুমোদন ও বিতরণ নিশ্চিত করুন</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

