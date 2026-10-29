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
  Download,
} from 'lucide-react';

export const MemberListView: React.FC = () => {
  const { language, members, updateMember, navigateTo, openModal, closeModal, showToast } = useErp();

  // Filter states
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [somityFilter, setSomityFilter] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Filtered members list
  const filteredMembers = members.filter((m) => {
    const matchStatus = statusFilter === 'ALL' || m.status === statusFilter;
    const matchType = typeFilter === 'ALL' || m.type === typeFilter;
    const matchSomity = somityFilter === 'ALL' || m.somity === somityFilter;
    const q = searchTerm.toLowerCase().trim();
    const matchSearch =
      !q ||
      m.accountNo.toLowerCase().includes(q) ||
      m.name.toLowerCase().includes(q) ||
      m.mobile.includes(q);
    return matchStatus && matchType && matchSomity && matchSearch;
  });

  const handleResetFilters = () => {
    setStatusFilter('ALL');
    setTypeFilter('ALL');
    setSomityFilter('ALL');
    setSearchTerm('');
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
        <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="font-semibold text-slate-800 dark:text-slate-100">
            হিসাব নম্বর: <span className="font-mono text-emerald-800 dark:text-emerald-400 font-bold">{member.accountNo}</span>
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
              className="w-full rounded border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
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
              className="w-full rounded border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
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
              className="w-full rounded border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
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
              className="w-full rounded border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
            >
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">সদস্যের ধরণ (কিস্তি)</label>
            <select
              defaultValue={editType}
              id="editMemType"
              onChange={(e) => {
                editType = e.target.value as Member['type'];
              }}
              className="w-full rounded border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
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
                editStatus = e.target.value as 'Active' | 'Inactive';
              }}
              className="w-full rounded border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
            >
              <option value="Active">Active (সক্রিয়)</option>
              <option value="Inactive">Inactive (স্থগিত)</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>
            বাতিল
          </Button>
          <Button
            size="sm"
            className="bg-emerald-800 hover:bg-emerald-900 text-white"
            onClick={() => {
              updateMember(member.accountNo, {
                name: editName,
                mobile: editMobile,
                fatherName: editFather,
                somity: editSomity,
                type: editType as Member['type'],
                status: editStatus as 'Active' | 'Inactive',
              });
              showToast(`সদস্য ${member.accountNo} এর কেওয়াইসি তথ্য সফলভাবে আপডেট হয়েছে`, 'success');
              closeModal();
            }}
          >
            সংরক্ষণ করুন
          </Button>
        </div>
      </div>
    );
  };

  // 2. Member ID Card Modal
  const handlePrintIdCard = (member: Member) => {
    openModal(
      `সদস্য পরিচয়পত্র (ID Card) — ${member.accountNo}`,
      <div className="space-y-4 text-xs font-sans">
        <div className="w-full max-w-sm mx-auto bg-white dark:bg-slate-900 border-2 border-emerald-800 dark:border-emerald-700 rounded-lg p-4 shadow-sm text-center space-y-3">
          <div className="border-b border-emerald-800/40 pb-2">
            <h3 className="text-sm font-black text-emerald-900 dark:text-emerald-400">{ORGANIZATION_PROFILE.nameBn}</h3>
            <p className="text-[9px] text-slate-500 font-mono">রেজিস্ট্রেশন নম্বর: {ORGANIZATION_PROFILE.regNumber}</p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-emerald-700 flex items-center justify-center font-bold text-lg text-emerald-800 dark:text-emerald-300">
              {member.name.slice(0, 1)}
            </div>
            <div className="text-left">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">{member.name}</h4>
              <p className="text-emerald-700 dark:text-emerald-400 font-mono font-bold text-xs">{member.accountNo}</p>
              <Badge variant="success">{member.type} সদস্য</Badge>
            </div>
          </div>

          <div className="text-left bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded text-[11px] space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-500">পিতা/স্বামী:</span>
              <span className="font-semibold">{member.fatherName || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">কেন্দ্র:</span>
              <span className="font-semibold">{member.somity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">মোবাইল:</span>
              <span className="font-mono font-semibold">{member.mobile}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>
            বন্ধ করুন
          </Button>
          <Button
            size="sm"
            className="bg-emerald-800 hover:bg-emerald-900 text-white gap-1.5"
            onClick={() => window.print()}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট করুন</span>
          </Button>
        </div>
      </div>
    );
  };

  // Columns definition
  const columns: Column<Member>[] = [
    {
      key: 'accountNo',
      header: 'হিসাব নম্বর',
      render: (m) => (
        <span className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs">
          {m.accountNo}
        </span>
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
            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-800 transition"
            title="তথ্য এডিট করুন"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handlePrintIdCard(m)}
            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-800 transition"
            title="আইডি কার্ড"
          >
            <CreditCard className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
    {
      key: 'name',
      header: 'সদস্যের নাম',
      render: (m) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-slate-100 text-xs">{m.name}</div>
          <div className="text-[10px] text-slate-400">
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
          <div className="text-[10px] text-slate-400">{m.type} কিস্তি</div>
        </div>
      ),
    },
    {
      key: 'joiningDate',
      header: 'ভর্তির তারিখ',
      align: 'center',
      render: (m) => <span className="text-slate-500 font-mono text-xs">{formatDate(m.joiningDate)}</span>,
    },
    {
      key: 'generalBalance',
      header: 'সাধারণ সঞ্চয়',
      align: 'right',
      render: (m) => (
        <div className="text-right">
          <div className="font-bold font-mono text-emerald-800 dark:text-emerald-400 text-xs">{formatBDT(m.generalBalance)}</div>
          <div className="text-[10px] text-slate-400 font-mono">টার্গেট: ৳{m.generalTarget}</div>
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
            <span title="Locked for Loan Security" className="p-0.5 rounded text-amber-700 dark:text-amber-400">
              <Lock className="w-3 h-3" />
            </span>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      {/* Integrated Banking Ledger Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 sm:p-3 shadow-2xs space-y-2">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
          {/* Quick Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
            <input
              type="text"
              placeholder="হিসাব নং, নাম বা মোবাইল দিয়ে খুঁজুন..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded pl-8 pr-3 py-1 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          {/* Filters & Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Somity Dropdown */}
            <select
              value={somityFilter}
              onChange={(e) => setSomityFilter(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 font-medium text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer max-w-[150px] truncate"
            >
              <option value="ALL">সকল কেন্দ্র (All)</option>
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            {/* Type Dropdown */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 font-medium text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="ALL">সকল কিস্তি</option>
              {CUSTOMER_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            {/* Status Dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 font-medium text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="ALL">সকল অবস্থা</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            {/* Reset Button */}
            {(somityFilter !== 'ALL' || typeFilter !== 'ALL' || statusFilter !== 'ALL' || searchTerm) && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                title="ফিল্টার রিসেট"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Export CSV Action */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                const headers = ['হিসাব নম্বর', 'সদস্যের নাম', 'মোবাইল', 'সমিতি', 'কিস্তির ধরণ', 'ভর্তির তারিখ', 'সাধারণ সঞ্চয়', 'বিশেষ সঞ্চয়', 'অবস্থা'];
                const rows = filteredMembers.map(m => [
                  `"${m.accountNo}"`,
                  `"${m.name}"`,
                  `"${m.mobile}"`,
                  `"${m.somity}"`,
                  `"${m.type}"`,
                  `"${m.joiningDate}"`,
                  `"${m.generalBalance}"`,
                  `"${m.specialBalance}"`,
                  `"${m.status}"`
                ].join(','));
                const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows].join('\n');
                const link = document.createElement('a');
                link.setAttribute('href', encodeURI(csvContent));
                link.setAttribute('download', `members_${new Date().toISOString().split('T')[0]}.csv`);
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="gap-1 text-slate-700 dark:text-slate-300 text-xs h-7.5 px-2.5"
              title="Download CSV"
            >
              <Download className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>Export</span>
            </Button>

            {/* Add Member Primary Action */}
            <Button
              size="sm"
              onClick={() => navigateTo('/accounts/add_member')}
              className="gap-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-3 py-1 text-xs shadow-xs"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ নতুন সদস্য</span>
            </Button>
          </div>
        </div>

        {/* Status Strip */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800">
          <span>মোট সদস্য: <strong className="text-slate-800 dark:text-slate-200">{filteredMembers.length} জন</strong> (ফিল্টারকৃত)</span>
          <span className="font-mono">সক্রিয়: {filteredMembers.filter(m => m.status === 'Active').length} জন</span>
        </div>
      </div>

      {/* Members DataGrid */}
      <DataGrid
        data={filteredMembers}
        columns={columns}
        hideHeader={true}
      />
    </div>
  );
};
