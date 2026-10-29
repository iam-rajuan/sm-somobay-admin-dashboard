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
  ArrowLeft,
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
    navigateBack,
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

  // Input states
  const [genSavingsAmt, setGenSavingsAmt] = useState<number>(gatekeeperMember?.generalTarget || 200);
  const [specSavingsAmt, setSpecSavingsAmt] = useState<number>(0);
  const [loanInstAmt, setLoanInstAmt] = useState<number>(memberLoan?.installmentAmount || 0);
  const [dpsAmt, setDpsAmt] = useState<number>(memberDps?.perInstallment || 0);
  const [shareAmt, setShareAmt] = useState<number>(100);
  const [fdrAmt, setFdrAmt] = useState<number>(50000);
  const [notes, setNotes] = useState<string>('কমন কালেকশন এন্ট্রি');

  // Auto-sync with member lookup
  useEffect(() => {
    if (gatekeeperMember) {
      setGenSavingsAmt(gatekeeperMember.generalTarget || 200);
      setSpecSavingsAmt(0);
      if (memberLoan) {
        setLoanInstAmt(memberLoan.installmentAmount || 1000);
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
      <div className="space-y-4 text-xs font-mono dark:text-slate-200">
        <div className="text-center border-b border-slate-200 dark:border-slate-700 pb-2">
          <div className="font-bold text-sm text-slate-900 dark:text-slate-100">{ORGANIZATION_PROFILE.nameBn}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            রেজিঃ {ORGANIZATION_PROFILE.regNumber} • {ORGANIZATION_PROFILE.headOffice}
          </div>
          <div className="font-bold text-xs mt-1 underline text-emerald-700 dark:text-emerald-400">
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

        <div className="border-t border-b border-slate-200 dark:border-slate-700 py-2 space-y-1">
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
              <span>এফডিআর নতুন আমানত:</span>
              <span>{formatBDT(fdrAmt)}</span>
            </div>
          )}
        </div>

        <div className="flex justify-between font-bold text-sm text-emerald-800 dark:text-emerald-400 pt-1">
          <span>সর্বমোট জমা রিসিট:</span>
          <span>{formatBDT(totalSlip)}</span>
        </div>

        <div className="text-[10px] text-slate-400 text-center pt-2">
          সফটওয়্যার স্বয়ংক্রিয় জেনারেটেড ডিজিটাল ভাউচার
        </div>
      </div>
    );
  };

  const handlePostCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast('দয়া করে সদস্য নির্বাচন করুন', 'error');
      return;
    }

    if (totalSlip <= 0) {
      showToast('আদায়কৃত টাকার পরিমাণ প্রদান করুন', 'warning');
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
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-card transition-colors duration-200">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Banknote className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
            {getPageTitle()}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            সদস্যের সকল নিয়মিত সঞ্চয় ও ঋণ কিস্তি একই সাথে এক ক্লিকে আদায় এবং মানি রিসিট প্রস্তুতকরণ।
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={navigateBack}
          className="gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'bn' ? 'পূর্ববর্তী' : 'Back'}</span>
        </Button>
      </div>

      {/* Step 1: Gatekeeper Member Search */}
      <div>
        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          ধাপ ১: সদস্য যাচাই ও বর্তমান লেজার স্থিতি
        </h3>
        <GatekeeperLookup />
      </div>

      {/* Step 2: Collection Slip Form */}
      <form onSubmit={handlePostCollection} className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-card p-5 sm:p-7 space-y-6 transition-colors duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
            ধাপ ২: আদায়কৃত অর্থের পরিমাণ নির্ধারণ
          </h3>
          <code className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300 font-mono">{route}</code>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* General Savings */}
          {(!isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/40 dark:bg-emerald-950/30 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-900 dark:text-emerald-300">সাধারণ সঞ্চয়</span>
                <span className="text-slate-500 dark:text-slate-400">টার্গেট: {formatBDT(gatekeeperMember?.generalTarget || 20)}</span>
              </div>
              <input
                type="number"
                value={genSavingsAmt}
                onChange={(e) => setGenSavingsAmt(Number(e.target.value))}
                min="0"
                step="5"
                className="w-full rounded-xl border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 p-2.5 font-mono font-bold text-emerald-900 dark:text-emerald-300 text-base focus:ring-2 focus:ring-emerald-500/20"
              />
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                বর্তমান স্থিতি: {formatBDT(gatekeeperMember?.generalBalance || 0)}
              </div>
            </div>
          )}

          {/* Special Savings */}
          {(!isGeneralOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="p-4 rounded-2xl border border-teal-200 dark:border-teal-800/80 bg-teal-50/40 dark:bg-teal-950/30 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-teal-900 dark:text-teal-300">বিশেষ সঞ্চয়</span>
                <span className="text-slate-500 dark:text-slate-400">টার্গেট: {formatBDT(gatekeeperMember?.specialTarget || 0)}</span>
              </div>
              <input
                type="number"
                value={specSavingsAmt}
                onChange={(e) => setSpecSavingsAmt(Number(e.target.value))}
                min="0"
                step="5"
                className="w-full rounded-xl border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 p-2.5 font-mono font-bold text-teal-900 dark:text-teal-300 text-base focus:ring-2 focus:ring-teal-500/20"
              />
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                বর্তমান স্থিতি: {formatBDT(gatekeeperMember?.specialBalance || 0)}
              </div>
            </div>
          )}

          {/* Loan Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="p-4 rounded-2xl border border-sky-200 dark:border-sky-800/80 bg-sky-50/40 dark:bg-sky-950/30 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-sky-900 dark:text-sky-300">ঋণ কিস্তি আদায়</span>
                <span className="text-slate-500 dark:text-slate-400">কিস্তি: {formatBDT(memberLoan?.installmentAmount || 0)}</span>
              </div>
              <input
                type="number"
                value={loanInstAmt}
                onChange={(e) => setLoanInstAmt(Number(e.target.value))}
                min="0"
                step="10"
                disabled={!memberLoan}
                className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-900 p-2.5 font-mono font-bold text-sky-900 dark:text-sky-300 text-base disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400"
              />
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {memberLoan ? `বর্তমান মোট বকেয়া: ${formatBDT(memberLoan.due)}` : 'কোনো ঋণ হিসাব নেই'}
              </div>
            </div>
          )}

          {/* DPS Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isShareOnly && !isFdrOnly) && (
            <div className="p-4 rounded-2xl border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/40 dark:bg-indigo-950/30 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-indigo-900 dark:text-indigo-300">ডিপিএস কিস্তি</span>
                <span className="text-slate-500 dark:text-slate-400">কিস্তি: {formatBDT(memberDps?.perInstallment || 0)}</span>
              </div>
              <input
                type="number"
                value={dpsAmt}
                onChange={(e) => setDpsAmt(Number(e.target.value))}
                min="0"
                step="50"
                disabled={!memberDps}
                className="w-full rounded-xl border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 p-2.5 font-mono font-bold text-indigo-900 dark:text-indigo-300 text-base disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400"
              />
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {memberDps ? `জমা স্থিতি: ${formatBDT(memberDps.balance)}` : 'কোনো ডিপিএস নেই'}
              </div>
            </div>
          )}

          {/* Share Collection */}
          {isShareOnly && (
            <div className="p-4 rounded-2xl border border-amber-200 dark:border-amber-800/80 bg-amber-50/40 dark:bg-amber-950/30 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-amber-900 dark:text-amber-300">শেয়ার মূলধন জমা</span>
                <span className="text-slate-500 dark:text-slate-400">শেয়ার মান: ৳১০০</span>
              </div>
              <input
                type="number"
                value={shareAmt}
                onChange={(e) => setShareAmt(Number(e.target.value))}
                min="100"
                step="100"
                className="w-full rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 p-2.5 font-mono font-bold text-amber-900 dark:text-amber-300 text-base"
              />
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                বর্তমান শেয়ার স্থিতি: {formatBDT(memberShare?.balance || 0)}
              </div>
            </div>
          )}

          {/* FDR Collection */}
          {isFdrOnly && (
            <div className="p-4 rounded-2xl border border-purple-200 dark:border-purple-800/80 bg-purple-50/40 dark:bg-purple-950/30 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-purple-900 dark:text-purple-300">এফডিআর নতুন আমানত</span>
                <span className="text-slate-500 dark:text-slate-400">মেয়াদী স্কিম</span>
              </div>
              <input
                type="number"
                value={fdrAmt}
                onChange={(e) => setFdrAmt(Number(e.target.value))}
                min="1000"
                step="1000"
                className="w-full rounded-xl border border-purple-300 dark:border-purple-700 bg-white dark:bg-slate-900 p-2.5 font-mono font-bold text-purple-900 dark:text-purple-300 text-base"
              />
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                বর্তমান এফডিআর স্থিতি: {formatBDT(memberFdr?.balance || 0)}
              </div>
            </div>
          )}
        </div>

        {/* Note / Narration */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            মন্তব্য / ট্রানজেকশন বিবরণ (Narration)
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-2.5 text-xs bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-slate-100"
          />
        </div>

        {/* Slip Total Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-800 dark:from-emerald-800 dark:to-teal-900 text-white flex items-center justify-between shadow-md flex-wrap gap-3">
          <div>
            <div className="text-xs text-emerald-200 font-medium">রশিদে মোট আদায়কৃত টাকা:</div>
            <div className="text-2xl sm:text-3xl font-black font-mono mt-0.5">{formatBDT(totalSlip)}</div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrintSlip}
              className="px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>রশিদ প্রিভিউ</span>
            </button>

            <Button
              type="submit"
              size="lg"
              className="bg-white text-emerald-900 hover:bg-emerald-50 font-bold gap-2 shadow-md cursor-pointer"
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
