'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { splitInstallmentCollection } from '@/lib/calculations';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Receipt, CheckCircle2, ShieldCheck, ArrowRight, Save, Calendar, AlertCircle } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

interface InstallmentCollectionViewProps {
  route?: string;
}

export const InstallmentCollectionView: React.FC<InstallmentCollectionViewProps> = ({ route }) => {
  const { language, gatekeeperMember, loans, collectInstallment, showToast, navigateTo } = useErp();

  const isFromSavings = route === '/credits/installment_collection_from_general';
  const isCcLoan = route === '/credits/cc_loan_collection';

  const memberLoan = loans.find(
    (l) => l.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && l.status === 'Active'
  );

  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [collectAmount, setCollectAmount] = useState<number>(memberLoan?.installmentAmount || 2500);
  const [penalty, setPenalty] = useState<number>(0);
  const [note, setNote] = useState<string>('');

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
      showToast('এই সদস্যের কোনো সক্রিয় ঋণ হিসাব নেই!', 'error');
      return;
    }

    if (collectAmount <= 0) {
      showToast('টাকার পরিমাণ ০ এর বেশি হতে হবে', 'warning');
      return;
    }

    if (isFromSavings && gatekeeperMember.generalBalance < collectAmount) {
      showToast('সাধারণ সঞ্চয়ে পর্যাপ্ত ব্যালেন্স নেই!', 'error');
      return;
    }

    collectInstallment({
      accountNo: gatekeeperMember.accountNo,
      amount: collectAmount,
    });

    showToast(
      `কিস্তি আদায় সম্পন্ন! আসল: ৳${splits.principalSplit.toLocaleString()}, মুনাফা: ৳${splits.profitSplit.toLocaleString()}${
        penalty > 0 ? `, জরিমানা: ৳${penalty}` : ''
      }`
    );

    navigateTo('/accounts/loan_ac_list');
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-4">
      <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <Receipt className="w-4 h-4" />
          <span>
            {isFromSavings
              ? 'সাধারণ সঞ্চয় হতে কিস্তি সমন্বয়'
              : isCcLoan
              ? 'সিসি ঋণ কিস্তি আদায়'
              : 'একক কিস্তি আদায়'}
          </span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1">
          {language === 'bn' ? 'ঋণ কিস্তি আদায় ফরম' : 'Loan Installment Collection Form'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          ২-ধাপ গেটকিপার যাচাই ও সংগৃহীত কিস্তি টাকার রিয়েল-টাইম আনুপাতিক আসল-মুনাফা বিভাজন (Amortization Split)।
        </p>
      </div>

      <div>
        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          ধাপ ১: ঋণ গ্রহীতা সদস্যের হিসাব নির্বাচন ও যাচাই
        </h3>
        <GatekeeperLookup />
      </div>

      {memberLoan ? (
        <form onSubmit={handleCollect} className="bg-white dark:bg-[#0b1324] rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-4 sm:p-5 space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">ধাপ ২: কিস্তির টাকা ও বিভাজন বিবরণ</h3>
            <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
              ঋণ আইডি: {memberLoan.id}
            </span>
          </div>

          {/* Loan KPI Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-center">
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">মোট ঋণ স্থিতি</span>
              <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">{formatBDT(memberLoan.totalLoan)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">মোট পরিশোধিত</span>
              <span className="text-xs font-bold font-mono text-emerald-700 dark:text-emerald-400">{formatBDT(memberLoan.totalPaid)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">বর্তমান বকেয়া (Due)</span>
              <span className="text-xs font-bold font-mono text-rose-600 dark:text-rose-400">{formatBDT(memberLoan.due)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">নির্ধারিত কিস্তি</span>
              <span className="text-xs font-bold font-mono text-slate-800 dark:text-slate-200">{formatBDT(memberLoan.installmentAmount)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                আদায়ের তারিখ <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                আজকের আদায়কৃত কিস্তি (৳) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={collectAmount}
                onChange={(e) => setCollectAmount(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                জরিমানা / বিলম্ব ফি (Penalty)
              </label>
              <input
                type="number"
                step="0.01"
                value={penalty}
                onChange={(e) => setPenalty(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                লেনদেন বিবরণী নোট (Note)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="নিয়মিত সাপ্তাহিক কিস্তি আদায়..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
            </div>
          </div>

          {/* Real-time Proportional Split */}
          <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 grid grid-cols-2 gap-4 text-center border border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-medium">আসল খাতে সমন্বয় (Principal Split)</span>
              <span className="text-base font-bold font-mono text-emerald-700 dark:text-emerald-400">{formatBDT(splits.principalSplit)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-medium">মুনাফা খাতে সমন্বয় (Profit Split)</span>
              <span className="text-base font-bold font-mono text-slate-800 dark:text-slate-200">{formatBDT(splits.profitSplit)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" onClick={() => navigateTo('/accounts/loan_ac_list')}>বাতিল</Button>
            <Button type="submit" size="md" className="bg-emerald-700 hover:bg-emerald-800 gap-2 text-white">
              <Save className="w-4 h-4" />
              <span>কিস্তি জমা গ্রহণ নিশ্চিত করুন</span>
            </Button>
          </div>
        </form>
      ) : (
        <div className="bg-white dark:bg-[#0b1324] rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
          এই সদস্যের কোনো সক্রিয় ঋণ অ্যাকাউন্ট নেই। অনুগ্রহ করে অন্য কোনো সদস্য নির্বাচন করুন।
        </div>
      )}
    </div>
  );
};
