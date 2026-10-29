'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST, CUSTOMER_TYPES, ORGANIZATION_PROFILE } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import {
  UserPlus,
  Users,
  ShieldCheck,
  Camera,
  FileCheck,
  ArrowLeft,
  Save,
  CheckCircle2,
} from 'lucide-react';

export const AddMemberForm: React.FC = () => {
  const { language, addMember, navigateTo, members } = useErp();

  const nextId = members.length > 0 ? Math.max(...members.map((m) => Number(m.id) || 0)) + 1 : 101;
  const autoAccountNo = `SM-2840-${String(nextId).padStart(3, '0')}`;

  const [formData, setFormData] = useState({
    // 1. Account Info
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

    // 2. Share
    openShare: 'Yes',
    shareBalance: 1000,
    shareNominee: '',

    // 3. Personal Info
    name: '',
    fatherName: '',
    motherName: '',
    gender: 'Male' as const,
    maritalStatus: 'Married',
    profession: 'ব্যবসা',
    mobile: '',
    nid: '',
    dob: '1990-01-01',

    // 4. Address
    village: 'এলেঙ্গা',
    postOffice: 'এলেঙ্গা',
    upazila: 'কালিহাতী',
    district: 'টাঙ্গাইল',

    // 5. Nominee 1
    nomineeName: '',
    nomineeRelation: 'স্ত্রী (Spouse)',
    nomineePercent: 100,
    nomineeMobile: '',
    nomineeNid: '',

    // 6. Nominee 2
    nominee2Name: '',
    nominee2Relation: '',

    // 7. Introducer
    introducerAccountNo: members[0]?.accountNo || '',
    introducerName: members[0]?.name || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.mobile.trim()) {
      alert('অনুগ্রহ করে সদস্যের নাম এবং মোবাইল নম্বর সঠিকভাবে পূরণ করুন।');
      return;
    }

    addMember(formData);
    navigateTo('/accounts/members');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            {language === 'bn' ? 'নতুন সদস্য ভর্তি ফরম (Add New Member)' : 'Add New Member Admission Form'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            সঞ্চয় ও ঋণের পাশ বই বিধি মোতাবেক ৭-ধাপের পরিপূর্ণ সদস্য নিবন্ধন ফরম।
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => navigateTo('/accounts/members')}
          className="gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'bn' ? 'সদস্য তালিকায় ফিরুন' : 'Back to Member List'}</span>
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Account Information */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs flex items-center justify-center font-bold">
                ১
              </span>
              <span>অ্যাকাউন্ট ও কেন্দ্র সংক্রান্ত তথ্য (Account & Center Details)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                সমিতি / কেন্দ্র নির্বাচন <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.somity}
                onChange={(e) => setFormData({ ...formData, somity: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {SOMITY_LIST.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                সদস্যের ধরন (Customer Type) <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {CUSTOMER_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                ভর্তির তারিখ (Join Date) <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                value={formData.joiningDate}
                onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                সঞ্চয়ী হিসাব নং (Account No) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.accountNo}
                onChange={(e) => setFormData({ ...formData, accountNo: e.target.value })}
                className="w-full rounded-lg border border-emerald-300 bg-emerald-50/50 px-3 py-2 text-xs font-mono font-bold text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ভর্তি ফি (৳)</label>
              <input
                type="number"
                value={formData.admFee}
                onChange={(e) => setFormData({ ...formData, admFee: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ফরম ফি (৳)</label>
              <input
                type="number"
                value={formData.formFee}
                onChange={(e) => setFormData({ ...formData, formFee: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">পাসবই ফি (৳)</label>
              <input
                type="number"
                value={formData.passbookFee}
                onChange={(e) => setFormData({ ...formData, passbookFee: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">সাধারণ সঞ্চয় লক্ষ্যমাত্রা (৳)</label>
              <input
                type="number"
                value={formData.generalTarget}
                onChange={(e) => setFormData({ ...formData, generalTarget: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Personal Details */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs flex items-center justify-center font-bold">
                ২
              </span>
              <span>সদস্যের ব্যক্তিগত পরিচিতি (Personal Information)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                সদস্যের পুরো নাম <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="যেমন: মোঃ আব্দুল করিম"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                পিতা / স্বামীর নাম <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="পিতা বা স্বামীর নাম"
                value={formData.fatherName}
                onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">মাতার নাম</label>
              <input
                type="text"
                placeholder="মাতার নাম"
                value={formData.motherName}
                onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                মোবাইল নম্বর <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                placeholder="০১৭০০-০০০০০০"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">জাতীয় পরিচয়পত্র / জন্ম নিবন্ধন নং</label>
              <input
                type="text"
                placeholder="NID নম্বর"
                value={formData.nid}
                onChange={(e) => setFormData({ ...formData, nid: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">পেশা</label>
              <input
                type="text"
                placeholder="যেমন: ব্যবসা / চাকরি / কৃষি"
                value={formData.profession}
                onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Address */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs flex items-center justify-center font-bold">
                ৩
              </span>
              <span>স্থায়ী ও বর্তমান ঠিকানা (Address)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">গ্রাম / পাড়া</label>
              <input
                type="text"
                value={formData.village}
                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ডাকঘর</label>
              <input
                type="text"
                value={formData.postOffice}
                onChange={(e) => setFormData({ ...formData, postOffice: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">উপজেলা</label>
              <input
                type="text"
                value={formData.upazila}
                onChange={(e) => setFormData({ ...formData, upazila: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">জেলা</label>
              <input
                type="text"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Nominee Information */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs flex items-center justify-center font-bold">
                ৪
              </span>
              <span>মনোনীত ব্যক্তি / নমিনীর তথ্য (Nominee Details)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">নমিনীর নাম</label>
              <input
                type="text"
                placeholder="নমিনীর নাম লিখুন"
                value={formData.nomineeName}
                onChange={(e) => setFormData({ ...formData, nomineeName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">সম্পর্ক</label>
              <input
                type="text"
                placeholder="যেমন: স্ত্রী / পুত্র / কন্যা"
                value={formData.nomineeRelation}
                onChange={(e) => setFormData({ ...formData, nomineeRelation: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">অংশ শতকরা (%)</label>
              <input
                type="number"
                value={formData.nomineePercent}
                onChange={(e) => setFormData({ ...formData, nomineePercent: Number(e.target.value) })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Section 5: Documents & Introducer */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs flex items-center justify-center font-bold">
                ৫
              </span>
              <span>পরিচয়দানকারী ও ছবি আপলোড (Introducer & Photos)</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">পরিচয়দানকারীর হিসাব নং</label>
              <input
                type="text"
                value={formData.introducerAccountNo}
                onChange={(e) => setFormData({ ...formData, introducerAccountNo: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">পরিচয়দানকারীর নাম</label>
              <input
                type="text"
                value={formData.introducerName}
                onChange={(e) => setFormData({ ...formData, introducerName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-slate-400 hover:border-emerald-500 cursor-pointer">
                <Camera className="w-5 h-5 text-slate-400" />
                <span className="text-[9px] mt-1">সদস্যের ছবি</span>
              </div>
              <div className="w-24 h-16 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-slate-400 hover:border-emerald-500 cursor-pointer">
                <FileCheck className="w-5 h-5 text-slate-400" />
                <span className="text-[9px] mt-1">সাক্ষর নমুনা</span>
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
            className="bg-emerald-700 hover:bg-emerald-800 gap-2 shadow-md px-8 text-sm"
          >
            <Save className="w-4 h-4" />
            <span>সদস্য ভর্তি সংরক্ষণ করুন (Save Admission)</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

