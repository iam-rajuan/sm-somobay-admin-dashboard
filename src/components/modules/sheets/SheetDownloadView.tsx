'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import { Printer } from 'lucide-react';
import { formatBDT } from '@/lib/utils';

interface SheetDownloadViewProps {
  route?: string;
}

export const SheetDownloadView: React.FC<SheetDownloadViewProps> = ({
  route = '/sheet/collection_sheet',
}) => {
  const { language, members } = useErp();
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

  return (
    <div className="bg-white rounded-2xl shadow-xs border border-slate-200/90 p-4 sm:p-5 space-y-4 text-xs">
      {/* Header matching prototype line 2480 */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-100 no-print">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900">
            {language === 'bn' ? 'মাঠ পর্যায়ের কালেকশন শীট' : 'Printable Field Collection Sheet'} ({activeRoute})
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {ORGANIZATION_PROFILE.nameBn} • প্রধান কার্যালয়: {ORGANIZATION_PROFILE.headOffice}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedSomity}
            onChange={(e) => setSelectedSomity(e.target.value)}
            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white font-medium"
          >
            <option value="ALL">সকল সমিতি (All Somities)</option>
            {SOMITY_LIST.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <Button
            size="sm"
            onClick={() => window.print()}
            className="gap-1.5 bg-emerald-700 hover:bg-emerald-800"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'প্রিন্ট ফিল্ড শীট' : 'Print Field Sheet'}</span>
          </Button>
        </div>
      </div>

      {/* Sheet Route Tabs matching prototype 9. Sheet Download */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-print custom-scrollbar">
        {sheetTabs.map((st) => (
          <button
            key={st.route}
            onClick={() => setActiveRoute(st.route)}
            className={`px-3 py-1.5 rounded-xl font-semibold whitespace-nowrap transition ${
              activeRoute === st.route
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            {language === 'bn' ? st.bn : st.label}
          </button>
        ))}
      </div>

      {/* Official Printable Table matching prototype lines 2484-2494 */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-300 font-bold text-slate-800">
              <th className="p-2.5">SL</th>
              <th className="p-2.5">Account No</th>
              <th className="p-2.5">Customer Name</th>
              <th className="p-2.5">Mobile</th>
              <th className="p-2.5">Somity/Group</th>
              <th className="p-2.5 text-right">Savings Target</th>
              <th className="p-2.5 text-right">Loan Inst.</th>
              <th className="p-2.5 text-center">Collector Signature</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {displayedMembers.map((m, idx) => (
              <tr key={m.accountNo} className="hover:bg-slate-50 transition">
                <td className="p-2.5 font-semibold text-slate-600">{idx + 1}</td>
                <td className="p-2.5 font-mono font-bold text-emerald-800">{m.accountNo}</td>
                <td className="p-2.5 font-semibold text-slate-900">{m.name}</td>
                <td className="p-2.5 font-mono text-slate-600">{m.mobile}</td>
                <td className="p-2.5 text-slate-700">{m.somity}</td>
                <td className="p-2.5 text-right font-mono font-bold text-slate-900">৳ {formatBDT(m.generalTarget)}</td>
                <td className="p-2.5 text-right font-mono font-bold text-sky-800">৳ 575.00</td>
                <td className="p-2.5 text-center text-slate-400 font-mono">________________</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pt-8 border-t flex justify-between text-xs text-slate-500 print:flex hidden">
        <div>মাঠ কর্মকর্তার স্বাক্ষর: ____________________</div>
        <div>শাখা ব্যবস্থাপক: ____________________</div>
      </div>
    </div>
  );
};
