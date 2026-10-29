'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST, CUSTOMER_TYPES, ORGANIZATION_PROFILE } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import {
  UserPlus,
  ShieldCheck,
  ArrowLeft,
  Save,
  Camera,
  FileCheck,
  FileText,
} from 'lucide-react';

export const AddMemberForm: React.FC = () => {
  const { language, addMember, navigateTo, navigateBack, members } = useErp();

  const nextId = members.length > 0 ? Math.max(...members.map((m) => Number(m.id) || 0)) + 1 : 101;
  const autoAccountNo = `SM-2840-${String(nextId).padStart(3, '0')}`;

  const [formData, setFormData] = useState({
    // 1. Membership Information
    somity: SOMITY_LIST[0],
    type: 'Weekly' as const,
    joiningDate: new Date().toISOString().split('T')[0],
    accountNo: autoAccountNo,
    admFee: 50,
    formFee: 20,
    passbookFee: 30,
    generalTarget: 200,
    specialTarget: 0,
    memberPassword: '',

    // 2. Share Account
    openShare: 'No',
    shareBalance: 0,
    shareNominee: '',

    // 3. Basic Information
    name: '',
    mobile: '',
    fatherName: '',
    motherName: '',
    spouseName: '',
    nid: '',
    profession: 'ব্যবসা',
    gender: 'Male' as const,
    religion: 'Islam',

    // 4. Current Address
    currVillage: 'এলেঙ্গা',
    currPost: 'এলেঙ্গা',
    currThana: 'কালিহাতী',
    currDistrict: 'টাঙ্গাইল',

    // 5. Permanent Address
    sameAddress: true,
    permVillage: 'এলেঙ্গা',
    permPost: 'এলেঙ্গা',
    permThana: 'কালিহাতী',
    permDistrict: 'টাঙ্গাইল',

    // 6. KYC Files
    profilePic: null as File | null,
    signaturePic: null as File | null,
    nidPic: null as File | null,

    // 7. Nominee Information
    nomineeName: '',
    nomineeRelation: 'স্ত্রী (Spouse)',
    nomineeMobile: '',
    nomineePercent: 100,

    // Introducer
    introducerAccountNo: members[0]?.accountNo || '',
    introducerName: members[0]?.name || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.mobile.trim()) {
      alert('সদস্যের নাম এবং মোবাইল নম্বর আবশ্যক!');
      return;
    }

    addMember({
      name: formData.name,
      mobile: formData.mobile,
      fatherName: formData.fatherName,
      motherName: formData.motherName,
      nid: formData.nid,
      profession: formData.profession,
      gender: formData.gender,
      somity: formData.somity,
      type: formData.type,
      joiningDate: formData.joiningDate,
      accountNo: formData.accountNo,
      admFee: formData.admFee,
      formFee: formData.formFee,
      passbookFee: formData.passbookFee,
      generalTarget: formData.generalTarget,
      specialTarget: formData.specialTarget,
      village: formData.currVillage,
      postOffice: formData.currPost,
      upazila: formData.currThana,
      district: formData.currDistrict,
      nomineeName: formData.nomineeName,
      nomineeRelation: formData.nomineeRelation,
      introducerAccountNo: formData.introducerAccountNo,
      introducerName: formData.introducerName,
    });

    navigateTo('/accounts/members');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {language === 'bn' ? 'সদস্য ভর্তি ফরম (Add New Member)' : 'Add New Member Admission Form'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            সঞ্চয় ও ঋণের পাশ বই বিধি মোতাবেক ৭-সেকশনের ১০০% পরিপূর্ণ সদস্য নিবন্ধন।
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={navigateBack}
          className="gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'bn' ? 'পূর্ববর্তী পৃষ্ঠায় ফিরুন' : 'Back to Previous'}</span>
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 text-xs">
        {/* Section 1: Membership Information */}
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs flex items-center justify-center font-bold">
              ১
            </span>
            <span>1. Membership Information (সদস্যপদ তথ্য)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Somity/Group <span className="text-rose-600">*</span>
              </label>
              <select
                value={formData.somity}
                onChange={(e) => setFormData({ ...formData, somity: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-2 text-xs"
                required
              >
                {SOMITY_LIST.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Customer Type <span className="text-rose-600">*</span>
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-2 text-xs"
                required
              >
                {CUSTOMER_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Joining Date <span className="text-rose-600">*</span>
              </label>
              <input
                type="date"
                value={formData.joiningDate}
                onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Account No. <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={formData.accountNo}
                onChange={(e) => setFormData({ ...formData, accountNo: e.target.value })}
                className="w-full rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/40 px-2.5 py-1.5 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Admission Fee (৳)</label>
              <input
                type="number"
                value={formData.admFee}
                onChange={(e) => setFormData({ ...formData, admFee: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Admission Form Fee (৳)</label>
              <input
                type="number"
                value={formData.formFee}
                onChange={(e) => setFormData({ ...formData, formFee: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Pass Book Fee (৳)</label>
              <input
                type="number"
                value={formData.passbookFee}
                onChange={(e) => setFormData({ ...formData, passbookFee: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">General Savings Target (৳)</label>
              <input
                type="number"
                value={formData.generalTarget}
                onChange={(e) => setFormData({ ...formData, generalTarget: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Special Savings Target (৳)</label>
              <input
                type="number"
                value={formData.specialTarget}
                onChange={(e) => setFormData({ ...formData, specialTarget: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Portal Password</label>
              <input
                type="password"
                value={formData.memberPassword}
                onChange={(e) => setFormData({ ...formData, memberPassword: e.target.value })}
                placeholder="123456"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Share Account List */}
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs flex items-center justify-center font-bold">
              ২
            </span>
            <span>2. Share Account Information (শেয়ার হিসাব)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Add New Share Account</label>
              <select
                value={formData.openShare}
                onChange={(e) => setFormData({ ...formData, openShare: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-2 text-xs"
              >
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Previous Share Balance (৳)</label>
              <input
                type="number"
                value={formData.shareBalance}
                onChange={(e) => setFormData({ ...formData, shareBalance: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono disabled:opacity-50"
                disabled={formData.openShare !== 'Yes'}
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Share Nominee Name</label>
              <input
                type="text"
                placeholder="Nominee for Share"
                value={formData.shareNominee}
                onChange={(e) => setFormData({ ...formData, shareNominee: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs disabled:opacity-50"
                disabled={formData.openShare !== 'Yes'}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Basic Information */}
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs flex items-center justify-center font-bold">
              ৩
            </span>
            <span>3. Basic Information (সদস্যের মৌলিক পরিচিতি)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Customer Name <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white font-bold"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Mobile Number <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                placeholder="017XXXXXXXX"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono font-semibold"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Father Name</label>
              <input
                type="text"
                placeholder="Father Name"
                value={formData.fatherName}
                onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Mother Name</label>
              <input
                type="text"
                placeholder="Mother Name"
                value={formData.motherName}
                onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Spouse Name</label>
              <input
                type="text"
                placeholder="Spouse Name"
                value={formData.spouseName}
                onChange={(e) => setFormData({ ...formData, spouseName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">NID Number</label>
              <input
                type="text"
                placeholder="10/13/17 digit NID"
                value={formData.nid}
                onChange={(e) => setFormData({ ...formData, nid: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Profession</label>
              <input
                type="text"
                value={formData.profession}
                onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Gender &amp; Religion</label>
              <div className="grid grid-cols-2 gap-1.5">
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2 py-1.5 text-xs"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <select
                  value={formData.religion}
                  onChange={(e) => setFormData({ ...formData, religion: e.target.value })}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2 py-1.5 text-xs"
                >
                  <option value="Islam">Islam</option>
                  <option value="Hinduism">Hinduism</option>
                  <option value="Buddhism">Buddhism</option>
                  <option value="Christianity">Christianity</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4 & 5: Current & Permanent Address */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              4. Current Address (বর্তমান ঠিকানা)
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Village</label>
                <input
                  type="text"
                  value={formData.currVillage}
                  onChange={(e) => setFormData({ ...formData, currVillage: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Post Office</label>
                <input
                  type="text"
                  value={formData.currPost}
                  onChange={(e) => setFormData({ ...formData, currPost: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Thana / Upazila</label>
                <input
                  type="text"
                  value={formData.currThana}
                  onChange={(e) => setFormData({ ...formData, currThana: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">District</label>
                <input
                  type="text"
                  value={formData.currDistrict}
                  onChange={(e) => setFormData({ ...formData, currDistrict: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                5. Permanent Address (স্থায়ী ঠিকানা)
              </h3>
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.sameAddress}
                  onChange={(e) => {
                    const chk = e.target.checked;
                    setFormData({
                      ...formData,
                      sameAddress: chk,
                      permVillage: chk ? formData.currVillage : '',
                      permPost: chk ? formData.currPost : '',
                      permThana: chk ? formData.currThana : '',
                      permDistrict: chk ? formData.currDistrict : '',
                    });
                  }}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>Same as current address</span>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Village</label>
                <input
                  type="text"
                  value={formData.sameAddress ? formData.currVillage : formData.permVillage}
                  onChange={(e) => setFormData({ ...formData, permVillage: e.target.value })}
                  disabled={formData.sameAddress}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs disabled:opacity-60"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Post Office</label>
                <input
                  type="text"
                  value={formData.sameAddress ? formData.currPost : formData.permPost}
                  onChange={(e) => setFormData({ ...formData, permPost: e.target.value })}
                  disabled={formData.sameAddress}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs disabled:opacity-60"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Thana / Upazila</label>
                <input
                  type="text"
                  value={formData.sameAddress ? formData.currThana : formData.permThana}
                  onChange={(e) => setFormData({ ...formData, permThana: e.target.value })}
                  disabled={formData.sameAddress}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs disabled:opacity-60"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">District</label>
                <input
                  type="text"
                  value={formData.sameAddress ? formData.currDistrict : formData.permDistrict}
                  onChange={(e) => setFormData({ ...formData, permDistrict: e.target.value })}
                  disabled={formData.sameAddress}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs disabled:opacity-60"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 6 & 7: KYC Uploads & Nominee Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              6. File Uploads (KYC ডকুমেন্টস)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-center">
                <Camera className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-[10px] mb-1">Profile Photo (Max 100KB)</label>
                <input type="file" accept=".jpg,.jpeg,.png" className="w-full text-[9px] text-slate-500 dark:text-slate-400" />
              </div>
              <div className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-center">
                <FileCheck className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-[10px] mb-1">Signature Card (Max 100KB)</label>
                <input type="file" accept=".jpg,.jpeg,.png" className="w-full text-[9px] text-slate-500 dark:text-slate-400" />
              </div>
              <div className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-center">
                <FileText className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-[10px] mb-1">NID Copy (Max 150KB)</label>
                <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="w-full text-[9px] text-slate-500 dark:text-slate-400" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              7. Nominee Information (মনোনীত ব্যক্তি)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Nominee Name</label>
                <input
                  type="text"
                  placeholder="Nominee Name"
                  value={formData.nomineeName}
                  onChange={(e) => setFormData({ ...formData, nomineeName: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Relation</label>
                <input
                  type="text"
                  placeholder="e.g. Spouse / Son"
                  value={formData.nomineeRelation}
                  onChange={(e) => setFormData({ ...formData, nomineeRelation: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Nominee Mobile</label>
                <input
                  type="text"
                  placeholder="Nominee Mobile"
                  value={formData.nomineeMobile}
                  onChange={(e) => setFormData({ ...formData, nomineeMobile: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5 text-xs font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigateTo('/accounts/members')}
          >
            বাতিল করুন
          </Button>

          <Button
            type="submit"
            size="lg"
            className="bg-emerald-700 hover:bg-emerald-800 text-white gap-2 shadow-md px-8 text-sm font-bold"
          >
            <Save className="w-4 h-4" />
            <span>✓ Submit Member Admission</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
