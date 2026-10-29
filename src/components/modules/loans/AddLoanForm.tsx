'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { LOAN_SCHEMES, LOAN_CATEGORIES, ORGANIZATION_PROFILE } from '@/data/constants';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { TrendingUp, Calculator, ShieldCheck, ArrowLeft, Save, FileText, Landmark } from 'lucide-react';

interface AddLoanFormProps {
  loanType?: 'MICRO_LOAN' | 'CC_LOAN' | 'SPECIAL_LOAN';
}

export const AddLoanForm: React.FC<AddLoanFormProps> = ({ loanType = 'MICRO_LOAN' }) => {
  const { language, gatekeeperMember, addLoan, navigateTo, navigateBack, showToast } = useErp();

  const [scheme, setScheme] = useState<'Daily' | 'Weekly' | 'Half Month' | 'Monthly'>('Weekly');
  const [category, setCategory] = useState<string>(LOAN_CATEGORIES[0]);
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Bidirectional Loan Calculation States
  const [principal, setPrincipal] = useState<number>(50000);
  const [profitPercent, setProfitPercent] = useState<number>(15);
  const [profitTaka, setProfitTaka] = useState<number>(7500);
  const [installmentCount, setInstallmentCount] = useState<number>(46);

  // Prototype Specific Additional Fields
  const [finePerMissed, setFinePerMissed] = useState<number>(0);
  const [formFee, setFormFee] = useState<number>(50);
  const [insuranceFee, setInsuranceFee] = useState<number>(100);
  const [stampInfo, setStampInfo] = useState<string>('');
  const [bankChequeInfo, setBankChequeInfo] = useState<string>('');

  // Guarantor Info
  const [guarantor1Name, setGuarantor1Name] = useState('');
  const [guarantor1Mobile, setGuarantor1Mobile] = useState('');

  // Bidirectional Recalculation Handlers
  const handlePrincipalChange = (val: number) => {
    const P = Math.max(0, val);
    setPrincipal(P);
    const I = Number(((P * profitPercent) / 100).toFixed(2));
    setProfitTaka(I);
  };

  const handleProfitPercentChange = (val: number) => {
    const pct = Math.max(0, val);
    setProfitPercent(pct);
    const I = Number(((principal * pct) / 100).toFixed(2));
    setProfitTaka(I);
  };

  const handleProfitTakaChange = (val: number) => {
    const I = Math.max(0, val);
    setProfitTaka(I);
    if (principal > 0) {
      const pct = Number(((I / principal) * 100).toFixed(2));
      setProfitPercent(pct);
    }
  };

  const handleInstallmentCountChange = (val: number) => {
    setInstallmentCount(Math.max(1, val));
  };

  // Math totals
  const totalLoan = principal + profitTaka;
  const N = Math.max(1, installmentCount);
  const installmentAmount = Number((totalLoan / N).toFixed(2));
  const principalPerInst = Number((principal / N).toFixed(1));
  const profitPerInst = Number((profitTaka / N).toFixed(1));
  const sequenceText = `${principalPerInst} (P) + ${profitPerInst} (I) = ${installmentAmount.toFixed(2)} x ${N}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      alert('অনুগ্রহ করে প্রথমে গেটকিপার থেকে সদস্য নির্বাচন ও যাচাই করুন।');
      return;
    }

    if (principal <= 0) {
      alert('ঋণের আসল টাকার পরিমাণ সঠিক নয়।');
      return;
    }

    addLoan({
      accountNo: gatekeeperMember.accountNo,
      customerName: gatekeeperMember.name,
      somity: gatekeeperMember.somity,
      scheme,
      category,
      startDate,
      endDate: new Date(Date.now() + N * 7 * 86400000).toISOString().split('T')[0],
      installmentCount: N,
      installmentAmount,
      principal,
      profitPercent,
      profit: profitTaka,
      totalLoan,
      loanType,
      guarantor1Name,
      guarantor1Mobile,
    });

    showToast(
      `ঋণ বিতরণ সফল! সদস্য: ${gatekeeperMember.name}, আসল: ৳${principal.toLocaleString()}, মোট ঋণ: ৳${totalLoan.toLocaleString()}`
    );

    navigateTo('/accounts/loan_ac_list');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {language === 'bn' ? 'নতুন ঋণ হিসাব বিতরণ ফরম' : 'Disburse New Loan Account'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            দ্বিমুখী মুনাফা ক্যালকুলেশন (Bidirectional Calculation) ও আসল-লাভ অনুপাত বিশিষ্ট ঋণ বিতরণ।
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

      {/* Step 1: Gatekeeper Member Verification */}
      <div>
        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          ধাপ ১: ঋণ গ্রহীতা সদস্যের হিসাব যাচাই (Member Verification)
        </h3>
        <GatekeeperLookup />
      </div>

      {/* Step 2: Loan Disbursement Configuration Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>ধাপ ২: ঋণের স্কিম, মেয়াদ ও দ্বিমুখী মুনাফা নির্ধারণ</span>
            </h3>
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-2 py-0.5 rounded">
              {scheme} Scheme
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            {/* 1. Date */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                বিতরণ শুরুর তারিখ <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs"
                required
              />
            </div>

            {/* 2. Loan Scheme */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                ঋণের স্কিম <span className="text-rose-500">*</span>
              </label>
              <select
                value={scheme}
                onChange={(e) => {
                  const s = e.target.value as any;
                  setScheme(s);
                  if (s === 'Daily') setInstallmentCount(100);
                  if (s === 'Weekly') setInstallmentCount(46);
                  if (s === 'Half Month') setInstallmentCount(24);
                  if (s === 'Monthly') setInstallmentCount(12);
                }}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs font-medium"
              >
                {LOAN_SCHEMES.map((sc) => (
                  <option key={sc} value={sc}>
                    {sc}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Loan Category */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                ঋণের উদ্দেশ্য / খাত <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs"
              >
                {LOAN_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Principal Amount */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                আসল ঋণের পরিমাণ (P) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                value={principal}
                onChange={(e) => handlePrincipalChange(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-mono font-bold text-slate-900 dark:text-white"
                min="1000"
                step="500"
                required
              />
            </div>

            {/* 5. Bidirectional Profit % | Taka */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                মুনাফা হার (%) | লাভ (৳) <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="number"
                  step="0.01"
                  value={profitPercent}
                  onChange={(e) => handleProfitPercentChange(Number(e.target.value))}
                  placeholder="%"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-2 text-xs font-mono"
                  required
                />
                <input
                  type="number"
                  step="0.01"
                  value={profitTaka}
                  onChange={(e) => handleProfitTakaChange(Number(e.target.value))}
                  placeholder="টাকা"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-xs font-mono font-bold text-amber-700 dark:text-amber-400"
                  required
                />
              </div>
            </div>

            {/* 6. Number of installments */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                মোট কিস্তি সংখ্যা <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                value={installmentCount}
                onChange={(e) => handleInstallmentCountChange(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs font-mono font-semibold"
                min="1"
                required
              />
            </div>

            {/* 7. Installment Amount (Readonly) */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                প্রতি কিস্তির পরিমাণ (৳)
              </label>
              <input
                type="text"
                readOnly
                value={`৳ ${installmentAmount.toFixed(2)}`}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3 py-2 text-xs font-bold text-sky-800 dark:text-sky-300 font-mono"
              />
            </div>

            {/* 8. Total Amount (Readonly) */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                মোট পরিশোধযোগ্য (P + I)
              </label>
              <input
                type="text"
                readOnly
                value={`৳ ${totalLoan.toFixed(2)}`}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3 py-2 text-xs font-bold text-emerald-800 dark:text-emerald-300 font-mono"
              />
            </div>

            {/* 9. Fine per missed installment */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                খেলাপী জরিমানা / কিস্তি (Fine)
              </label>
              <input
                type="number"
                value={finePerMissed}
                onChange={(e) => setFinePerMissed(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs font-mono"
                placeholder="0"
              />
            </div>

            {/* 10. Form Fee & Insurance Fee */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                ফরম ও বীমা ফি (Fees)
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="number"
                  value={formFee}
                  onChange={(e) => setFormFee(Number(e.target.value))}
                  placeholder="ফরম ফি"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2 py-2 text-xs font-mono"
                  title="ঋণ ফরম ফি"
                />
                <input
                  type="number"
                  value={insuranceFee}
                  onChange={(e) => setInsuranceFee(Number(e.target.value))}
                  placeholder="বীমা ফি"
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2 py-2 text-xs font-mono"
                  title="ঋণ ঝুঁকি বীমা ফি"
                />
              </div>
            </div>

            {/* 11. Installment Sequence String */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                কিস্তির স্বয়ংক্রিয় বিভাজন সূত্র (Amortization Sequence)
              </label>
              <input
                type="text"
                readOnly
                value={sequenceText}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3 py-2 text-xs font-mono text-slate-700 dark:text-slate-200"
              />
            </div>
          </div>

          {/* Prototype Textareas: Stamp & Bank/Cheque Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>স্ট্যাম্প ও জামানত তথ্য (Stamp Information)</span>
              </label>
              <textarea
                rows={2}
                value={stampInfo}
                onChange={(e) => setStampInfo(e.target.value)}
                placeholder="নন-জুডিশিয়াল স্ট্যাম্প নম্বর, দলিল বা জামানত বিবরণ..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>ব্যাংক ও সিকিউরিটি চেক তথ্য (Bank & Cheque Info)</span>
              </label>
              <textarea
                rows={2}
                value={bankChequeInfo}
                onChange={(e) => setBankChequeInfo(e.target.value)}
                placeholder="ব্যাংকের নাম, অ্যাকাউন্ট নং ও সিকিউরিটি চেক নম্বর..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs"
              />
            </div>
          </div>

          {/* Live Amortization Banner */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-xl p-4.5 space-y-3 mt-2 border border-slate-700 shadow-md">
            <div className="flex items-center justify-between text-xs border-b border-slate-700/80 pb-2">
              <span className="font-bold flex items-center gap-1.5 text-emerald-400 uppercase tracking-wider">
                <Calculator className="w-4 h-4" /> ঋণ ও কিস্তি হিসাব ফলাফল (Live Amortization)
              </span>
              <span className="text-slate-400 font-mono text-[11px]">{sequenceText}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block">আসল টাকা (P)</span>
                <span className="text-sm font-bold text-slate-100">{formatBDT(principal)}</span>
              </div>

              <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block">মুনাফা / লাভ (I)</span>
                <span className="text-sm font-bold text-amber-400">{formatBDT(profitTaka)}</span>
              </div>

              <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/50">
                <span className="text-[10px] text-slate-400 block">মোট পরিশোধযোগ্য (P+I)</span>
                <span className="text-sm font-bold text-emerald-400">{formatBDT(totalLoan)}</span>
              </div>

              <div className="bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-500/40">
                <span className="text-[10px] text-emerald-300 block font-semibold">প্রতি কিস্তি পরিমাণ</span>
                <span className="text-sm font-extrabold text-white">{formatBDT(installmentAmount)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantor Details */}
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">জামিনদার বা জামানতকারীর তথ্য (Guarantor Info)</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">জামিনদারের নাম</label>
              <input
                type="text"
                placeholder="জামিনদারের নাম"
                value={guarantor1Name}
                onChange={(e) => setGuarantor1Name(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">জামিনদারের মোবাইল নম্বর</label>
              <input
                type="text"
                placeholder="০১XXXXXXXXX"
                value={guarantor1Mobile}
                onChange={(e) => setGuarantor1Mobile(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs font-mono"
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
            className="bg-emerald-700 hover:bg-emerald-800 text-white gap-2 shadow-md px-8 text-sm"
          >
            <Save className="w-4 h-4" />
            <span>ঋণ অনুমোদন ও বিতরণ নিশ্চিত করুন</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
