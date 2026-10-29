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
  Building,
  Users,
  Landmark,
  ShieldCheck,
  Calendar,
  Briefcase,
  Layers,
  PlusCircle,
  CheckCircle2,
  PhoneCall,
  Lock,
  MessageSquare,
  FileSpreadsheet,
  Coins,
} from 'lucide-react';

interface PrimarySetupViewProps {
  route?: string;
}

export const PrimarySetupView: React.FC<PrimarySetupViewProps> = ({
  route = '/primary/somity_list',
}) => {
  const { language, openModal, closeModal, showToast } = useErp();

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
      'নতুন সমিতি / কেন্দ্র যোগ (Add Somity Center)',
      <div className="space-y-4 text-xs">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">কেন্দ্রের নাম *</label>
          <input
            type="text"
            id="newCenterName"
            placeholder="যেমন: এলেঙ্গা পূর্ব পাড়া সমিতি"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">মিটিং বার (Day)</label>
            <select id="newCenterDay" className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <option value="Saturday">শনিবার (Saturday)</option>
              <option value="Sunday">রবিবার (Sunday)</option>
              <option value="Monday">সোমবার (Monday)</option>
              <option value="Tuesday">মঙ্গলবার (Tuesday)</option>
              <option value="Wednesday">বুধবার (Wednesday)</option>
              <option value="Thursday">বৃহস্পতিবার (Thursday)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">ফিল্ড অফিসার</label>
            <input
              type="text"
              id="newCenterOfficer"
              defaultValue="মোঃ আনিসুর রহমান"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-700 hover:bg-emerald-800 text-white"
            onClick={() => {
              showToast('নতুন সমিতি কেন্দ্র সফলভাবে তালিকাভুক্ত হয়েছে!', 'success');
              closeModal();
            }}
          >
            সংরক্ষণ করুন
          </Button>
        </div>
      </div>
    );
  };

  const tabs = [
    { id: 'somity', label: 'সমিতি ও কেন্দ্র', routeCode: '/primary/somity_list', count: SOMITY_CENTERS.length },
    { id: 'branch', label: 'শাখা তালিকা', routeCode: '/primary/branch_list', count: BRANCHES.length },
    { id: 'staff', label: 'মাঠ কর্মকর্তা ও স্টাফ', routeCode: '/primary/staff_list', count: 4 },
    { id: 'bank', label: 'বাণিজ্যিক ব্যাংক', routeCode: '/primary/bank_list', count: 2 },
    { id: 'director', label: 'পরিচালনা পর্ষদ', routeCode: '/primary/director_list', count: 3 },
    { id: 'loan_category', label: 'ঋণ ক্যাটাগরি', routeCode: '/primary/loan_category', count: LOAN_CATEGORIES.length },
    { id: 'dps_scheme', label: 'ডিপিএস স্কিম', routeCode: '/primary/dps_scheme', count: DPS_SCHEMES.length },
    { id: 'fdr_scheme', label: 'এফডিআর স্কিম', routeCode: '/primary/fdr_scheme', count: FDR_SCHEMES.length },
    { id: 'voucher_category', label: 'ভাউচার ক্যাটাগরি', routeCode: '/primary/voucher_category', count: VOUCHER_CATEGORIES.length },
    { id: 'out_loan', label: 'বহিঃঋণ সেটআপ', routeCode: '/primary/out_loan', count: 2 },
    { id: 'holidays', label: 'ছুটির তালিকা', routeCode: '/primary/holiday_list', count: 5 },
    { id: 'user_type', label: 'ইউজার টাইপ ও রোল', routeCode: '/primary/user_type', count: 4 },
    { id: 'sms_settings', label: 'এসএমএস গেটওয়ে', routeCode: '/primary/sms_settings', count: 1 },
    { id: 'org', label: 'সমিতি সেটিংস', routeCode: '/primary/settings', count: 1 },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Settings className="w-4 h-4" />
            <span>সফটওয়্যার প্রাথমিক কনফিগারেশন শাখা (Primary Setup)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            মাস্টার সেটআপ ও প্রাথমিক কনফিগারেশন ({route})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            শাখা, কেন্দ্র/সমিতি, কর্মকর্তা, ব্যাংক হিসাব, ঋণ/সঞ্চয় স্কিম ও এসএমএস এপিআই কনফিগারেশন।
          </p>
        </div>

        <Button
          size="sm"
          onClick={handleAddCenterModal}
          className="gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>+ নতুন রেকর্ড যোগ</span>
        </Button>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-[#0f172a] p-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-center gap-2 overflow-x-auto text-xs font-semibold custom-scrollbar">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition flex items-center gap-1.5 cursor-pointer ${
              activeTab === t.id
                ? 'bg-emerald-700 text-white shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'
            }`}
          >
            <span>{t.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeTab === t.id ? 'bg-emerald-800 text-emerald-100' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* 1. Somity Centers (/primary/somity_list) */}
      {activeTab === 'somity' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
              নিবন্ধিত সমিতি / কেন্দ্র তালিকা (/primary/somity_list)
            </h3>
            <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">মোট কেন্দ্র: {SOMITY_CENTERS.length} টি</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 dark:bg-slate-800 text-white font-bold">
                <tr>
                  <th className="p-3">কেন্দ্র নং</th>
                  <th className="p-3">কেন্দ্রের নাম</th>
                  <th className="p-3">মিটিং বার (Day)</th>
                  <th className="p-3">দায়িত্বপ্রাপ্ত মাঠ কর্মকর্তা</th>
                  <th className="p-3">মোট সদস্য</th>
                  <th className="p-3">শাখা কোড</th>
                  <th className="p-3">স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {SOMITY_CENTERS.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                    <td className="p-3 font-mono font-bold text-emerald-800 dark:text-emerald-400">{c.centerNo} ({c.id})</td>
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">{c.name}</td>
                    <td className="p-3 font-medium text-slate-700 dark:text-slate-300">{c.meetingDay}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-400">{c.fieldOfficer}</td>
                    <td className="p-3 font-bold text-slate-800 dark:text-slate-200">{c.totalMembers} জন</td>
                    <td className="p-3 font-mono text-slate-500 dark:text-slate-400">MB</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
                        সক্রিয়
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
            <div key={b.code} className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
                  শাখা কোড: {b.code}
                </span>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> সক্রিয় অনলাইন
                </span>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">{b.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{b.address}</p>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-0.5">মোবাইল: {b.phone}</p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 dark:text-slate-500">
                শাখা ব্যবস্থাপক: মোঃ কামরুল হাসান
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Staff (/primary/staff_list) */}
      {activeTab === 'staff' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
              কর্মকর্তা ও মাঠ কর্মী তালিকা (/primary/staff_list)
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">দায়িত্ব ও কেন্দ্র বণ্টন</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 dark:bg-slate-800 text-white font-bold">
                <tr>
                  <th className="p-3">কর্মকর্তার নাম</th>
                  <th className="p-3">পদবি</th>
                  <th className="p-3">শাখা</th>
                  <th className="p-3">মোবাইল</th>
                  <th className="p-3">নিযুক্ত কেন্দ্রসমূহ</th>
                  <th className="p-3">স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">মোঃ আনিসুর রহমান</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">সিনিয়র ফিল্ড অফিসার</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">এলেঙ্গা প্রধান শাখা</td>
                  <td className="p-3 font-mono text-slate-700 dark:text-slate-300">01712-345678</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">এলেঙ্গা ১, ২ ও পৌজান কেন্দ্র</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
                      কর্মরত
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">মোঃ জসিম উদ্দিন</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">ফিল্ড অফিসার</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">এলেঙ্গা প্রধান শাখা</td>
                  <td className="p-3 font-mono text-slate-700 dark:text-slate-300">01823-456789</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">এলেঙ্গা বাজার সমিতি</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
                      কর্মরত
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">কামাল হোসেন</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">মাঠ সহকারী</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">এলেঙ্গা প্রধান শাখা</td>
                  <td className="p-3 font-mono text-slate-700 dark:text-slate-300">01799-887766</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">নারান্দিয়া কৃষক সমবায়</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
                      কর্মরত
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">মোছাঃ ফাতেমা খাতুন</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">হিসাবরক্ষক (Accountant)</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">এলেঙ্গা প্রধান শাখা</td>
                  <td className="p-3 font-mono text-slate-700 dark:text-slate-300">01934-567890</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">ক্যাশ কাউন্টার ও লেজার হিসাব</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
                      কর্মরত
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
          <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase">
              <Landmark className="w-4 h-4" />
              <span>বাণিজ্যিক ব্যাংক হিসাব ১ (/primary/bank_list)</span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">Islami Bank Bangladesh PLC</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-mono">হিসাব নম্বর: 20501129482019 • এলেঙ্গা শাখা, কালিহাতী</p>
            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">অনলাইন সিডি হিসাব • চেকবুক ও আরটিজিএস সুবিধা সংযুক্ত</div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-sky-700 dark:text-sky-400 font-bold text-xs uppercase">
              <Landmark className="w-4 h-4" />
              <span>বাণিজ্যিক ব্যাংক হিসাব ২ (/primary/bank_list)</span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">Dutch-Bangla Bank PLC</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-mono">হিসাব নম্বর: 1102938491028 • টাঙ্গাইল কর্পোরেট শাখা</p>
            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">চলতি হিসাব • নগদ ডিপোজিট ও স্থানান্তর</div>
          </div>
        </div>
      )}

      {/* 5. Directors (/primary/director_list) */}
      {activeTab === 'director' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            নির্বাহী পরিচালনা পর্ষদ তালিকা (/primary/director_list)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white text-xs">আলহাজ মোঃ নজরুল ইসলাম</div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">সভাপতি (President)</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">শেয়ার মূলধন: ৳২,০০,০০০</div>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white text-xs">মোঃ কামরুল হাসান</div>
              <div className="text-[11px] text-sky-700 dark:text-sky-400 font-semibold">সাধারণ সম্পাদক (Secretary)</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">শেয়ার মূলধন: ৳১,৫০,০০০</div>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white text-xs">মোঃ শহিদুল ইসলাম</div>
              <div className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">কোষাধ্যক্ষ (Treasurer)</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">শেয়ার মূলধন: ৳১,০০,০০০</div>
            </div>
          </div>
        </div>
      )}

      {/* 6. Loan Categories (/primary/loan_category) */}
      {activeTab === 'loan_category' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            অনুমোদিত ঋণ ক্যাটাগরি কনফিগারেশন (/primary/loan_category)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LOAN_CATEGORIES.map((cat, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 text-xs">{idx + 1}. {cat}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">অনুমোদিত মেয়াদ: ৪৬ সপ্তাহ / ১২ মাস • মুনাফা হার: ১২-১৫%</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800/60">
                  সক্রিয়
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. DPS Schemes (/primary/dps_scheme) */}
      {activeTab === 'dps_scheme' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            ডিপিএস স্কিম ও মুনাফা তালিকা (/primary/dps_scheme)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DPS_SCHEMES.map((scheme, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 text-xs">{scheme}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">মেয়াদ: ৩/৫/১০ বছর • প্রক্ষেপিত চক্রবৃদ্ধি মুনাফা হার: ১০-১২%</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-400 text-[10px] font-bold border border-blue-200 dark:border-blue-850">
                  স্ট্যান্ডার্ড
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. FDR Schemes (/primary/fdr_scheme) */}
      {activeTab === 'fdr_scheme' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            এফডিআর স্থায়ী আমানত স্কিম (/primary/fdr_scheme)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FDR_SCHEMES.map((scheme, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 text-xs">{scheme}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">ন্যূনতম জমার পরিমাণ: ৫০,০০০ টাকা • মুনাফা: প্রতি মাসে অথবা মেয়াদান্তে</div>
                </div>
                <span className="px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950/60 text-purple-800 dark:text-purple-400 text-[10px] font-bold border border-purple-200 dark:border-purple-850">
                  স্থায়ী আমানত
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. Voucher Categories (/primary/voucher_category) */}
      {activeTab === 'voucher_category' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            ভাউচার ও খতিয়ান ক্যাটাগরি (/primary/voucher_category)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {VOUCHER_CATEGORIES.map((vc, idx) => (
              <div key={idx} className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center justify-between">
                <span>{vc}</span>
                <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">#GL-{100 + idx}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. Out Loans (/primary/out_loan) */}
      {activeTab === 'out_loan' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            বহিঃঋণ ব্যাংক ও প্রাতিষ্ঠানিক ফান্ডিং সেটআপ (/primary/out_loan)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-xs">PKSF (পল্লী কর্ম-সহায়ক ফাউন্ডেশন)</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800/60">অনুমোদিত</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">রেভলভিং রিফাইন্যান্স লাইন • বাৎসরিক সার্ভিস চার্জ: ৪.৫%</p>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">স্বাক্ষরিত সীমা: ৫০,০০,০০০ টাকা</div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-xs">Sonali Bank PLC (SME Credit Line)</span>
                <span className="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-400 text-[10px] font-bold border border-sky-200 dark:border-sky-800/60">সক্রিয়</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">প্রাতিষ্ঠানিক ঋণ সীমা • বাৎসরিক সুদ: ৮%</p>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">স্বাক্ষরিত সীমা: ৩০,০০,০০০ টাকা</div>
            </div>
          </div>
        </div>
      )}

      {/* 11. Holiday List (/primary/holiday_list) */}
      {activeTab === 'holidays' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
              সরকারী ও সমবায় ছুটির বার্ষিক ক্যালেন্ডার (/primary/holiday_list)
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">সাপ্তাহিক ছুটি: শুক্রবার</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 dark:bg-slate-800 text-white font-bold">
                <tr>
                  <th className="p-3">ছুটির নাম</th>
                  <th className="p-3">তারিখ</th>
                  <th className="p-3">দিন</th>
                  <th className="p-3">ধরণ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">আন্তর্জাতিক মাতৃভাষা দিবস</td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">21 Feb 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">শনিবার</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 font-bold text-[10px]">জাতীয় ছুটি</span></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">স্বাধীনতা ও জাতীয় দিবস</td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">26 Mar 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">বৃহস্পতিবার</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 font-bold text-[10px]">জাতীয় ছুটি</span></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">পবিত্র ঈদুল ফিতর</td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">20-22 Mar 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">শুক্রবার-রবিবার</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px]">ধর্মীয় ছুটি</span></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">জাতীয় সমবায় দিবস</td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">07 Nov 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">শনিবার</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-400 font-bold text-[10px]">সমবায় দিবস</span></td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">বিজয় দিবস</td>
                  <td className="p-3 font-mono text-slate-600 dark:text-slate-400">16 Dec 2026</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">বুধবার</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 font-bold text-[10px]">জাতীয় ছুটি</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 12. User Types & Permissions (/primary/user_type) */}
      {activeTab === 'user_type' && (
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
            ব্যবহারকারী পদবি ও পারমিশন ম্যাট্রিক্স (/primary/user_type)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white text-xs">Super Admin</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">পূর্ণাঙ্গ সফটওয়্যার নিয়ন্ত্রণ, অডিট ও ব্যাকআপ সুবিধা</div>
              <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-400 font-bold text-[10px] inline-block border border-rose-200 dark:border-rose-900/60">সম্পূর্ণ অ্যাক্সেস</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white text-xs">Manager / সচিব</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">ঋণ অনুমোদন, ভাউচার যাচাই ও লাভ বণ্টন এক্সেস</div>
              <span className="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-400 font-bold text-[10px] inline-block border border-sky-200 dark:border-sky-900/60">ম্যানেজারিয়াল</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white text-xs">Accountant / ক্যাশিয়ার</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">দৈনিক কালেকশন, উত্তোলন ও ক্যাশ বই এন্ট্রি</div>
              <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] inline-block border border-emerald-200 dark:border-emerald-900/60">লেনদেন এন্ট্রি</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="font-bold text-slate-900 dark:text-white text-xs">Field Officer</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">মাঠ কালেকশন শীট, কিস্তি আদায় ও নোটিশ দেখা</div>
              <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-300 font-bold text-[10px] inline-block border border-slate-300 dark:border-slate-700">মাঠ পর্যায়</span>
            </div>
          </div>
        </div>
      )}

      {/* 13. SMS Settings (/primary/sms_settings) */}
      {activeTab === 'sms_settings' && (
        <div className="bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>এসএমএস এপিআই ও গেটওয়ে কনফিগারেশন (/primary/sms_settings)</span>
            </h3>
            <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 font-bold text-[10px] border border-emerald-200 dark:border-emerald-800/60">
              গেটওয়ে সক্রিয়
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">এসএমএস গেটওয়ে প্রোভাইডার</label>
              <select className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500">
                <option value="mimsms">MiMSMS Bangladesh (Masking & Non-masking)</option>
                <option value="greenweb">Greenweb SMS Gateway</option>
                <option value="onnorokom">Onnorokom SMS Gateway</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">অফিসিয়াল সেন্ডার আইডি (Sender ID / Masking)</label>
              <input
                type="text"
                defaultValue="SMSOMOBAY"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-2 text-xs font-mono text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">API Key / Secret Token</label>
              <input
                type="password"
                defaultValue="sms_live_key_98234823498234"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-2 text-xs font-mono text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">বর্তমান এসএমএস ব্যালেন্স</label>
              <div className="p-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl font-bold font-mono text-emerald-700 dark:text-emerald-400 text-sm">
                ২,৪৫০ টি অবশিষ্ট (ট্যারিফ: ৳০.৩৫ / এসএমএস)
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <Button
              size="sm"
              onClick={() => showToast('এসএমএস গেটওয়ে সেটিংস সফলভাবে আপডেট হয়েছে!', 'success')}
              className="bg-emerald-700 hover:bg-emerald-800 text-white"
            >
              সেটিংস সংরক্ষণ করুন
            </Button>
          </div>
        </div>
      )}

      {/* 14. Organization Settings (/primary/settings) */}
      {activeTab === 'org' && (
        <div className="bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4 text-xs">
          <h3 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-100 dark:border-slate-800 pb-2">
            সমিতির প্রাতিষ্ঠানিক তথ্য ও লাইসেন্স প্রোফাইল (/primary/settings)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="text-slate-500 dark:text-slate-400 block">সংগঠনের নাম (বাংলা):</span>
              <strong className="text-sm text-slate-900 dark:text-white">{ORGANIZATION_PROFILE.nameBn}</strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block">Organization Name (English):</span>
              <strong className="text-sm text-slate-900 dark:text-white">{ORGANIZATION_PROFILE.nameEn}</strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block">সরকারী নিবন্ধন নম্বর:</span>
              <strong className="text-sm font-mono text-emerald-800 dark:text-emerald-400">{ORGANIZATION_PROFILE.regNumber} ({ORGANIZATION_PROFILE.regGovt})</strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block">অনুমোদনকারী কর্তৃপক্ষ:</span>
              <strong className="text-sm text-slate-900 dark:text-white">{ORGANIZATION_PROFILE.regGovt}</strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block">প্রধান কার্যালয়:</span>
              <strong className="text-sm text-slate-900 dark:text-white">{ORGANIZATION_PROFILE.headOffice}</strong>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block">পাসবই অফিশিয়াল শিরোনাম:</span>
              <strong className="text-sm text-emerald-700 dark:text-emerald-400">{ORGANIZATION_PROFILE.passbookTitle}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
