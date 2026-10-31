'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { normalizeNumericInput, toBengaliDigits } from '@/lib/localization';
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
    t,
    formatMoney,
    formatDt,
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
      language === 'bn' ? 'আদায় রশিদ (Money Receipt)' : 'Collection Slip Money Receipt',
      <div className="space-y-4 text-xs dark:text-slate-200">
        <div className="text-center border-b border-slate-200 dark:border-slate-700 pb-2">
          <div className="font-bold text-sm text-slate-900 dark:text-slate-100">
            {language === 'bn' ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            {language === 'bn' ? `রেজিঃ ${ORGANIZATION_PROFILE.regNumber}` : `Reg: ${ORGANIZATION_PROFILE.regNumber}`} • {ORGANIZATION_PROFILE.headOffice}
          </div>
          <div className="font-bold text-xs mt-1 underline text-emerald-800 dark:text-emerald-400">
            {isGeneralOnly
              ? (language === 'bn' ? 'সাধারণ সঞ্চয় জমা মানি রিসিট' : 'General Savings Money Receipt')
              : isSpecialOnly
              ? (language === 'bn' ? 'বিশেষ সঞ্চয় জমা মানি রিসিট' : 'Special Savings Money Receipt')
              : isDpsOnly
              ? (language === 'bn' ? 'ডিপিএস কিস্তি জমা মানি রিসিট' : 'DPS Installment Receipt')
              : isShareOnly
              ? (language === 'bn' ? 'শেয়ার মূলধন জমা মানি রিসিট' : 'Share Capital Receipt')
              : isFdrOnly
              ? (language === 'bn' ? 'এফডিআর আমানত গ্রহণ রিসিট' : 'FDR Deposit Receipt')
              : (language === 'bn' ? 'কমন আদায় মানি রিসিট' : 'Common Collection Receipt')}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div>{t('gatekeeper.member_select_prefix')} <strong>{gatekeeperMember?.name}</strong></div>
          <div>{language === 'bn' ? 'হিসাব নং:' : 'Account No:'} <strong className="font-mono">{gatekeeperMember?.accountNo}</strong></div>
          <div>{t('gatekeeper.center_label')} <strong>{gatekeeperMember?.somity}</strong></div>
          <div>{language === 'bn' ? 'তারিখ:' : 'Date:'} <strong>{formatDt(new Date())}</strong></div>
        </div>

        <div className="border-t border-b border-slate-200 dark:border-slate-700 py-2 space-y-1">
          {(!isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && genSavingsAmt > 0) && (
            <div className="flex justify-between">
              <span>{language === 'bn' ? 'সাধারণ সঞ্চয় জমা:' : 'General Savings Deposit:'}</span>
              <span className="font-financial tabular-nums">{formatMoney(genSavingsAmt)}</span>
            </div>
          )}
          {(!isGeneralOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && specSavingsAmt > 0) && (
            <div className="flex justify-between">
              <span>{language === 'bn' ? 'বিশেষ সঞ্চয় জমা:' : 'Special Savings Deposit:'}</span>
              <span className="font-financial tabular-nums">{formatMoney(specSavingsAmt)}</span>
            </div>
          )}
          {(!isGeneralOnly && !isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly && loanInstAmt > 0) && (
            <div className="flex justify-between">
              <span>{language === 'bn' ? 'ঋণ কিস্তি জমা:' : 'Loan Installment:'}</span>
              <span className="font-financial tabular-nums">{formatMoney(loanInstAmt)}</span>
            </div>
          )}
          {(!isGeneralOnly && !isSpecialOnly && !isShareOnly && !isFdrOnly && dpsAmt > 0) && (
            <div className="flex justify-between">
              <span>{language === 'bn' ? 'ডিপিএস কিস্তি জমা:' : 'DPS Installment:'}</span>
              <span className="font-financial tabular-nums">{formatMoney(dpsAmt)}</span>
            </div>
          )}
          {isShareOnly && (
            <div className="flex justify-between">
              <span>{language === 'bn' ? 'শেয়ার মূলধন জমা:' : 'Share Capital Deposit:'}</span>
              <span className="font-financial tabular-nums">{formatMoney(shareAmt)}</span>
            </div>
          )}
          {isFdrOnly && (
            <div className="flex justify-between">
              <span>{language === 'bn' ? 'এফডিআর নতুন আমানত:' : 'FDR New Deposit:'}</span>
              <span className="font-financial tabular-nums">{formatMoney(fdrAmt)}</span>
            </div>
          )}
        </div>

        <div className="flex justify-between font-bold text-sm text-emerald-800 dark:text-emerald-400 pt-1">
          <span>{t('collections.total_receipt_label')}:</span>
          <span className="font-financial tabular-nums">{formatMoney(totalSlip)}</span>
        </div>

        <div className="text-[10px] text-slate-500 dark:text-slate-400 text-center pt-2">
          {language === 'bn'
            ? 'সফটওয়্যার স্বয়ংক্রিয় জেনারেটেড ডিজিটাল ব্যাংকিং ভাউচার'
            : 'Software-generated digital core banking receipt'}
        </div>
      </div>
    );
  };

  const handlePostCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast(language === 'bn' ? 'দয়া করে সদস্য নির্বাচন করুন' : 'Please select a member', 'error');
      return;
    }

    if (totalSlip <= 0) {
      showToast(language === 'bn' ? 'আদায়কৃত টাকার পরিমাণ প্রদান করুন' : 'Please enter an amount to collect', 'warning');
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
      showToast(
        language === 'bn'
          ? `এফডিআর নতুন আমানত ${formatMoney(fdrAmt)} জমা গ্রহণ করা হয়েছে!`
          : `FDR new deposit of ${formatMoney(fdrAmt)} received!`,
        'success'
      );
    }

    showToast(
      language === 'bn'
        ? `মোট ${formatMoney(totalSlip)} সফলভাবে জমা পোস্ট করা হয়েছে! (সদস্য: ${gatekeeperMember.name})`
        : `Total ${formatMoney(totalSlip)} collected and posted! (Member: ${gatekeeperMember.name})`,
      'success'
    );

    handlePrintSlip();
  };

  return (
    <div className="space-y-3.5">
      {/* 1. Gatekeeper Member Lookup Ribbon */}
      <GatekeeperLookup />

      {/* 2. Structured Financial Collection Ledger Form */}
      <form onSubmit={handlePostCollection} className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
        {/* Table Header Bar */}
        <div className="px-5 py-3 sm:px-6 sm:py-3.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs sm:text-[13px]">
          <div className="flex items-center gap-2.5">
            <Receipt className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
            <h2 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
              {t('collections.common_slip_title')}
            </h2>
          </div>
          <span className="text-xs sm:text-[13px] text-slate-500 font-mono font-semibold">
            {gatekeeperMember?.accountNo} • {gatekeeperMember?.name}
          </span>
        </div>

        {/* Structured Collection Rows */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-[13px]">
          {/* Table Column Headers */}
          <div className="bg-slate-50/70 dark:bg-slate-800/40 px-5 py-2.5 font-bold text-slate-600 dark:text-slate-300 grid grid-cols-12 gap-2.5 items-center text-xs uppercase tracking-wider">
            <div className="col-span-4 sm:col-span-3">{t('collections.col_head')}</div>
            <div className="col-span-2 text-right">{t('collections.col_current_balance')}</div>
            <div className="col-span-2 text-right">{t('collections.col_target')}</div>
            <div className="col-span-4 sm:col-span-3 text-right">{t('collections.col_collected')}</div>
            <div className="hidden sm:block sm:col-span-2 text-right">{t('collections.col_projected')}</div>
          </div>

          {/* 1. General Savings */}
          {(!isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-5 py-3.5 grid grid-cols-12 gap-2.5 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-[13.5px] sm:text-sm">{t('collections.head_general_savings')}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{t('collections.head_general_sub')}</span>
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums font-semibold text-slate-700 dark:text-slate-300 text-sm sm:text-base">
                {formatMoney(gatekeeperMember?.generalBalance || 0)}
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums text-slate-500 text-xs sm:text-sm">
                {formatMoney(gatekeeperMember?.generalTarget || 200)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="text"
                  inputMode="numeric"
                  value={language === 'bn' ? toBengaliDigits(genSavingsAmt) : genSavingsAmt}
                  onChange={(e) => {
                    const raw = normalizeNumericInput(e.target.value);
                    setGenSavingsAmt(raw === '' ? 0 : Number(raw));
                  }}
                  className="w-full h-10 text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-financial tabular-nums font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 shadow-sm"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-financial tabular-nums font-bold text-emerald-800 dark:text-emerald-400 text-sm sm:text-base">
                {formatMoney((gatekeeperMember?.generalBalance || 0) + (genSavingsAmt || 0))}
              </div>
            </div>
          )}

          {/* 2. Special Savings */}
          {(!isGeneralOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-5 py-3.5 grid grid-cols-12 gap-2.5 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-[13.5px] sm:text-sm">{t('collections.head_special_savings')}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{t('collections.head_special_sub')}</span>
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums font-semibold text-slate-700 dark:text-slate-300 text-sm sm:text-base">
                {formatMoney(gatekeeperMember?.specialBalance || 0)}
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums text-slate-500 text-xs sm:text-sm">
                {formatMoney(gatekeeperMember?.specialTarget || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="text"
                  inputMode="numeric"
                  value={language === 'bn' ? toBengaliDigits(specSavingsAmt) : specSavingsAmt}
                  onChange={(e) => {
                    const raw = normalizeNumericInput(e.target.value);
                    setSpecSavingsAmt(raw === '' ? 0 : Number(raw));
                  }}
                  className="w-full h-10 text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-financial tabular-nums font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 shadow-sm"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-financial tabular-nums font-bold text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                {formatMoney((gatekeeperMember?.specialBalance || 0) + (specSavingsAmt || 0))}
              </div>
            </div>
          )}

          {/* 3. Loan Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isDpsOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-5 py-3.5 grid grid-cols-12 gap-2.5 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-[13.5px] sm:text-sm">{t('collections.head_loan_installment')}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {memberLoan ? <>{t('collections.head_loan_sub')} <span className="font-mono font-semibold">{memberLoan.id}</span></> : (language === 'bn' ? 'সক্রিয় ঋণ নেই' : 'No active loan')}
                </span>
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums font-semibold text-rose-700 dark:text-rose-400 text-sm sm:text-base">
                {memberLoan ? formatMoney(memberLoan.due) : formatMoney(0)}
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums text-slate-500 text-xs sm:text-sm">
                {formatMoney(memberLoan?.installmentAmount || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="text"
                  inputMode="numeric"
                  value={language === 'bn' ? toBengaliDigits(loanInstAmt) : loanInstAmt}
                  onChange={(e) => {
                    const raw = normalizeNumericInput(e.target.value);
                    setLoanInstAmt(raw === '' ? 0 : Number(raw));
                  }}
                  disabled={!memberLoan}
                  className="w-full h-10 text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-financial tabular-nums font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 shadow-sm"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-financial tabular-nums font-bold text-rose-600 dark:text-rose-400 text-sm sm:text-base">
                {memberLoan ? formatMoney(Math.max(0, memberLoan.due - (loanInstAmt || 0))) : formatMoney(0)}
              </div>
            </div>
          )}

          {/* 4. DPS Installment */}
          {(!isGeneralOnly && !isSpecialOnly && !isShareOnly && !isFdrOnly) && (
            <div className="px-5 py-3.5 grid grid-cols-12 gap-2.5 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-[13.5px] sm:text-sm">{t('collections.head_dps_installment')}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {memberDps ? <>{t('collections.head_dps_sub')} <span className="font-mono font-semibold">{memberDps.id}</span></> : (language === 'bn' ? 'ডিপিএস নেই' : 'No DPS')}
                </span>
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums font-semibold text-slate-700 dark:text-slate-300 text-sm sm:text-base">
                {formatMoney(memberDps?.balance || 0)}
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums text-slate-500 text-xs sm:text-sm">
                {formatMoney(memberDps?.perInstallment || 0)}
              </div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="text"
                  inputMode="numeric"
                  value={language === 'bn' ? toBengaliDigits(dpsAmt) : dpsAmt}
                  onChange={(e) => {
                    const raw = normalizeNumericInput(e.target.value);
                    setDpsAmt(raw === '' ? 0 : Number(raw));
                  }}
                  disabled={!memberDps}
                  className="w-full h-10 text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-financial tabular-nums font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 shadow-sm"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-financial tabular-nums font-bold text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                {formatMoney((memberDps?.balance || 0) + (dpsAmt || 0))}
              </div>
            </div>
          )}

          {/* 5. Share Capital (When in share mode) */}
          {isShareOnly && (
            <div className="px-5 py-3.5 grid grid-cols-12 gap-2.5 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-[13.5px] sm:text-sm">{language === 'bn' ? 'শেয়ার মূলধন' : 'Share Capital'}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{language === 'bn' ? 'সমিতি মালিকানা শেয়ার' : 'Member Equity Share'}</span>
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums font-semibold text-slate-700 dark:text-slate-300 text-sm sm:text-base">
                {formatMoney(memberShare?.balance || 500)}
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums text-slate-500 text-xs sm:text-sm">{formatMoney(100)}</div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="text"
                  inputMode="numeric"
                  value={language === 'bn' ? toBengaliDigits(shareAmt) : shareAmt}
                  onChange={(e) => {
                    const raw = normalizeNumericInput(e.target.value);
                    setShareAmt(raw === '' ? 0 : Number(raw));
                  }}
                  className="w-full h-10 text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-financial tabular-nums font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 shadow-sm"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-financial tabular-nums font-bold text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                {formatMoney((memberShare?.balance || 500) + (shareAmt || 0))}
              </div>
            </div>
          )}

          {/* 6. FDR Deposit (When in FDR mode) */}
          {isFdrOnly && (
            <div className="px-5 py-3.5 grid grid-cols-12 gap-2.5 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="col-span-4 sm:col-span-3">
                <span className="font-bold text-slate-900 dark:text-slate-100 block text-[13.5px] sm:text-sm">{language === 'bn' ? 'স্থায়ী আমানত (FDR)' : 'Fixed Deposit (FDR)'}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{language === 'bn' ? 'মেয়াদী ফিক্সড ডিপোজিট' : 'Term Fixed Deposit'}</span>
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums font-semibold text-slate-700 dark:text-slate-300 text-sm sm:text-base">
                {formatMoney(memberFdr?.balance || 0)}
              </div>
              <div className="col-span-2 text-right font-financial tabular-nums text-slate-500 text-xs sm:text-sm">{formatMoney(50000)}</div>
              <div className="col-span-4 sm:col-span-3 text-right">
                <input
                  type="text"
                  inputMode="numeric"
                  value={language === 'bn' ? toBengaliDigits(fdrAmt) : fdrAmt}
                  onChange={(e) => {
                    const raw = normalizeNumericInput(e.target.value);
                    setFdrAmt(raw === '' ? 0 : Number(raw));
                  }}
                  className="w-full h-10 text-right rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-financial tabular-nums font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 shadow-sm"
                />
              </div>
              <div className="hidden sm:block sm:col-span-2 text-right font-financial tabular-nums font-bold text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                {formatMoney((memberFdr?.balance || 0) + (fdrAmt || 0))}
              </div>
            </div>
          )}
        </div>

        {/* 3. Grand Total & Action Footer Bar */}
        <div className="bg-slate-50/90 dark:bg-slate-900 p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 text-xs sm:text-[13px]">
          {/* Notes Input */}
          <div className="flex-1 max-w-md">
            <input
              type="text"
              placeholder={language === 'bn' ? 'আদায়ের মন্তব্য / ভাউচার রেফারেন্স...' : 'Collection notes / remarks...'}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full h-10 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md px-3.5 py-2 text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 font-medium"
            />
          </div>

          {/* Grand Total & Submit Actions */}
          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
            <div className="text-right">
              <span className="text-xs text-slate-500 block font-semibold uppercase">{t('collections.total_receipt_label')}</span>
              <span className="text-xl sm:text-2xl font-financial tabular-nums font-semibold text-emerald-800 dark:text-emerald-400">
                {formatMoney(totalSlip)}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrintSlip}
                className="h-10 px-4 rounded-md border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium flex items-center gap-2 text-xs sm:text-[13px] transition cursor-pointer"
                title={language === 'bn' ? 'রিসিট প্রিন্ট করুন' : 'Print Receipt'}
              >
                <Printer className="w-4 h-4 text-slate-500" />
                <span>{t('collections.btn_print_receipt')}</span>
              </button>

              <Button
                type="submit"
                size="md"
                className="gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-medium h-10 px-5 text-xs sm:text-[13px] rounded-md shadow-sm"
              >
                <Save className="w-4 h-4" />
                <span>{t('collections.btn_confirm_deposit')}</span>
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
