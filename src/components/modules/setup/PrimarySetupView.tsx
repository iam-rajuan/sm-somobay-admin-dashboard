'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_CENTERS, BRANCHES, ORGANIZATION_PROFILE, LOAN_SCHEMES, DPS_SCHEMES, FDR_SCHEMES } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import { Settings, Building, Users, Landmark, ShieldCheck } from 'lucide-react';

export const PrimarySetupView: React.FC = () => {
  const { language } = useErp();
  const [activeTab, setActiveTab] = useState<'somity' | 'branch' | 'schemes' | 'org'>('somity');

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <Settings className="w-4 h-4" />
            <span>সফটওয়্যার প্রাথমিক সেটআপ শাখা</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            {language === 'bn' ? 'প্রাথমিক সিস্টেম কনফিগারেশন (Primary Setup)' : 'System Setup & Centers Configuration'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            শাখা, কেন্দ্র/সমিতি, ফিল্ড অফিসার এবং সঞ্চয় ও ঋণ স্কিমসমূহের মাস্টার ডেটাবেজ।
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('somity')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'somity' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          সমিতি ও কেন্দ্র তালিকা ({SOMITY_CENTERS.length})
        </button>
        <button
          onClick={() => setActiveTab('branch')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'branch' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          শাখা তালিকা ({BRANCHES.length})
        </button>
        <button
          onClick={() => setActiveTab('schemes')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'schemes' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          ঋণ ও সঞ্চয় স্কিম
        </button>
        <button
          onClick={() => setActiveTab('org')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
            activeTab === 'org' ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          সমিতির পরিচিতি ও প্রোফাইল
        </button>
      </div>

      {/* Tab 1: Somity Centers */}
      {activeTab === 'somity' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-3">কেন্দ্র নং</th>
                <th className="p-3">কেন্দ্রের নাম</th>
                <th className="p-3">মিটিং বার (Day)</th>
                <th className="p-3">দায়িত্বপ্রাপ্ত মাঠ কর্মকর্তা</th>
                <th className="p-3">শাখা</th>
                <th className="p-3 text-right">মোট সদস্য</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SOMITY_CENTERS.map((sc) => (
                <tr key={sc.id} className="hover:bg-slate-50 transition">
                  <td className="p-3 font-mono font-bold text-emerald-800">{sc.centerNo}</td>
                  <td className="p-3 font-bold text-slate-800">{sc.name}</td>
                  <td className="p-3 text-slate-600">{sc.meetingDay}</td>
                  <td className="p-3 text-slate-700">{sc.fieldOfficer}</td>
                  <td className="p-3 font-mono text-slate-500">{sc.branch}</td>
                  <td className="p-3 text-right font-bold text-slate-900">{sc.totalMembers} জন</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Branches */}
      {activeTab === 'branch' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BRANCHES.map((b) => (
            <div key={b.code} className="bg-white rounded-2xl border border-slate-200/90 p-4.5 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900">{b.nameBn}</span>
                <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {b.code}
                </span>
              </div>
              <p className="text-xs text-slate-500">{b.address}</p>
              <div className="text-[11px] text-slate-600 border-t pt-2 flex justify-between">
                <span>শাখা ব্যবস্থাপক: <b>{b.manager}</b></span>
                <span className="font-mono">{b.phone}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Schemes */}
      {activeTab === 'schemes' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-2">
            <h4 className="font-bold text-xs text-emerald-800 uppercase tracking-wider border-b pb-1">ঋণ স্কিমসমূহ</h4>
            <ul className="text-xs space-y-1 text-slate-700">
              {LOAN_SCHEMES.map((s) => (
                <li key={s} className="py-1 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <span>{s} Scheme</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-2">
            <h4 className="font-bold text-xs text-sky-800 uppercase tracking-wider border-b pb-1">ডিপিএস স্কিমসমূহ</h4>
            <ul className="text-xs space-y-1 text-slate-700">
              {DPS_SCHEMES.map((s) => (
                <li key={s} className="py-1 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-2">
            <h4 className="font-bold text-xs text-purple-800 uppercase tracking-wider border-b pb-1">এফডিআর স্কিমসমূহ</h4>
            <ul className="text-xs space-y-1 text-slate-700">
              {FDR_SCHEMES.map((s) => (
                <li key={s} className="py-1 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab 4: Org Profile */}
      {activeTab === 'org' && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-3 text-xs">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm border-b pb-2">
            <ShieldCheck className="w-5 h-5" />
            <span>অফিসিয়াল সাংগঠনিক পরিচিতি</span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div><span className="text-slate-400 block text-[10px]">সমিতির পুরো নাম (বাংলা):</span><span className="font-bold text-slate-900">{ORGANIZATION_PROFILE.nameBn}</span></div>
            <div><span className="text-slate-400 block text-[10px]">সমিতির পুরো নাম (ইংরেজি):</span><span className="font-bold text-slate-900">{ORGANIZATION_PROFILE.nameEn}</span></div>
            <div><span className="text-slate-400 block text-[10px]">সংক্ষিপ্ত নাম:</span><span className="font-bold text-slate-900">{ORGANIZATION_PROFILE.shortName}</span></div>
            <div><span className="text-slate-400 block text-[10px]">সরকারি অনুমোদন ও নিবন্ধন নং:</span><span className="font-bold text-emerald-800">{ORGANIZATION_PROFILE.regGovt} (রেজিঃ {ORGANIZATION_PROFILE.regNumber})</span></div>
            <div><span className="text-slate-400 block text-[10px]">প্রধান কার্যালয়:</span><span className="font-bold text-slate-900">{ORGANIZATION_PROFILE.headOffice}</span></div>
            <div><span className="text-slate-400 block text-[10px]">মূল পাসবই শিরোনাম:</span><span className="font-bold text-slate-900">{ORGANIZATION_PROFILE.passbookTitle}</span></div>
          </div>
        </div>
      )}
    </div>
  );
};

