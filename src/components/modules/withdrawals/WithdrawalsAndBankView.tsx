'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { Button } from '@/components/ui/Button';
import { normalizeNumericInput } from '@/lib/localization';
import {
  Save,
  AlertTriangle,
  Lock,
  CheckCircle2,
} from 'lucide-react';

interface WithdrawalsAndBankViewProps {
  route?: string;
}

export const WithdrawalsAndBankView: React.FC<WithdrawalsAndBankViewProps> = ({ route = '/debits/withdraw_general_ac' }) => {
  const {
    language,
    gatekeeperMember,
    dpsList,
    fdrList,
    shareList,
    withdrawSavings,
    closeDps,
    closeFdr,
    showToast,
    navigateTo,
    formatMoney,
  } = useErp();
  const isBn = language === 'bn';

  // Route classifications
  const isBankDeposit = route === '/debits/bank_deposit';
  const isBankWithdraw = route === '/credits/bank_withdraw';
  const isSpecialWithdraw = route === '/debits/withdraw_special_ac';
  const isDpsWithdraw = route === '/debits/withdraw_dps_ac';
  const isDpsClose = route === '/debits/dps_close' || route === '/debits/withdraw_dps_close';
  const isShareWithdraw = route === '/debits/withdraw_share' || route === '/debits/withdraw_share_ac';
  const isShareProfitWithdraw = route === '/debits/withdraw_share_profit';
  const isFdrWithdraw = route === '/debits/withdraw_fdr' || route === '/debits/withdraw_fdr_ac';
  const isFdrProfitWithdraw = route === '/debits/withdraw_fdr_profit';
  const isFdrClose = route === '/debits/fdr_close' || route === '/debits/withdraw_fdr_close';
  const isInsuranceWithdraw = route === '/debits/withdraw_insurance';

  // Bank Form State
  const [bankDate, setBankDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [bankName, setBankName] = useState<string>('Islami Bank Bangladesh PLC (A/C 2050112)');
  const [bankAmountStr, setBankAmountStr] = useState<string>('10000');
  const [bankCheque, setBankCheque] = useState<string>('');
  const [bankNote, setBankNote] = useState<string>('');

  // Member Withdrawal State
  const [withdrawAmountStr, setWithdrawAmountStr] = useState<string>('500');
  const [withdrawNote, setWithdrawNote] = useState<string>('');

  const bankAmount = Math.max(0, parseFloat(normalizeNumericInput(bankAmountStr)) || 0);
  const withdrawAmount = Math.max(0, parseFloat(normalizeNumericInput(withdrawAmountStr)) || 0);

  // Find Member Accounts
  const memberDps = dpsList.find(
    (d) => d.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && d.status === 'Active'
  );
  const memberFdr = fdrList.find(
    (f) => f.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase() && f.status === 'Active'
  );
  const memberShare = shareList.find(
    (s) => s.accountNo.toLowerCase() === gatekeeperMember?.accountNo.toLowerCase()
  );

  // Compute maximum withdrawable balance based on route
  let maxBalance = 0;
  let accountLabel = isBn ? 'সাধারণ সঞ্চয় হিসাব' : 'General Savings Account';

  if (isSpecialWithdraw) {
    maxBalance = gatekeeperMember?.specialBalance || 0;
    accountLabel = isBn ? 'বিশেষ সঞ্চয় হিসাব' : 'Special Savings Account';
  } else if (isDpsWithdraw || isDpsClose) {
    maxBalance = memberDps?.balance || memberDps?.deposited || 0;
    accountLabel = isBn ? `ডিপিএস হিসাব (${memberDps?.scheme || 'স্কিম'})` : `DPS Account (${memberDps?.scheme || 'DPS'})`;
  } else if (isShareWithdraw) {
    maxBalance = memberShare?.balance || 0;
    accountLabel = isBn ? 'শেয়ার মূলধন হিসাব' : 'Share Equity Account';
  } else if (isShareProfitWithdraw) {
    maxBalance = Math.round((memberShare?.balance || 0) * 0.12);
    accountLabel = isBn ? 'শেয়ার লভ্যাংশ হিসাব' : 'Share Dividend Account';
  } else if (isFdrWithdraw || isFdrClose) {
    maxBalance = memberFdr?.balance || memberFdr?.openingAmount || 0;
    accountLabel = isBn ? `এফডিআর মেয়াদী আমানত (${memberFdr?.scheme || 'স্কিম'})` : `FDR Deposit (${memberFdr?.scheme || 'FDR'})`;
  } else if (isFdrProfitWithdraw) {
    maxBalance = memberFdr?.profitBalance || Math.round(((memberFdr?.openingAmount || 50000) * (memberFdr?.profitPercent || 12)) / 100 / 12);
    accountLabel = isBn ? 'এফডিআর মুনাফা হিসাব' : 'FDR Profit Account';
  } else if (isInsuranceWithdraw) {
    maxBalance = 5000;
    accountLabel = isBn ? 'কল্যাণ ও বিমা তহবিল' : 'Insurance & Welfare Fund';
  } else {
    maxBalance = gatekeeperMember?.generalBalance || 0;
  }

  // Auto-set suggested amount on account switch
  useEffect(() => {
    if (isDpsClose && memberDps) {
      setWithdrawAmountStr(String(memberDps.totalMaturity || memberDps.balance));
    } else if (isFdrClose && memberFdr) {
      setWithdrawAmountStr(String(memberFdr.balance));
    } else if (maxBalance > 0) {
      setWithdrawAmountStr(String(Math.min(500, maxBalance)));
    } else {
      setWithdrawAmountStr('0');
    }
  }, [maxBalance, isDpsClose, isFdrClose, memberDps?.id, memberFdr?.id]);

  // Bank Form Submission
  const handleBankSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bankAmount <= 0) {
      showToast(isBn ? 'টাকার পরিমাণ ০ এর বেশি হতে হবে' : 'Amount must be greater than 0', 'warning');
      return;
    }
    showToast(
      isBn
        ? `${isBankWithdraw ? 'ব্যাংক হতে উত্তোলন' : 'ব্যাংকে নগদ জমা'} সফল: ${formatMoney(bankAmount)} (${bankName})`
        : `${isBankWithdraw ? 'Bank withdrawal' : 'Bank deposit'} confirmed: ${formatMoney(bankAmount)} (${bankName})`,
      'success'
    );
    navigateTo('/home/dashboard');
  };

  // Member Withdrawal Submission
  const handleMemberWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast(isBn ? 'অনুগ্রহ করে সদস্য যাচাই করুন' : 'Please select and verify a member first', 'error');
      return;
    }

    if (gatekeeperMember.generalLocked && !isSpecialWithdraw && !isDpsWithdraw && !isDpsClose && !isFdrWithdraw && !isFdrClose) {
      showToast(
        isBn
          ? 'এই সদস্যের সঞ্চয় উত্তোলন লক (Locked) করা আছে! সঞ্চয় তালিকা থেকে আনলক করুন।'
          : 'Savings withdrawals are locked for this member. Please unlock in the savings ledger.',
        'error'
      );
      return;
    }

    if (withdrawAmount <= 0) {
      showToast(isBn ? 'টাকার পরিমাণ ০ এর বেশি হতে হবে' : 'Amount must be greater than 0', 'warning');
      return;
    }

    if (withdrawAmount > maxBalance) {
      showToast(
        isBn ? `পর্যাপ্ত ব্যালেন্স নেই! সর্বোচ্চ স্থিতি: ${formatMoney(maxBalance)}` : `Insufficient balance! Maximum available: ${formatMoney(maxBalance)}`,
        'error'
      );
      return;
    }

    if (isDpsClose && memberDps) {
      closeDps(memberDps.id, withdrawAmount);
      showToast(
        isBn
          ? `ডিপিএস হিসাব ${memberDps.id} সম্পূর্ণ ক্লোজ ও নিষ্পত্তি করা হয়েছে! প্রদেয়: ${formatMoney(withdrawAmount)}`
          : `DPS account ${memberDps.id} settled and closed! Payout: ${formatMoney(withdrawAmount)}`,
        'success'
      );
      navigateTo('/accounts/dps_ac_list');
      return;
    }

    if (isFdrClose && memberFdr) {
      closeFdr(memberFdr.id);
      showToast(
        isBn ? `এফডিআর হিসাব ${memberFdr.id} মেয়াদান্তে ক্লোজ ও পরিশোধ সম্পন্ন!` : `FDR account ${memberFdr.id} settled and closed!`,
        'success'
      );
      navigateTo('/accounts/fdr_ac_list');
      return;
    }

    // Standard savings withdrawal
    const success = withdrawSavings(gatekeeperMember.accountNo, withdrawAmount, isSpecialWithdraw);
    if (success) {
      showToast(
        isBn
          ? `${accountLabel} হতে ${formatMoney(withdrawAmount)} সফলভাবে উত্তোলন করা হয়েছে! (হিসাব: ${gatekeeperMember.accountNo})`
          : `Successfully withdrew ${formatMoney(withdrawAmount)} from ${accountLabel}! (A/C: ${gatekeeperMember.accountNo})`,
        'success'
      );
      navigateTo('/accounts/general_savings_list');
    }
  };

  return (
    <div className="space-y-3.5">
      {/* BANK TRANSACTION FORM */}
      {(isBankDeposit || isBankWithdraw) && (
        <form onSubmit={handleBankSubmit} className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm p-5 sm:p-6 space-y-5">
          <div className="border-b border-slate-100 dark:border-slate-800/80 pb-3.5 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              {isBn ? 'ব্যাংক হিসাব ও নগদ লেনদেন তথ্য' : 'Commercial Bank Contra Transaction'}
            </h3>
            <span className="text-xs bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/80 px-2.5 py-0.5 rounded text-emerald-800 dark:text-emerald-300 font-medium">
              {isBn ? 'ব্যাংক সমন্বয়' : 'Bank Contra'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-[13px] font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'তারিখ *' : 'Transaction Date *'}
              </label>
              <input
                type="date"
                value={bankDate}
                onChange={(e) => setBankDate(e.target.value)}
                required
                className="w-full h-10 rounded-md border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'বাণিজ্যিক ব্যাংক ও শাখা *' : 'Commercial Bank & Branch *'}
              </label>
              <select
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 shadow-sm"
              >
                <option value="Islami Bank Bangladesh PLC (A/C 2050112)">Islami Bank Bangladesh PLC (A/C 2050112) - এলেঙ্গা শাখা</option>
                <option value="Dutch-Bangla Bank PLC (A/C 1102938)">Dutch-Bangla Bank PLC (A/C 1102938) - কালিহাতী শাখা</option>
                <option value="Sonali Bank PLC (A/C 3401928)">Sonali Bank PLC (A/C 3401928) - টাঙ্গাইল প্রধান শাখা</option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'চেক নং / ডিপোজিট স্লিপ নং' : 'Cheque / Slip No.'}
              </label>
              <input
                type="text"
                value={bankCheque}
                onChange={(e) => setBankCheque(e.target.value)}
                placeholder="CQ-892019"
                className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBankWithdraw ? (isBn ? 'উত্তোলনকৃত টাকার পরিমাণ (৳) *' : 'Withdrawal Amount (৳) *') : (isBn ? 'জমার টাকার পরিমাণ (৳) *' : 'Deposit Amount (৳) *')}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={bankAmountStr}
                onChange={(e) => setBankAmountStr(normalizeNumericInput(e.target.value))}
                required
                className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-financial tabular-nums font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 shadow-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'লেনদেনের নোট / বিবরণ' : 'Transaction Note / Reference'}
            </label>
            <input
              type="text"
              value={bankNote}
              onChange={(e) => setBankNote(e.target.value)}
              placeholder={isBn ? 'ব্যাংক লেনদেনের কারণ...' : 'Purpose of transaction...'}
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 shadow-sm"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" type="button" onClick={() => navigateTo('/home/dashboard')} className="h-10 px-4 text-xs sm:text-[13px] font-medium rounded-md">
              {isBn ? 'বাতিল' : 'Cancel'}
            </Button>
            <Button type="submit" size="md" className="h-10 px-6 bg-emerald-700 hover:bg-emerald-800 text-white gap-2 font-medium rounded-md text-xs sm:text-sm cursor-pointer shadow-sm">
              <Save className="w-4 h-4" />
              <span>
                {isBankWithdraw
                  ? (isBn ? '✓ ব্যাংক হতে ক্যাশ উত্তোলন সংরক্ষণ' : '✓ Confirm Cash Withdrawal')
                  : (isBn ? '✓ ব্যাংকে নগদ জমা সংরক্ষণ' : '✓ Confirm Bank Deposit')}
              </span>
            </Button>
          </div>
        </form>
      )}

      {/* MEMBER WITHDRAWAL WORKFLOW (2-STEP GATEKEEPER) */}
      {!isBankDeposit && !isBankWithdraw && (
        <div className="space-y-4">
          <div>
            <h3 className="text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
              {isBn ? 'ধাপ ১: উত্তোলনকারী সদস্য যাচাই ও লেজার অনুসন্ধান' : 'Step 1: Member Verification & Ledger Lookup'}
            </h3>
            <GatekeeperLookup />
          </div>

          <form onSubmit={handleMemberWithdrawSubmit} className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3.5">
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                {isBn ? `ধাপ ২: ${accountLabel} হতে উত্তোলনের বিবরণ` : `Step 2: Withdrawal from ${accountLabel}`}
              </h3>
              <span className="text-xs bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/80 px-2.5 py-0.5 rounded text-emerald-800 dark:text-emerald-300 font-medium">
                {isBn ? 'সদস্য উত্তোলন' : 'Member Withdrawal'}
              </span>
            </div>

            {/* Account Status Card */}
            <div className="bg-slate-50 dark:bg-slate-900/60 rounded-lg p-4 sm:p-5 border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block font-medium mb-1">
                  {isBn ? 'হিসাব খাত:' : 'Account Category:'}
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">{accountLabel}</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block font-medium mb-1">
                  {isBn ? 'উত্তোলনযোগ্য সর্বোচ্চ স্থিতি:' : 'Withdrawable Balance:'}
                </span>
                <span className="font-financial tabular-nums font-semibold text-emerald-700 dark:text-emerald-400 text-base sm:text-lg">{formatMoney(maxBalance)}</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block font-medium mb-1">
                  {isBn ? 'উত্তোলন অনুমতি স্থিতি:' : 'Withdrawal Status:'}
                </span>
                {gatekeeperMember?.generalLocked && !isSpecialWithdraw ? (
                  <span className="inline-flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-400 text-xs bg-rose-50 dark:bg-rose-950/60 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-900/60">
                    <Lock className="w-3.5 h-3.5" />
                    <span>{isBn ? 'উত্তোলন লক (Withdraw Off)' : 'Withdraw Locked'}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400 text-xs bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-900/60">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isBn ? 'উত্তোলন সচল (Withdraw On)' : 'Withdraw Active'}</span>
                  </span>
                )}
              </div>
            </div>

            {gatekeeperMember?.generalLocked && !isSpecialWithdraw && (
              <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 rounded-lg border border-amber-200 dark:border-amber-900/60 text-amber-800 dark:text-amber-300 text-xs sm:text-[13px] flex items-center gap-2.5 font-medium">
                <AlertTriangle className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>
                  {isBn
                    ? 'সতর্কতা: এই সদস্যের সাধারণ সঞ্চয় হিসাবটি লক করা আছে। সাধারণ সঞ্চয় তালিকা থেকে আনলক করুন।'
                    : 'Warning: General savings for this member are locked. Please unlock in the savings ledger.'}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isBn ? 'উত্তোলনকৃত টাকার পরিমাণ (৳)' : 'Withdrawal Amount (৳)'} <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={withdrawAmountStr}
                  onChange={(e) => setWithdrawAmountStr(normalizeNumericInput(e.target.value))}
                  required
                  className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-base sm:text-lg font-financial tabular-nums font-semibold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600 shadow-sm"
                />
                <span className="text-xs text-slate-500 dark:text-slate-500 mt-1 block font-financial tabular-nums">
                  {isBn ? 'সর্বোচ্চ উত্তোলনযোগ্য:' : 'Max Available:'} {formatMoney(maxBalance)}
                </span>
              </div>

              <div>
                <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isBn ? 'ভাউচার নোট বা কারণ' : 'Voucher Note / Reason'}
                </label>
                <input
                  type="text"
                  value={withdrawNote}
                  onChange={(e) => setWithdrawNote(e.target.value)}
                  placeholder={isBn ? 'উত্তোলনের কারণ বা বিবরণ...' : 'Purpose of withdrawal...'}
                  className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 shadow-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" size="sm" type="button" onClick={() => navigateTo('/home/dashboard')} className="h-11 px-5 text-xs sm:text-[13px] font-bold rounded-lg">
                {isBn ? 'বাতিল' : 'Cancel'}
              </Button>
              <Button
                type="submit"
                size="md"
                className="h-11 px-8 bg-rose-700 hover:bg-rose-800 text-white gap-2 font-bold rounded-lg text-xs sm:text-sm cursor-pointer shadow-md"
                disabled={maxBalance <= 0 || (gatekeeperMember?.generalLocked && !isSpecialWithdraw)}
              >
                <Save className="w-4 h-4" />
                <span>
                  {isDpsClose || isFdrClose
                    ? (isBn ? '✓ হিসাব নিষ্পত্তি ও টাকা প্রদান' : '✓ Settle Account & Payout')
                    : (isBn ? '✓ উত্তোলন অনুমোদন ও সম্পন্ন' : '✓ Approve & Complete Withdrawal')}
                </span>
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
