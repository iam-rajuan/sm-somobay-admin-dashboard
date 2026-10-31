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
  X,
} from 'lucide-react';

export const MemberListView: React.FC = () => {
  const { language, members, updateMember, navigateTo, openModal, closeModal, showToast, t, formatMoney, formatNum, formatDt } = useErp();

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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              সদস্যের নাম <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              defaultValue={editName}
              id="editMemName"
              onChange={(e) => {
                editName = e.target.value;
              }}
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-2xs"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              মোবাইল নম্বর <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              defaultValue={editMobile}
              id="editMemMobile"
              onChange={(e) => {
                editMobile = e.target.value;
              }}
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-2xs"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">পিতা / স্বামীর নাম</label>
            <input
              type="text"
              defaultValue={editFather}
              id="editMemFather"
              onChange={(e) => {
                editFather = e.target.value;
              }}
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-2xs font-medium"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">সমিতি / কেন্দ্র</label>
            <select
              defaultValue={editSomity}
              id="editMemSomity"
              onChange={(e) => {
                editSomity = e.target.value;
              }}
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-2xs font-semibold"
            >
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">সদস্যের ধরণ (কিস্তি)</label>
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
            <h3 className="text-sm font-semibold text-emerald-900 dark:text-emerald-400">{ORGANIZATION_PROFILE.nameBn}</h3>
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
      header: t('members.col_account_no'),
      render: (m) => (
        <span className="font-mono font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-[13px]">
          {m.accountNo}
        </span>
      ),
    },
    {
      key: 'actions' as any,
      header: t('common.actions'),
      align: 'center',
      render: (m) => (
        <div className="flex items-center justify-center gap-1.5">
          <button
            onClick={() => handleEditMemberModal(m)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-800 transition cursor-pointer"
            title={t('members.action_kyc')}
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => handlePrintIdCard(m)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-800 transition cursor-pointer"
            title={t('members.action_id_card')}
          >
            <CreditCard className="w-4 h-4" />
          </button>
        </div>
      ),
    },
    {
      key: 'name',
      header: t('members.col_member_details'),
      render: (m) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-[13.5px]">{m.name}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {m.fatherName ? `${t('members.father_husband_label')} ${m.fatherName}` : m.profession}
          </div>
        </div>
      ),
    },
    {
      key: 'mobile',
      header: t('common.phone'),
      render: (m) => <span className="font-mono text-slate-700 dark:text-slate-300 text-xs sm:text-[13px]">{m.mobile}</span>,
    },
    {
      key: 'somity',
      header: t('members.col_somity'),
      render: (m) => (
        <div>
          <div className="font-medium text-slate-800 dark:text-slate-200 text-xs sm:text-[13px]">{m.somity}</div>
          <div className="text-[11px] text-slate-400">{m.type}</div>
        </div>
      ),
    },
    {
      key: 'joiningDate',
      header: t('members.admission_date_label'),
      align: 'center',
      render: (m) => <span className="text-slate-500 font-mono text-xs sm:text-[13px]">{formatDt(m.joiningDate)}</span>,
    },
    {
      key: 'generalBalance',
      header: t('members.col_general_savings'),
      align: 'right',
      render: (m) => (
        <div className="text-right">
          <div className="font-bold font-financial text-emerald-800 dark:text-emerald-400 text-xs sm:text-sm">{formatMoney(m.generalBalance)}</div>
          <div className="text-[11px] text-slate-400 font-financial">{t('gatekeeper.target_prefix')} {formatMoney(m.generalTarget)}</div>
        </div>
      ),
    },
    {
      key: 'specialBalance',
      header: t('members.col_special_savings'),
      align: 'right',
      render: (m) => <span className="font-semibold font-financial text-slate-800 dark:text-slate-200 text-xs sm:text-sm">{formatMoney(m.specialBalance)}</span>,
    },
    {
      key: 'status',
      header: t('members.col_status'),
      align: 'center',
      render: (m) => (
        <div className="flex items-center justify-center gap-1">
          <Badge variant={m.status === 'Active' ? 'success' : 'neutral'}>
            {m.status === 'Active'
              ? (language === 'bn' ? 'সক্রিয়' : 'Active')
              : (language === 'bn' ? 'স্থগিত' : 'Inactive')}
          </Badge>
          {m.generalLocked && (
            <span title="Locked for Loan Security" className="p-0.5 rounded text-amber-700 dark:text-amber-400">
              <Lock className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Integrated Banking Ledger Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-2xs space-y-3.5">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Quick Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder={t('members.search_placeholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 text-[13.5px] text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600 shadow-2xs"
            />
          </div>

          {/* Filters & Actions */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Somity Dropdown */}
            <select
              value={somityFilter}
              onChange={(e) => setSomityFilter(e.target.value)}
              className="h-10 text-xs sm:text-[13px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 font-semibold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer max-w-[170px] truncate shadow-2xs"
            >
              <option value="ALL">{t('common.all_centers')}</option>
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
              className="h-10 text-xs sm:text-[13px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 font-semibold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer shadow-2xs"
            >
              <option value="ALL">{t('common.all_types')}</option>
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
              className="h-10 text-xs sm:text-[13px] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1 font-semibold text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer shadow-2xs"
            >
              <option value="ALL">{t('common.all_statuses')}</option>
              <option value="Active">{language === 'bn' ? 'সক্রিয় (Active)' : 'Active'}</option>
              <option value="Inactive">{language === 'bn' ? 'স্থগিত (Inactive)' : 'Inactive'}</option>
            </select>

            {/* Reset Button */}
            {(somityFilter !== 'ALL' || typeFilter !== 'ALL' || statusFilter !== 'ALL' || searchTerm) && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                title={t('common.reset')}
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Export CSV Action */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                const headers = language === 'bn' 
                  ? ['হিসাব নম্বর', 'সদস্যের নাম', 'মোবাইল', 'সমিতি', 'কিস্তির ধরণ', 'ভর্তির তারিখ', 'সাধারণ সঞ্চয়', 'বিশেষ সঞ্চয়', 'অবস্থা']
                  : ['Account No', 'Member Name', 'Mobile', 'Somity', 'Installment Type', 'Joining Date', 'General Savings', 'Special Savings', 'Status'];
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
              className="gap-1.5 text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] h-10 px-4 font-semibold"
              title={language === 'bn' ? 'সিএসভি ডাউনলোড করুন' : 'Export CSV'}
            >
              <Download className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>{t('common.export_csv')}</span>
            </Button>

            <Button
              size="sm"
              onClick={() => navigateTo('/accounts/add_member')}
              className="gap-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold h-10 px-4.5 text-xs sm:text-[13px] shadow-xs"
            >
              <UserPlus className="w-4 h-4" />
              <span>+ {t('members.btn_add_member')}</span>
            </Button>
          </div>
        </div>

        {/* Aggregate Metrics Bar */}
        <div className="flex items-center justify-between text-xs sm:text-[13px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span>
            {t('members.total_members_badge')}{' '}
            <strong className="text-slate-800 dark:text-slate-200 font-bold">
              {formatNum(filteredMembers.length)} {language === 'bn' ? 'জন' : 'Members'}
            </strong>
          </span>
          <div className="flex items-center gap-4">
            <span>
              {language === 'bn' ? 'সক্রিয়:' : 'Active:'}{' '}
              <strong className="text-emerald-800 dark:text-emerald-400 font-bold">
                {formatNum(filteredMembers.filter((m) => m.status === 'Active').length)} {language === 'bn' ? 'জন' : 'Members'}
              </strong>
            </span>
            <span>
              {language === 'bn' ? 'স্থগিত:' : 'Inactive:'}{' '}
              <strong className="text-rose-600 dark:text-rose-400 font-bold">
                {formatNum(filteredMembers.filter((m) => m.status === 'Inactive').length)} {language === 'bn' ? 'জন' : 'Members'}
              </strong>
            </span>
          </div>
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
