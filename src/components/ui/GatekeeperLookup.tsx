'use client';

import React, { useState } from 'react';
import {
  Search,
  UserCheck,
  ShieldCheck,
  PiggyBank,
  TrendingUp,
  Landmark,
  BadgePercent,
  CheckCircle2,
  Lock,
  Unlock,
  Copy,
  Check,
} from 'lucide-react';
import { useErp } from '@/context/ErpContext';
import { formatBDT } from '@/lib/utils';
import { Badge } from './Badge';
import { Button } from './Button';

interface GatekeeperLookupProps {
  onMemberSelected?: (accountNo: string) => void;
}

export const GatekeeperLookup: React.FC<GatekeeperLookupProps> = ({ onMemberSelected }) => {
  const { language, members, loans, dpsList, fdrList, shareList, gatekeeperAccount, setGatekeeperAccount } = useErp();
  const [inputAccNo, setInputAccNo] = useState(gatekeeperAccount);
  const [copied, setCopied] = useState(false);

  const selectedMember =
    members.find((m) => m.accountNo.toLowerCase() === inputAccNo.toLowerCase()) ||
    members.find((m) => m.accountNo.toLowerCase() === gatekeeperAccount.toLowerCase()) ||
    members[0];

  const memberLoan = loans.find(
    (l) => l.accountNo.toLowerCase() === selectedMember?.accountNo.toLowerCase() && l.status === 'Active'
  );
  const memberDps = dpsList.find(
    (d) => d.accountNo.toLowerCase() === selectedMember?.accountNo.toLowerCase() && d.status === 'Active'
  );
  const memberFdr = fdrList.find(
    (f) => f.accountNo.toLowerCase() === selectedMember?.accountNo.toLowerCase() && f.status === 'Active'
  );
  const memberShare = shareList.find(
    (s) => s.accountNo.toLowerCase() === selectedMember?.accountNo.toLowerCase()
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputAccNo.trim()) return;
    setGatekeeperAccount(inputAccNo.trim());
    if (onMemberSelected) onMemberSelected(inputAccNo.trim());
  };

  const handleCopyAccount = (acc: string) => {
    navigator.clipboard?.writeText(acc);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-card p-4 sm:p-5 space-y-4 transition-colors duration-200">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              placeholder={
                language === 'bn'
                  ? 'ধাপ ১: সদস্য হিসাব নম্বর বা মোবাইল দিন (যেমন: SM-2840-001)...'
                  : 'Step 1: Enter Member Account No or Mobile (e.g. SM-2840-001)...'
              }
              value={inputAccNo}
              onChange={(e) => setInputAccNo(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-mono tracking-wide text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all shadow-inner"
            />
          </div>
          <Button
            type="submit"
            size="sm"
            className="gap-1.5 shrink-0 bg-emerald-700 hover:bg-emerald-800 shadow-xs px-4 text-white"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'যাচাই করুন' : 'Verify'}</span>
          </Button>
        </form>

        {/* Quick member switch dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 hidden md:inline font-medium">
            {language === 'bn' ? 'সদস্য তালিকা:' : 'Member Select:'}
          </span>
          <select
            value={selectedMember?.accountNo || ''}
            onChange={(e) => {
              setInputAccNo(e.target.value);
              setGatekeeperAccount(e.target.value);
              if (onMemberSelected) onMemberSelected(e.target.value);
            }}
            className="text-xs bg-slate-100/90 dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 rounded-xl px-3 py-2 font-medium text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[200px] truncate"
          >
            {members.map((m) => (
              <option key={m.accountNo} value={m.accountNo} className="dark:bg-slate-900 dark:text-slate-200">
                {m.accountNo} — {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Verified Member Status Card */}
      {selectedMember && (
        <div className="bg-gradient-to-br from-emerald-50/60 via-slate-50/80 to-white dark:from-emerald-950/40 dark:via-slate-900/60 dark:to-slate-900 rounded-xl border border-emerald-100/80 dark:border-slate-800 p-4 space-y-3.5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            {/* Member Details */}
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white flex items-center justify-center font-bold text-base shrink-0 shadow-md border-2 border-white dark:border-slate-800">
                  {selectedMember.name.slice(0, 1)}
                </div>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-800 flex items-center justify-center text-white text-[9px]">
                  ✓
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                    {selectedMember.name}
                  </h4>

                  <button
                    type="button"
                    onClick={() => handleCopyAccount(selectedMember.accountNo)}
                    className="font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950/80 hover:bg-emerald-200 dark:hover:bg-emerald-900 px-2 py-0.5 rounded-md flex items-center gap-1 transition"
                    title="Click to copy account number"
                  >
                    <span>{selectedMember.accountNo}</span>
                    {copied ? <Check className="w-3 h-3 text-emerald-700 dark:text-emerald-300" /> : <Copy className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />}
                  </button>

                  <Badge variant={selectedMember.status === 'Active' ? 'success' : 'neutral'} dot>
                    {selectedMember.status}
                  </Badge>

                  {selectedMember.generalLocked && (
                    <span
                      title="Locked for Loan Security"
                      className="px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[10px] font-bold flex items-center gap-1"
                    >
                      <Lock className="w-2.5 h-2.5" />
                      <span>উত্তোলন লক (Withdraw Off)</span>
                    </span>
                  )}
                </div>

                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 flex flex-wrap items-center gap-x-4 gap-y-0.5">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    কেন্দ্র: <strong className="text-slate-900 dark:text-slate-100">{selectedMember.somity}</strong> ({selectedMember.type})
                  </span>
                  {selectedMember.fatherName && (
                    <span>পিতা/স্বামী: <strong className="text-slate-800 dark:text-slate-200">{selectedMember.fatherName}</strong></span>
                  )}
                  <span>মোবাইল: <strong className="font-mono text-slate-800 dark:text-slate-200">{selectedMember.mobile}</strong></span>
                </div>
              </div>
            </div>

            {/* Verification Seal Badge */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/60 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>যাচাইকৃত সক্রিয় হিসাব (2-Step Gatekeeper OK)</span>
            </div>
          </div>

          {/* Quick Balance Indicators Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs">
            {/* General Savings */}
            <div className="bg-white/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 rounded-xl p-2.5 shadow-2xs">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">সাধারণ সঞ্চয় স্থিতি</span>
              <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5 block">
                {formatBDT(selectedMember.generalBalance)}
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block">লক্ষ্য: ৳{selectedMember.generalTarget}</span>
            </div>

            {/* Special Savings */}
            <div className="bg-white/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 rounded-xl p-2.5 shadow-2xs">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">বিশেষ সঞ্চয় স্থিতি</span>
              <span className="text-sm font-extrabold text-sky-700 dark:text-sky-400 mt-0.5 block">
                {formatBDT(selectedMember.specialBalance)}
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block">জমা: ৳{selectedMember.specialDeposit}</span>
            </div>

            {/* Loan Due */}
            <div className="bg-white/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 rounded-xl p-2.5 shadow-2xs">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">সক্রিয় ঋণ বকেয়া</span>
              <span className="text-sm font-extrabold text-rose-700 dark:text-rose-400 mt-0.5 block">
                {memberLoan ? formatBDT(memberLoan.due) : '৳ ০.০০'}
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block">
                {memberLoan ? `${memberLoan.scheme} (@ ৳${memberLoan.installmentAmount})` : 'কোনো ঋণ নেই'}
              </span>
            </div>

            {/* DPS & FDR */}
            <div className="bg-white/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 rounded-xl p-2.5 shadow-2xs">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">ডিপিএস ও শেয়ার মূলধন</span>
              <span className="text-sm font-extrabold text-amber-700 dark:text-amber-400 mt-0.5 block">
                {formatBDT((memberDps ? memberDps.deposited : 0) + (memberShare ? memberShare.balance : 0))}
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block">
                {memberDps ? `ডিপিএস: ৳${memberDps.deposited}` : 'নিয়মিত সঞ্চয়ী'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
