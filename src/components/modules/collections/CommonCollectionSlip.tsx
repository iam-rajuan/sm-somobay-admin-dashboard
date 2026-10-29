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
  Save,
  ArrowRight,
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
      setLoanInstAmt(memberLoan ? (memberLoan.installmentAmount || 1000) : 0);
      setDpsAmt(memberDps ? (memberDps.perInstallment || 500) : 0);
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
          <div className="font-bold text-xs mt-1 underline text-emerald-800 dark:text-emerald-400">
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
          <div>সদস্য: <strong>{gatekeeperMember?.name}</strong></div>
          <div>হিসাব নং: <strong>{gatekeeperMember?.accountNo}</strong></div>
          <div>কেন্দ্র: <strong>{gatekeeperMember?.somity}</strong></div>
          <div>তারিখ: <strong>{new Date().toLocaleDateString('en-GB')}</strong></div>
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
          <span>সর্বমোট আদায়কৃত রশিদ:</span>
          <span>{formatBDT(totalSlip)}</span>
        </div>

        <div className="text-[10px] text-slate-400 text-center pt-2">
          সফটওয়্যার স্বয়ংক্রিয় জেনারেটেড ডিজিটাল ব্যাংকিং ভাউচার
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

    if (!isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && genSavingsAmt > 0) {
      collectSavings(gatekeeperMember.accountNo, genSavingsAmt, false);
    }

    if (!isGeneralOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && specSavingsAmt > 0) {
      collectSavings(gatekeeperMember.accountNo, specSavingsAmt, true);
    }

    if (!isGeneralOnly && !isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && loanInstAmt > 0) {
      collectInstallment({
        accountNo: gatekeeperMember.accountNo,
        amount: loanInstAmt,
      });
    }

    if (!isGeneralOnly && !isSpecialOnly && !isShareOnly && !isFdrOnly && dpsAmt > 0) {
      collectDps(gatekeeperMember.accountNo, dpsAmt);
    }

    if (isShareOnly && shareAmt > 0) {
      addShare({
        accountNo: gatekeeperMember.accountNo,
        customerName: gatekeeperMember.name,
        somity: gatekeeperMember.somity,
        deposit: shareAmt,
        nominee: gatekeeperMember.nomineeName,
      });
    }

    if (isFdrOnly && fdrAmt > 0) {
      showToast(`এফডিআর নতুন আমানত ৳${fdrAmt.toLocaleString()} জমা গ্রহণ করা হয়েছে!`, 'success');
    }

    showToast(
      `মোট ৳${totalSlip.toLocaleString()} সফলভাবে জমা পোস্ট করা হয়েছে! (সদস্য: ${gatekeeperMember.name})`,
      'success'
    );

    handlePrintSlip();
  };

  return (
    <div className="space-y-3.5">
      {/* 1. Gatekeeper Member Lookup Ribbon */}
      <GatekeeperLookup />

      {/* 2. Structured Financial Collection Ledger Form */}
      <form onSubmit={handlePostCollection} className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden transition-colors">
        {/* Table Header Bar */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <h2 className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">
              কালেকশন ও কিস্তি আদায় ভাউচার এন্ট্রি
            </h2>
          </div>
          <span className="text-[11px] text-slate-500 font-mono">
            {gatekeeperMember?.accountNo} • {gatekeeperMember?.name}
          </span>
        </div>

        {/* Structured Collection Rows */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
          {/* Table Column Headers */}
          <div className="bg-slate-50/50 dark:bg-slate-800/40 px-4 py-2 font-bold text-slate-600 dark:text-slate-400 grid grid-cols-12 gap-2 items-center text-[11px] uppercase tracking-wider">
            <div className="col-span-4 sm:col-span-3">কালেকশন খাত (Head)</div>
            <div className="col-span-2 text-right">বর্তমান স্থিতি</div>
            <div className="col-span-2 text-right">টার্গেট / কিস্তি</div>
            <div className="col-span-4 sm:col-span-3 text-right">আদায়কৃত পরিমাণ (৳)</div>
            <div className="hidden sm:block sm:col-span-2 text-right">পরবর্তী স্থিতি</div>
          </div>

          {/* 1. General Savings */}
          {(!isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-4 py-2.5 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-xs">সাধারণ সঞ্চয়</span>
                <span className="text-[10px] text-slate-400 font-mono">দৈনিক ও সাপ্তাহিক সঞ্চয় কিস্তি</span>
              </div>
              <div className="col-span-2 text-right font-mono font-medium text-slate-700 dark:text-slate-300">
                {formatBDT(gatekeeperMember?.generalBalance || 0)}
              </div>
              <div className="col-span-2 text-right font-mono text-slate-500">
                {formatBDT(gatekeeperMember?.generalTarget || 200)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={genSavingsAmt}
                  onChange={(e) => setGenSavingsAmt(Number(e.target.value))}
                  min="0"
                  step="5"
                  className="w-full text-right rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono font-bold text-emerald-800 dark:text-emerald-400">
                {formatBDT((gatekeeperMember?.generalBalance || 0) + (genSavingsAmt || 0))}
              </div>
            </div>
          )}

          {/* 2. Special Savings */}
          {(!isGeneralOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-4 py-2.5 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-xs">বিশেষ সঞ্চয়</span>
                <span className="text-[10px] text-slate-400 font-mono">মেয়াদী ও ঐচ্ছিক আমানত</span>
              </div>
              <div className="col-span-2 text-right font-mono font-medium text-slate-700 dark:text-slate-300">
                {formatBDT(gatekeeperMember?.specialBalance || 0)}
              </div>
              <div className="col-span-2 text-right font-mono text-slate-500">
                {formatBDT(gatekeeperMember?.specialTarget || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={specSavingsAmt}
                  onChange={(e) => setSpecSavingsAmt(Number(e.target.value))}
                  min="0"
                  step="5"
                  className="w-full text-right rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono font-bold text-slate-800 dark:text-slate-200">
                {formatBDT((gatekeeperMember?.specialBalance || 0) + (specSavingsAmt || 0))}
              </div>
            </div>
          )}

          {/* 3. Loan Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-4 py-2.5 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-xs">ঋণ কিস্তি আদায়</span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {memberLoan ? `আইডি: ${memberLoan.id}` : 'সক্রিয় ঋণ নেই'}
                </span>
              </div>
              <div className="col-span-2 text-right font-mono font-medium text-rose-700 dark:text-rose-400">
                {memberLoan ? formatBDT(memberLoan.due) : '৳ ০.০০'}
              </div>
              <div className="col-span-2 text-right font-mono text-slate-500">
                {formatBDT(memberLoan?.installmentAmount || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={loanInstAmt}
                  onChange={(e) => setLoanInstAmt(Number(e.target.value))}
                  min="0"
                  step="10"
                  disabled={!memberLoan}
                  className="w-full text-right rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono font-bold text-rose-600 dark:text-rose-400">
                {memberLoan ? formatBDT(Math.max(0, memberLoan.due - (loanInstAmt || 0))) : '৳ ০.০০'}
              </div>
            </div>
          )}

          {/* 4. DPS Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-4 py-2.5 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-xs">ডিপিএস কিস্তি</span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {memberDps ? `আইডি: ${memberDps.id}` : 'ডিপিএস নেই'}
                </span>
              </div>
              <div className="col-span-2 text-right font-mono font-medium text-slate-700 dark:text-slate-300">
                {formatBDT(memberDps?.balance || 0)}
              </div>
              <div className="col-span-2 text-right font-mono text-slate-500">
                {formatBDT(memberDps?.perInstallment || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={dpsAmt}
                  onChange={(e) => setDpsAmt(Number(e.target.value))}
                  min="0"
                  step="10"
                  disabled={!memberDps}
                  className="w-full text-right rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono font-bold text-slate-800 dark:text-slate-200">
                {formatBDT((memberDps?.balance || 0) + (dpsAmt || 0))}
              </div>
            </div>
          )}

          {/* 5. Share Capital (When in share mode) */}
          {isShareOnly && (
            <div className="px-4 py-2.5 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-xs">শেয়ার মূলধন</span>
                <span className="text-[10px] text-slate-400 font-mono">সমিতি মালিকানা শেয়ার</span>
              </div>
              <div className="col-span-2 text-right font-mono font-medium text-slate-700 dark:text-slate-300">
                {formatBDT(memberShare?.balance || 500)}
              </div>
              <div className="col-span-2 text-right font-mono text-slate-500">৳ ১০০</div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={shareAmt}
                  onChange={(e) => setShareAmt(Number(e.target.value))}
                  min="0"
                  step="100"
                  className="w-full text-right rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono font-bold text-slate-800 dark:text-slate-200">
                {formatBDT((memberShare?.balance || 500) + (shareAmt || 0))}
              </div>
            </div>
          )}

          {/* 6. FDR Deposit (When in FDR mode) */}
          {isFdrOnly && (
            <div className="px-4 py-2.5 grid grid-cols-12 gap-2 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-xs">স্থায়ী আমানত (FDR)</span>
                <span className="text-[10px] text-slate-400 font-mono">মেয়াদী ফিক্সড ডিপোজিট</span>
              </div>
              <div className="col-span-2 text-right font-mono font-medium text-slate-700 dark:text-slate-300">
                {formatBDT(memberFdr?.balance || 0)}
              </div>
              <div className="col-span-2 text-right font-mono text-slate-500">৳ ৫০,০০০</div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="number"
                  value={fdrAmt}
                  onChange={(e) => setFdrAmt(Number(e.target.value))}
                  min="0"
                  step="5000"
                  className="w-full text-right rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-mono font-bold text-slate-800 dark:text-slate-200">
                {formatBDT((memberFdr?.balance || 0) + (fdrAmt || 0))}
              </div>
            </div>
          )}
        </div>

        {/* 3. Grand Total & Action Footer Bar */}
        <div className="bg-slate-50 dark:bg-slate-900 p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
          {/* Notes Input */}
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder="আদায়ের মন্তব্য / ভাউচার রেফারেন্স..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Grand Total & Submit Actions */}
          <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
            <div className="text-right">
              <span className="text-[11px] text-slate-500 block">সর্বমোট আদায় রশিদ</span>
              <span className="text-base sm:text-lg font-mono font-black text-emerald-800 dark:text-emerald-400">
                {formatBDT(totalSlip)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrintSlip}
                className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold flex items-center gap-1.5 text-xs transition cursor-pointer"
                title="রিসিট প্রিন্ট করুন"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                <span>প্রিন্ট রিসিট</span>
              </button>

              <Button
                type="submit"
                size="sm"
                className="gap-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-4 py-1.5 text-xs shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>জমা নিশ্চিত করুন</span>
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
