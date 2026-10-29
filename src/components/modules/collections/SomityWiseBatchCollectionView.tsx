'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import {
  FileSpreadsheet,
  Save,
  Printer,
  CalendarCheck,
  CheckCircle2,
  Users,
  ShieldCheck,
} from 'lucide-react';

interface BatchRowData {
  accountNo: string;
  name: string;
  loanDue: number;
  loanInst: number;
  savingsTarget: number;
  savingsAmt: number;
  specialSavingsAmt: number;
  dpsAmt: number;
}

interface SomityWiseBatchCollectionViewProps {
  route?: string;
}

export const SomityWiseBatchCollectionView: React.FC<SomityWiseBatchCollectionViewProps> = ({
  route = '/credits/somity_wise_installment_collection',
}) => {
  const { language, members, loans, dpsList, collectSavings, collectInstallment, collectDps, showToast } = useErp();

  const isGeneralSavingsMode = route === '/credits/somity_wise_general_savings';
  const isDpsMode = route === '/credits/somity_wise_dps_collection';
  const isLoanInstallmentMode = !isGeneralSavingsMode && !isDpsMode;

  const [selectedSomity, setSelectedSomity] = useState<string>(SOMITY_LIST[0]);
  const [collectionDate, setCollectionDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [batchRows, setBatchRows] = useState<BatchRowData[]>([]);

  // Sync rows when somity changes
  useEffect(() => {
    const centerMembers = members.filter((m) => m.somity === selectedSomity);
    const initialRows: BatchRowData[] = centerMembers.map((m) => {
      const activeLoan = loans.find(
        (l) => l.accountNo.toLowerCase() === m.accountNo.toLowerCase() && l.status === 'Active'
      );
      const activeDps = dpsList.find(
        (d) => d.accountNo.toLowerCase() === m.accountNo.toLowerCase() && d.status === 'Active'
      );

      return {
        accountNo: m.accountNo,
        name: m.name,
        loanDue: activeLoan ? activeLoan.due : 0,
        loanInst: activeLoan ? activeLoan.installmentAmount : 0,
        savingsTarget: m.generalTarget || 200,
        savingsAmt: m.generalTarget || 200,
        specialSavingsAmt: 0,
        dpsAmt: activeDps ? activeDps.perInstallment : 0,
      };
    });

    setBatchRows(initialRows);
  }, [selectedSomity, members, loans, dpsList]);

  const handleRowChange = (index: number, field: keyof BatchRowData, val: number) => {
    const updated = [...batchRows];
    updated[index] = { ...updated[index], [field]: val };
    setBatchRows(updated);
  };

  // Grand totals
  const totalLoanCollection = batchRows.reduce((acc, r) => acc + (Number(r.loanInst) || 0), 0);
  const totalSavingsCollection = batchRows.reduce((acc, r) => acc + (Number(r.savingsAmt) || 0), 0);
  const totalSpecialSavings = batchRows.reduce((acc, r) => acc + (Number(r.specialSavingsAmt) || 0), 0);
  const totalDpsCollection = batchRows.reduce((acc, r) => acc + (Number(r.dpsAmt) || 0), 0);
  const grandTotal = totalLoanCollection + totalSavingsCollection + totalSpecialSavings + totalDpsCollection;

  const handleBatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (batchRows.length === 0) {
      showToast('এই কেন্দ্রে কোনো সদস্য নেই!', 'warning');
      return;
    }

    let processedCount = 0;
    batchRows.forEach((r) => {
      if (r.savingsAmt > 0) collectSavings(r.accountNo, r.savingsAmt, false);
      if (r.specialSavingsAmt > 0) collectSavings(r.accountNo, r.specialSavingsAmt, true);
      if (r.loanInst > 0 && r.loanDue > 0) collectInstallment({ accountNo: r.accountNo, amount: r.loanInst });
      if (r.dpsAmt > 0) collectDps(r.accountNo, r.dpsAmt);
      processedCount++;
    });

    showToast(
      `ব্যাচ আদায় সফল! "${selectedSomity}" কেন্দ্রের ${processedCount} জন সদস্যের মোট ৳${grandTotal.toLocaleString()} জমা সম্পন্ন হয়েছে।`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {isGeneralSavingsMode
              ? 'সমিতি ভিত্তিক সাধারণ সঞ্চয় আদায় শীট'
              : isDpsMode
              ? 'সমিতি ভিত্তিক ডিপিএস কিস্তি আদায় শীট'
              : 'সমিতি ভিত্তিক কিস্তি ও সঞ্চয় আদায় শীট'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            মাঠ কর্মকর্তাদের সাপ্তাহিক মিটিংয়ের সকল সদস্যের কিস্তি ও সঞ্চয় স্প্রেডশীট আকারে দ্রুত এন্ট্রি।
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট শীট</span>
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-[#0f172a] rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <div className="flex-1">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">সমিতি / কেন্দ্র নির্বাচন করুন</label>
          <select
            value={selectedSomity}
            onChange={(e) => setSelectedSomity(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-bold text-slate-900 dark:text-slate-100 bg-emerald-50/40 dark:bg-emerald-950/30 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {SOMITY_LIST.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-48">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">আদায়ের তারিখ</label>
          <input
            type="date"
            value={collectionDate}
            onChange={(e) => setCollectionDate(e.target.value)}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Batch Collection Spreadsheet Table */}
      <form onSubmit={handleBatchSubmit} className="space-y-4">
        <div className="bg-white dark:bg-[#0f172a] rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3 w-12 text-center">#</th>
                  <th className="p-3">হিসাব নং</th>
                  <th className="p-3">সদস্যের নাম</th>
                  <th className="p-3">ঋণ স্থিতি</th>
                  <th className="p-3 w-32">ঋণ কিস্তি (৳)</th>
                  <th className="p-3 w-32">সাধারণ সঞ্চয় (৳)</th>
                  <th className="p-3 w-32">বিশেষ সঞ্চয় (৳)</th>
                  <th className="p-3 w-32">ডিপিএস কিস্তি (৳)</th>
                  <th className="p-3 text-right">মোট (৳)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {batchRows.length > 0 ? (
                  batchRows.map((row, idx) => {
                    const rowTotal =
                      (Number(row.loanInst) || 0) +
                      (Number(row.savingsAmt) || 0) +
                      (Number(row.specialSavingsAmt) || 0) +
                      (Number(row.dpsAmt) || 0);

                    return (
                      <tr key={row.accountNo} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                        <td className="p-3 text-center text-slate-400 dark:text-slate-500 font-mono">{idx + 1}</td>
                        <td className="p-3 font-mono font-semibold text-emerald-800 dark:text-emerald-400">{row.accountNo}</td>
                        <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{row.name}</td>
                        <td className="p-3 font-mono text-slate-500 dark:text-slate-400">
                          {row.loanDue > 0 ? formatBDT(row.loanDue) : '—'}
                        </td>

                        <td className="p-2">
                          <input
                            type="number"
                            value={row.loanInst}
                            onChange={(e) => handleRowChange(idx, 'loanInst', Number(e.target.value))}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2.5 py-1 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 text-right focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/20"
                            disabled={row.loanDue <= 0}
                          />
                        </td>

                        <td className="p-2">
                          <input
                            type="number"
                            value={row.savingsAmt}
                            onChange={(e) => handleRowChange(idx, 'savingsAmt', Number(e.target.value))}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2.5 py-1 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 text-right focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/20"
                          />
                        </td>

                        <td className="p-2">
                          <input
                            type="number"
                            value={row.specialSavingsAmt}
                            onChange={(e) => handleRowChange(idx, 'specialSavingsAmt', Number(e.target.value))}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2.5 py-1 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 text-right focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/20"
                          />
                        </td>

                        <td className="p-2">
                          <input
                            type="number"
                            value={row.dpsAmt}
                            onChange={(e) => handleRowChange(idx, 'dpsAmt', Number(e.target.value))}
                            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2.5 py-1 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 text-right focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/20"
                          />
                        </td>

                        <td className="p-3 text-right font-mono font-bold text-slate-900 dark:text-white">
                          {formatBDT(rowTotal)}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={9} className="p-8 text-center text-slate-400 dark:text-slate-500">
                      এই কেন্দ্রে এখনো কোনো সদস্য যুক্ত করা হয়নি।
                    </td>
                  </tr>
                )}
              </tbody>
              <tfoot className="bg-slate-50 dark:bg-slate-800/80 font-bold text-xs border-t border-slate-200 dark:border-slate-700">
                <tr>
                  <td colSpan={4} className="p-3 text-right uppercase text-slate-700 dark:text-slate-300">
                    কেন্দ্রের সর্বমোট আদায় (Grand Total):
                  </td>
                  <td className="p-3 text-right text-slate-900 dark:text-slate-100 font-mono">{formatBDT(totalLoanCollection)}</td>
                  <td className="p-3 text-right text-emerald-700 dark:text-emerald-400 font-mono">{formatBDT(totalSavingsCollection)}</td>
                  <td className="p-3 text-right text-slate-900 dark:text-slate-100 font-mono">{formatBDT(totalSpecialSavings)}</td>
                  <td className="p-3 text-right text-slate-900 dark:text-slate-100 font-mono">{formatBDT(totalDpsCollection)}</td>
                  <td className="p-3 text-right text-emerald-800 dark:text-emerald-300 font-mono text-sm">
                    {formatBDT(grandTotal)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs gap-3">
          <div className="text-xs text-slate-600 dark:text-slate-400">
            মোট সদস্য: <span className="font-bold text-slate-900 dark:text-white">{batchRows.length} জন</span> • সর্বমোট আদায়:{' '}
            <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono text-sm">{formatBDT(grandTotal)}</span>
          </div>

          <Button
            type="submit"
            size="lg"
            className="bg-emerald-700 hover:bg-emerald-800 gap-2 shadow-md px-8 text-sm font-bold"
          >
            <Save className="w-4 h-4" />
            <span>সকল আদায় এক ক্লিকে সংরক্ষণ করুন (Batch Save)</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

