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
    <div className="space-y-3">
      {/* 1. Gatekeeper Member Lookup Ribbon */}
      <GatekeeperLookup />

      {/* 2. Installment Form */}
      {memberLoan ? (
        <form onSubmit={handleCollect} className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs p-3.5 sm:p-4 space-y-3 text-xs">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm flex items-center gap-1.5">
              <Receipt className="w-4 h-4 text-emerald-800 dark:text-emerald-400" />
              <span>কিস্তি আদায় ও আনুপাতিক বিভাজন (Amortization Split)</span>
            </h3>
            <span className="font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
              ঋণ আইডি: {memberLoan.id}
            </span>
          </div>

          {/* Loan KPI Overview Tape */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded border border-slate-200 dark:border-slate-800 text-center">
            <div>
              <span className="text-[10px] text-slate-500 block">মোট ঋণ স্থিতি</span>
              <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">{formatBDT(memberLoan.totalLoan)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">মোট পরিশোধিত</span>
              <span className="text-xs font-bold font-mono text-emerald-800 dark:text-emerald-400">{formatBDT(memberLoan.totalPaid)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">বর্তমান বকেয়া (Due)</span>
              <span className="text-xs font-bold font-mono text-rose-700 dark:text-rose-400">{formatBDT(memberLoan.due)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">নির্ধারিত কিস্তি</span>
              <span className="text-xs font-bold font-mono text-slate-800 dark:text-slate-200">{formatBDT(memberLoan.installmentAmount)}</span>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                আদায়ের তারিখ <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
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
                className="w-full rounded border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs font-mono font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:border-emerald-600"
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
                className="w-full rounded border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                মন্তব্য (Note)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="নিয়মিত সাপ্তাহিক কিস্তি আদায়..."
                className="w-full rounded border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          {/* Real-time Proportional Split */}
          <div className="bg-slate-50 dark:bg-slate-900 rounded p-2.5 grid grid-cols-2 gap-4 text-center border border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-[10px] text-slate-500 block uppercase font-medium">আসল খাতে সমন্বয় (Principal)</span>
              <span className="text-sm font-bold font-mono text-emerald-800 dark:text-emerald-400">{formatBDT(splits.principalSplit)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block uppercase font-medium">মুনাফা খাতে সমন্বয় (Profit)</span>
              <span className="text-sm font-bold font-mono text-slate-800 dark:text-slate-200">{formatBDT(splits.profitSplit)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" onClick={() => navigateTo('/accounts/loan_ac_list')}>বাতিল</Button>
            <Button type="submit" size="sm" className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold gap-1.5 shadow-xs">
              <Save className="w-3.5 h-3.5" />
              <span>কিস্তি জমা গ্রহণ নিশ্চিত করুন</span>
            </Button>
          </div>
        </form>
      ) : (
        <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-6 text-center text-slate-500 text-xs">
          এই সদস্যের কোনো সক্রিয় ঋণ অ্যাকাউন্ট নেই। অনুগ্রহ করে গেটকিপার হতে অন্য কোনো সদস্য নির্বাচন করুন।
        </div>
      )}
    </div>
  );
};
