'use client';

import React, { useState } from 'react';
import {
  Search,
  UserCheck,
  ShieldCheck,
  Check,
  Copy,
  Lock,
  Phone,
  MapPin,
  User,
} from 'lucide-react';
import { useErp } from '@/context/ErpContext';
import { formatBDT } from '@/lib/utils';
import { Badge } from './Badge';
import { Button } from './Button';

interface GatekeeperLookupProps {
  onMemberSelected?: (accountNo: string) => void;
  compactOnly?: boolean;
}

export const GatekeeperLookup: React.FC<GatekeeperLookupProps> = ({
  onMemberSelected,
  compactOnly = false,
}) => {
  const {
    language,
    members,
    loans,
    dpsList,
    shareList,
    gatekeeperAccount,
    setGatekeeperAccount,
  } = useErp();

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

  if (!selectedMember) return null;

  return (
    <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-2xs divide-y divide-slate-100 dark:divide-slate-800 transition-colors">
      {/* 1. Member Lookup & Search Bar */}
      <div className="p-3 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
        <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
            <input
              type="text"
              placeholder={language === 'bn' ? 'হিসাব নম্বর বা মোবাইল দিয়ে খুঁজুন (যেমন: SM-2840-001)...' : 'Enter Account No or Mobile (e.g. SM-2840-001)...'}
              value={inputAccNo}
              onChange={(e) => setInputAccNo(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md pl-8 pr-2.5 py-1 text-xs font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          <Button
            type="submit"
            size="sm"
            className="gap-1 shrink-0 bg-emerald-800 hover:bg-emerald-900 text-white px-3 py-1 text-xs h-7.5"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'যাচাই' : 'Verify'}</span>
          </Button>
        </form>

        {/* Member Select Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
            সদস্য:
          </span>
          <select
            value={selectedMember.accountNo}
            onChange={(e) => {
              setInputAccNo(e.target.value);
              setGatekeeperAccount(e.target.value);
              if (onMemberSelected) onMemberSelected(e.target.value);
            }}
            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md px-2 py-1 font-medium text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[210px] truncate"
          >
            {members.map((m) => (
              <option key={m.accountNo} value={m.accountNo} className="dark:bg-slate-900 dark:text-slate-200">
                {m.accountNo} — {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. Structured Member Profile Tape */}
      <div className="px-3.5 py-2.5 bg-slate-50/70 dark:bg-slate-900/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 text-xs">
        {/* Left: Name, Account No, Badges */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="w-7 h-7 rounded bg-emerald-800 dark:bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shrink-0">
            {selectedMember.name.slice(0, 1)}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm">
              {selectedMember.name}
            </span>

            <button
              type="button"
              onClick={() => handleCopyAccount(selectedMember.accountNo)}
              className="font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950/80 hover:bg-emerald-200 px-1.5 py-0.5 rounded flex items-center gap-1 transition-colors cursor-pointer"
              title="হিসাব নম্বর কপি করুন"
            >
              <span>{selectedMember.accountNo}</span>
              {copied ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3 text-emerald-600" />}
            </button>

            <span className="text-[10px] px-1.5 py-0.2 rounded font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              {selectedMember.status}
            </span>

            {selectedMember.generalLocked && (
              <span className="text-[10px] px-1.5 py-0.2 rounded font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>ঋণ জামানত লকড</span>
              </span>
            )}
          </div>
        </div>

        {/* Right: Center, Frequency, Phone */}
        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-[11px] flex-wrap">
          <span>কেন্দ্র: <strong className="text-slate-700 dark:text-slate-300 font-semibold">{selectedMember.somity}</strong> ({selectedMember.type})</span>
          <span>•</span>
          <span>মোবাইল: <strong className="text-slate-700 dark:text-slate-300 font-mono font-semibold">{selectedMember.mobile}</strong></span>
        </div>
      </div>

      {/* 3. Compact Financial Ledger Tape */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-slate-100 dark:divide-slate-800 text-xs">
        {/* General Savings */}
        <div className="p-2.5 sm:px-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">সাধারণ সঞ্চয়</span>
            <span className="text-[10px] text-slate-400 font-mono">টার্গেট: {formatBDT(selectedMember.generalTarget)}</span>
          </div>
          <span className="font-mono font-bold text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm">
            {formatBDT(selectedMember.generalBalance)}
          </span>
        </div>

        {/* Special Savings */}
        <div className="p-2.5 sm:px-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">বিশেষ সঞ্চয়</span>
            <span className="text-[10px] text-slate-400 font-mono">জমা স্থিতি</span>
          </div>
          <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
            {formatBDT(selectedMember.specialBalance)}
          </span>
        </div>

        {/* Loan Outstanding & Due */}
        <div className="p-2.5 sm:px-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">ঋণ বকেয়া</span>
            <span className="text-[10px] text-slate-400 font-mono">
              {memberLoan ? `কিস্তি: ${formatBDT(memberLoan.installmentAmount)}` : 'ঋণ মুক্ত'}
            </span>
          </div>
          <span className="font-mono font-bold text-rose-700 dark:text-rose-400 text-xs sm:text-sm">
            {memberLoan ? formatBDT(memberLoan.due) : '৳ ০.০০'}
          </span>
        </div>

        {/* DPS & Share */}
        <div className="p-2.5 sm:px-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">ডিপিএস ও শেয়ার</span>
            <span className="text-[10px] text-slate-400 font-mono">
              {memberDps ? `ডিপিএস: ${formatBDT(memberDps.balance)}` : 'ডিপিএস নেই'}
            </span>
          </div>
          <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
            {formatBDT((memberDps?.balance || 0) + (memberShare?.balance || 0))}
          </span>
        </div>
      </div>
    </div>
  );
};
