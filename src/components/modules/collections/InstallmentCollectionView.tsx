'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { splitInstallmentCollection } from '@/lib/calculations';
import { normalizeNumericInput } from '@/lib/localization';
import { Button } from '@/components/ui/Button';
import { Receipt, Save } from 'lucide-react';

interface InstallmentCollectionViewProps {
  route?: string;
}

export const InstallmentCollectionView: React.FC<InstallmentCollectionViewProps> = ({ route }) => {
  const { language, gatekeeperMember, loans, collectInstallment, showToast, navigateTo, formatMoney, formatNum } = useErp();
  const isBn = language === 'bn';

  const isFromSavings = route === '/credits/installment_collection_from_general';

  const memberLoan = loans.find(
    (l) => l.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && l.status === 'Active'
  );

  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [collectAmountStr, setCollectAmountStr] = useState<string>(
    String(memberLoan?.installmentAmount || 2500)
  );
  const [penaltyStr, setPenaltyStr] = useState<string>('0');
  const [note, setNote] = useState<string>('');

  const collectAmount = Math.max(0, parseFloat(normalizeNumericInput(collectAmountStr)) || 0);
  const penalty = Math.max(0, parseFloat(normalizeNumericInput(penaltyStr)) || 0);

  const splits = memberLoan
    ? splitInstallmentCollection({
        receivedAmount: collectAmount,
        loanPrincipal: memberLoan.principal,
        loanTotalAmount: memberLoan.totalLoan,
      })
    : { principalSplit: 0, profitSplit: 0 };

  const handleCollect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember || !memberLoan) {
      showToast(
        isBn ? 'এই সদস্যের কোনো সক্রিয় ঋণ হিসাব নেই!' : 'This member has no active loan account!',
        'error'
      );
      return;
    }

    if (collectAmount <= 0) {
      showToast(
        isBn ? 'টাকার পরিমাণ ০ এর বেশি হতে হবে' : 'Amount must be greater than 0',
        'warning'
      );
      return;
    }

    if (isFromSavings && gatekeeperMember.generalBalance < collectAmount) {
      showToast(
        isBn ? 'সাধারণ সঞ্চয়ে পর্যাপ্ত ব্যালেন্স নেই!' : 'Insufficient general savings balance!',
        'error'
      );
      return;
    }

    collectInstallment({
      accountNo: gatekeeperMember.accountNo,
      amount: collectAmount,
    });

    showToast(
      isBn
        ? `কিস্তি আদায় সম্পন্ন! আসল: ${formatMoney(splits.principalSplit)}, মুনাফা: ${formatMoney(splits.profitSplit)}${
            penalty > 0 ? `, জরিমানা: ${formatMoney(penalty)}` : ''
          }`
        : `Installment collected! Principal: ${formatMoney(splits.principalSplit)}, Profit: ${formatMoney(splits.profitSplit)}${
            penalty > 0 ? `, Penalty: ${formatMoney(penalty)}` : ''
          }`,
      'success'
    );

    navigateTo('/accounts/loan_ac_list');
  };

  return (
    <div className="space-y-4">
      {/* 1. Gatekeeper Member Lookup Ribbon */}
      <GatekeeperLookup />

      {/* 2. Installment Form */}
      {memberLoan ? (
        <form onSubmit={handleCollect} className="bg-white dark:bg-[#0b1324] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-4 sm:space-y-5 text-xs sm:text-sm">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base flex items-center gap-2">
              <Receipt className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              <span>{isBn ? 'কিস্তি আদায় ও আনুপাতিক বিভাজন' : 'Installment Collection & Amortization Split'}</span>
            </h3>
            <span className="font-mono text-xs sm:text-[13px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800">
              {isBn ? 'ঋণ আইডি:' : 'Loan ID:'} {memberLoan.id}
            </span>
          </div>

          {/* Loan KPI Overview Tape */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-900/60 p-3.5 sm:p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
            <div>
              <span className="text-xs text-slate-500 font-bold block mb-1">{isBn ? 'মোট ঋণ স্থিতি' : 'Total Loan'}</span>
              <span className="text-sm sm:text-base font-bold font-financial tabular-nums text-slate-900 dark:text-white">{formatMoney(memberLoan.totalLoan)}</span>
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold block mb-1">{isBn ? 'মোট পরিশোধিত' : 'Total Paid'}</span>
              <span className="text-sm sm:text-base font-bold font-financial tabular-nums text-emerald-700 dark:text-emerald-400">{formatMoney(memberLoan.totalPaid)}</span>
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold block mb-1">{isBn ? 'বর্তমান বকেয়া' : 'Current Due'}</span>
              <span className="text-sm sm:text-base font-bold font-financial tabular-nums text-rose-600 dark:text-rose-400">{formatMoney(memberLoan.due)}</span>
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold block mb-1">{isBn ? 'নির্ধারিত কিস্তি' : 'Installment Target'}</span>
              <span className="text-sm sm:text-base font-bold font-financial tabular-nums text-slate-800 dark:text-slate-200">{formatMoney(memberLoan.installmentAmount)}</span>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'আদায়ের তারিখ' : 'Collection Date'} <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 font-mono shadow-2xs"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'আজকের আদায়কৃত কিস্তি (৳)' : 'Collection Amount (৳)'} <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={collectAmountStr}
                onChange={(e) => setCollectAmountStr(normalizeNumericInput(e.target.value))}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-financial tabular-nums font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:border-emerald-600 shadow-2xs"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'জরিমানা / বিলম্ব ফি (৳)' : 'Penalty Fee (৳)'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={penaltyStr}
                onChange={(e) => setPenaltyStr(normalizeNumericInput(e.target.value))}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-financial tabular-nums bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-2xs"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'মন্তব্য' : 'Note'}
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={isBn ? 'নিয়মিত সাপ্তাহিক কিস্তি আদায়...' : 'Weekly installment collection...'}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-2xs"
              />
            </div>
          </div>

          {/* Real-time Proportional Split */}
          <div className="bg-slate-50 dark:bg-slate-900/80 rounded-xl p-4 grid grid-cols-2 gap-4 text-center border border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-xs text-slate-500 block uppercase font-bold mb-1">{isBn ? 'আসল খাতে সমন্বয়' : 'Principal Amortization'}</span>
              <span className="text-base sm:text-lg font-bold font-financial tabular-nums text-emerald-700 dark:text-emerald-400">{formatMoney(splits.principalSplit)}</span>
            </div>
            <div>
              <span className="text-xs text-slate-500 block uppercase font-bold mb-1">{isBn ? 'মুনাফা খাতে সমন্বয়' : 'Profit Amortization'}</span>
              <span className="text-base sm:text-lg font-bold font-financial tabular-nums text-slate-800 dark:text-slate-200">{formatMoney(splits.profitSplit)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" onClick={() => navigateTo('/accounts/loan_ac_list')} className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-xl">
              {isBn ? 'বাতিল' : 'Cancel'}
            </Button>
            <Button type="submit" size="sm" className="h-10 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold gap-2 shadow-xs rounded-xl text-xs sm:text-[13px] cursor-pointer">
              <Save className="w-4 h-4" />
              <span>{isBn ? '✓ কিস্তি জমা গ্রহণ নিশ্চিত করুন' : '✓ Confirm Installment Receipt'}</span>
            </Button>
          </div>
        </form>
      ) : (
        <div className="bg-white dark:bg-[#0b1324] rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center text-slate-500 text-xs sm:text-sm">
          {isBn
            ? 'এই সদস্যের কোনো সক্রিয় ঋণ অ্যাকাউন্ট নেই। অনুগ্রহ করে গেটকিপার হতে অন্য কোনো সদস্য নির্বাচন করুন।'
            : 'This member has no active loan accounts. Please select another member using the Gatekeeper.'}
        </div>
      )}
    </div>
  );
};
