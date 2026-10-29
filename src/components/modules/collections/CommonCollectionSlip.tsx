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
    <div className="w-full max-w-6xl mx-auto space-y-4">
      {/* Header */}
      <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs transition-colors duration-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Banknote className="w-4 h-4" />
              <span>{ORGANIZATION_PROFILE.nameBn}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {getPageTitle()}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              সদস্যের সকল নিয়মিত সঞ্চয় ও ঋণ কিস্তি একই সাথে এক ক্লিকে আদায় এবং মানি রিসিট প্রস্তুতকরণ।
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
              লাইভ পোস্টিং প্রস্তুত
            </span>
          </div>
        </div>
      </div>

      {/* Step 1: Gatekeeper Member Search */}
      <div>
        <div className="flex items-center justify-between mb-1.5 px-0.5">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            ধাপ ১: সদস্য যাচাই ও বর্তমান লেজার স্থিতি
          </h3>
        </div>
        <GatekeeperLookup />
      </div>

      {/* Step 2: Collection Slip Form */}
      <form onSubmit={handlePostCollection} className="bg-white dark:bg-[#0b1324] rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-4 sm:p-5 space-y-4 transition-colors duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              ধাপ ২: আদায়কৃত অর্থের পরিমাণ নির্ধারণ
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              সদস্যের প্রয়োজনীয় কালেকশন হেডে অর্থের পরিমাণ এন্ট্রি দিন
            </p>
          </div>
          <div className="text-right">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">বর্তমান সদস্য</span>
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              {gatekeeperMember ? `${gatekeeperMember.name} (${gatekeeperMember.accountNo})` : 'কোনো সদস্য নির্বাচিত নেই'}
            </span>
          </div>
        </div>

        {/* Structured Collection Rows */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
          <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-400 grid grid-cols-12 gap-2 items-center">
            <div className="col-span-5 sm:col-span-4">কালেকশন বিবরণ (Head)</div>
            <div className="col-span-3 sm:col-span-3 text-right">টার্গেট / কিস্তি</div>
            <div className="hidden sm:block sm:col-span-2 text-right">বর্তমান স্থিতি</div>
            <div className="col-span-4 sm:col-span-3 text-right">আদায়কৃত পরিমাণ (৳)</div>
          </div>

          {/* General Savings */}
          {(!isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-4 py-3 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="col-span-5 sm:col-span-4">
                <div className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">সাধারণ সঞ্চয়</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 sm:hidden">স্থিতি: {formatBDT(gatekeeperMember?.generalBalance || 0)}</div>
              </div>
              <div className="col-span-3 sm:col-span-3 text-right font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {formatBDT(gatekeeperMember?.generalTarget || 20)}
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                {formatBDT(gatekeeperMember?.generalBalance || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={genSavingsAmt}
                  onChange={(e) => setGenSavingsAmt(Number(e.target.value))}
                  min="0"
                  step="5"
                  className="w-full text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>
          )}

          {/* Special Savings */}
          {(!isGeneralOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-4 py-3 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="col-span-5 sm:col-span-4">
                <div className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">বিশেষ সঞ্চয়</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 sm:hidden">স্থিতি: {formatBDT(gatekeeperMember?.specialBalance || 0)}</div>
              </div>
              <div className="col-span-3 sm:col-span-3 text-right font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {formatBDT(gatekeeperMember?.specialTarget || 0)}
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {formatBDT(gatekeeperMember?.specialBalance || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={specSavingsAmt}
                  onChange={(e) => setSpecSavingsAmt(Number(e.target.value))}
                  min="0"
                  step="5"
                  className="w-full text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>
          )}

          {/* Loan Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-4 py-3 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="col-span-5 sm:col-span-4">
                <div className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">ঋণ কিস্তি আদায়</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {memberLoan ? `বকেয়া: ${formatBDT(memberLoan.due)}` : 'কোনো ঋণ হিসাব নেই'}
                </div>
              </div>
              <div className="col-span-3 sm:col-span-3 text-right font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {formatBDT(memberLoan?.installmentAmount || 0)}
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono text-xs sm:text-sm font-semibold text-rose-600 dark:text-rose-400">
                {memberLoan ? formatBDT(memberLoan.due) : '৳ ০.০০'}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={loanInstAmt}
                  onChange={(e) => setLoanInstAmt(Number(e.target.value))}
                  min="0"
                  step="10"
                  disabled={!memberLoan}
                  className="w-full text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>
          )}

          {/* DPS Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-4 py-3 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="col-span-5 sm:col-span-4">
                <div className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">ডিপিএস কিস্তি</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {memberDps ? `জমা: ${formatBDT(memberDps.balance)}` : 'কোনো ডিপিএস নেই'}
                </div>
              </div>
              <div className="col-span-3 sm:col-span-3 text-right font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {formatBDT(memberDps?.perInstallment || 0)}
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {memberDps ? formatBDT(memberDps.balance) : '৳ ০.০০'}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={dpsAmt}
                  onChange={(e) => setDpsAmt(Number(e.target.value))}
                  min="0"
                  step="50"
                  disabled={!memberDps}
                  className="w-full text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>
          )}

          {/* Share Collection */}
          {isShareOnly && (
            <div className="px-4 py-3 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="col-span-5 sm:col-span-4">
                <div className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">শেয়ার মূলধন জমা</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">প্রতি শেয়ার মান: ৳১০০</div>
              </div>
              <div className="col-span-3 sm:col-span-3 text-right font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                ৳ ১০০.০০
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {formatBDT(memberShare?.balance || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={shareAmt}
                  onChange={(e) => setShareAmt(Number(e.target.value))}
                  min="100"
                  step="100"
                  className="w-full text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>
          )}

          {/* FDR Collection */}
          {isFdrOnly && (
            <div className="px-4 py-3 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
              <div className="col-span-5 sm:col-span-4">
                <div className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">এফডিআর নতুন আমানত</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">মেয়াদী স্থায়ী আমানত</div>
              </div>
              <div className="col-span-3 sm:col-span-3 text-right font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                -
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {formatBDT(memberFdr?.balance || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={fdrAmt}
                  onChange={(e) => setFdrAmt(Number(e.target.value))}
                  min="1000"
                  step="1000"
                  className="w-full text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
                />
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
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        {/* Banking Total Settlement Bar */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
              ৳
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">রশিদে সর্বমোট আদায়কৃত টাকা:</div>
              <div className="text-xl sm:text-2xl font-black font-mono text-emerald-800 dark:text-emerald-400">{formatBDT(totalSlip)}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={handlePrintSlip}
              className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-600 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
            >
              <Printer className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <span>রশিদ প্রিভিউ</span>
            </button>

            <Button
              type="submit"
              size="md"
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold gap-2 shadow-2xs cursor-pointer px-5"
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
