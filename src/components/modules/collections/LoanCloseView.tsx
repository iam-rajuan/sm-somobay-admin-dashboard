'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { normalizeNumericInput } from '@/lib/localization';
import { Button } from '@/components/ui/Button';
import { Printer, Save } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

export const LoanCloseView: React.FC = () => {
  const { language, gatekeeperMember, loans, closeLoan, showToast, openModal, navigateTo, formatMoney } = useErp();
  const isBn = language === 'bn';

  const memberLoan = loans.find(
    (l) => l.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && l.status === 'Active'
  );

  const [rebateStr, setRebateStr] = useState<string>('0');

  const totalDue = memberLoan ? memberLoan.due : 0;
  const rebate = Math.min(totalDue, Math.max(0, parseFloat(normalizeNumericInput(rebateStr)) || 0));
  const netPayable = Math.max(0, totalDue - rebate);

  const handleClose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember || !memberLoan) {
      showToast(isBn ? 'কোনো সক্রিয় ঋণ পাওয়া যায়নি' : 'No active loan found', 'error');
      return;
    }

    closeLoan(memberLoan.id, netPayable, rebate);

    openModal(
      isBn ? 'ঋণ পূর্ণ পরিশোধ সনদ (Loan Clearance Certificate)' : 'Loan Clearance Certificate',
      <div className="space-y-4 text-xs">
        <div className="text-center border-b pb-2">
          <div className="font-bold text-sm">{isBn ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}</div>
          <div className="text-[10px] text-slate-500">
            {isBn ? 'রেজিঃ' : 'Reg:'} {ORGANIZATION_PROFILE.regNumber} • {isBn ? ORGANIZATION_PROFILE.headOffice : 'Tangail'}
          </div>
          <div className="font-bold text-xs mt-1 text-emerald-700 uppercase">
            {isBn ? 'ঋণ দায়মুক্তি ও হিসাব ক্লোজিং সনদ' : 'Loan Clearance & Discharge Certificate'}
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border text-slate-800 dark:text-slate-200 space-y-1">
          <div>
            {isBn ? (
              <>
                এতদ্বারা প্রত্যয়ন করা যাইতেছে যে, সদস্য <b>{memberLoan.customerName}</b> (হিসাব নং: {memberLoan.accountNo}) তাহার ঋণ হিসাব নং <b>{memberLoan.id}</b> বাবদ সর্বমোট ঋণ <b>{formatMoney(memberLoan.totalLoan)}</b> টাকা অদ্য তারিখে পূর্ণ পরিশোধ করিয়াছেন। সমিতিতে তাহার আর কোনো ঋণ বকেয়া নাই।
              </>
            ) : (
              <>
                This is to certify that member <b>{memberLoan.customerName}</b> (Account No: {memberLoan.accountNo}) has fully repaid the total loan of <b>{formatMoney(memberLoan.totalLoan)}</b> for Loan ID <b>{memberLoan.id}</b> as of today. There is no outstanding loan due to the cooperative society.
              </>
            )}
          </div>
        </div>

        <div className="flex justify-between pt-6 text-[10px] text-slate-600 dark:text-slate-400">
          <span>{isBn ? 'সদস্যের স্বাক্ষর' : 'Member Signature'}</span>
          <span>{isBn ? 'ব্যবস্থাপক / অনুমোদিত কর্মকর্তার স্বাক্ষর' : 'Authorized Officer Signature'}</span>
        </div>

        <div className="flex justify-end pt-3">
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded bg-slate-900 text-white flex items-center gap-1 text-xs cursor-pointer font-bold"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{isBn ? 'প্রিন্ট সার্টিফিকেট' : 'Print Certificate'}</span>
          </button>
        </div>
      </div>
    );

    navigateTo('/accounts/loan_ac_list');
  };

  return (
    <div className="space-y-4">
      <GatekeeperLookup />

      {memberLoan ? (
        <form onSubmit={handleClose} className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3.5 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              {isBn ? 'ধাপ ২: ক্লোজিং অংক ও মওকুফ বিবরণ' : 'Step 2: Settlement & Rebate Details'}
            </h3>
            <span className="font-mono text-xs sm:text-[13px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800/60">
              {isBn ? 'ঋণ আইডি:' : 'Loan ID:'} {memberLoan.id}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium uppercase mb-1">
                {isBn ? 'বর্তমান বকেয়া (Total Due)' : 'Current Total Due'}
              </span>
              <span className="text-lg sm:text-xl font-bold font-financial tabular-nums text-rose-600 dark:text-rose-400">{formatMoney(totalDue)}</span>
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'মওকুফ / ডিসকাউন্ট (Rebate ৳)' : 'Rebate / Discount (৳)'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={rebateStr}
                onChange={(e) => setRebateStr(normalizeNumericInput(e.target.value))}
                className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-financial tabular-nums font-bold text-amber-700 dark:text-amber-400 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 shadow-sm"
              />
            </div>

            <div className="bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 p-4 rounded-lg">
              <span className="text-xs text-slate-600 dark:text-slate-400 block font-medium uppercase mb-1">
                {isBn ? 'মোট প্রদেয় টাকা (Net Payable)' : 'Net Payable Amount'}
              </span>
              <span className="text-xl sm:text-2xl font-semibold font-financial tabular-nums text-emerald-800 dark:text-emerald-400">{formatMoney(netPayable)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => navigateTo('/accounts/loan_ac_list')} className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-lg">
              {isBn ? 'বাতিল' : 'Cancel'}
            </Button>
            <Button type="submit" size="sm" className="h-10 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold gap-2 shadow-xs rounded-lg text-xs sm:text-[13px] cursor-pointer">
              <Save className="w-4 h-4" />
              <span>{isBn ? '✓ সম্পূর্ণ পরিশোধ ও ঋণ ক্লোজ করুন' : '✓ Full Settlement & Close Loan'}</span>
            </Button>
          </div>
        </form>
      ) : (
        <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-8 text-center text-slate-500 text-xs sm:text-sm">
          {isBn
            ? 'এই সদস্যের কোনো সক্রিয় ঋণ অ্যাকাউন্ট নেই। অনুগ্রহ করে গেটকিপার হতে অন্য কোনো সদস্য নির্বাচন করুন।'
            : 'This member has no active loan accounts. Please select another member using the Gatekeeper.'}
        </div>
      )}
    </div>
  );
};
