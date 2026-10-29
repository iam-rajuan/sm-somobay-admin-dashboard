'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { Member } from '@/types';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import {
  UserPlus,
  BookOpen,
  Eye,
  Filter,
  Printer,
  ShieldCheck,
  Lock,
  Unlock,
} from 'lucide-react';

export const MemberListView: React.FC = () => {
  const { language, members, updateMember, navigateTo, openModal } = useErp();
  const [selectedSomity, setSelectedSomity] = useState<string>('ALL');

  const filteredMembers =
    selectedSomity === 'ALL'
      ? members
      : members.filter((m) => m.somity === selectedSomity);

  const handleOpenPassbook = (member: Member) => {
    openModal(
      `সঞ্চয় ও ঋণের পাশ বই — ${member.accountNo}`,
      <div className="space-y-4 text-xs">
        {/* Passbook Header */}
        <div className="bg-emerald-900 text-white rounded-xl p-4 text-center">
          <div className="text-[10px] uppercase font-bold tracking-wider text-emerald-300">
            {ORGANIZATION_PROFILE.regGovt} (রেজিঃ {ORGANIZATION_PROFILE.regNumber})
          </div>
          <h2 className="text-base sm:text-lg font-bold mt-0.5">{ORGANIZATION_PROFILE.nameBn}</h2>
          <div className="text-[11px] text-emerald-200 mt-1">
            {ORGANIZATION_PROFILE.passbookTitle} (Member Savings & Loan Ledger)
          </div>
          <div className="text-[10px] text-slate-300 mt-0.5">
            প্রধান কার্যালয়: {ORGANIZATION_PROFILE.headOffice}
          </div>
        </div>

        {/* Member Profile Grid */}
        <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
          <div>
            <span className="text-slate-500 block text-[10px]">সদস্যের নাম:</span>
            <span className="font-bold text-slate-900 text-xs">{member.name}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">সঞ্চয়ী হিসাব নং:</span>
            <span className="font-mono font-bold text-emerald-700 text-xs">{member.accountNo}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">পিতা / স্বামীর নাম:</span>
            <span className="font-semibold text-slate-800">{member.fatherName || '—'}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">কেন্দ্র ও মিটিং বার:</span>
            <span className="font-semibold text-slate-800">{member.somity}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">মোবাইল নম্বর:</span>
            <span className="font-mono text-slate-800">{member.mobile}</span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">ভর্তির তারিখ:</span>
            <span className="font-mono text-slate-800">{formatDate(member.joiningDate)}</span>
          </div>
        </div>

        {/* Financial Ledgers Breakdown */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100 text-center">
            <span className="text-[10px] text-emerald-700 font-semibold uppercase">সাধারণ সঞ্চয় স্থিতি</span>
            <div className="text-sm font-bold text-emerald-800 mt-0.5">{formatBDT(member.generalBalance)}</div>
            <span className="text-[9px] text-slate-500 block mt-0.5">মোট জমা: {formatBDT(member.generalDeposit)}</span>
          </div>

          <div className="bg-sky-50 rounded-xl p-3 border border-sky-100 text-center">
            <span className="text-[10px] text-sky-700 font-semibold uppercase">বিশেষ সঞ্চয় স্থিতি</span>
            <div className="text-sm font-bold text-sky-800 mt-0.5">{formatBDT(member.specialBalance)}</div>
            <span className="text-[9px] text-slate-500 block mt-0.5">মোট জমা: {formatBDT(member.specialDeposit)}</span>
          </div>

          <div className="bg-amber-50 rounded-xl p-3 border border-amber-100 text-center">
            <span className="text-[10px] text-amber-700 font-semibold uppercase">সঞ্চয় লক্ষ্যমাত্রা</span>
            <div className="text-sm font-bold text-amber-800 mt-0.5">{formatBDT(member.generalTarget)}</div>
            <span className="text-[9px] text-slate-500 block mt-0.5">{member.type} কিস্তি</span>
          </div>
        </div>

        {/* Nominee Box */}
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex items-center justify-between text-xs">
          <div>
            <span className="text-[10px] text-slate-500">মনোনীত ব্যক্তি (নমিনী): </span>
            <span className="font-bold text-slate-900">{member.nomineeName || '—'}</span>
            <span className="text-slate-500 ml-1">({member.nomineeRelation || 'নমিনী'})</span>
          </div>
          <button
            onClick={() => window.print()}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-900 text-white text-[11px] font-medium flex items-center gap-1"
          >
            <Printer className="w-3 h-3" />
            <span>প্রিন্ট পাশ বই</span>
          </button>
        </div>
      </div>
    );
  };

  const columns: Column<Member>[] = [
    {
      key: 'accountNo',
      header: 'হিসাব নম্বর',
      render: (m) => (
        <div>
          <div className="font-mono font-bold text-emerald-800 text-xs">{m.accountNo}</div>
          <div className="text-[10px] text-slate-400 font-mono">ID: {m.id}</div>
        </div>
      ),
    },
    {
      key: 'name',
      header: 'সদস্যের নাম ও পিতা/স্বামী',
      render: (m) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{m.name}</div>
          <div className="text-[11px] text-slate-500">{m.fatherName ? `পিতা/স্বামী: ${m.fatherName}` : m.profession}</div>
        </div>
      ),
    },
    {
      key: 'somity',
      header: 'কেন্দ্র / সমিতি',
      render: (m) => (
        <div>
          <div className="font-medium text-slate-800 text-xs">{m.somity}</div>
          <div className="text-[10px] text-slate-500">{m.type} কিস্তি</div>
        </div>
      ),
    },
    {
      key: 'generalBalance',
      header: 'সাধারণ সঞ্চয়',
      render: (m) => (
        <div>
          <div className="font-bold text-emerald-700 text-xs">{formatBDT(m.generalBalance)}</div>
          <div className="text-[10px] text-slate-500">জমা: ৳{m.generalDeposit} | তোল: ৳{m.generalWithdraw}</div>
        </div>
      ),
    },
    {
      key: 'specialBalance',
      header: 'বিশেষ সঞ্চয়',
      render: (m) => (
        <span className="font-medium text-slate-800 text-xs">
          {formatBDT(m.specialBalance)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'অবস্থা',
      render: (m) => (
        <div className="flex items-center gap-1">
          <Badge variant={m.status === 'Active' ? 'success' : 'neutral'}>
            {m.status}
          </Badge>
          {m.generalLocked && (
            <span title="Locked for Loan Security" className="p-1 rounded bg-amber-100 text-amber-700">
              <Lock className="w-3 h-3" />
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      render: (m) => (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => handleOpenPassbook(m)}
            className="px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-xs flex items-center gap-1 transition"
            title="সঞ্চয় ও ঋণের পাশ বই দেখুন"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>পাশ বই</span>
          </button>

          <button
            onClick={() =>
              updateMember(m.accountNo, {
                generalLocked: !m.generalLocked,
              })
            }
            className={`p-1 rounded-md text-xs transition ${
              m.generalLocked
                ? 'bg-rose-50 hover:bg-rose-100 text-rose-600'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
            title={m.generalLocked ? 'হিসাব আনলক করুন' : 'ঋণ জামানতে লক করুন'}
          >
            {m.generalLocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Title & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {language === 'bn' ? 'সদস্য তালিকা ও ডিজিটাল পাসবই রেজিস্টার' : 'Member Directory & Passbook Ledger'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            মোট সদস্য: {members.length} জন • সক্রিয়: {members.filter((m) => m.status === 'Active').length} জন
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Somity Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={selectedSomity}
              onChange={(e) => setSelectedSomity(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-700 focus:outline-none cursor-pointer max-w-[180px] truncate"
            >
              <option value="ALL">সকল কেন্দ্র (All Centers)</option>
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <Button
            size="sm"
            onClick={() => navigateTo('/accounts/add_member')}
            className="gap-1.5 bg-emerald-700 hover:bg-emerald-800 shadow-xs"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'নতুন সদস্য ভর্তি' : 'Add New Member'}</span>
          </Button>
        </div>
      </div>

      {/* Members DataGrid */}
      <DataGrid
        title={`সদস্যদের পূর্ণাঙ্গ তালিকা (${filteredMembers.length} জন)`}
        data={filteredMembers}
        columns={columns}
        searchPlaceholder="হিসাব নং, সদস্যের নাম অথবা মোবাইল নম্বর দিয়ে খুঁজুন..."
      />
    </div>
  );
};

