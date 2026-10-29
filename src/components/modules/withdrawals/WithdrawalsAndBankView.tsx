'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import {
  ArrowUpRight,
  ArrowDownLeft,
  Landmark,
  ShieldCheck,
  Save,
  AlertTriangle,
  Lock,
  Wallet,
  PiggyBank,
  BadgePercent,
  CheckCircle2,
} from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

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
  } = useErp();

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
  const [bankAmount, setBankAmount] = useState<number>(10000);
  const [bankCheque, setBankCheque] = useState<string>('');
  const [bankNote, setBankNote] = useState<string>('');

  // Member Withdrawal State
  const [withdrawAmount, setWithdrawAmount] = useState<number>(500);
  const [withdrawNote, setWithdrawNote] = useState<string>('');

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
  let accountLabel = 'সাধারণ সঞ্চয় হিসাব (General Savings)';

  if (isSpecialWithdraw) {
    maxBalance = gatekeeperMember?.specialBalance || 0;
    accountLabel = 'বিশেষ সঞ্চয় হিসাব (Special Savings)';
  } else if (isDpsWithdraw || isDpsClose) {
    maxBalance = memberDps?.balance || memberDps?.deposited || 0;
    accountLabel = `ডিপিএস হিসাব (${memberDps?.scheme || 'DPS Scheme'})`;
  } else if (isShareWithdraw) {
    maxBalance = memberShare?.balance || 0;
    accountLabel = 'শেয়ার মূলধন হিসাব (Share Equity)';
  } else if (isShareProfitWithdraw) {
    maxBalance = Math.round((memberShare?.balance || 0) * 0.12);
    accountLabel = 'শেয়ার লভ্যাংশ হিসাব (Share Dividend)';
  } else if (isFdrWithdraw || isFdrClose) {
    maxBalance = memberFdr?.balance || memberFdr?.openingAmount || 0;
    accountLabel = `এফডিআর মেয়াদী আমানত (${memberFdr?.scheme || 'FDR Scheme'})`;
  } else if (isFdrProfitWithdraw) {
    maxBalance = memberFdr?.profitBalance || Math.round(((memberFdr?.openingAmount || 50000) * (memberFdr?.profitPercent || 12)) / 100 / 12);
    accountLabel = 'এফডিআর মুনাফা হিসাব (FDR Profit)';
  } else if (isInsuranceWithdraw) {
    maxBalance = 5000;
    accountLabel = 'কল্যাণ ও বিমা তহবিল (Insurance / Welfare Fund)';
  } else {
    maxBalance = gatekeeperMember?.generalBalance || 0;
  }

  // Auto-set suggested amount on account switch
  useEffect(() => {
    if (isDpsClose && memberDps) {
      setWithdrawAmount(memberDps.totalMaturity || memberDps.balance);
    } else if (isFdrClose && memberFdr) {
      setWithdrawAmount(memberFdr.balance);
    } else if (maxBalance > 0) {
      setWithdrawAmount(Math.min(500, maxBalance));
    } else {
      setWithdrawAmount(0);
    }
  }, [maxBalance, isDpsClose, isFdrClose, memberDps?.id, memberFdr?.id]);

  // Bank Form Submission
  const handleBankSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bankAmount <= 0) {
      showToast('টাকার পরিমাণ ০ এর বেশি হতে হবে', 'warning');
      return;
    }
    showToast(
      `${isBankWithdraw ? 'ব্যাংক হতে উত্তোলন' : 'ব্যাংকে নগদ জমা'} সফল: ৳${bankAmount.toLocaleString()} (${bankName})`,
      'success'
    );
    navigateTo('/home/dashboard');
  };

  // Member Withdrawal Submission
  const handleMemberWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast('অনুগ্রহ করে সদস্য যাচাই করুন', 'error');
      return;
    }

    if (gatekeeperMember.generalLocked && !isSpecialWithdraw && !isDpsWithdraw && !isDpsClose && !isFdrWithdraw && !isFdrClose) {
      showToast('এই সদস্যের সঞ্চয় উত্তোলন লক (Locked) করা আছে! সঞ্চয় তালিকা থেকে আনলক করুন।', 'error');
      return;
    }

    if (withdrawAmount <= 0) {
      showToast('টাকার পরিমাণ ০ এর বেশি হতে হবে', 'warning');
      return;
    }

    if (withdrawAmount > maxBalance) {
      showToast(`পর্যাপ্ত ব্যালেন্স নেই! সর্বোচ্চ স্থিতি: ${formatBDT(maxBalance)}`, 'error');
      return;
    }

    if (isDpsClose && memberDps) {
      closeDps(memberDps.id, withdrawAmount);
      showToast(`ডিপিএস হিসাব ${memberDps.id} সম্পূর্ণ ক্লোজ ও নিষ্পত্তি করা হয়েছে! প্রদেয়: ৳${withdrawAmount.toLocaleString()}`, 'success');
      navigateTo('/accounts/dps_ac_list');
      return;
    }

    if (isFdrClose && memberFdr) {
      closeFdr(memberFdr.id);
      showToast(`এফডিআর হিসাব ${memberFdr.id} মেয়াদান্তে ক্লোজ ও পরিশোধ সম্পন্ন!`, 'success');
      navigateTo('/accounts/fdr_ac_list');
      return;
    }

    // Standard savings withdrawal
    const success = withdrawSavings(gatekeeperMember.accountNo, withdrawAmount, isSpecialWithdraw);
    if (success) {
      showToast(
        `${accountLabel} হতে ৳${withdrawAmount.toLocaleString()} সফলভাবে উত্তোলন করা হয়েছে! (হিসাব: ${gatekeeperMember.accountNo})`,
        'success'
      );
      navigateTo('/accounts/general_savings_list');
    }
  };

  // Title formatting
  const getPageTitle = () => {
    if (isBankDeposit) return 'ব্যাংক জমা ভাউচার (Bank Deposit Contra)';
    if (isBankWithdraw) return 'ব্যাংক উত্তোলন ভাউচার (Bank Withdrawal Contra)';
    if (isDpsClose) return 'ডিপিএস মেয়াদপূর্তি ও হিসাব সমাপ্তি (DPS Settlement & Close)';
    if (isDpsWithdraw) return 'ডিপিএস সঞ্চয় উত্তোলন (DPS Savings Withdrawal)';
    if (isFdrClose) return 'এফডিআর সমাপ্তি ও আসল ফেরত (FDR Closing Settlement)';
    if (isFdrProfitWithdraw) return 'এফডিআর মুনাফা উত্তোলন (FDR Profit Withdrawal)';
    if (isFdrWithdraw) return 'এফডিআর মূলধন উত্তোলন (FDR Capital Withdrawal)';
    if (isShareWithdraw) return 'শেয়ার মূলধন ফেরত ও উত্তোলন (Share Withdrawal)';
    if (isShareProfitWithdraw) return 'শেয়ার লভ্যাংশ উত্তোলন (Share Profit Withdrawal)';
    if (isInsuranceWithdraw) return 'কল্যাণ ও বিমা তহবিল দাবি (Insurance Benefit Withdrawal)';
    if (isSpecialWithdraw) return 'বিশেষ সঞ্চয় উত্তোলন ফরম (Special Savings Withdrawal)';
    return 'সাধারণ সঞ্চয় উত্তোলন ফরম (General Savings Withdrawal)';
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-4">
      {/* View Header */}
      <div className="bg-white dark:bg-[#0b1324] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          {isBankDeposit || isBankWithdraw ? <Landmark className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4 text-rose-600 dark:text-rose-400" />}
          <span>{ORGANIZATION_PROFILE.nameBn}</span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1">
          {getPageTitle()}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {isBankDeposit || isBankWithdraw
            ? 'সমিতির বাণিজ্যিক ব্যাংক অ্যাকাউন্টের সাথে নগদ অর্থ সমন্বয় ও লেনদেন ভাউচার।'
            : 'সদস্যের হিসাব হতে অর্থ প্রদান ও লেজার ব্যালেন্স সমন্বয়।'}
        </p>
      </div>

      {/* BANK TRANSACTION FORM */}
      {(isBankDeposit || isBankWithdraw) && (
        <form onSubmit={handleBankSubmit} className="bg-white dark:bg-[#0b1324] rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-4 sm:p-5 space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800/80 pb-3 flex items-center justify-between">
            <span>ব্যাংক হিসাব ও নগদ লেনদেন তথ্য</span>
            <span className="text-xs bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/80 px-2.5 py-0.5 rounded-full text-emerald-800 dark:text-emerald-300 font-bold">ব্যাংক সমন্বয়</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">তারিখ (Date) *</label>
              <input
                type="date"
                value={bankDate}
                onChange={(e) => setBankDate(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">বাণিজ্যিক ব্যাংক ও শাখা *</label>
              <select
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              >
                <option value="Islami Bank Bangladesh PLC (A/C 2050112)">Islami Bank Bangladesh PLC (A/C 2050112) - এলেঙ্গা শাখা</option>
                <option value="Dutch-Bangla Bank PLC (A/C 1102938)">Dutch-Bangla Bank PLC (A/C 1102938) - কালিহাতী শাখা</option>
                <option value="Sonali Bank PLC (A/C 3401928)">Sonali Bank PLC (A/C 3401928) - টাঙ্গাইল প্রধান শাখা</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">চেক নং / ডিপোজিট স্লিপ নং</label>
              <input
                type="text"
                value={bankCheque}
                onChange={(e) => setBankCheque(e.target.value)}
                placeholder="যেমন: CQ-892019"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {isBankWithdraw ? 'উত্তোলনকৃত টাকার পরিমাণ (৳) *' : 'জমার টাকার পরিমাণ (৳) *'}
              </label>
              <input
                type="number"
                value={bankAmount}
                onChange={(e) => setBankAmount(Number(e.target.value))}
                min="10"
                required
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">লেনদেনের নোট / বিবরণ</label>
            <input
              type="text"
              value={bankNote}
              onChange={(e) => setBankNote(e.target.value)}
              placeholder="ব্যাংক লেনদেনের কারণ..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" type="button" onClick={() => navigateTo('/home/dashboard')}>
              বাতিল
            </Button>
            <Button type="submit" size="md" className="bg-emerald-700 hover:bg-emerald-800 text-white gap-2">
              <Save className="w-4 h-4" />
              <span>{isBankWithdraw ? 'ব্যাংক হতে ক্যাশ উত্তোলন সংরক্ষণ' : 'ব্যাংকে নগদ জমা সংরক্ষণ'}</span>
            </Button>
          </div>
        </form>
      )}

      {/* MEMBER WITHDRAWAL WORKFLOW (2-STEP GATEKEEPER) */}
      {!isBankDeposit && !isBankWithdraw && (
        <div className="space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              ধাপ ১: উত্তোলনকারী সদস্য যাচাই ও লেজার অনুসন্ধান
            </h3>
            <GatekeeperLookup />
          </div>

          <form onSubmit={handleMemberWithdrawSubmit} className="bg-white dark:bg-[#0b1324] rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                ধাপ ২: {accountLabel} হতে উত্তোলনের বিবরণ
              </h3>
              <span className="text-xs bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/80 px-2.5 py-0.5 rounded-full text-emerald-800 dark:text-emerald-300 font-bold">সদস্য উত্তোলন</span>
            </div>

            {/* Account Status Card */}
            <div className="bg-slate-50 dark:bg-slate-900/60 rounded-lg p-3.5 border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block font-medium">হিসাব খাত:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">{accountLabel}</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block font-medium">উত্তোলনযোগ্য সর্বোচ্চ স্থিতি:</span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 text-sm sm:text-base">{formatBDT(maxBalance)}</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 text-xs block font-medium">উত্তোলন অনুমতি স্থিতি:</span>
                {gatekeeperMember?.generalLocked && !isSpecialWithdraw ? (
                  <span className="inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-400 text-xs bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded border border-rose-200 dark:border-rose-900/60">
                    <Lock className="w-3.5 h-3.5" />
                    <span>উত্তোলন লক (Withdraw Off)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 text-xs bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-900/60">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>উত্তোলন সচল (Withdraw On)</span>
                  </span>
                )}
              </div>
            </div>

            {gatekeeperMember?.generalLocked && !isSpecialWithdraw && (
              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-lg border border-amber-200 dark:border-amber-900/60 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2 font-medium">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>সতর্কতা: এই সদস্যের সাধারণ সঞ্চয় হিসাবটি লক করা আছে। সাধারণ সঞ্চয় তালিকা থেকে আনলক করুন।</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  উত্তোলনকৃত টাকার পরিমাণ (৳) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                  min="10"
                  max={maxBalance}
                  required
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-600"
                />
                <span className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 block font-mono">
                  সর্বোচ্চ উত্তোলনযোগ্য: {formatBDT(maxBalance)}
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  ভাউচার নোট বা কারণ
                </label>
                <input
                  type="text"
                  value={withdrawNote}
                  onChange={(e) => setWithdrawNote(e.target.value)}
                  placeholder="উত্তোলনের কারণ বা বিবরণ..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" size="sm" type="button" onClick={() => navigateTo('/home/dashboard')}>
                বাতিল
              </Button>
              <Button
                type="submit"
                size="md"
                className="bg-rose-700 hover:bg-rose-800 text-white gap-2"
                disabled={maxBalance <= 0 || (gatekeeperMember?.generalLocked && !isSpecialWithdraw)}
              >
                <Save className="w-4 h-4" />
                <span>{isDpsClose || isFdrClose ? 'হিসাব নিষ্পত্তি ও টাকা প্রদান' : 'উত্তোলন অনুমোদন ও সম্পন্ন'}</span>
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
