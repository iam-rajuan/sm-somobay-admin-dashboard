'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, ShieldCheck, Printer, Save } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

export const LoanCloseView: React.FC = () => {
  const { language, gatekeeperMember, loans, closeLoan, showToast, openModal, navigateTo } = useErp();

  const memberLoan = loans.find(
    (l) => l.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && l.status === 'Active'
  );

  const [rebate, setRebate] = useState<number>(0);

  const totalDue = memberLoan ? memberLoan.due : 0;
  const netPayable = Math.max(0, totalDue - rebate);

  const handleClose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember || !memberLoan) {
      showToast('কোনো সক্রিয় ঋণ পাওয়া যায়নি', 'error');
      return;
    }

    closeLoan(memberLoan.id, netPayable, rebate);

    openModal(
      'ঋণ পূর্ণ পরিশোধ সনদ (Loan Clearance Certificate)',
      <div className="space-y-4 text-xs">
        <div className="text-center border-b pb-2">
          <div className="font-bold text-sm">{ORGANIZATION_PROFILE.nameBn}</div>
          <div className="text-[10px] text-slate-500">রেজিঃ {ORGANIZATION_PROFILE.regNumber} • {ORGANIZATION_PROFILE.headOffice}</div>
          <div className="font-bold text-xs mt-1 text-emerald-700 uppercase">ঋণ দায়মুক্তি ও হিসাব ক্লোজিং সনদ</div>
        </div>

        <div className="bg-slate-50 p-3 rounded-lg border text-slate-800 space-y-1">
          <div>এতদ্বারা প্রত্যয়ন করা যাইতেছে যে, সদস্য <b>{memberLoan.customerName}</b> (হিসাব নং: {memberLoan.accountNo}) তাহার ঋণ হিসাব নং <b>{memberLoan.id}</b> বাবদ সর্বমোট ঋণ <b>{formatBDT(memberLoan.totalLoan)}</b> টাকা অদ্য তারিখে পূর্ণ পরিশোধ করিয়াছেন। সমিতিতে তাহার আর কোনো ঋণ বকেয়া নাই।</div>
        </div>

        <div className="flex justify-between pt-6 text-[10px]">
          <span>সদস্যের স্বাক্ষর</span>
          <span>ব্যবস্থাপক / অনুমোদিত কর্মকর্তার স্বাক্ষর</span>
        </div>

        <div className="flex justify-end pt-3">
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded bg-slate-900 text-white flex items-center gap-1 text-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট সার্টিফিকেট</span>
          </button>
        </div>
      </div>
    );

    navigateTo('/accounts/loan_ac_list');
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-4">
      <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>ঋণ হিসাব পূর্ণ ক্লোজ ও দায়মুক্তি</span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1">
          {language === 'bn' ? 'ঋণ হিসাব ক্লোজ ও নিষ্পত্তি (Loan Settlement)' : 'Loan Settlement & Closing Form'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          ঋণ হিসাবের অবশিষ্ট বকেয়া এককালীন পরিশোধ, মওকুফ (Rebate) প্রদান ও দায়মুক্তি সনদ।
        </p>
      </div>

      <div>
        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          ধাপ ১: ঋণ গ্রহীতা সদস্য নির্বাচন
        </h3>
        <GatekeeperLookup />
      </div>

      {memberLoan ? (
        <form onSubmit={handleClose} className="bg-white dark:bg-[#0b1324] rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-4 sm:p-5 space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">ধাপ ২: ক্লোজিং অংক ও মওকুফ বিবরণ</h3>
            <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
              ঋণ আইডি: {memberLoan.id}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-medium">বর্তমান বকেয়া (Total Due)</span>
              <span className="text-base font-bold font-mono text-rose-600 dark:text-rose-400">{formatBDT(totalDue)}</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">মওকুফ / ডিসকাউন্ট (Rebate ৳)</label>
              <input
                type="number"
                value={rebate}
                onChange={(e) => setRebate(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono font-bold text-amber-700 dark:text-amber-400 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                min="0"
                max={totalDue}
              />
            </div>

            <div className="bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 p-3 rounded-lg">
              <span className="text-[10px] text-slate-600 dark:text-slate-400 block font-medium">মোট প্রদেয় টাকা (Net Payable)</span>
              <span className="text-lg font-bold font-mono text-emerald-800 dark:text-emerald-400">{formatBDT(netPayable)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" onClick={() => navigateTo('/accounts/loan_ac_list')}>বাতিল</Button>
            <Button type="submit" size="md" className="bg-emerald-700 hover:bg-emerald-800 gap-2 text-white">
              <Save className="w-4 h-4" />
              <span>ঋণ ক্লোজ ও সনদ তৈরি করুন</span>
            </Button>
          </div>
        </form>
      ) : (
        <div className="bg-white dark:bg-[#0b1324] rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
          এই সদস্যের কোনো সক্রিয় ঋণ হিসাব পাওয়া যায়নি।
        </div>
      )}
    </div>
  );
};

