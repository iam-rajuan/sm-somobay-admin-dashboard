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

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-4 space-y-3">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              placeholder={
                language === 'bn'
                  ? 'ধাপ ১: সদস্য হিসাব নম্বর দিন (যেমন: SM-2840-001)...'
                  : 'Step 1: Enter Member Account No (e.g. SM-2840-001)...'
              }
              value={inputAccNo}
              onChange={(e) => setInputAccNo(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono tracking-wide"
            />
          </div>
          <Button type="submit" size="sm" className="gap-1.5 shrink-0 bg-emerald-700 hover:bg-emerald-800">
            <UserCheck className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'যাচাই করুন' : 'Verify'}</span>
          </Button>
        </form>

        {/* Quick member switch dropdown */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[11px] text-slate-500 hidden md:inline">
            {language === 'bn' ? 'নমুনা সদস্য:' : 'Sample:'}
          </span>
          <select
            value={selectedMember?.accountNo || ''}
            onChange={(e) => {
              setInputAccNo(e.target.value);
              setGatekeeperAccount(e.target.value);
              if (onMemberSelected) onMemberSelected(e.target.value);
            }}
            className="text-xs bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1.5 font-medium text-slate-700 focus:outline-none cursor-pointer"
          >
            {members.map((m) => (
              <option key={m.accountNo} value={m.accountNo}>
                {m.accountNo} — {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Verified Member Status Card */}
      {selectedMember && (
        <div className="bg-gradient-to-r from-emerald-50/70 via-slate-50 to-white rounded-lg border border-emerald-100 p-3.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          {/* Member Details */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
              {selectedMember.name.slice(0, 1)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-900 text-xs sm:text-sm">
                  {selectedMember.name}
                </span>
                <span className="font-mono text-[11px] font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded">
                  {selectedMember.accountNo}
                </span>
                {selectedMember.generalLocked && (
                  <Badge variant="warning" className="text-[10px] gap-1 py-0">
                    <Lock className="w-2.5 h-2.5" /> Locked
                  </Badge>
                )}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                <span>কেন্দ্র: {selectedMember.somity}</span>
                {selectedMember.fatherName && <span>পিতা/স্বামী: {selectedMember.fatherName}</span>}
                <span>মোবাইল: {selectedMember.mobile}</span>
              </div>
            </div>
          </div>

          {/* Quick Balance Indicators */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-right border-t md:border-t-0 pt-2 md:pt-0 w-full md:w-auto justify-end">
            <div className="bg-white border border-slate-200/80 rounded-lg px-2.5 py-1">
              <div className="text-[10px] text-slate-400 font-medium">সাধারণ সঞ্চয়</div>
              <div className="text-xs font-bold text-emerald-700">{formatBDT(selectedMember.generalBalance)}</div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-lg px-2.5 py-1">
              <div className="text-[10px] text-slate-400 font-medium">ঋণ বকেয়া</div>
              <div className="text-xs font-bold text-rose-600">
                {memberLoan ? formatBDT(memberLoan.due) : '৳০'}
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-lg px-2.5 py-1">
              <div className="text-[10px] text-slate-400 font-medium">ডিপিএস স্থিতি</div>
              <div className="text-xs font-bold text-sky-700">
                {memberDps ? formatBDT(memberDps.balance) : '৳০'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
