'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import {
  SOMITY_CENTERS,
  BRANCHES,
  ORGANIZATION_PROFILE,
  LOAN_CATEGORIES,
  DPS_SCHEMES,
  FDR_SCHEMES,
  VOUCHER_CATEGORIES,
} from '@/data/constants';
import { Button } from '@/components/ui/Button';
import {
  Settings,
  PlusCircle,
  CheckCircle2,
  Landmark,
  MessageSquare,
} from 'lucide-react';

interface PrimarySetupViewProps {
  route?: string;
}

export const PrimarySetupView: React.FC<PrimarySetupViewProps> = ({
  route = '/primary/somity_list',
}) => {
  const { language, openModal, closeModal, showToast, formatNum } = useErp();
  const isBn = language === 'bn';

  // Tab mapping based on incoming route
  const getTabFromRoute = (r: string) => {
    if (r.includes('branch')) return 'branch';
    if (r.includes('staff')) return 'staff';
    if (r.includes('bank')) return 'bank';
    if (r.includes('director')) return 'director';
    if (r.includes('out_loan')) return 'out_loan';
    if (r.includes('loan_category')) return 'loan_category';
    if (r.includes('voucher_category')) return 'voucher_category';
    if (r.includes('fdr_scheme')) return 'fdr_scheme';
    if (r.includes('dps_scheme')) return 'dps_scheme';
    if (r.includes('holiday')) return 'holidays';
    if (r.includes('user_type')) return 'user_type';
    if (r.includes('sms_settings')) return 'sms_settings';
    if (r.includes('settings')) return 'org';
    return 'somity';
  };

  const [activeTab, setActiveTab] = useState<string>(getTabFromRoute(route));

  useEffect(() => {
    setActiveTab(getTabFromRoute(route));
  }, [route]);

  // Modal for adding a new somity center
  const handleAddCenterModal = () => {
    openModal(
      isBn ? 'নতুন সমিতি / কেন্দ্র যোগ (Add Somity Center)' : 'Add New Somity / Center',
      <div className="space-y-4 text-xs sm:text-sm font-sans dark:text-slate-200">
        <div>
          <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            {isBn ? 'কেন্দ্রের নাম *' : 'Center Name *'}
          </label>
          <input
            type="text"
            id="newCenterName"
            placeholder={isBn ? 'যেমন: এলেঙ্গা পূর্ব পাড়া সমিতি' : 'e.g. Elenga East Center'}
            className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm font-semibold"
          />
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'মিটিং বার (Day)' : 'Meeting Day'}
            </label>
            <select id="newCenterDay" className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm font-semibold">
              <option value="Saturday">{isBn ? 'শনিবার (Saturday)' : 'Saturday'}</option>
              <option value="Sunday">{isBn ? 'রবিবার (Sunday)' : 'Sunday'}</option>
              <option value="Monday">{isBn ? 'সোমবার (Monday)' : 'Monday'}</option>
              <option value="Tuesday">{isBn ? 'মঙ্গলবার (Tuesday)' : 'Tuesday'}</option>
              <option value="Wednesday">{isBn ? 'বুধবার (Wednesday)' : 'Wednesday'}</option>
              <option value="Thursday">{isBn ? 'বৃহস্পতিবার (Thursday)' : 'Thursday'}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'মাঠ কর্মকর্তা' : 'Field Officer'}
            </label>
            <input
              type="text"
              id="newCenterOfficer"
              defaultValue={isBn ? 'মোঃ আনিসুর রহমান' : 'Md. Anisur Rahman'}
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm font-semibold"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal} className="h-10 px-5 font-bold rounded-lg text-xs sm:text-[13px]">
            {isBn ? 'বাতিল' : 'Cancel'}
          </Button>
          <Button
            size="sm"
            className="h-10 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs sm:text-[13px] shadow-md"
            onClick={() => {
              showToast(isBn ? 'নতুন সমিতি কেন্দ্র সফলভাবে তালিকাভুক্ত হয়েছে!' : 'New center created successfully!', 'success');
              closeModal();
            }}
          >
            {isBn ? '✓ সংরক্ষণ করুন' : '✓ Save Center'}
          </Button>
        </div>
      </div>
    );
  };

  const tabs = [
    { id: 'somity', labelBn: 'সমিতি ও কেন্দ্র', labelEn: 'Centers & Groups', count: SOMITY_CENTERS.length },
    { id: 'branch', labelBn: 'শাখা তালিকা', labelEn: 'Branch Network', count: BRANCHES.length },
    { id: 'staff', labelBn: 'মাঠ কর্মকর্তা ও স্টাফ', labelEn: 'Staff & Officers', count: 4 },
    { id: 'bank', labelBn: 'বাণিজ্যিক ব্যাংক', labelEn: 'Commercial Banks', count: 2 },
    { id: 'director', labelBn: 'পরিচালনা পর্ষদ', labelEn: 'Board of Directors', count: 3 },
    { id: 'loan_category', labelBn: 'ঋণ ক্যাটাগরি', labelEn: 'Loan Categories', count: LOAN_CATEGORIES.length },
    { id: 'dps_scheme', labelBn: 'ডিপিএস স্কিম', labelEn: 'DPS Schemes', count: DPS_SCHEMES.length },
    { id: 'fdr_scheme', labelBn: 'এফডিআর স্কিম', labelEn: 'FDR Schemes', count: FDR_SCHEMES.length },
    { id: 'voucher_category', labelBn: 'ভাউচার ক্যাটাগরি', labelEn: 'Voucher GL Heads', count: VOUCHER_CATEGORIES.length },
    { id: 'out_loan', labelBn: 'বহিঃঋণ সেটআপ', labelEn: 'External Credit Lines', count: 2 },
    { id: 'holidays', labelBn: 'ছুটির তালিকা', labelEn: 'Holiday Calendar', count: 5 },
    { id: 'user_type', labelBn: 'ইউজার টাইপ ও রোল', labelEn: 'Roles & Permissions', count: 4 },
    { id: 'sms_settings', labelBn: 'এসএমএস গেটওয়ে', labelEn: 'SMS Gateway', count: 1 },
    { id: 'org', labelBn: 'সমিতি সেটিংস', labelEn: 'Organization Profile', count: 1 },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs sm:text-[13px] font-bold uppercase tracking-wider">
            <Settings className="w-4 h-4" />
            <span>{isBn ? 'সফটওয়্যার প্রাথমিক কনফিগারেশন শাখা' : 'Primary Software Configuration'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {isBn ? 'মাস্টার সেটআপ ও প্রাথমিক কনফিগারেশন' : 'Master Setup & Core Configuration'}
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            {isBn
              ? 'শাখা, কেন্দ্র/সমিতি, কর্মকর্তা, ব্যাংক হিসাব, ঋণ/সঞ্চয় স্কিম ও এসএমএস এপিআই কনফিগারেশন।'
              : 'Configure branches, centers, field staff, commercial banks, schemes, and SMS credentials.'}
          </p>
        </div>

        <Button
          size="sm"
          onClick={handleAddCenterModal}
          className="h-9 px-4 gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-medium rounded-md text-xs sm:text-[13px] shadow-sm shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{isBn ? '+ নতুন রেকর্ড যোগ' : '+ Add Record'}</span>
        </Button>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-[#0f172a] p-3 sm:p-3.5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm flex items-center gap-1.5 overflow-x-auto text-xs sm:text-[13px] font-medium custom-scrollbar">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap transition flex items-center gap-2 cursor-pointer ${
              activeTab === t.id
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-700'
            }`}
          >
            <span>{isBn ? t.labelBn : t.labelEn}</span>
            <span
              className={`text-[11px] px-1.5 py-0.2 rounded font-mono font-medium ${
                activeTab === t.id ? 'bg-emerald-900 text-emerald-100' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {formatNum(t.count)}
            </span>
          </button>
        ))}
      </div>

      {/* 1. Somity Centers (/primary/somity_list) */}
      {activeTab === 'somity' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              {isBn ? 'নিবন্ধিত সমিতি / কেন্দ্র তালিকা' : 'Registered Somity / Center Groups'}
            </h3>
            <span className="text-xs sm:text-[13px] text-emerald-800 dark:text-emerald-400 font-bold">
              {isBn ? 'মোট কেন্দ্র:' : 'Total Centers:'} {formatNum(SOMITY_CENTERS.length)} {isBn ? 'টি' : 'Centers'}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-[13.5px]">
              <thead className="bg-slate-900 dark:bg-slate-800 text-white font-bold text-xs sm:text-[13px]">
                <tr>
                  <th className="px-4 py-3.5">{isBn ? 'কেন্দ্র নং' : 'Center No'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'কেন্দ্রের নাম' : 'Center Name'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'মিটিং বার' : 'Meeting Day'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'দায়িত্বপ্রাপ্ত কর্মকর্তা' : 'Field Officer'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'মোট সদস্য' : 'Members'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'শাখা' : 'Branch'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'স্ট্যাটাস' : 'Status'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {SOMITY_CENTERS.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                    <td className="px-4 py-3 font-mono font-bold text-emerald-800 dark:text-emerald-400">{c.centerNo} ({c.id})</td>
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{c.name}</td>
                    <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">{c.meetingDay}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{c.fieldOfficer}</td>
                    <td className="px-4 py-3 font-bold text-slate-800 dark:text-slate-200">{formatNum(c.totalMembers)} {isBn ? 'জন' : 'Members'}</td>
                    <td className="px-4 py-3 font-mono text-slate-500 dark:text-slate-400">MB</td>
                    <td className="px-4 py-3">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-xs border border-emerald-200 dark:border-emerald-800/60">
                        {isBn ? 'সক্রিয়' : 'Active'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. Branches (/primary/branch_list) */}
      {activeTab === 'branch' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BRANCHES.map((b) => (
            <div key={b.code} className="bg-white dark:bg-[#0f172a] p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
                  {isBn ? 'শাখা কোড:' : 'Branch Code:'} {b.code}
                </span>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {isBn ? 'সক্রিয় অনলাইন' : 'Online Active'}
                </span>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">{b.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{b.address}</p>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-0.5">{isBn ? 'মোবাইল:' : 'Phone:'} {b.phone}</p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 dark:text-slate-500">
                {isBn ? 'শাখা ব্যবস্থাপক: মোঃ কামরুল হাসান' : 'Branch Manager: Md. Kamrul Hasan'}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Staff (/primary/staff_list) */}
      {activeTab === 'staff' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
              {isBn ? 'কর্মকর্তা ও মাঠ কর্মী তালিকা' : 'Staff & Field Officers Directory'}
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {isBn ? 'দায়িত্ব ও কেন্দ্র বণ্টন' : 'Assignments & Centers'}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 dark:bg-slate-800 text-white font-bold">
                <tr>
                  <th className="p-3">{isBn ? 'কর্মকর্তার নাম' : 'Staff Name'}</th>
                  <th className="p-3">{isBn ? 'পদবি' : 'Designation'}</th>
                  <th className="p-3">{isBn ? 'শাখা' : 'Branch'}</th>
                  <th className="p-3">{isBn ? 'মোবাইল' : 'Mobile'}</th>
                  <th className="p-3">{isBn ? 'নিযুক্ত কেন্দ্রসমূহ' : 'Assigned Centers'}</th>
                  <th className="p-3">{isBn ? 'স্ট্যাটাস' : 'Status'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">মোঃ আনিসুর রহমান</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">{isBn ? 'সিনিয়র ফিল্ড অফিসার' : 'Senior Field Officer'}</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'এলেঙ্গা প্রধান শাখা' : 'Elenga Main Branch'}</td>
                  <td className="p-3 font-mono text-slate-700 dark:text-slate-300">01712-345678</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'এলেঙ্গা ১, ২ ও পৌজান কেন্দ্র' : 'Elenga 1, 2 & Poujan'}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
                      {isBn ? 'কর্মরত' : 'Active'}
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">মোঃ জসিম উদ্দিন</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">{isBn ? 'ফিল্ড অফিসার' : 'Field Officer'}</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'এলেঙ্গা প্রধান শাখা' : 'Elenga Main Branch'}</td>
                  <td className="p-3 font-mono text-slate-700 dark:text-slate-300">01823-456789</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'এলেঙ্গা বাজার সমিতি' : 'Elenga Bazar Somity'}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
                      {isBn ? 'কর্মরত' : 'Active'}
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">কামাল হোসেন</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">{isBn ? 'মাঠ সহকারী' : 'Field Assistant'}</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'এলেঙ্গা প্রধান শাখা' : 'Elenga Main Branch'}</td>
                  <td className="p-3 font-mono text-slate-700 dark:text-slate-300">01799-887766</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'নারান্দিয়া কৃষক সমবায়' : 'Narandia Farmers Center'}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
                      {isBn ? 'কর্মরত' : 'Active'}
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">মোছাঃ ফাতেমা খাতুন</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">{isBn ? 'হিসাবরক্ষক (Accountant)' : 'Accountant'}</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'এলেঙ্গা প্রধান শাখা' : 'Elenga Main Branch'}</td>
                  <td className="p-3 font-mono text-slate-700 dark:text-slate-300">01934-567890</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'ক্যাশ কাউন্টার ও লেজার হিসাব' : 'Cash Counter & Ledger'}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
                      {isBn ? 'কর্মরত' : 'Active'}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Commercial Banks (/primary/bank_list) */}
      {activeTab === 'bank' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-[#0f172a] p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase">
              <Landmark className="w-4 h-4" />
              <span>{isBn ? 'বাণিজ্যিক ব্যাংক হিসাব ১' : 'Commercial Bank Account 1'}</span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">Islami Bank Bangladesh PLC</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-mono">
              {isBn ? 'হিসাব নম্বর: 20501129482019 • এলেঙ্গা শাখা, কালিহাতী' : 'A/C: 20501129482019 • Elenga Branch'}
            </p>
            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
              {isBn ? 'অনলাইন সিডি হিসাব • চেকবুক ও আরটিজিএস সুবিধা সংযুক্ত' : 'Online CD Account • Cheque Book & RTGS Integrated'}
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400 font-bold text-xs uppercase">
              <Landmark className="w-4 h-4" />
              <span>{isBn ? 'বাণিজ্যিক ব্যাংক হিসাব ২' : 'Commercial Bank Account 2'}</span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">Dutch-Bangla Bank PLC</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-mono">
              {isBn ? 'হিসাব নম্বর: 1102938491028 • টাঙ্গাইল কর্পোরেট শাখা' : 'A/C: 1102938491028 • Tangail Corporate Branch'}
            </p>
            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
              {isBn ? 'চলতি হিসাব • নগদ ডিপোজিট ও স্থানান্তর' : 'Current Account • Cash Deposit & Transfer'}
            </div>
          </div>
        </div>
      )}

      {/* 5. Directors (/primary/director_list) */}
      {activeTab === 'director' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm p-5 space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            {isBn ? 'নির্বাহী পরিচালনা পর্ষদ তালিকা' : 'Executive Board of Directors'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white text-xs">আলহাজ মোঃ নজরুল ইসলাম</div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">{isBn ? 'সভাপতি (President)' : 'President'}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-mono">{isBn ? 'শেয়ার মূলধন: ৳২,০০,০০০' : 'Share Equity: ৳200,000'}</div>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white text-xs">মোঃ কামরুল হাসান</div>
              <div className="text-[11px] text-sky-700 dark:text-sky-400 font-semibold">{isBn ? 'সাধারণ সম্পাদক (Secretary)' : 'General Secretary'}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-mono">{isBn ? 'শেয়ার মূলধন: ৳১,৫০,০০০' : 'Share Equity: ৳150,000'}</div>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white text-xs">মোঃ শহিদুল ইসলাম</div>
              <div className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">{isBn ? 'কোষাধ্যক্ষ (Treasurer)' : 'Treasurer'}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-mono">{isBn ? 'শেয়ার মূলধন: ৳১,০০,০০০' : 'Share Equity: ৳100,000'}</div>
            </div>
          </div>
        </div>
      )}

      {/* 6. Loan Categories */}
      {activeTab === 'loan_category' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            {isBn ? 'অনুমোদিত ঋণ ক্যাটাগরি কনফিগারেশন' : 'Authorized Loan Categories Configuration'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LOAN_CATEGORIES.map((cat, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 text-xs">{formatNum(idx + 1)}. {cat}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {isBn ? 'অনুমোদিত মেয়াদ: ৪৬ সপ্তাহ / ১২ মাস • মুনাফা হার: ১২-১৫%' : 'Tenure: 46 weeks / 12 months • Profit: 12-15%'}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800/60">
                  {isBn ? 'সক্রিয়' : 'Active'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. DPS Schemes */}
      {activeTab === 'dps_scheme' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            {isBn ? 'ডিপিএস স্কিম ও মুনাফা তালিকা' : 'DPS Schemes & Maturity Matrix'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DPS_SCHEMES.map((scheme, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 text-xs">{scheme}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {isBn ? 'মেয়াদ: ৩/৫/১০ বছর • প্রক্ষেপিত চক্রবৃদ্ধি মুনাফা হার: ১০-১২%' : 'Tenure: 3/5/10 years • Compound profit: 10-12%'}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-400 text-[10px] font-bold border border-blue-200 dark:border-blue-850">
                  {isBn ? 'স্ট্যান্ডার্ড' : 'Standard'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. FDR Schemes */}
      {activeTab === 'fdr_scheme' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            {isBn ? 'এফডিআর স্থায়ী আমানত স্কিম' : 'FDR Fixed Deposit Schemes'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FDR_SCHEMES.map((scheme, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 text-xs">{scheme}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    {isBn ? 'ন্যূনতম জমার পরিমাণ: ৫০,০০০ টাকা • মুনাফা: প্রতি মাসে অথবা মেয়াদান্তে' : 'Min deposit: ৳50,000 • Profit: Monthly or at maturity'}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950/60 text-purple-800 dark:text-purple-400 text-[10px] font-bold border border-purple-200 dark:border-purple-850">
                  {isBn ? 'স্থায়ী আমানত' : 'Fixed Term'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. Voucher Categories */}
      {activeTab === 'voucher_category' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            {isBn ? 'ভাউচার ও খতিয়ান ক্যাটাগরি' : 'Voucher & General Ledger Heads'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {VOUCHER_CATEGORIES.map((vc, idx) => (
              <div key={idx} className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center justify-between">
                <span>{vc}</span>
                <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">#GL-{100 + idx}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. Out Loans */}
      {activeTab === 'out_loan' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            {isBn ? 'বহিঃঋণ ব্যাংক ও প্রাতিষ্ঠানিক ফান্ডিং সেটআপ' : 'External Credit Facility & Refinance Lines'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-xs">PKSF (Palli Karma-Sahayak Foundation)</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800/60">
                  {isBn ? 'অনুমোদিত' : 'Approved'}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">{isBn ? 'রেভলভিং রিফাইন্যান্স লাইন • সার্ভিস চার্জ: ৪.৫%' : 'Revolving Refinance Line • Service charge: 4.5%'}</p>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{isBn ? 'স্বাক্ষরিত সীমা: ৫০,০০,০০০ টাকা' : 'Sanctioned Limit: ৳5,000,000'}</div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-xs">Sonali Bank PLC (SME Credit Line)</span>
                <span className="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-400 text-[10px] font-bold border border-sky-200 dark:border-sky-800/60">
                  {isBn ? 'সক্রিয়' : 'Active'}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">{isBn ? 'প্রাতিষ্ঠানিক ঋণ সীমা • বাৎসরিক সুদ: ৮%' : 'Institutional SME line • Interest: 8%'}</p>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{isBn ? 'স্বাক্ষরিত সীমা: ৩০,০০,০০০ টাকা' : 'Sanctioned Limit: ৳3,000,000'}</div>
            </div>
          </div>
        </div>
      )}

      {/* 11. Holiday List */}
      {activeTab === 'holidays' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
              {isBn ? 'সরকারী ও সমবায় ছুটির বার্ষিক ক্যালেন্ডার' : 'Annual Government & Co-operative Holidays'}
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">{isBn ? 'সাপ্তাহিক ছুটি: শুক্রবার' : 'Weekly Holiday: Friday'}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 dark:bg-slate-800 text-white font-bold">
                <tr>
                  <th className="p-3">{isBn ? 'ছুটির নাম' : 'Holiday Name'}</th>
                  <th className="p-3">{isBn ? 'তারিখ' : 'Date'}</th>
                  <th className="p-3">{isBn ? 'দিন' : 'Day'}</th>
                  <th className="p-3">{isBn ? 'ধরণ' : 'Type'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">
                    {isBn ? 'আন্তর্জাতিক মাতৃভাষা দিবস' : 'International Mother Language Day'}
                  </td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">21 Feb 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'শনিবার' : 'Saturday'}</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 font-bold text-[10px]">{isBn ? 'জাতীয় ছুটি' : 'National'}</span></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">
                    {isBn ? 'স্বাধীনতা ও জাতীয় দিবস' : 'Independence & National Day'}
                  </td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">26 Mar 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'বৃহস্পতিবার' : 'Thursday'}</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 font-bold text-[10px]">{isBn ? 'জাতীয় ছুটি' : 'National'}</span></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">
                    {isBn ? 'পবিত্র ঈদুল ফিতর' : 'Holy Eid-ul-Fitr'}
                  </td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">20-22 Mar 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'শুক্রবার-রবিবার' : 'Fri-Sun'}</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px]">{isBn ? 'ধর্মীয় ছুটি' : 'Religious'}</span></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">
                    {isBn ? 'জাতীয় সমবায় দিবস' : 'National Co-operative Day'}
                  </td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">07 Nov 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'শনিবার' : 'Saturday'}</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-400 font-bold text-[10px]">{isBn ? 'সমবায় দিবস' : 'Cooperative'}</span></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">
                    {isBn ? 'বিজয় দিবস' : 'Victory Day'}
                  </td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">16 Dec 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">{isBn ? 'বুধবার' : 'Wednesday'}</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 font-bold text-[10px]">{isBn ? 'জাতীয় ছুটি' : 'National'}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 12. User Types & Permissions */}
      {activeTab === 'user_type' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            {isBn ? 'ব্যবহারকারী পদবি ও পারমিশন ম্যাট্রিক্স' : 'User Roles & Access Permissions Matrix'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white text-xs">Super Admin</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {isBn ? 'পূর্ণাঙ্গ সফটওয়্যার নিয়ন্ত্রণ, অডিট ও ব্যাকআপ সুবিধা' : 'Full system administration, audit logs & backups'}
              </div>
              <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-400 font-bold text-[10px] inline-block border border-rose-200 dark:border-rose-900/60">
                {isBn ? 'সম্পূর্ণ অ্যাক্সেস' : 'Full Access'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white text-xs">Manager / Secretary</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {isBn ? 'ঋণ অনুমোদন, ভাউচার যাচাই ও লাভ বণ্টন এক্সেস' : 'Loan approval, voucher verification & profit distribution'}
              </div>
              <span className="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-400 font-bold text-[10px] inline-block border border-sky-200 dark:border-sky-900/60">
                {isBn ? 'ম্যানেজারিয়াল' : 'Managerial'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white text-xs">Accountant / Cashier</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {isBn ? 'দৈনিক কালেকশন, উত্তোলন ও ক্যাশ বই এন্ট্রি' : 'Daily collection, withdrawal & cash book entry'}
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] inline-block border border-emerald-200 dark:border-emerald-900/60">
                {isBn ? 'লেনদেন এন্ট্রি' : 'Counter Operations'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white text-xs">Field Officer</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {isBn ? 'মাঠ কালেকশন শীট, কিস্তি আদায় ও নোটিশ দেখা' : 'Field collection sheet, collection entry & notices'}
              </div>
              <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-300 font-bold text-[10px] inline-block border border-slate-300 dark:border-slate-700">
                {isBn ? 'মাঠ পর্যায়' : 'Field Operations'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 13. SMS Settings */}
      {activeTab === 'sms_settings' && (
        <div className="bg-white dark:bg-[#0f172a] p-6 sm:p-7 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3.5">
            <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>{isBn ? 'এসএমএস এপিআই ও গেটওয়ে কনফিগারেশন' : 'SMS API & Telephony Gateway Configuration'}</span>
            </h3>
            <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-xs border border-emerald-200 dark:border-emerald-800/60">
              {isBn ? 'গেটওয়ে সক্রিয়' : 'Gateway Active'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'এসএমএস গেটওয়ে প্রোভাইডার' : 'SMS Gateway Provider'}
              </label>
              <select className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm">
                <option value="mimsms">MiMSMS Bangladesh (Masking & Non-masking)</option>
                <option value="greenweb">Greenweb SMS Gateway</option>
                <option value="onnorokom">Onnorokom SMS Gateway</option>
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'অফিসিয়াল সেন্ডার আইডি (Sender ID)' : 'Official Sender ID / Masking'}
              </label>
              <input
                type="text"
                defaultValue="SMSOMOBAY"
                className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">API Key / Secret Token</label>
              <input
                type="password"
                defaultValue="sms_live_key_98234823498234"
                className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'বর্তমান এসএমএস ব্যালেন্স' : 'Current SMS Credit Balance'}
              </label>
              <div className="h-10 px-3.5 flex items-center bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-lg font-bold font-mono text-emerald-800 dark:text-emerald-400 text-xs sm:text-sm shadow-sm">
                {isBn ? '২,৪৫০ টি অবশিষ্ট (ট্যারিফ: ৳০.৩৫ / এসএমএস)' : '2,450 Remaining (Rate: ৳0.35 / SMS)'}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
            <Button
              size="sm"
              onClick={() => showToast(isBn ? 'এসএমএস গেটওয়ে সেটিংস সফলভাবে আপডেট হয়েছে!' : 'SMS Gateway settings updated successfully!', 'success')}
              className="h-10 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs sm:text-[13px] shadow-md"
            >
              {isBn ? '✓ সেটিংস সংরক্ষণ করুন' : '✓ Save SMS Settings'}
            </Button>
          </div>
        </div>
      )}

      {/* 14. Organization Settings */}
      {activeTab === 'org' && (
        <div className="bg-white dark:bg-[#0f172a] p-6 sm:p-7 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5">
          <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg border-b border-slate-100 dark:border-slate-800 pb-3">
            {isBn ? 'সমিতির প্রাতিষ্ঠানিক তথ্য ও লাইসেন্স প্রোফাইল' : 'Cooperative Legal Profile & Registration Data'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <span className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 block mb-1">{isBn ? 'সংগঠনের নাম (বাংলা):' : 'Organization Name (Bangla):'}</span>
              <strong className="text-base text-slate-900 dark:text-white">{ORGANIZATION_PROFILE.nameBn}</strong>
            </div>
            <div>
              <span className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 block mb-1">{isBn ? 'সংগঠনের নাম (ইংরেজি):' : 'Organization Name (English):'}</span>
              <strong className="text-base text-slate-900 dark:text-white">{ORGANIZATION_PROFILE.nameEn}</strong>
            </div>
            <div>
              <span className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 block mb-1">{isBn ? 'সরকারী নিবন্ধন নম্বর:' : 'Govt Registration No:'}</span>
              <strong className="text-base font-mono text-emerald-800 dark:text-emerald-400">{ORGANIZATION_PROFILE.regNumber} ({ORGANIZATION_PROFILE.regGovt})</strong>
            </div>
            <div>
              <span className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 block mb-1">{isBn ? 'অনুমোদনকারী কর্তৃপক্ষ:' : 'Regulatory Authority:'}</span>
              <strong className="text-base text-slate-900 dark:text-white">{ORGANIZATION_PROFILE.regGovt}</strong>
            </div>
            <div>
              <span className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 block mb-1">{isBn ? 'প্রধান কার্যালয়:' : 'Head Office:'}</span>
              <strong className="text-base text-slate-900 dark:text-white">{ORGANIZATION_PROFILE.headOffice}</strong>
            </div>
            <div>
              <span className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 block mb-1">{isBn ? 'পাসবই অফিশিয়াল শিরোনাম:' : 'Passbook Header:'}</span>
              <strong className="text-base text-emerald-800 dark:text-emerald-400">{ORGANIZATION_PROFILE.passbookTitle}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
