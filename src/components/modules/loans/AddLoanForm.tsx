'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { LOAN_SCHEMES, LOAN_CATEGORIES, ORGANIZATION_PROFILE } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import { normalizeNumericInput } from '@/lib/localization';
import { TrendingUp, Calculator, ShieldCheck, Save, FileText, Landmark, ArrowLeft } from 'lucide-react';

interface AddLoanFormProps {
  loanType?: 'MICRO_LOAN' | 'CC_LOAN' | 'SPECIAL_LOAN';
}

export const AddLoanForm: React.FC<AddLoanFormProps> = ({ loanType = 'MICRO_LOAN' }) => {
  const { language, gatekeeperMember, addLoan, navigateTo, showToast, t, formatMoney, formatNum } = useErp();
  const isBn = language === 'bn';

  const [scheme, setScheme] = useState<'Daily' | 'Weekly' | 'Half Month' | 'Monthly'>('Weekly');
  const [category, setCategory] = useState<string>(LOAN_CATEGORIES[0]);
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Bidirectional Loan Calculation States (stored as raw strings or numbers for flexible input)
  const [principalStr, setPrincipalStr] = useState<string>('50000');
  const [profitPercentStr, setProfitPercentStr] = useState<string>('15');
  const [profitTakaStr, setProfitTakaStr] = useState<string>('7500');
  const [installmentCountStr, setInstallmentCountStr] = useState<string>('46');

  // Fees & Collateral
  const [finePerMissedStr, setFinePerMissedStr] = useState<string>('0');
  const [formFeeStr, setFormFeeStr] = useState<string>('50');
  const [insuranceFeeStr, setInsuranceFeeStr] = useState<string>('100');
  const [stampInfo, setStampInfo] = useState<string>('');
  const [bankChequeInfo, setBankChequeInfo] = useState<string>('');

  // Guarantor Info
  const [guarantor1Name, setGuarantor1Name] = useState('');
  const [guarantor1Mobile, setGuarantor1Mobile] = useState('');

  // Numeric derivations
  const principal = Math.max(0, parseFloat(normalizeNumericInput(principalStr)) || 0);
  const profitPercent = Math.max(0, parseFloat(normalizeNumericInput(profitPercentStr)) || 0);
  const profitTaka = Math.max(0, parseFloat(normalizeNumericInput(profitTakaStr)) || 0);
  const installmentCount = Math.max(1, parseInt(normalizeNumericInput(installmentCountStr), 10) || 1);

  // Bidirectional Recalculation Handlers
  const handlePrincipalChange = (raw: string) => {
    const clean = normalizeNumericInput(raw);
    setPrincipalStr(clean);
    const P = parseFloat(clean) || 0;
    const I = Number(((P * profitPercent) / 100).toFixed(2));
    setProfitTakaStr(String(I));
  };

  const handleProfitPercentChange = (raw: string) => {
    const clean = normalizeNumericInput(raw);
    setProfitPercentStr(clean);
    const pct = parseFloat(clean) || 0;
    const I = Number(((principal * pct) / 100).toFixed(2));
    setProfitTakaStr(String(I));
  };

  const handleProfitTakaChange = (raw: string) => {
    const clean = normalizeNumericInput(raw);
    setProfitTakaStr(clean);
    const I = parseFloat(clean) || 0;
    if (principal > 0) {
      const pct = Number(((I / principal) * 100).toFixed(2));
      setProfitPercentStr(String(pct));
    }
  };

  const handleInstallmentCountChange = (raw: string) => {
    const clean = normalizeNumericInput(raw);
    setInstallmentCountStr(clean);
  };

  // Math totals
  const totalLoan = principal + profitTaka;
  const N = installmentCount;
  const installmentAmount = Number((totalLoan / N).toFixed(2));
  const principalPerInst = Number((principal / N).toFixed(1));
  const profitPerInst = Number((profitTaka / N).toFixed(1));
  const sequenceText = `${principalPerInst} (P) + ${profitPerInst} (I) = ${installmentAmount.toFixed(2)} × ${N}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast(
        isBn
          ? 'অনুগ্রহ করে প্রথমে গেটকিপার থেকে সদস্য নির্বাচন ও যাচাই করুন।'
          : 'Please select and verify a member via Gatekeeper first.',
        'error'
      );
      return;
    }

    if (principal <= 0) {
      showToast(
        isBn ? 'ঋণের আসল টাকার পরিমাণ সঠিক নয়।' : 'Loan principal amount is invalid.',
        'error'
      );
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
      isBn
        ? `ঋণ বিতরণ সফল! সদস্য: ${gatekeeperMember.name}, আসল: ${formatMoney(principal)}, মোট ঋণ: ${formatMoney(totalLoan)}`
        : `Loan disbursed! Member: ${gatekeeperMember.name}, Principal: ${formatMoney(principal)}, Total: ${formatMoney(totalLoan)}`,
      'success'
    );

    navigateTo('/accounts/loan_ac_list');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs sm:text-[13px] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4.5 h-4.5" />
            <span>{isBn ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {isBn ? 'নতুন ঋণ বিতরণ ও অনুমোদন ফরম' : 'Disburse & Approve New Loan'}
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            {isBn
              ? 'দ্বিমুখী মুনাফা হিসাব (Bidirectional Calculation) ও আসল-লাভ বিভাজন সমন্বিত ঋণ বিতরণ।'
              : 'Bidirectional profit calculation and principal-amortization loan disbursement.'}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => navigateTo('/accounts/loan_ac_list')}
          className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-xl gap-2 text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isBn ? 'ঋণ তালিকায় ফিরুন' : 'Back to Loan List'}</span>
        </Button>
      </div>

      {/* Step 1: Gatekeeper Member Verification */}
      <div>
        <h3 className="text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
          {isBn ? 'ধাপ ১: ঋণ গ্রহীতা সদস্যের হিসাব যাচাই' : 'Step 1: Member Gatekeeper Verification'}
        </h3>
        <GatekeeperLookup />
      </div>

      {/* Step 2: Loan Disbursement Configuration Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3.5 flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base flex items-center gap-2">
              <TrendingUp className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
              <span>{isBn ? 'ধাপ ২: ঋণের স্কিম, মেয়াদ ও দ্বিমুখী মুনাফা নির্ধারণ' : 'Step 2: Loan Scheme, Tenure & Calculation'}</span>
            </h3>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 rounded-lg">
              {scheme} {isBn ? 'স্কিম' : 'Scheme'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {/* 1. Date */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'বিতরণ শুরুর তারিখ' : 'Disbursement Date'} <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
                required
              />
            </div>

            {/* 2. Loan Scheme */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'ঋণের স্কিম' : 'Loan Scheme'} <span className="text-rose-500">*</span>
              </label>
              <select
                value={scheme}
                onChange={(e) => {
                  const s = e.target.value as any;
                  setScheme(s);
                  if (s === 'Daily') setInstallmentCountStr('100');
                  if (s === 'Weekly') setInstallmentCountStr('46');
                  if (s === 'Half Month') setInstallmentCountStr('24');
                  if (s === 'Monthly') setInstallmentCountStr('12');
                }}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-semibold shadow-2xs"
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
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'ঋণের উদ্দেশ্য / খাত' : 'Loan Purpose / Category'} <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-semibold shadow-2xs"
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
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'আসল ঋণের পরিমাণ (P)' : 'Principal Amount (P)'} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={principalStr}
                onChange={(e) => handlePrincipalChange(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white shadow-2xs"
                required
              />
            </div>

            {/* 5. Bidirectional Profit % | Taka */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'মুনাফা হার (%) | লাভ (৳)' : 'Profit (%) | Interest (৳)'} <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  value={profitPercentStr}
                  onChange={(e) => handleProfitPercentChange(e.target.value)}
                  placeholder="%"
                  className="h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs sm:text-sm font-mono shadow-2xs"
                  required
                />
                <input
                  type="text"
                  inputMode="numeric"
                  value={profitTakaStr}
                  onChange={(e) => handleProfitTakaChange(e.target.value)}
                  placeholder={isBn ? 'টাকা' : 'Amount'}
                  className="h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs sm:text-sm font-mono font-bold text-amber-700 dark:text-amber-400 shadow-2xs"
                  required
                />
              </div>
            </div>

            {/* 6. Number of installments */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'মোট কিস্তি সংখ্যা' : 'Number of Installments'} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={installmentCountStr}
                onChange={(e) => handleInstallmentCountChange(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono font-semibold shadow-2xs"
                required
              />
            </div>

            {/* 7. Installment Amount (Readonly) */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'প্রতি কিস্তির পরিমাণ' : 'Installment Amount'}
              </label>
              <input
                type="text"
                readOnly
                value={formatMoney(installmentAmount)}
                className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3.5 py-2 text-xs sm:text-sm font-bold text-sky-800 dark:text-sky-300 font-mono shadow-2xs"
              />
            </div>

            {/* 8. Total Amount (Readonly) */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'মোট পরিশোধযোগ্য (P + I)' : 'Total Repayable (P + I)'}
              </label>
              <input
                type="text"
                readOnly
                value={formatMoney(totalLoan)}
                className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3.5 py-2 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300 font-mono shadow-2xs"
              />
            </div>

            {/* 9. Fine per missed installment */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'খেলাপী জরিমানা / কিস্তি' : 'Penalty Fee / Missed'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={finePerMissedStr}
                onChange={(e) => setFinePerMissedStr(normalizeNumericInput(e.target.value))}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
                placeholder="0"
              />
            </div>

            {/* 10. Form Fee & Insurance Fee */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'ফরম ও বীমা ফি (৳)' : 'Form & Insurance Fees (৳)'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  value={formFeeStr}
                  onChange={(e) => setFormFeeStr(normalizeNumericInput(e.target.value))}
                  placeholder={isBn ? 'ফরম ফি' : 'Form Fee'}
                  className="h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs sm:text-sm font-mono shadow-2xs"
                  title={isBn ? 'ঋণ ফরম ফি' : 'Loan Form Fee'}
                />
                <input
                  type="text"
                  inputMode="numeric"
                  value={insuranceFeeStr}
                  onChange={(e) => setInsuranceFeeStr(normalizeNumericInput(e.target.value))}
                  placeholder={isBn ? 'বীমা ফি' : 'Insurance'}
                  className="h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs sm:text-sm font-mono shadow-2xs"
                  title={isBn ? 'ঋণ ঝুঁকি বীমা ফি' : 'Loan Risk Insurance Fee'}
                />
              </div>
            </div>

            {/* 11. Installment Sequence String */}
            <div className="sm:col-span-2">
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'কিস্তির স্বয়ংক্রিয় বিভাজন সূত্র' : 'Amortization Formula Sequence'}
              </label>
              <input
                type="text"
                readOnly
                value={sequenceText}
                className="w-full h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-3.5 py-2 text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-200 shadow-2xs"
              />
            </div>
          </div>

          {/* Prototype Textareas: Stamp & Bank/Cheque Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>{isBn ? 'স্ট্যাম্প ও জামানত তথ্য' : 'Stamp & Collateral Information'}</span>
              </label>
              <textarea
                rows={2}
                value={stampInfo}
                onChange={(e) => setStampInfo(e.target.value)}
                placeholder={
                  isBn
                    ? 'নন-জুডিশিয়াল স্ট্যাম্প নম্বর, দলিল বা জামানত বিবরণ...'
                    : 'Non-judicial stamp number, deed or security details...'
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2.5 text-xs sm:text-sm shadow-2xs"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Landmark className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>{isBn ? 'ব্যাংক ও সিকিউরিটি চেক তথ্য' : 'Bank & Security Cheque Info'}</span>
              </label>
              <textarea
                rows={2}
                value={bankChequeInfo}
                onChange={(e) => setBankChequeInfo(e.target.value)}
                placeholder={
                  isBn
                    ? 'ব্যাংকের নাম, অ্যাকাউন্ট নং ও সিকিউরিটি চেক নম্বর...'
                    : 'Bank name, account no. & security cheque numbers...'
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2.5 text-xs sm:text-sm shadow-2xs"
              />
            </div>
          </div>

          {/* Live Amortization Banner */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-2xl p-5 sm:p-6 space-y-4 mt-3 border border-slate-700 shadow-md">
            <div className="flex items-center justify-between text-xs sm:text-[13px] border-b border-slate-700/80 pb-2.5">
              <span className="font-bold flex items-center gap-2 text-emerald-400 uppercase tracking-wider">
                <Calculator className="w-4.5 h-4.5" /> {isBn ? 'ঋণ ও কিস্তি হিসাব ফলাফল' : 'Live Amortization Summary'}
              </span>
              <span className="text-slate-400 font-mono text-xs">{sequenceText}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-center">
              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
                <span className="text-xs text-slate-400 block font-bold mb-1">{isBn ? 'আসল টাকা (P)' : 'Principal (P)'}</span>
                <span className="text-base sm:text-lg font-bold font-mono text-slate-100">{formatMoney(principal)}</span>
              </div>

              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
                <span className="text-xs text-slate-400 block font-bold mb-1">{isBn ? 'মুনাফা / লাভ (I)' : 'Profit / Interest (I)'}</span>
                <span className="text-base sm:text-lg font-bold font-mono text-amber-400">{formatMoney(profitTaka)}</span>
              </div>

              <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/50">
                <span className="text-xs text-slate-400 block font-bold mb-1">{isBn ? 'মোট পরিশোধযোগ্য (P+I)' : 'Total Repayable (P+I)'}</span>
                <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">{formatMoney(totalLoan)}</span>
              </div>

              <div className="bg-emerald-950/60 p-3.5 rounded-xl border border-emerald-500/40">
                <span className="text-xs text-emerald-300 block font-bold mb-1">{isBn ? 'প্রতি কিস্তি পরিমাণ' : 'Per Installment'}</span>
                <span className="text-base sm:text-lg font-extrabold font-mono text-white">{formatMoney(installmentAmount)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantor Details */}
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
            {isBn ? 'জামিনদার বা জামানতকারীর তথ্য' : 'Guarantor / Surety Information'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'জামিনদারের নাম' : 'Guarantor Name'}
              </label>
              <input
                type="text"
                placeholder={isBn ? 'জামিনদারের পুরো নাম' : 'Guarantor Full Name'}
                value={guarantor1Name}
                onChange={(e) => setGuarantor1Name(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'জামিনদারের মোবাইল নম্বর' : 'Guarantor Mobile Number'}
              </label>
              <input
                type="text"
                placeholder="01XXXXXXXXX"
                value={guarantor1Mobile}
                onChange={(e) => setGuarantor1Mobile(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigateTo('/accounts/loan_ac_list')}
            className="h-11 px-5 text-xs sm:text-[13px] font-bold rounded-xl"
          >
            {isBn ? 'বাতিল' : 'Cancel'}
          </Button>

          <Button
            type="submit"
            size="lg"
            className="h-11 px-8 bg-emerald-700 hover:bg-emerald-800 text-white gap-2 shadow-md rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isBn ? '✓ ঋণ অনুমোদন ও বিতরণ নিশ্চিত করুন' : '✓ Confirm & Disburse Loan'}</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
