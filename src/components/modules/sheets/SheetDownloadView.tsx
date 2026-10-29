'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import { FileText, Printer, Download, ShieldCheck } from 'lucide-react';
import { formatBDT } from '@/lib/utils';

export const SheetDownloadView: React.FC = () => {
  const { language, members, loans } = useErp();
  const [selectedSomity, setSelectedSomity] = useState<string>(SOMITY_LIST[0]);
  const [sheetType, setSheetType] = useState<'collection' | 'admission_form' | 'loan_form'>('collection');

  const centerMembers = members.filter((m) => m.somity === selectedSomity);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs no-print">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            <span>প্রিন্ট ও অফিশিয়াল শীট ডাউনলোড</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            {language === 'bn' ? 'সাপ্তাহিক কালেকশন শীট ও ফরম প্রিন্ট (Sheet Downloads)' : 'Collection Sheets & Form Prints'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            মাঠ কর্মকর্তাদের ফিল্ড কালেকশন রেজিস্টার এবং শূন্য আবেদন ফরমসমূহ।
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => window.print()}
            className="gap-1.5 bg-emerald-700 hover:bg-emerald-800"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট করুন (Print Now)</span>
          </Button>
        </div>
      </div>

      {/* Control selectors */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSheetType('collection')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              sheetType === 'collection' ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            সাপ্তাহিক কালেকশন শীট
          </button>
          <button
            onClick={() => setSheetType('admission_form')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              sheetType === 'admission_form' ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            সদস্য ভর্তি ফরম (খালি)
          </button>
          <button
            onClick={() => setSheetType('loan_form')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              sheetType === 'loan_form' ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            ঋণ আবেদন ও জামানত ফরম
          </button>
        </div>

        {sheetType === 'collection' && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">কেন্দ্র:</span>
            <select
              value={selectedSomity}
              onChange={(e) => setSelectedSomity(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium"
            >
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Sheet Printable Document Container */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-md max-w-5xl mx-auto print:border-none print:shadow-none print:p-0">
        {sheetType === 'collection' && (
          <div className="space-y-4">
            {/* Official Header */}
            <div className="text-center border-b-2 border-slate-900 pb-3">
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-700">
                {ORGANIZATION_PROFILE.regGovt} • রেজিঃ নং: {ORGANIZATION_PROFILE.regNumber}
              </div>
              <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight mt-0.5">
                {ORGANIZATION_PROFILE.nameBn}
              </h1>
              <div className="text-xs text-slate-700 font-semibold mt-0.5">
                {ORGANIZATION_PROFILE.passbookTitle} — সাপ্তাহিক কিস্তি ও সঞ্চয় কালেকশন শীট
              </div>
              <div className="text-[10px] text-slate-500">
                প্রধান কার্যালয়: {ORGANIZATION_PROFILE.headOffice}
              </div>
            </div>

            {/* Sub-bar */}
            <div className="flex justify-between items-center text-xs font-semibold border-b pb-2">
              <span>কেন্দ্রের নাম: <b>{selectedSomity}</b></span>
              <span>তারিখ: <b>{new Date().toLocaleDateString('en-GB')}</b></span>
              <span>মাঠ কর্মকর্তা: <b>মোঃ জসিম উদ্দিন</b></span>
            </div>

            {/* Official Sheet Table */}
            <table className="w-full text-left text-xs border-collapse border border-slate-300">
              <thead className="bg-slate-100 text-slate-900">
                <tr className="border-b border-slate-300">
                  <th className="border border-slate-300 p-2 w-8 text-center">ক্রঃ</th>
                  <th className="border border-slate-300 p-2">হিসাব নং</th>
                  <th className="border border-slate-300 p-2">সদস্যের নাম</th>
                  <th className="border border-slate-300 p-2">পিতা/স্বামীর নাম</th>
                  <th className="border border-slate-300 p-2 text-right">ঋণ স্থিতি</th>
                  <th className="border border-slate-300 p-2 text-right">ঋণ কিস্তি</th>
                  <th className="border border-slate-300 p-2 text-right">সাধারণ সঞ্চয়</th>
                  <th className="border border-slate-300 p-2 text-right">বিশেষ সঞ্চয়</th>
                  <th className="border border-slate-300 p-2 w-28 text-center">স্বাক্ষর / টিপসই</th>
                </tr>
              </thead>
              <tbody>
                {centerMembers.map((m, idx) => {
                  const activeLoan = loans.find(
                    (l) => l.accountNo.toLowerCase() === m.accountNo.toLowerCase() && l.status === 'Active'
                  );
                  return (
                    <tr key={m.accountNo} className="border-b border-slate-200">
                      <td className="border border-slate-300 p-2 text-center font-mono">{idx + 1}</td>
                      <td className="border border-slate-300 p-2 font-mono font-bold">{m.accountNo}</td>
                      <td className="border border-slate-300 p-2 font-bold">{m.name}</td>
                      <td className="border border-slate-300 p-2 text-slate-600">{m.fatherName || '—'}</td>
                      <td className="border border-slate-300 p-2 text-right font-mono">
                        {activeLoan ? formatBDT(activeLoan.due) : '—'}
                      </td>
                      <td className="border border-slate-300 p-2 text-right font-mono font-bold text-rose-700">
                        {activeLoan ? formatBDT(activeLoan.installmentAmount) : '—'}
                      </td>
                      <td className="border border-slate-300 p-2 text-right font-mono font-bold text-emerald-700">
                        {formatBDT(m.generalTarget || 200)}
                      </td>
                      <td className="border border-slate-300 p-2 text-right font-mono">
                        {m.specialTarget ? formatBDT(m.specialTarget) : '—'}
                      </td>
                      <td className="border border-slate-300 p-2"></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Signature Area */}
            <div className="flex justify-between items-center pt-16 text-xs font-semibold">
              <span className="border-t border-slate-500 pt-1">মাঠ কর্মকর্তার স্বাক্ষর</span>
              <span className="border-t border-slate-500 pt-1">হিসাবরক্ষকের স্বাক্ষর</span>
              <span className="border-t border-slate-500 pt-1">শাখা ব্যবস্থাপকের স্বাক্ষর</span>
            </div>
          </div>
        )}

        {sheetType === 'admission_form' && (
          <div className="space-y-6 text-xs">
            <div className="text-center border-b-2 border-slate-900 pb-3">
              <h1 className="text-xl font-black text-slate-900">{ORGANIZATION_PROFILE.nameBn}</h1>
              <p className="text-slate-600 font-semibold">{ORGANIZATION_PROFILE.regGovt} (রেজিঃ {ORGANIZATION_PROFILE.regNumber})</p>
              <h2 className="text-sm font-bold underline mt-1">সদস্য ভর্তি ও পাশ বই আবেদন ফরম</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-dashed p-3">১. আবেদনকারীর নাম: _____________________</div>
              <div className="border border-dashed p-3">২. পিতা / স্বামীর নাম: _____________________</div>
              <div className="border border-dashed p-3">৩. মাতার নাম: ___________________________</div>
              <div className="border border-dashed p-3">৪. মোবাইল নম্বর: ________________________</div>
              <div className="border border-dashed p-3">৫. জাতীয় পরিচয়পত্র নং: __________________</div>
              <div className="border border-dashed p-3">৬. পেশা ও ঠিকানা: ______________________</div>
              <div className="border border-dashed p-3">৭. নমিনীর নাম ও সম্পর্ক: _________________</div>
              <div className="border border-dashed p-3">৮. প্রস্তাবিত কেন্দ্র / সমিতি: _______________</div>
            </div>

            <div className="flex justify-between pt-16">
              <span>আবেদনকারীর স্বাক্ষর</span>
              <span>পরিচয়দানকারীর স্বাক্ষর</span>
              <span>অনুমোদনকারী কর্মকর্তার স্বাক্ষর</span>
            </div>
          </div>
        )}

        {sheetType === 'loan_form' && (
          <div className="space-y-6 text-xs">
            <div className="text-center border-b-2 border-slate-900 pb-3">
              <h1 className="text-xl font-black text-slate-900">{ORGANIZATION_PROFILE.nameBn}</h1>
              <p className="text-slate-600 font-semibold">{ORGANIZATION_PROFILE.regGovt} (রেজিঃ {ORGANIZATION_PROFILE.regNumber})</p>
              <h2 className="text-sm font-bold underline mt-1">ক্ষুদ্র ঋণ ও চলতি মূলধন ঋণ আবেদনপত্র</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-dashed p-3">১. ঋণ গ্রহীতার নাম: _______________________</div>
              <div className="border border-dashed p-3">২. সঞ্চয়ী হিসাব নং: _______________________</div>
              <div className="border border-dashed p-3">৩. প্রার্থিত ঋণের পরিমাণ (টাকা): _______________</div>
              <div className="border border-dashed p-3">৪. ঋণের উদ্দেশ্য / ব্যবসার বিবরণ: ____________</div>
              <div className="border border-dashed p-3">৫. ১নং জামিনদারের নাম ও মোবাইল: __________</div>
              <div className="border border-dashed p-3">৬. ২নং জামিনদারের নাম ও মোবাইল: __________</div>
            </div>

            <div className="p-3 bg-slate-50 border text-[11px] leading-relaxed">
              আমি এই মর্মে অঙ্গীকার করিতেছি যে, গৃহীত ঋণের সমুদয় আসল ও নির্ধারিত মুনাফা নিয়মিত কিস্তিতে পরিশোধ করিতে বাধ্য থাকিব।
            </div>

            <div className="flex justify-between pt-12">
              <span>ঋণ গ্রহীতার স্বাক্ষর</span>
              <span>জামিনদারগণের স্বাক্ষর</span>
              <span>ব্যবস্থাপকের অনুমোদন</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

