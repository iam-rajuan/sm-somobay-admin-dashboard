'use client';

import React, { useState } from 'react';
import {
  Search,
  UserCheck,
  ShieldCheck,
  AlertCircle,
  Phone,
  PiggyBank,
  TrendingUp,
  Landmark,
  BadgePercent,
  CheckCircle2,
} from 'lucide-react';
import { GatekeeperMemberLookupResult } from '@/types';
import { formatBDT } from '@/lib/utils';
import { Badge } from './Badge';
import { Button } from './Button';

interface GatekeeperLookupProps {
  onMemberSelected?: (member: GatekeeperMemberLookupResult) => void;
  language?: 'en' | 'bn';
}

export const GatekeeperLookup: React.FC<GatekeeperLookupProps> = ({
  onMemberSelected,
  language = 'en',
}) => {
  const [accountNo, setAccountNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [member, setMember] = useState<GatekeeperMemberLookupResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountNo.trim()) return;

    setLoading(true);
    setError(null);

    // Mock lookup response faithful to the reverse-engineered specification
    setTimeout(() => {
      setLoading(false);
      const mockResult: GatekeeperMemberLookupResult = {
        memberId: 'mem_65b32f109',
        accountNo: accountNo.toUpperCase(),
        centerNo: 'কেন্দ্র নং: ০৪ (এলেঙ্গা দক্ষিণ)',
        nameBangla: 'মোঃ রফিকুল ইসলাম',
        nameEnglish: 'Md. Rafiqul Islam',
        fatherOrHusbandName: 'পিতা: মৃত আব্দুল জলিল',
        address: 'গ্রাম: এলেঙ্গা, ডাকঘর: এলেঙ্গা, কালিহাতী, টাঙ্গাইল',
        mobile: '+880 1712-345678',
        groupName: 'এলেঙ্গা কেন্দ্র-০৪',
        status: 'ACTIVE',
        balances: {
          generalSavings: 24500,
          activeLoanBalance: 65000,
          activeLoanInstallmentDue: 1500,
          dpsBalance: 18000,
          dpsInstallmentDue: 1000,
          fdrBalance: 100000,
          shareCapital: 5000,
        },
      };
      setMember(mockResult);
      if (onMemberSelected) onMemberSelected(mockResult);
    }, 400);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
      {/* Step 1: Input Lookup Bar */}
      <form onSubmit={handleLookup} className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder={
              language === 'bn'
                ? 'ধাপ ১: সদস্য হিসাব নম্বর লিখুন (যেমন: M-10023)...'
                : 'Step 1: Enter Member Account No (e.g. M-10023)...'
            }
            value={accountNo}
            onChange={(e) => setAccountNo(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono tracking-wide"
          />
        </div>
        <Button type="submit" size="sm" disabled={loading} className="gap-1.5 shrink-0">
          <UserCheck className="w-3.5 h-3.5" />
          {loading
            ? language === 'bn'
              ? 'অনুসন্ধান হচ্ছে...'
              : 'Verifying...'
            : language === 'bn'
            ? 'যাচাই করুন'
            : 'Verify Account'}
        </Button>
      </form>

      {/* Step 2: Instant Gatekeeper Verification Card */}
      {member && (
        <div className="mt-4 pt-4 border-t border-slate-100 bg-emerald-50/40 -mx-4 -mb-4 p-4 rounded-b-xl border-emerald-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                RI
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900 text-sm">{member.nameBangla}</h4>
                  <Badge variant="success" className="gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Verified
                  </Badge>
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  {member.nameEnglish} • <span className="font-mono text-emerald-700 font-semibold">{member.accountNo}</span> • <span className="text-slate-600">{member.centerNo}</span>
                </div>
                {member.address && (
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {member.fatherOrHusbandName} • {member.address}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-600 bg-white px-2.5 py-1 rounded-md border border-slate-200 self-start sm:self-auto">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{member.mobile}</span>
            </div>
          </div>

          {/* Active Accounts Balance Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="bg-white p-2 rounded-lg border border-slate-200/80">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">General Savings</span>
              <span className="font-bold text-emerald-700 text-sm">{formatBDT(member.balances.generalSavings)}</span>
            </div>

            <div className="bg-white p-2 rounded-lg border border-slate-200/80">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">Active Loan Due</span>
              <span className="font-bold text-rose-600 text-sm">{formatBDT(member.balances.activeLoanBalance)}</span>
              <span className="text-[9px] text-slate-400 block">Due: {formatBDT(member.balances.activeLoanInstallmentDue)}</span>
            </div>

            <div className="bg-white p-2 rounded-lg border border-slate-200/80">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">DPS Balance</span>
              <span className="font-bold text-blue-700 text-sm">{formatBDT(member.balances.dpsBalance)}</span>
            </div>

            <div className="bg-white p-2 rounded-lg border border-slate-200/80">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">Share Capital</span>
              <span className="font-bold text-purple-700 text-sm">{formatBDT(member.balances.shareCapital)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

