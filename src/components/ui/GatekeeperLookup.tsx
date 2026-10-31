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
    t,
    formatMoney,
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
    <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm divide-y divide-slate-100 dark:divide-slate-800 transition-colors">
      {/* 1. Member Lookup & Search Bar */}
      <div className="p-3.5 sm:p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder={language === 'bn' ? 'হিসাব নম্বর বা মোবাইল দিয়ে খুঁজুন (যেমন: SM-2840-001)...' : 'Enter Account No or Mobile (e.g. SM-2840-001)...'}
              value={inputAccNo}
              onChange={(e) => setInputAccNo(e.target.value)}
              className="w-full h-10 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md pl-9 pr-3 text-[13.5px] font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
            />
          </div>
          <Button
            type="submit"
            size="sm"
            className="gap-1.5 shrink-0 bg-emerald-800 hover:bg-emerald-900 text-white px-4 h-10 text-xs sm:text-[13px] font-semibold rounded-md"
          >
            <UserCheck className="w-4 h-4" />
            <span>{t('gatekeeper.verify_button')}</span>
          </Button>
        </form>

        {/* Member Select Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
            {t('gatekeeper.member_select_prefix')}
          </span>
          <select
            value={selectedMember.accountNo}
            onChange={(e) => {
              setInputAccNo(e.target.value);
              setGatekeeperAccount(e.target.value);
              if (onMemberSelected) onMemberSelected(e.target.value);
            }}
            className="h-10 text-xs sm:text-[13px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md px-3 py-1 font-medium text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[230px] truncate"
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
      <div className="px-4 py-3 sm:px-5 sm:py-3.5 bg-slate-50/70 dark:bg-slate-900/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs sm:text-[13px]">
        {/* Left: Name, Account No, Badges */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="w-8 h-8 rounded-md bg-emerald-800 dark:bg-emerald-700 text-white flex items-center justify-center font-semibold text-xs sm:text-sm shrink-0">
            {selectedMember.name.slice(0, 1)}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
              {selectedMember.name}
            </span>

            <button
              type="button"
              onClick={() => handleCopyAccount(selectedMember.accountNo)}
              className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950/80 hover:bg-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1 transition-colors cursor-pointer"
              title={language === 'bn' ? 'হিসাব নম্বর কপি করুন' : 'Copy Account Number'}
            >
              <span>{selectedMember.accountNo}</span>
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5 text-emerald-600" />}
            </button>

            <span className="text-[11px] px-2 py-0.5 rounded font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              {selectedMember.status === 'Active'
                ? (language === 'bn' ? 'সক্রিয়' : 'Active')
                : (language === 'bn' ? 'স্থগিত' : 'Inactive')}
            </span>

            {selectedMember.generalLocked && (
              <span className="text-[11px] px-2 py-0.5 rounded-full font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>{language === 'bn' ? 'ঋণ জামানত লকড' : 'Collateral Locked'}</span>
              </span>
            )}
          </div>
        </div>

        {/* Right: Center, Frequency, Phone */}
        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-xs sm:text-[12.5px] flex-wrap">
          <span>{t('gatekeeper.center_label')} <strong className="text-slate-700 dark:text-slate-300 font-semibold">{selectedMember.somity}</strong> ({selectedMember.type})</span>
          <span>•</span>
          <span>{t('gatekeeper.mobile_label')} <strong className="text-slate-700 dark:text-slate-300 font-mono font-semibold">{selectedMember.mobile}</strong></span>
        </div>
      </div>

      {/* 3. Compact Financial Ledger Tape */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-slate-100 dark:divide-slate-800 text-xs sm:text-[13px]">
        {/* General Savings */}
        <div className="p-3.5 sm:px-5 sm:py-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">{t('gatekeeper.general_savings')}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-financial tabular-nums mt-0.5 block">{t('gatekeeper.target_prefix')} {formatMoney(selectedMember.generalTarget)}</span>
          </div>
          <span className="font-financial tabular-nums font-semibold text-emerald-800 dark:text-emerald-300 text-sm sm:text-base lg:text-lg">
            {formatMoney(selectedMember.generalBalance)}
          </span>
        </div>

        {/* Special Savings */}
        <div className="p-3.5 sm:px-5 sm:py-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">{t('gatekeeper.special_savings')}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 block">{t('gatekeeper.special_sub')}</span>
          </div>
          <span className="font-financial tabular-nums font-semibold text-slate-800 dark:text-slate-200 text-sm sm:text-base lg:text-lg">
            {formatMoney(selectedMember.specialBalance)}
          </span>
        </div>

        {/* Loan Outstanding & Due */}
        <div className="p-3.5 sm:px-5 sm:py-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">{t('gatekeeper.loan_due')}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-financial tabular-nums mt-0.5 block">
              {memberLoan ? `${t('gatekeeper.installment_prefix')} ${formatMoney(memberLoan.installmentAmount)}` : (language === 'bn' ? 'ঋণ মুক্ত' : 'No Active Loan')}
            </span>
          </div>
          <span className="font-financial tabular-nums font-semibold text-rose-700 dark:text-rose-400 text-sm sm:text-base lg:text-lg">
            {memberLoan ? formatMoney(memberLoan.due) : formatMoney(0)}
          </span>
        </div>

        {/* DPS & Share */}
        <div className="p-3.5 sm:px-5 sm:py-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">{t('gatekeeper.dps_share')}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-financial tabular-nums mt-0.5 block">
              {memberDps ? `${t('gatekeeper.dps_prefix')} ${formatMoney(memberDps.balance)}` : (language === 'bn' ? 'ডিপিএস নেই' : 'No DPS')}
            </span>
          </div>
          <span className="font-financial tabular-nums font-semibold text-slate-800 dark:text-slate-200 text-sm sm:text-base lg:text-lg">
            {formatMoney((memberDps?.balance || 0) + (memberShare?.balance || 0))}
          </span>
        </div>
      </div>
    </div>
  );
};
