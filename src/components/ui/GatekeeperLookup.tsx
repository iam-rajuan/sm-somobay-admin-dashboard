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
import { formatBDT, cn } from '@/lib/utils';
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
    <div className="bg-white dark:bg-[#0b1324] rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-3.5 sm:p-4 space-y-3.5 transition-colors duration-200">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              placeholder={
                language === 'bn'
                  ? 'হিসাব নম্বর বা মোবাইল দিন (যেমন: SM-2840-001)...'
                  : 'Enter Account No or Mobile (e.g. SM-2840-001)...'
              }
              value={inputAccNo}
              onChange={(e) => setInputAccNo(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-xs sm:text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all"
            />
          </div>
          <Button
            type="submit"
            size="sm"
            className="gap-1.5 shrink-0 bg-emerald-700 hover:bg-emerald-800 text-white shadow-2xs px-3.5"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'যাচাই করুন' : 'Verify'}</span>
          </Button>
        </form>

        {/* Quick member switch dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 hidden md:inline font-medium">
            {language === 'bn' ? 'সদস্য তালিকা:' : 'Member:'}
          </span>
          <select
            value={selectedMember?.accountNo || ''}
            onChange={(e) => {
              setInputAccNo(e.target.value);
              setGatekeeperAccount(e.target.value);
              if (onMemberSelected) onMemberSelected(e.target.value);
            }}
            className="text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 font-medium text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[200px] truncate"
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
        <div className="bg-slate-50/70 dark:bg-slate-900/60 rounded-lg border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-3">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5">
            {/* Member Details */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-lg bg-emerald-700 dark:bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shrink-0 border border-emerald-600/80 shadow-2xs">
                  {selectedMember.name.slice(0, 1)}
                </div>
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center text-white text-[8px] font-bold">
                  ✓
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                    {selectedMember.name}
                  </h4>

                  <button
                    type="button"
                    onClick={() => handleCopyAccount(selectedMember.accountNo)}
                    className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/70 hover:bg-emerald-200 dark:hover:bg-emerald-900 px-2 py-0.5 rounded flex items-center gap-1 transition"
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
                      className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[10px] font-bold flex items-center gap-1"
                    >
                      <Lock className="w-2.5 h-2.5" />
                      <span>উত্তোলন লক</span>
                    </span>
                  )}
                </div>

                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                  <span>
                    কেন্দ্র: <strong className="text-slate-800 dark:text-slate-200">{selectedMember.somity}</strong> ({selectedMember.type})
                  </span>
                  {selectedMember.fatherName && (
                    <span>পিতা/স্বামী: <strong className="text-slate-800 dark:text-slate-200">{selectedMember.fatherName}</strong></span>
                  )}
                  <span>মোবাইল: <strong className="font-mono text-slate-800 dark:text-slate-200">{selectedMember.mobile}</strong></span>
                </div>
              </div>
            </div>

            {/* Verification Seal Badge */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>সক্রিয় গেটকিপার হিসাব</span>
            </div>
          </div>

          {/* Quick Balance Indicators Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs">
            {/* General Savings */}
            <div className="bg-white dark:bg-slate-850/70 border border-slate-200 dark:border-slate-700/80 rounded-lg p-2.5">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">সাধারণ সঞ্চয় স্থিতি</span>
              <span className="text-sm font-bold font-mono text-emerald-700 dark:text-emerald-400 mt-0.5 block">
                {formatBDT(selectedMember.generalBalance)}
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-mono">টার্গেট: ৳{selectedMember.generalTarget}</span>
            </div>

            {/* Special Savings */}
            <div className="bg-white dark:bg-slate-850/70 border border-slate-200 dark:border-slate-700/80 rounded-lg p-2.5">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">বিশেষ সঞ্চয় স্থিতি</span>
              <span className="text-sm font-bold font-mono text-slate-800 dark:text-slate-200 mt-0.5 block">
                {formatBDT(selectedMember.specialBalance)}
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-mono">জমা: ৳{selectedMember.specialDeposit}</span>
            </div>

            {/* Loan Due */}
            <div className="bg-white dark:bg-slate-850/70 border border-slate-200 dark:border-slate-700/80 rounded-lg p-2.5">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">সক্রিয় ঋণ বকেয়া</span>
              <span className={cn('text-sm font-bold font-mono mt-0.5 block', memberLoan && memberLoan.due > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-700 dark:text-slate-300')}>
                {memberLoan ? formatBDT(memberLoan.due) : '৳ ০.০০'}
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-mono">
                {memberLoan ? `${memberLoan.scheme} (@ ৳${memberLoan.installmentAmount})` : 'কোনো ঋণ নেই'}
              </span>
            </div>

            {/* DPS & FDR */}
            <div className="bg-white dark:bg-slate-850/70 border border-slate-200 dark:border-slate-700/80 rounded-lg p-2.5">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium block">ডিপিএস ও শেয়ার মূলধন</span>
              <span className="text-sm font-bold font-mono text-slate-800 dark:text-slate-200 mt-0.5 block">
                {formatBDT((memberDps ? memberDps.deposited : 0) + (memberShare ? memberShare.balance : 0))}
              </span>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-mono">
                {memberDps ? `ডিপিএস: ৳${memberDps.deposited}` : 'নিয়মিত সঞ্চয়ী'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
