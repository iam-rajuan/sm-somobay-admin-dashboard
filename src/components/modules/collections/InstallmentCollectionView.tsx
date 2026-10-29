'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { splitInstallmentCollection } from '@/lib/calculations';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Receipt, CheckCircle2, ShieldCheck, ArrowRight, Save } from 'lucide-react';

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

  const [collectAmount, setCollectAmount] = useState<number>(memberLoan?.installmentAmount || 2500);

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

    collectInstallment({
      accountNo: gatekeeperMember.accountNo,
      amount: collectAmount,
    });

    navigateTo('/accounts/loan_ac_list');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
          <Receipt className="w-4 h-4" />
          <span>{isFromSavings ? 'সাধারণ সঞ্চয় হতে কিস্তি সমন্বয়' : isCcLoan ? 'সিসি ঋণ কিস্তি আদায়' : 'একক কিস্তি আদায়'}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
          {language === 'bn' ? 'ঋণ কিস্তি আদায় ফরম (Loan Installment Collection)' : 'Loan Installment Collection Form'}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          ২-ধাপ গেটকিপার যাচাই ও সংগৃহীত কিস্তি টাকার আনুপাতিক আসল-মুনাফা বিভাজন হিসাব।
        </p>
      </div>

      <div>
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          ধাপ ১: ঋণ গ্রহীতা সদস্যের হিসাব নির্বাচন
        </h3>
        <GatekeeperLookup />
      </div>

      {memberLoan ? (
        <form onSubmit={handleCollect} className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">ধাপ ২: কিস্তির টাকা ও বিভাজন বিবরণ</h3>
            <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              ঋণ আইডি: {memberLoan.id}
            </span>
          </div>

          {/* Loan KPI Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
            <div>
              <span className="text-[10px] text-slate-500 block">মোট ঋণ স্থিতি</span>
              <span className="text-xs font-bold text-slate-900">{formatBDT(memberLoan.totalLoan)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">মোট পরিশোধিত</span>
              <span className="text-xs font-bold text-emerald-700">{formatBDT(memberLoan.totalPaid)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">বর্তমান বকেয়া (Due)</span>
              <span className="text-xs font-bold text-rose-700">{formatBDT(memberLoan.due)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">নির্ধারিত কিস্তি</span>
              <span className="text-xs font-bold text-sky-700">{formatBDT(memberLoan.installmentAmount)}</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              আজকের আদায়কৃত কিস্তি পরিমাণ (৳) <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              value={collectAmount}
              onChange={(e) => setCollectAmount(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 p-2.5 text-base font-mono font-bold text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          {/* Real-time Proportional Split */}
          <div className="bg-slate-900 text-white rounded-xl p-4 grid grid-cols-2 gap-4 text-center">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">আসল খাতে সমন্বয় (Principal Split)</span>
              <span className="text-base font-bold text-emerald-400">{formatBDT(splits.principalSplit)}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">মুনাফা খাতে সমন্বয় (Profit Split)</span>
              <span className="text-base font-bold text-amber-400">{formatBDT(splits.profitSplit)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => navigateTo('/accounts/loan_ac_list')}>বাতিল</Button>
            <Button type="submit" size="lg" className="bg-emerald-700 hover:bg-emerald-800 gap-2">
              <Save className="w-4 h-4" />
              <span>কিস্তি জমা গ্রহণ নিশ্চিত করুন</span>
            </Button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-sm">
          এই সদস্যের কোনো সক্রিয় ঋণ অ্যাকাউন্ট নেই।
        </div>
      )}
    </div>
  );
};

