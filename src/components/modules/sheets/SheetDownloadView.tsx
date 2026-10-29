'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import { Printer } from 'lucide-react';

interface SheetDownloadViewProps {
  route?: string;
}

export const SheetDownloadView: React.FC<SheetDownloadViewProps> = ({
  route = '/sheet/collection_sheet',
}) => {
  const { language, members, formatMoney, formatNum } = useErp();
  const isBn = language === 'bn';

  const [activeRoute, setActiveRoute] = useState(route);
  const [selectedSomity, setSelectedSomity] = useState('ALL');

  useEffect(() => {
    setActiveRoute(route);
  }, [route]);

  const sheetTabs = [
    { label: 'Collection Sheet 1', bn: 'কালেকশন শীট ১', route: '/sheet/collection_sheet' },
    { label: 'Collection Sheet 2', bn: 'কালেকশন শীট ২', route: '/sheet/collection_sheet_2' },
    { label: 'Loan Collection Sheet 1', bn: 'ঋণ কালেকশন শীট ১', route: '/sheet/loan_collection_sheet' },
    { label: 'Loan Collection Sheet 2', bn: 'ঋণ কালেকশন শীট ২', route: '/sheet/loan_collection_sheet_2' },
    { label: 'Loan Collection Sheet 3', bn: 'ঋণ কালেকশন শীট ৩', route: '/sheet/loan_collection_sheet_3' },
    { label: 'CC Loan Sheet', bn: 'সিসি ঋণ কালেকশন', route: '/sheet/cc_loan_collection_sheet' },
    { label: 'Savings Sheet', bn: 'সঞ্চয় কালেকশন শীট', route: '/sheet/savings_collection_sheet' },
  ];

  const displayedMembers =
    selectedSomity === 'ALL'
      ? members
      : members.filter((m) => m.somity === selectedSomity);

  const activeTabObj = sheetTabs.find((st) => st.route === activeRoute);
  const currentSheetLabel = isBn ? (activeTabObj?.bn || 'কালেকশন শীট') : (activeTabObj?.label || 'Collection Sheet');

  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-2xl shadow-2xs border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-3.5 border-b border-slate-100 dark:border-slate-800 no-print">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            {isBn ? 'মাঠ পর্যায়ের কালেকশন শীট' : 'Printable Field Collection Sheet'} — {currentSheetLabel}
          </h3>
          <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            {isBn ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn} • {isBn ? 'প্রধান কার্যালয়:' : 'Head Office:'} {ORGANIZATION_PROFILE.headOffice}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <select
            value={selectedSomity}
            onChange={(e) => setSelectedSomity(e.target.value)}
            className="h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-[13px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
          >
            <option value="ALL">{isBn ? 'সকল সমিতি (All Somities)' : 'All Somities / Centers'}</option>
            {SOMITY_LIST.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <Button
            size="sm"
            onClick={() => window.print()}
            className="h-10 px-4 gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs sm:text-[13px] shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>{isBn ? 'প্রিন্ট ফিল্ড শীট' : 'Print Field Sheet'}</span>
          </Button>
        </div>
      </div>

      {/* Sheet Route Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-print custom-scrollbar">
        {sheetTabs.map((st) => (
          <button
            key={st.route}
            onClick={() => setActiveRoute(st.route)}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-[13px] whitespace-nowrap transition cursor-pointer ${
              activeRoute === st.route
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700'
            }`}
          >
            {isBn ? st.bn : st.label}
          </button>
        ))}
      </div>

      {/* Official Printable Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
        <table className="w-full border-collapse text-left text-xs sm:text-[13.5px]">
          <thead>
            <tr className="bg-slate-900 dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700 font-bold text-white text-xs sm:text-[13px]">
              <th className="px-4 py-3.5">{isBn ? 'ক্রমিক' : 'SL'}</th>
              <th className="px-4 py-3.5">{isBn ? 'হিসাব নং' : 'Account No'}</th>
              <th className="px-4 py-3.5">{isBn ? 'সদস্যের নাম' : 'Member Name'}</th>
              <th className="px-4 py-3.5">{isBn ? 'মোবাইল' : 'Mobile'}</th>
              <th className="px-4 py-3.5">{isBn ? 'সমিতি / কেন্দ্র' : 'Center / Group'}</th>
              <th className="px-4 py-3.5 text-right">{isBn ? 'সঞ্চয় লক্ষ্য' : 'Savings Target'}</th>
              <th className="px-4 py-3.5 text-right">{isBn ? 'ঋণ কিস্তি' : 'Loan Inst.'}</th>
              <th className="px-4 py-3.5 text-center">{isBn ? 'আদায়কারীর স্বাক্ষর' : 'Signature'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {displayedMembers.map((m, idx) => (
              <tr key={m.accountNo} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                <td className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400 font-mono">{formatNum(idx + 1)}</td>
                <td className="px-4 py-3 font-mono font-bold text-emerald-800 dark:text-emerald-400">{m.accountNo}</td>
                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{m.name}</td>
                <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">{m.mobile}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300 font-medium">{m.somity}</td>
                <td className="px-4 py-3 text-right font-mono font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{formatMoney(m.generalTarget)}</td>
                <td className="px-4 py-3 text-right font-mono font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">{formatMoney(575)}</td>
                <td className="px-4 py-3 text-center text-slate-400 dark:text-slate-600 font-mono">________________</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between text-xs text-slate-500 dark:text-slate-400 print:flex hidden">
        <div>{isBn ? 'মাঠ কর্মকর্তার স্বাক্ষর: ____________________' : 'Field Officer Signature: ____________________'}</div>
        <div>{isBn ? 'শাখা ব্যবস্থাপক: ____________________' : 'Branch Manager: ____________________'}</div>
      </div>
    </div>
  );
};
