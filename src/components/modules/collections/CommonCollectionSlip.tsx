'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Banknote, Receipt, Printer, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

export const CommonCollectionSlip: React.FC = () => {
  const { language, gatekeeperMember, loans, dpsList, collectSavings, collectInstallment, collectDps, showToast, openModal } = useErp();

  const [genSavingsAmt, setGenSavingsAmt] = useState<number>(200);
  const [specSavingsAmt, setSpecSavingsAmt] = useState<number>(0);
  const [loanInstAmt, setLoanInstAmt] = useState<number>(0);
  const [dpsAmt, setDpsAmt] = useState<number>(0);
  const [notes, setNotes] = useState<string>('নিয়মিত সাপ্তাহিক আদায়');

  const memberLoan = loans.find(
    (l) => l.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && l.status === 'Active'
  );
  const memberDps = dpsList.find(
    (d) => d.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && d.status === 'Active'
  );

  const totalSlip = (genSavingsAmt || 0) + (specSavingsAmt || 0) + (loanInstAmt || 0) + (dpsAmt || 0);

  const handlePrintSlip = () => {
    openModal(
      'আদায় রশিদ (Collection Slip Receipt)',
      <div className="space-y-4 text-xs font-mono">
        <div className="text-center border-b pb-2">
          <div className="font-bold text-sm">{ORGANIZATION_PROFILE.nameBn}</div>
          <div className="text-[10px] text-slate-500">রেজিঃ {ORGANIZATION_PROFILE.regNumber} • {ORGANIZATION_PROFILE.headOffice}</div>
          <div className="font-bold text-xs mt-1 underline">কমন আদায় মানি রিসিট (Common Receipt)</div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div>সদস্য: {gatekeeperMember?.name}</div>
          <div>হিসাব নং: {gatekeeperMember?.accountNo}</div>
          <div>কেন্দ্র: {gatekeeperMember?.somity}</div>
          <div>তারিখ: {new Date().toLocaleDateString('en-GB')}</div>
        </div>

        <div className="border-t border-b py-2 space-y-1">
          {genSavingsAmt > 0 && <div className="flex justify-between"><span>সাধারণ সঞ্চয় জমা:</span><span>{formatBDT(genSavingsAmt)}</span></div>}
          {specSavingsAmt > 0 && <div className="flex justify-between"><span>বিশেষ সঞ্চয় জমা:</span><span>{formatBDT(specSavingsAmt)}</span></div>}
          {loanInstAmt > 0 && <div className="flex justify-between"><span>ঋণ কিস্তি জমা:</span><span>{formatBDT(loanInstAmt)}</span></div>}
          {dpsAmt > 0 && <div className="flex justify-between"><span>ডিপিএস কিস্তি জমা:</span><span>{formatBDT(dpsAmt)}</span></div>}
          <div className="flex justify-between font-bold text-xs border-t pt-1">
            <span>সর্বমোট আদায়:</span>
            <span>{formatBDT(totalSlip)}</span>
          </div>
        </div>

        <div className="flex justify-between pt-6 text-[10px]">
          <span>সদস্যের স্বাক্ষর</span>
          <span>আদায়কারী কর্মকর্তার স্বাক্ষর</span>
        </div>

        <div className="flex justify-end pt-3">
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded bg-slate-900 text-white flex items-center gap-1 text-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট করুন</span>
          </button>
        </div>
      </div>
    );
  };

  const handleProcessCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast('অনুগ্রহ করে সদস্য নির্বাচন ও যাচাই করুন', 'error');
      return;
    }

    if (totalSlip <= 0) {
      showToast('আদায়ের টাকার পরিমাণ ০ এর বেশি হতে হবে', 'warning');
      return;
    }

    if (genSavingsAmt > 0) collectSavings(gatekeeperMember.accountNo, genSavingsAmt, false);
    if (specSavingsAmt > 0) collectSavings(gatekeeperMember.accountNo, specSavingsAmt, true);
    if (loanInstAmt > 0) collectInstallment({ accountNo: gatekeeperMember.accountNo, amount: loanInstAmt });
    if (dpsAmt > 0) collectDps(gatekeeperMember.accountNo, dpsAmt);

    showToast(`কমন রসিদ সম্পন্ন: সর্বমোট আদায় ৳${totalSlip}`);
    handlePrintSlip();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
          <Banknote className="w-4 h-4" />
          <span>একক কাউন্টার আদায় সার্ভিস</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
          {language === 'bn' ? 'কমন আদায় রশিদ (Common Collection Slip)' : 'Common Collection Counter Slip'}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          সদস্যের সাধারণ সঞ্চয়, বিশেষ সঞ্চয়, ঋণ কিস্তি ও ডিপিএস একই ভাউচারে একসাথে জমা গ্রহণের ফরম।
        </p>
      </div>

      <div>
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          ধাপ ১: সদস্য যাচাই (Gatekeeper Member Verification)
        </h3>
        <GatekeeperLookup />
      </div>

      <form onSubmit={handleProcessCollection} className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Receipt className="w-4 h-4 text-emerald-600" />
            <span>ধাপ ২: প্রতিটি খাতে জমার অংক নির্ধারণ</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">সাধারণ সঞ্চয় জমা (৳)</label>
            <input
              type="number"
              value={genSavingsAmt}
              onChange={(e) => setGenSavingsAmt(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono font-bold text-emerald-700"
              min="0"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">বিশেষ সঞ্চয় জমা (৳)</label>
            <input
              type="number"
              value={specSavingsAmt}
              onChange={(e) => setSpecSavingsAmt(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono font-bold text-sky-700"
              min="0"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              ঋণ কিস্তি জমা (৳) {memberLoan && <span className="text-[10px] text-slate-400">(বকেয়া: ৳{memberLoan.due})</span>}
            </label>
            <input
              type="number"
              value={loanInstAmt}
              onChange={(e) => setLoanInstAmt(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono font-bold text-rose-700"
              min="0"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              ডিপিএস কিস্তি (৳) {memberDps && <span className="text-[10px] text-slate-400">(কিস্তি: ৳{memberDps.perInstallment})</span>}
            </label>
            <input
              type="number"
              value={dpsAmt}
              onChange={(e) => setDpsAmt(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono font-bold text-indigo-700"
              min="0"
            />
          </div>
        </div>

        {/* Total Summary */}
        <div className="bg-gradient-to-r from-emerald-950 to-slate-900 text-white rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-emerald-300 font-semibold uppercase tracking-wider">রশিদে মোট আদায় পরিমাণ</div>
            <div className="text-2xl font-black text-white mt-0.5">{formatBDT(totalSlip)}</div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="submit"
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 font-bold px-6 shadow-md"
            >
              জমা গ্রহণ ও রসিদ তৈরি
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

