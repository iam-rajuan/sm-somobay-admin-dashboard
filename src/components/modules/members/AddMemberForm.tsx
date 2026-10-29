'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST, CUSTOMER_TYPES, ORGANIZATION_PROFILE } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import { normalizeNumericInput } from '@/lib/localization';
import {
  UserPlus,
  ShieldCheck,
  Save,
  Camera,
  FileCheck,
  FileText,
  ArrowLeft,
} from 'lucide-react';

export const AddMemberForm: React.FC = () => {
  const { language, addMember, navigateTo, members, showToast, t, formatNum } = useErp();

  const nextId = members.length > 0 ? Math.max(...members.map((m) => Number(m.id) || 0)) + 1 : 101;
  const autoAccountNo = `SM-2840-${String(nextId).padStart(3, '0')}`;

  const [formData, setFormData] = useState({
    // 1. Membership Information
    somity: SOMITY_LIST[0],
    type: 'Weekly' as const,
    joiningDate: new Date().toISOString().split('T')[0],
    accountNo: autoAccountNo,
    admFee: '50',
    formFee: '20',
    passbookFee: '30',
    generalTarget: '200',
    specialTarget: '0',
    memberPassword: '',

    // 2. Share Account
    openShare: 'No',
    shareBalance: '0',
    shareNominee: '',

    // 3. Basic Information
    name: '',
    mobile: '',
    fatherName: '',
    motherName: '',
    spouseName: '',
    nid: '',
    profession: language === 'bn' ? 'ব্যবসা' : 'Business',
    gender: 'Male' as const,
    religion: 'Islam',

    // 4. Current Address
    currVillage: language === 'bn' ? 'এলেঙ্গা' : 'Elenga',
    currPost: language === 'bn' ? 'এলেঙ্গা' : 'Elenga',
    currThana: language === 'bn' ? 'কালিহাতী' : 'Kalihati',
    currDistrict: language === 'bn' ? 'টাঙ্গাইল' : 'Tangail',

    // 5. Permanent Address
    sameAddress: true,
    permVillage: language === 'bn' ? 'এলেঙ্গা' : 'Elenga',
    permPost: language === 'bn' ? 'এলেঙ্গা' : 'Elenga',
    permThana: language === 'bn' ? 'কালিহাতী' : 'Kalihati',
    permDistrict: language === 'bn' ? 'টাঙ্গাইল' : 'Tangail',

    // 6. KYC Files
    profilePic: null as File | null,
    signaturePic: null as File | null,
    nidPic: null as File | null,

    // 7. Nominee Information
    nomineeName: '',
    nomineeRelation: language === 'bn' ? 'স্ত্রী' : 'Spouse',
    nomineeMobile: '',
    nomineePercent: 100,

    // Introducer
    introducerAccountNo: members[0]?.accountNo || '',
    introducerName: members[0]?.name || '',
  });

  const handleNumericFieldChange = (field: string, rawVal: string) => {
    const normalized = normalizeNumericInput(rawVal);
    setFormData((prev) => ({
      ...prev,
      [field]: normalized,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.mobile.trim()) {
      showToast(
        language === 'bn'
          ? 'সদস্যের নাম এবং মোবাইল নম্বর আবশ্যক!'
          : 'Member name and mobile number are required!',
        'error'
      );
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
      admFee: Number(formData.admFee) || 0,
      formFee: Number(formData.formFee) || 0,
      passbookFee: Number(formData.passbookFee) || 0,
      generalTarget: Number(formData.generalTarget) || 0,
      specialTarget: Number(formData.specialTarget) || 0,
      village: formData.currVillage,
      postOffice: formData.currPost,
      upazila: formData.currThana,
      district: formData.currDistrict,
      nomineeName: formData.nomineeName,
      nomineeRelation: formData.nomineeRelation,
      introducerAccountNo: formData.introducerAccountNo,
      introducerName: formData.introducerName,
    });

    showToast(
      language === 'bn'
        ? `সদস্য "${formData.name}" সফলভাবে অন্তর্ভুক্ত করা হয়েছে!`
        : `Member "${formData.name}" added successfully!`,
      'success'
    );

    navigateTo('/accounts/members');
  };

  const isBn = language === 'bn';

  return (
    <div className="space-y-5">
      {/* Top Header Card */}
      <div className="flex items-center justify-between bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
            <UserPlus className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 dark:text-emerald-400" />
            <span>{isBn ? 'নতুন সদস্য ভর্তি ফরম' : 'Member Admission Form'}</span>
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            {isBn
              ? 'সমবায় সদস্য নিবন্ধন, হিসাব নম্বর বরাদ্দ এবং প্রাথমিক কেওয়াইসি (KYC) যাচাই'
              : 'Register cooperative member, allocate account number, and verify initial KYC'}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => navigateTo('/accounts/members')}
          className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-xl gap-2 text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isBn ? 'সদস্য তালিকায় ফিরুন' : 'Back to Member List'}</span>
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Section 1: Membership Information */}
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-4 sm:space-y-5">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2.5 flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs sm:text-[13px] flex items-center justify-center font-bold">
              {formatNum(1)}
            </span>
            <span>{isBn ? '১. সদস্যপদ সংক্রান্ত তথ্য' : '1. Membership Information'}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'সমিতি / কেন্দ্র' : 'Somity / Center'} <span className="text-rose-600">*</span>
              </label>
              <select
                value={formData.somity}
                onChange={(e) => setFormData({ ...formData, somity: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-semibold shadow-2xs"
                required
              >
                {SOMITY_LIST.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'গ্রাহকের কিস্তির ধরণ' : 'Customer Type'} <span className="text-rose-600">*</span>
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-semibold shadow-2xs"
                required
              >
                {CUSTOMER_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'ভর্তির তারিখ' : 'Admission Date'} <span className="text-rose-600">*</span>
              </label>
              <input
                type="date"
                value={formData.joiningDate}
                onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'হিসাব নম্বর (অটোমেটিক)' : 'Account No. (Automatic)'} <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={formData.accountNo}
                onChange={(e) => setFormData({ ...formData, accountNo: e.target.value })}
                className="w-full h-10 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50/60 dark:bg-emerald-950/40 px-3.5 py-2 text-xs sm:text-sm font-mono font-bold text-emerald-800 dark:text-emerald-300 shadow-2xs"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'ভর্তি ফি (৳)' : 'Admission Fee (৳)'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={formData.admFee}
                onChange={(e) => handleNumericFieldChange('admFee', e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'ভর্তি ফরম ফি (৳)' : 'Form Fee (৳)'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={formData.formFee}
                onChange={(e) => handleNumericFieldChange('formFee', e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'পাসবই ফি (৳)' : 'Passbook Fee (৳)'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={formData.passbookFee}
                onChange={(e) => handleNumericFieldChange('passbookFee', e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'সাধারণ সঞ্চয় কিস্তি লক্ষ্য (৳)' : 'General Target (৳)'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={formData.generalTarget}
                onChange={(e) => handleNumericFieldChange('generalTarget', e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'বিশেষ সঞ্চয় কিস্তি লক্ষ্য (৳)' : 'Special Target (৳)'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={formData.specialTarget}
                onChange={(e) => handleNumericFieldChange('specialTarget', e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'গ্রাহক পোর্টাল পাসওয়ার্ড' : 'Portal Password'}
              </label>
              <input
                type="password"
                value={formData.memberPassword}
                onChange={(e) => setFormData({ ...formData, memberPassword: e.target.value })}
                placeholder="123456"
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Share Account */}
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-4 sm:space-y-5">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2.5 flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs sm:text-[13px] flex items-center justify-center font-bold">
              {formatNum(2)}
            </span>
            <span>{isBn ? '২. শেয়ার হিসাব তথ্য' : '2. Share Account Information'}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'শেয়ার হিসাব খুলবেন কি?' : 'Open Share Account?'}
              </label>
              <select
                value={formData.openShare}
                onChange={(e) => setFormData({ ...formData, openShare: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-semibold shadow-2xs"
              >
                <option value="No">{isBn ? 'না (No)' : 'No'}</option>
                <option value="Yes">{isBn ? 'হ্যাঁ (Yes)' : 'Yes'}</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'প্রাথমিক শেয়ার মূলধন (৳)' : 'Initial Share Balance (৳)'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={formData.shareBalance}
                onChange={(e) => handleNumericFieldChange('shareBalance', e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs disabled:opacity-50"
                disabled={formData.openShare !== 'Yes'}
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'শেয়ারের নমিনির নাম' : 'Share Nominee Name'}
              </label>
              <input
                type="text"
                placeholder={isBn ? 'নমিনির নাম লিখুন' : 'Nominee for Share'}
                value={formData.shareNominee}
                onChange={(e) => setFormData({ ...formData, shareNominee: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs disabled:opacity-50"
                disabled={formData.openShare !== 'Yes'}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Basic Information */}
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-4 sm:space-y-5">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2.5 flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs sm:text-[13px] flex items-center justify-center font-bold">
              {formatNum(3)}
            </span>
            <span>{isBn ? '৩. সদস্যের মৌলিক পরিচিতি' : '3. Basic Information'}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'সদস্যের পুরো নাম' : 'Customer Name'} <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                placeholder={isBn ? 'সদস্যের নাম লিখুন' : 'Full Name'}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white font-bold shadow-2xs"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'মোবাইল নম্বর' : 'Mobile Number'} <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                placeholder="01XXXXXXXXX"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono font-semibold shadow-2xs"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'পিতার নাম' : 'Father Name'}
              </label>
              <input
                type="text"
                placeholder={isBn ? 'পিতার নাম' : 'Father Name'}
                value={formData.fatherName}
                onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'মাতার নাম' : 'Mother Name'}
              </label>
              <input
                type="text"
                placeholder={isBn ? 'মাতার নাম' : 'Mother Name'}
                value={formData.motherName}
                onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'স্বামী / স্ত্রীর নাম' : 'Spouse Name'}
              </label>
              <input
                type="text"
                placeholder={isBn ? 'স্বামী অথবা স্ত্রীর নাম' : 'Spouse Name'}
                value={formData.spouseName}
                onChange={(e) => setFormData({ ...formData, spouseName: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'জাতীয় পরিচয়পত্র (NID)' : 'NID Number'}
              </label>
              <input
                type="text"
                placeholder={isBn ? '১০/১৩/১৭ ডিজিটের এনআইডি' : '10/13/17 digit NID'}
                value={formData.nid}
                onChange={(e) => setFormData({ ...formData, nid: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'পেশা' : 'Profession'}
              </label>
              <input
                type="text"
                value={formData.profession}
                onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                {isBn ? 'লিঙ্গ ও ধর্ম' : 'Gender & Religion'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                  className="h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs sm:text-sm shadow-2xs"
                >
                  <option value="Male">{isBn ? 'পুরুষ (Male)' : 'Male'}</option>
                  <option value="Female">{isBn ? 'মহিলা (Female)' : 'Female'}</option>
                  <option value="Other">{isBn ? 'অন্যান্য (Other)' : 'Other'}</option>
                </select>
                <select
                  value={formData.religion}
                  onChange={(e) => setFormData({ ...formData, religion: e.target.value })}
                  className="h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 text-xs sm:text-sm shadow-2xs"
                >
                  <option value="Islam">{isBn ? 'ইসলাম' : 'Islam'}</option>
                  <option value="Hinduism">{isBn ? 'হিন্দু' : 'Hinduism'}</option>
                  <option value="Buddhism">{isBn ? 'বৌদ্ধ' : 'Buddhism'}</option>
                  <option value="Christianity">{isBn ? 'খ্রিস্টান' : 'Christianity'}</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4 & 5: Current & Permanent Address */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-4">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2.5">
              {isBn ? '৪. বর্তমান ঠিকানা' : '4. Current Address'}
            </h3>
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'গ্রাম / মহল্লা' : 'Village'}
                </label>
                <input
                  type="text"
                  value={formData.currVillage}
                  onChange={(e) => setFormData({ ...formData, currVillage: e.target.value })}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'ডাকঘর' : 'Post Office'}
                </label>
                <input
                  type="text"
                  value={formData.currPost}
                  onChange={(e) => setFormData({ ...formData, currPost: e.target.value })}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'থানা / উপজেলা' : 'Thana / Upazila'}
                </label>
                <input
                  type="text"
                  value={formData.currThana}
                  onChange={(e) => setFormData({ ...formData, currThana: e.target.value })}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'জেলা' : 'District'}
                </label>
                <input
                  type="text"
                  value={formData.currDistrict}
                  onChange={(e) => setFormData({ ...formData, currDistrict: e.target.value })}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {isBn ? '৫. স্থায়ী ঠিকানা' : '5. Permanent Address'}
              </h3>
              <label className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold text-emerald-700 dark:text-emerald-400 cursor-pointer">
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
                  className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
                <span>{isBn ? 'বর্তমান ঠিকানার অনুরূপ' : 'Same as current address'}</span>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'গ্রাম / মহল্লা' : 'Village'}
                </label>
                <input
                  type="text"
                  value={formData.sameAddress ? formData.currVillage : formData.permVillage}
                  onChange={(e) => setFormData({ ...formData, permVillage: e.target.value })}
                  disabled={formData.sameAddress}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs disabled:opacity-60"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'ডাকঘর' : 'Post Office'}
                </label>
                <input
                  type="text"
                  value={formData.sameAddress ? formData.currPost : formData.permPost}
                  onChange={(e) => setFormData({ ...formData, permPost: e.target.value })}
                  disabled={formData.sameAddress}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs disabled:opacity-60"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'থানা / উপজেলা' : 'Thana / Upazila'}
                </label>
                <input
                  type="text"
                  value={formData.sameAddress ? formData.currThana : formData.permThana}
                  onChange={(e) => setFormData({ ...formData, permThana: e.target.value })}
                  disabled={formData.sameAddress}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs disabled:opacity-60"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'জেলা' : 'District'}
                </label>
                <input
                  type="text"
                  value={formData.sameAddress ? formData.currDistrict : formData.permDistrict}
                  onChange={(e) => setFormData({ ...formData, permDistrict: e.target.value })}
                  disabled={formData.sameAddress}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs disabled:opacity-60"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 6 & 7: KYC Uploads & Nominee Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-4">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2.5">
              {isBn ? '৬. ফাইল আপলোড (কেওয়াইসি ডকুমেন্টস)' : '6. File Uploads (KYC Documents)'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/60 text-center flex flex-col items-center justify-center">
                <Camera className="w-7 h-7 text-emerald-600 dark:text-emerald-400 mx-auto mb-1.5" />
                <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs mb-1">
                  {isBn ? 'প্রোফাইল ছবি' : 'Profile Photo'}
                </label>
                <span className="text-[11px] text-slate-400 block mb-2">{isBn ? 'সর্বোচ্চ ১০০KB' : 'Max 100KB'}</span>
                <input type="file" accept=".jpg,.jpeg,.png" className="w-full text-xs text-slate-500 dark:text-slate-400 cursor-pointer" />
              </div>
              <div className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/60 text-center flex flex-col items-center justify-center">
                <FileCheck className="w-7 h-7 text-emerald-600 dark:text-emerald-400 mx-auto mb-1.5" />
                <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs mb-1">
                  {isBn ? 'স্বাক্ষর কার্ড' : 'Signature Card'}
                </label>
                <span className="text-[11px] text-slate-400 block mb-2">{isBn ? 'সর্বোচ্চ ১০০KB' : 'Max 100KB'}</span>
                <input type="file" accept=".jpg,.jpeg,.png" className="w-full text-xs text-slate-500 dark:text-slate-400 cursor-pointer" />
              </div>
              <div className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/60 text-center flex flex-col items-center justify-center">
                <FileText className="w-7 h-7 text-emerald-600 dark:text-emerald-400 mx-auto mb-1.5" />
                <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs mb-1">
                  {isBn ? 'এনআইডি কপি' : 'NID Copy'}
                </label>
                <span className="text-[11px] text-slate-400 block mb-2">{isBn ? 'সর্বোচ্চ ১৫০KB' : 'Max 150KB'}</span>
                <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="w-full text-xs text-slate-500 dark:text-slate-400 cursor-pointer" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-4">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2.5">
              {isBn ? '৭. মনোনীত ব্যক্তি (নমিনি)' : '7. Nominee Information'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'নমিনির নাম' : 'Nominee Name'}
                </label>
                <input
                  type="text"
                  placeholder={isBn ? 'নমিনির পুরো নাম' : 'Nominee Name'}
                  value={formData.nomineeName}
                  onChange={(e) => setFormData({ ...formData, nomineeName: e.target.value })}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'সম্পর্ক' : 'Relation'}
                </label>
                <input
                  type="text"
                  placeholder={isBn ? 'যেমন: স্ত্রী / পুত্র' : 'e.g. Spouse / Son'}
                  value={formData.nomineeRelation}
                  onChange={(e) => setFormData({ ...formData, nomineeRelation: e.target.value })}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm shadow-2xs"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 text-xs sm:text-[13px] mb-1.5">
                  {isBn ? 'নমিনির মোবাইল' : 'Nominee Mobile'}
                </label>
                <input
                  type="text"
                  placeholder="01XXXXXXXXX"
                  value={formData.nomineeMobile}
                  onChange={(e) => setFormData({ ...formData, nomineeMobile: e.target.value })}
                  className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3.5 pt-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigateTo('/accounts/members')}
            className="h-11 px-5 text-xs sm:text-[13px] font-bold rounded-xl"
          >
            {isBn ? 'বাতিল' : 'Cancel'}
          </Button>

          <Button
            type="submit"
            size="lg"
            className="h-11 px-8 bg-emerald-700 hover:bg-emerald-800 text-white gap-2 shadow-md rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isBn ? '✓ সংরক্ষণ ও ভর্তি সম্পন্ন করুন' : '✓ Submit Member Admission'}</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
