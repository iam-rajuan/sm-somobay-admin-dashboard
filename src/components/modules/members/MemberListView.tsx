'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { Member } from '@/types';
import { SOMITY_LIST, CUSTOMER_TYPES, ORGANIZATION_PROFILE } from '@/data/constants';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import {
  UserPlus,
  BookOpen,
  Filter,
  Printer,
  ShieldCheck,
  Lock,
  Unlock,
  Edit3,
  CreditCard,
  Search,
  RotateCcw,
} from 'lucide-react';

export const MemberListView: React.FC = () => {
  const { language, members, updateMember, navigateTo, openModal, closeModal, showToast } = useErp();

  // Prototype 6-filter states
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [somityFilter, setSomityFilter] = useState<string>('ALL');
  const [accSearch, setAccSearch] = useState<string>('');
  const [nameSearch, setNameSearch] = useState<string>('');

  // Filtered members list
  const filteredMembers = members.filter((m) => {
    const matchStatus = statusFilter === 'ALL' || m.status === statusFilter;
    const matchType = typeFilter === 'ALL' || m.type === typeFilter;
    const matchSomity = somityFilter === 'ALL' || m.somity === somityFilter;
    const matchAcc = !accSearch || m.accountNo.toLowerCase().includes(accSearch.toLowerCase().trim());
    const matchName = !nameSearch || m.name.toLowerCase().includes(nameSearch.toLowerCase().trim());
    return matchStatus && matchType && matchSomity && matchAcc && matchName;
  });

  const handleResetFilters = () => {
    setStatusFilter('ALL');
    setTypeFilter('ALL');
    setSomityFilter('ALL');
    setAccSearch('');
    setNameSearch('');
  };

  // 1. Edit Member KYC Modal
  const handleEditMemberModal = (member: Member) => {
    let editName = member.name;
    let editMobile = member.mobile;
    let editFather = member.fatherName || '';
    let editSomity = member.somity;
    let editType = member.type;
    let editStatus = member.status;

    openModal(
      `সদস্য তথ্য হালনাগাদ (Edit KYC) — ${member.accountNo}`,
      <div className="space-y-4 text-xs">
        <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="font-semibold text-slate-800 dark:text-slate-100">
            হিসাব নম্বর: <span className="font-mono text-emerald-700 dark:text-emerald-400">{member.accountNo}</span>
          </div>
          <div className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
            ভর্তির তারিখ: {formatDate(member.joiningDate)} • জাতীয় পরিচয়পত্র: {member.nid || '—'}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              সদস্যের নাম <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              defaultValue={editName}
              id="editMemName"
              onChange={(e) => {
                editName = e.target.value;
              }}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              মোবাইল নম্বর <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              defaultValue={editMobile}
              id="editMemMobile"
              onChange={(e) => {
                editMobile = e.target.value;
              }}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">পিতা / স্বামীর নাম</label>
            <input
              type="text"
              defaultValue={editFather}
              id="editMemFather"
              onChange={(e) => {
                editFather = e.target.value;
              }}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">সমিতি / কেন্দ্র</label>
            <select
              defaultValue={editSomity}
              id="editMemSomity"
              onChange={(e) => {
                editSomity = e.target.value;
              }}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">সদস্যের ধরণ (Customer Type)</label>
            <select
              defaultValue={editType}
              id="editMemType"
              onChange={(e) => {
                editType = e.target.value as any;
              }}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {CUSTOMER_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">হিসাবের অবস্থা</label>
            <select
              defaultValue={editStatus}
              id="editMemStatus"
              onChange={(e) => {
                editStatus = e.target.value as any;
              }}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Active">সক্রিয় (Active)</option>
              <option value="Inactive">নিষ্ক্রিয় (Inactive)</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>
            বাতিল
          </Button>
          <Button
            size="sm"
            className="bg-emerald-700 hover:bg-emerald-800 text-white"
            onClick={() => {
              if (!editName.trim()) {
                alert('সদস্যের নাম আবশ্যক');
                return;
              }
              updateMember(member.accountNo, {
                name: editName.trim(),
                mobile: editMobile.trim(),
                fatherName: editFather.trim(),
                somity: editSomity,
                type: editType,
                status: editStatus,
              });
              closeModal();
              showToast(`সদস্য ${member.accountNo} এর তথ্য সফলভাবে সংরক্ষণ করা হয়েছে!`);
            }}
          >
            সংরক্ষণ করুন
          </Button>
        </div>
      </div>
    );
  };

  // 2. Member ID Card Modal
  const handleOpenIdCard = (member: Member) => {
    openModal(
      `সদস্য পরিচয়পত্র (Identity Card) — ${member.name}`,
      <div className="space-y-4 text-xs">
        {/* Printable Card Frame */}
        <div className="border-2 border-emerald-800 dark:border-emerald-700 rounded-2xl p-4 sm:p-5 w-full max-w-sm mx-auto bg-gradient-to-b from-emerald-50/50 via-white to-slate-50 dark:from-[#0f172a] dark:via-[#131c31] dark:to-[#0f172a] shadow-md space-y-3 text-center">
          {/* Header */}
          <div className="bg-emerald-900 text-white py-2.5 px-3 rounded-xl shadow-xs">
            <div className="text-[9px] uppercase tracking-wider text-emerald-300 font-bold">
              {ORGANIZATION_PROFILE.regGovt}
            </div>
            <div className="text-[10px] text-emerald-200">রেজিস্ট্রেশন নং: {ORGANIZATION_PROFILE.regNumber}</div>
            <h3 className="text-sm font-bold mt-0.5">{ORGANIZATION_PROFILE.nameBn}</h3>
            <div className="text-[9px] text-emerald-200 mt-0.5">{ORGANIZATION_PROFILE.headOffice}</div>
          </div>

          <div className="inline-block px-3 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 text-[10px] font-bold tracking-wide border border-emerald-200 dark:border-emerald-800/60">
            সদস্য পরিচয়পত্র • MEMBER ID CARD
          </div>

          {/* Photo Circle */}
          <div className="relative w-20 h-20 rounded-full bg-emerald-800 text-white mx-auto flex items-center justify-center font-bold text-xl shadow-inner border-4 border-white dark:border-slate-800">
            {member.name.slice(0, 2).toUpperCase()}
          </div>

          {/* Name & Details */}
          <div>
            <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{member.name}</h4>
            <div className="text-xs font-mono font-bold text-emerald-800 dark:text-emerald-400 mt-0.5">
              হিসাব নং: {member.accountNo}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900/80 rounded-xl p-3 border border-slate-200 dark:border-slate-800 text-left space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">পিতা/স্বামী:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{member.fatherName || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">কেন্দ্র/সমিতি:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{member.somity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">সদস্যের শ্রেণী:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{member.type} কিস্তি</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">মোবাইল নম্বর:</span>
              <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{member.mobile}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">ভর্তির তারিখ:</span>
              <span className="font-mono text-slate-800 dark:text-slate-200">{formatDate(member.joiningDate)}</span>
            </div>
          </div>

          {/* Signatures */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-4 text-[9px] text-slate-500 dark:text-slate-400 text-center">
            <div>
              <div className="h-6 border-b border-dashed border-slate-400 dark:border-slate-600 mb-1" />
              <span>সদস্যের স্বাক্ষর</span>
            </div>
            <div>
              <div className="h-6 border-b border-dashed border-slate-400 dark:border-slate-600 mb-1" />
              <span>ব্যবস্থাপক / অনুমোদিত সিল</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>
            বন্ধ করুন
          </Button>
          <Button
            size="sm"
            className="bg-emerald-800 hover:bg-emerald-900 gap-1.5 text-white"
            onClick={() => window.print()}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>আইডি কার্ড প্রিন্ট করুন</span>
          </Button>
        </div>
      </div>
    );
  };

  // 3. Passbook Statement Modal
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">সদস্যের নাম:</span>
            <span className="font-bold text-slate-900 dark:text-white text-xs">{member.name}</span>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">সঞ্চয়ী হিসাব নং:</span>
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 text-xs">{member.accountNo}</span>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">পিতা / স্বামীর নাম:</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">{member.fatherName || '—'}</span>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">কেন্দ্র ও সমিতি:</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">{member.somity}</span>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">মোবাইল নম্বর:</span>
            <span className="font-mono text-slate-800 dark:text-slate-200">{member.mobile}</span>
          </div>

          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">ভর্তির তারিখ:</span>
            <span className="font-mono text-slate-800 dark:text-slate-200">{formatDate(member.joiningDate)}</span>
          </div>
        </div>

        {/* Financial Ledgers Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-xl p-3 border border-emerald-100 dark:border-emerald-900/60 text-center">
            <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold uppercase">সাধারণ সঞ্চয় স্থিতি</span>
            <div className="text-sm font-bold text-emerald-800 dark:text-emerald-300 mt-0.5">{formatBDT(member.generalBalance)}</div>
            <span className="text-[9px] text-slate-500 dark:text-slate-400 block mt-0.5">মোট জমা: {formatBDT(member.generalDeposit)}</span>
          </div>

          <div className="bg-sky-50 dark:bg-sky-950/40 rounded-xl p-3 border border-sky-100 dark:border-sky-900/60 text-center">
            <span className="text-[10px] text-sky-700 dark:text-sky-400 font-semibold uppercase">বিশেষ সঞ্চয় স্থিতি</span>
            <div className="text-sm font-bold text-sky-800 dark:text-sky-300 mt-0.5">{formatBDT(member.specialBalance)}</div>
            <span className="text-[9px] text-slate-500 dark:text-slate-400 block mt-0.5">মোট জমা: {formatBDT(member.specialDeposit)}</span>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/40 rounded-xl p-3 border border-amber-100 dark:border-amber-900/60 text-center">
            <span className="text-[10px] text-amber-700 dark:text-amber-400 font-semibold uppercase">সঞ্চয় লক্ষ্যমাত্রা</span>
            <div className="text-sm font-bold text-amber-800 dark:text-amber-300 mt-0.5">{formatBDT(member.generalTarget)}</div>
            <span className="text-[9px] text-slate-500 dark:text-slate-400 block mt-0.5">{member.type} কিস্তি</span>
          </div>
        </div>

        {/* Nominee Box */}
        <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">মনোনীত ব্যক্তি (নমিনী): </span>
            <span className="font-bold text-slate-900 dark:text-white">{member.nomineeName || '—'}</span>
            <span className="text-slate-500 dark:text-slate-400 ml-1">({member.nomineeRelation || 'নমিনী'})</span>
          </div>
          <button
            onClick={() => window.print()}
            className="px-2.5 py-1 rounded bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white text-[11px] font-medium flex items-center gap-1 cursor-pointer transition"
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
          <div className="font-mono font-bold text-emerald-800 dark:text-emerald-400 text-xs">{m.accountNo}</div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">ID: {m.id}</div>
        </div>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      align: 'center',
      render: (m) => (
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={() => handleEditMemberModal(m)}
            className="p-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900 text-sky-800 dark:text-sky-300 font-semibold border border-sky-200 dark:border-sky-800/60 transition cursor-pointer"
            title="সদস্য তথ্য সংশোধন (Edit KYC)"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => handleOpenPassbook(m)}
            className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800/60 transition cursor-pointer"
            title="সঞ্চয় ও ঋণের পাশ বই দেখুন"
          >
            <BookOpen className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => handleOpenIdCard(m)}
            className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900 text-amber-800 dark:text-amber-300 font-semibold border border-amber-200 dark:border-amber-800/60 transition cursor-pointer"
            title="সদস্য আইডি কার্ড প্রিন্ট"
          >
            <CreditCard className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              const newLocked = !m.generalLocked;
              updateMember(m.accountNo, { generalLocked: newLocked });
              showToast(
                `হিসাব ${m.accountNo} উত্তোলন ${newLocked ? 'লক (Off)' : 'আনলক (On)'} করা হয়েছে`
              );
            }}
            className={`p-1.5 rounded-lg transition cursor-pointer border ${
              m.generalLocked
                ? 'bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900/60'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
            title={m.generalLocked ? 'উত্তোলন আনলক করুন' : 'ঋণ জামানতে লক করুন'}
          >
            {m.generalLocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
          </button>
        </div>
      ),
    },
    {
      key: 'name',
      header: 'সদস্যের নাম',
      render: (m) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{m.name}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {m.fatherName ? `পিতা/স্বামী: ${m.fatherName}` : m.profession}
          </div>
        </div>
      ),
    },
    {
      key: 'mobile',
      header: 'মোবাইল নম্বর',
      render: (m) => <span className="font-mono text-slate-700 dark:text-slate-300 text-xs">{m.mobile}</span>,
    },
    {
      key: 'somity',
      header: 'সমিতি / কেন্দ্র',
      render: (m) => (
        <div>
          <div className="font-medium text-slate-800 dark:text-slate-200 text-xs">{m.somity}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">{m.type} কিস্তি</div>
        </div>
      ),
    },
    {
      key: 'joiningDate',
      header: 'ভর্তির তারিখ',
      align: 'center',
      render: (m) => <span className="text-slate-600 dark:text-slate-400 font-mono text-xs">{formatDate(m.joiningDate)}</span>,
    },
    {
      key: 'generalBalance',
      header: 'সাধারণ সঞ্চয়',
      align: 'right',
      render: (m) => (
        <div className="text-right">
          <div className="font-bold font-mono text-emerald-700 dark:text-emerald-400 text-xs">{formatBDT(m.generalBalance)}</div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">লক্ষ্য: ৳{m.generalTarget}</div>
        </div>
      ),
    },
    {
      key: 'specialBalance',
      header: 'বিশেষ সঞ্চয়',
      align: 'right',
      render: (m) => <span className="font-semibold font-mono text-slate-800 dark:text-slate-200 text-xs">{formatBDT(m.specialBalance)}</span>,
    },
    {
      key: 'status',
      header: 'অবস্থা',
      align: 'center',
      render: (m) => (
        <div className="flex items-center justify-center gap-1">
          <Badge variant={m.status === 'Active' ? 'success' : 'neutral'}>{m.status}</Badge>
          {m.generalLocked && (
            <span title="Locked for Loan Security" className="p-1 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60">
              <Lock className="w-3 h-3" />
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'photo' as any,
      header: 'ছবি',
      align: 'center',
      render: (m) => (
        <span className="inline-flex w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 items-center justify-center font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
          {m.name.slice(0, 2).toUpperCase()}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Title & Add Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {language === 'bn' ? 'সদস্য তালিকা ও ডিজিটাল পাসবই রেজিস্টার' : 'Member Directory & Passbook Ledger'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            মোট সদস্য: {members.length} জন • সক্রিয়: {members.filter((m) => m.status === 'Active').length} জন
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => navigateTo('/accounts/add_member')}
          className="gap-1.5 bg-emerald-700 hover:bg-emerald-800 shadow-xs text-white"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>{language === 'bn' ? 'নতুন সদস্য ভর্তি' : 'Add New Member'}</span>
        </Button>
      </div>

      {/* Prototype 6-Filter Bar */}
      <div className="bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-3">
        <div className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 uppercase tracking-wide">
          <Filter className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>ফিল্টার ও দ্রুত অনুসন্ধান (Member Search & Filters)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 items-end text-xs">
          {/* 1. Status Filter */}
          <div>
            <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="ALL">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* 2. Customer Type */}
          <div>
            <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Customer Type</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="ALL">All Types</option>
              {CUSTOMER_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Somity / Group */}
          <div>
            <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Somity/Group</label>
            <select
              value={somityFilter}
              onChange={(e) => setSomityFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 truncate focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="ALL">All Somity/Group</option>
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Account No */}
          <div>
            <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Account No.</label>
            <input
              type="text"
              placeholder="e.g. 1001"
              value={accSearch}
              onChange={(e) => setAccSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* 5. Customer Name */}
          <div>
            <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">Customer Name</label>
            <input
              type="text"
              placeholder="সদস্যের নাম..."
              value={nameSearch}
              onChange={(e) => setNameSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* 6. Action buttons */}
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={handleResetFilters}
              className="flex-1 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold flex items-center justify-center gap-1 cursor-pointer transition"
              title="ফিল্টার রিসেট করুন"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>রিসেট</span>
            </button>
            <button
              type="button"
              className="flex-1 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold flex items-center justify-center gap-1 shadow-xs cursor-pointer transition"
            >
              <Search className="w-3.5 h-3.5" />
              <span>সার্চ</span>
            </button>
          </div>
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
