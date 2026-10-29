'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import {
  Banknote,
  Receipt,
  Printer,
  ShieldCheck,
  CheckCircle2,
  PiggyBank,
  BadgePercent,
  PieChart,
  Save,
} from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

interface CommonCollectionSlipProps {
  route?: string;
}

export const CommonCollectionSlip: React.FC<CommonCollectionSlipProps> = ({
  route = '/credits/common_collection',
}) => {
  const {
    language,
    gatekeeperMember,
    loans,
    dpsList,
    fdrList,
    shareList,
    collectSavings,
    collectInstallment,
    collectDps,
    addShare,
    showToast,
    openModal,
    navigateTo,
  } = useErp();

  const isGeneralOnly = route === '/credits/general_savings_collection';
  const isSpecialOnly = route === '/credits/special_savings_collection';
  const isDpsOnly = route === '/credits/dps_collection';
  const isShareOnly = route === '/credits/share_collection';
  const isFdrOnly = route === '/credits/fdr_collection';

  const memberLoan = loans.find(
    (l) => l.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && l.status === 'Active'
  );
  const memberDps = dpsList.find(
    (d) => d.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && d.status === 'Active'
  );
  const memberFdr = fdrList.find(
    (f) => f.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && f.status === 'Active'
  );
  const memberShare = shareList.find(
    (s) => s.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase()
  );

  // Form states
  const [genSavingsAmt, setGenSavingsAmt] = useState<number>(20);
  const [specSavingsAmt, setSpecSavingsAmt] = useState<number>(0);
  const [loanInstAmt, setLoanInstAmt] = useState<number>(0);
  const [dpsAmt, setDpsAmt] = useState<number>(0);
  const [shareAmt, setShareAmt] = useState<number>(100);
  const [fdrAmt, setFdrAmt] = useState<number>(10000);
  const [notes, setNotes] = useState<string>('নিয়মিত কালেকশন রশিদ');

  // Sync defaults when gatekeeper member changes
  useEffect(() => {
    if (gatekeeperMember) {
      setGenSavingsAmt(gatekeeperMember.generalTarget || 20);
      setSpecSavingsAmt(gatekeeperMember.specialTarget || 0);
      if (memberLoan) {
        setLoanInstAmt(memberLoan.installmentAmount || 0);
      } else {
        setLoanInstAmt(0);
      }
      if (memberDps) {
        setDpsAmt(memberDps.perInstallment || 500);
      } else {
        setDpsAmt(0);
      }
    }
  }, [gatekeeperMember?.accountNo, memberLoan?.id, memberDps?.id]);

  // Compute total collection slip
  let totalSlip = 0;
  if (isGeneralOnly) {
    totalSlip = genSavingsAmt || 0;
  } else if (isSpecialOnly) {
    totalSlip = specSavingsAmt || 0;
  } else if (isDpsOnly) {
    totalSlip = dpsAmt || 0;
  } else if (isShareOnly) {
    totalSlip = shareAmt || 0;
  } else if (isFdrOnly) {
    totalSlip = fdrAmt || 0;
  } else {
    totalSlip = (genSavingsAmt || 0) + (specSavingsAmt || 0) + (loanInstAmt || 0) + (dpsAmt || 0);
  }

  const handlePrintSlip = () => {
    openModal(
      'আদায় রশিদ (Collection Slip Receipt)',
      <div className="space-y-4 text-xs font-mono">
        <div className="text-center border-b pb-2">
          <div className="font-bold text-sm">{ORGANIZATION_PROFILE.nameBn}</div>
          <div className="text-[10px] text-slate-500">
            রেজিঃ {ORGANIZATION_PROFILE.regNumber} • {ORGANIZATION_PROFILE.headOffice}
          </div>
          <div className="font-bold text-xs mt-1 underline">
            {isGeneralOnly
              ? 'সাধারণ সঞ্চয় জমা মানি রিসিট'
              : isSpecialOnly
              ? 'বিশেষ সঞ্চয় জমা মানি রিসিট'
              : isDpsOnly
              ? 'ডিপিএস কিস্তি জমা মানি রিসিট'
              : isShareOnly
              ? 'শেয়ার মূলধন জমা মানি রিসিট'
              : isFdrOnly
              ? 'এফডিআর আমানত গ্রহণ রিসিট'
              : 'কমন আদায় মানি রিসিট (Common Receipt)'}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div>সদস্য: {gatekeeperMember?.name}</div>
          <div>হিসাব নং: {gatekeeperMember?.accountNo}</div>
          <div>কেন্দ্র: {gatekeeperMember?.somity}</div>
          <div>তারিখ: {new Date().toLocaleDateString('en-GB')}</div>
        </div>

        <div className="border-t border-b py-2 space-y-1">
          {(!isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && genSavingsAmt > 0) && (
            <div className="flex justify-between">
              <span>সাধারণ সঞ্চয় জমা:</span>
              <span>{formatBDT(genSavingsAmt)}</span>
            </div>
          )}
          {(!isGeneralOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && specSavingsAmt > 0) && (
            <div className="flex justify-between">
              <span>বিশেষ সঞ্চয় জমা:</span>
              <span>{formatBDT(specSavingsAmt)}</span>
            </div>
          )}
          {(!isGeneralOnly && !isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && loanInstAmt > 0) && (
            <div className="flex justify-between">
              <span>ঋণ কিস্তি জমা:</span>
              <span>{formatBDT(loanInstAmt)}</span>
            </div>
          )}
          {(!isGeneralOnly && !isSpecialOnly && !isShareOnly && !isFdrOnly && dpsAmt > 0) && (
            <div className="flex justify-between">
              <span>ডিপিএস কিস্তি জমা:</span>
              <span>{formatBDT(dpsAmt)}</span>
            </div>
          )}
          {isShareOnly && (
            <div className="flex justify-between">
              <span>শেয়ার মূলধন জমা:</span>
              <span>{formatBDT(shareAmt)}</span>
            </div>
          )}
          {isFdrOnly && (
            <div className="flex justify-between">
              <span>এফডিআর নতুন আমানত জমা:</span>
              <span>{formatBDT(fdrAmt)}</span>
            </div>
          )}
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

  const handlePostCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast('অনুগ্রহ করে সদস্য যাচাই করুন', 'error');
      return;
    }

    if (totalSlip <= 0) {
      showToast('আদায়ের টাকার পরিমাণ ০ এর বেশি হতে হবে', 'warning');
      return;
    }

    // General Savings
    if (!isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && genSavingsAmt > 0) {
      collectSavings(gatekeeperMember.accountNo, genSavingsAmt, false);
    }

    // Special Savings
    if (!isGeneralOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && specSavingsAmt > 0) {
      collectSavings(gatekeeperMember.accountNo, specSavingsAmt, true);
    }

    // Loan Installment
    if (!isGeneralOnly && !isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && loanInstAmt > 0) {
      collectInstallment({
        accountNo: gatekeeperMember.accountNo,
        amount: loanInstAmt,
      });
    }

    // DPS Installment
    if (!isGeneralOnly && !isSpecialOnly && !isShareOnly && !isFdrOnly && dpsAmt > 0) {
      collectDps(gatekeeperMember.accountNo, dpsAmt);
    }

    // Share Collection
    if (isShareOnly && shareAmt > 0) {
      addShare({
        accountNo: gatekeeperMember.accountNo,
        customerName: gatekeeperMember.name,
        somity: gatekeeperMember.somity,
        deposit: shareAmt,
        nominee: gatekeeperMember.nomineeName,
      });
    }

    // FDR Collection
    if (isFdrOnly && fdrAmt > 0) {
      showToast(`এফডিআর নতুন আমানত ৳${fdrAmt.toLocaleString()} জমা গ্রহণ করা হয়েছে!`, 'success');
    }

    showToast(
      `মোট ৳${totalSlip.toLocaleString()} সফলভাবে জমা পোস্ট করা হয়েছে! (সদস্য: ${gatekeeperMember.name})`,
      'success'
    );

    // After posting, open receipt modal
    handlePrintSlip();
  };

  // Title formatting
  const getPageTitle = () => {
    if (isGeneralOnly) return 'সাধারণ সঞ্চয় জমা গ্রহণ (General Savings Collection)';
    if (isSpecialOnly) return 'বিশেষ সঞ্চয় জমা গ্রহণ (Special Savings Collection)';
    if (isDpsOnly) return 'ডিপিএস কিস্তি জমা গ্রহণ (DPS Collection)';
    if (isShareOnly) return 'শেয়ার মূলধন জমা গ্রহণ (Share Collection)';
    if (isFdrOnly) return 'এফডিআর আমানত জমা গ্রহণ (FDR Collection)';
    return 'কমন আদায় রশিদ (Common Collection Slip)';
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
          <Banknote className="w-4 h-4" />
          <span>{ORGANIZATION_PROFILE.nameBn}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
          {getPageTitle()}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          সদস্যের সকল নিয়মিত সঞ্চয় ও ঋণ কিস্তি একই সাথে এক ক্লিকে আদায় এবং মানি রিসিট প্রস্তুতকরণ।
        </p>
      </div>

      {/* Step 1: Gatekeeper Member Search */}
      <div>
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          ধাপ ১: সদস্য যাচাই ও বর্তমান লেজার স্থিতি
        </h3>
        <GatekeeperLookup />
      </div>

      {/* Step 2: Collection Slip Form */}
      <form onSubmit={handlePostCollection} className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-bold text-slate-900 text-sm">
            ধাপ ২: আদায়কৃত অর্থের পরিমাণ নির্ধারণ
          </h3>
          <code className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-mono">{route}</code>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* General Savings */}
          {(!isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-900">সাধারণ সঞ্চয়</span>
                <span className="text-slate-500">টার্গেট: {formatBDT(gatekeeperMember?.generalTarget || 20)}</span>
              </div>
              <input
                type="number"
                value={genSavingsAmt}
                onChange={(e) => setGenSavingsAmt(Number(e.target.value))}
                min="0"
                step="5"
                className="w-full rounded-lg border border-emerald-300 bg-white p-2 font-mono font-bold text-emerald-900 text-base"
              />
              <div className="text-[11px] text-slate-500">
                বর্তমান স্থিতি: {formatBDT(gatekeeperMember?.generalBalance || 0)}
              </div>
            </div>
          )}

          {/* Special Savings */}
          {(!isGeneralOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="p-4 rounded-xl border border-teal-200 bg-teal-50/40 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-teal-900">বিশেষ সঞ্চয়</span>
                <span className="text-slate-500">টার্গেট: {formatBDT(gatekeeperMember?.specialTarget || 0)}</span>
              </div>
              <input
                type="number"
                value={specSavingsAmt}
                onChange={(e) => setSpecSavingsAmt(Number(e.target.value))}
                min="0"
                step="5"
                className="w-full rounded-lg border border-teal-300 bg-white p-2 font-mono font-bold text-teal-900 text-base"
              />
              <div className="text-[11px] text-slate-500">
                বর্তমান স্থিতি: {formatBDT(gatekeeperMember?.specialBalance || 0)}
              </div>
            </div>
          )}

          {/* Loan Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="p-4 rounded-xl border border-sky-200 bg-sky-50/40 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-sky-900">ঋণ কিস্তি আদায়</span>
                <span className="text-slate-500">কিস্তি: {formatBDT(memberLoan?.installmentAmount || 0)}</span>
              </div>
              <input
                type="number"
                value={loanInstAmt}
                onChange={(e) => setLoanInstAmt(Number(e.target.value))}
                min="0"
                step="10"
                disabled={!memberLoan}
                className="w-full rounded-lg border border-sky-300 bg-white p-2 font-mono font-bold text-sky-900 text-base disabled:bg-slate-100 disabled:text-slate-400"
              />
              <div className="text-[11px] text-slate-500">
                {memberLoan ? `বর্তমান মোট বকেয়া: ${formatBDT(memberLoan.due)}` : 'কোনো ঋণ হিসাব নেই'}
              </div>
            </div>
          )}

          {/* DPS Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isShareOnly && !isFdrOnly) && (
            <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-indigo-900">ডিপিএস কিস্তি</span>
                <span className="text-slate-500">কিস্তি: {formatBDT(memberDps?.perInstallment || 0)}</span>
              </div>
              <input
                type="number"
                value={dpsAmt}
                onChange={(e) => setDpsAmt(Number(e.target.value))}
                min="0"
                step="50"
                disabled={!memberDps}
                className="w-full rounded-lg border border-indigo-300 bg-white p-2 font-mono font-bold text-indigo-900 text-base disabled:bg-slate-100 disabled:text-slate-400"
              />
              <div className="text-[11px] text-slate-500">
                {memberDps ? `জমা স্থিতি: ${formatBDT(memberDps.balance)}` : 'কোনো ডিপিএস নেই'}
              </div>
            </div>
          )}

          {/* Share Collection */}
          {isShareOnly && (
            <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-amber-900">শেয়ার মূলধন জমা</span>
                <span className="text-slate-500">শেয়ার মান: ৳১০০</span>
              </div>
              <input
                type="number"
                value={shareAmt}
                onChange={(e) => setShareAmt(Number(e.target.value))}
                min="100"
                step="100"
                className="w-full rounded-lg border border-amber-300 bg-white p-2 font-mono font-bold text-amber-900 text-base"
              />
              <div className="text-[11px] text-slate-500">
                বর্তমান শেয়ার স্থিতি: {formatBDT(memberShare?.balance || 0)}
              </div>
            </div>
          )}

          {/* FDR Collection */}
          {isFdrOnly && (
            <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-purple-900">এফডিআর নতুন আমানত</span>
                <span className="text-slate-500">মেয়াদী স্কিম</span>
              </div>
              <input
                type="number"
                value={fdrAmt}
                onChange={(e) => setFdrAmt(Number(e.target.value))}
                min="1000"
                step="1000"
                className="w-full rounded-lg border border-purple-300 bg-white p-2 font-mono font-bold text-purple-900 text-base"
              />
              <div className="text-[11px] text-slate-500">
                বর্তমান এফডিআর স্থিতি: {formatBDT(memberFdr?.balance || 0)}
              </div>
            </div>
          )}
        </div>

        {/* Note / Narration */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            মন্তব্য / ট্রানজেকশন বিবরণ (Narration)
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded-xl border border-slate-300 p-2.5 text-xs bg-slate-50/50"
          />
        </div>

        {/* Slip Total Banner */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-800 text-white flex items-center justify-between shadow-xs">
          <div>
            <div className="text-xs text-emerald-200 font-medium">রশিদে মোট আদায়কৃত টাকা:</div>
            <div className="text-2xl font-black font-mono mt-0.5">{formatBDT(totalSlip)}</div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrintSlip}
              className="px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white font-semibold text-xs flex items-center gap-1.5 transition"
            >
              <Printer className="w-4 h-4" />
              <span>রশিদ প্রিভিউ</span>
            </button>

            <Button
              type="submit"
              size="lg"
              className="bg-white text-emerald-900 hover:bg-emerald-50 font-bold gap-2 shadow-md"
            >
              <Save className="w-4 h-4" />
              <span>আদায় সম্পন্ন করুন</span>
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};
