'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import { normalizeNumericInput } from '@/lib/localization';
import { Save, Printer } from 'lucide-react';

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
  const { language, members, loans, dpsList, collectSavings, collectInstallment, collectDps, showToast, formatMoney, formatNum } = useErp();
  const isBn = language === 'bn';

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

  const handleRowChange = (index: number, field: keyof BatchRowData, rawVal: string) => {
    const val = parseFloat(normalizeNumericInput(rawVal)) || 0;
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
      showToast(isBn ? 'এই কেন্দ্রে কোনো সদস্য নেই!' : 'No members found in this center!', 'warning');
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
      isBn
        ? `ব্যাচ আদায় সফল! "${selectedSomity}" কেন্দ্রের ${formatNum(processedCount)} জন সদস্যের মোট ${formatMoney(grandTotal)} জমা সম্পন্ন হয়েছে।`
        : `Batch collection complete! Total ${formatMoney(grandTotal)} collected from ${formatNum(processedCount)} members in "${selectedSomity}".`,
      'success'
    );
  };

  return (
    <div className="space-y-4">
      {/* Integrated Somity & Date Selector Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-3.5 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 flex-1 flex-wrap">
          <div className="flex-1 min-w-[220px]">
            <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
              {isBn ? 'সমিতি / কেন্দ্র' : 'Center / Group'}
            </label>
            <select
              value={selectedSomity}
              onChange={(e) => setSelectedSomity(e.target.value)}
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-[13px] font-bold text-slate-900 dark:text-slate-100 bg-slate-50/80 dark:bg-slate-900 focus:outline-none focus:border-emerald-600 shadow-2xs"
            >
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="w-full sm:w-44">
            <label className="block text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-1">
              {isBn ? 'আদায়ের তারিখ' : 'Collection Date'}
            </label>
            <input
              type="date"
              value={collectionDate}
              onChange={(e) => setCollectionDate(e.target.value)}
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs sm:text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 shadow-2xs"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto pt-1 sm:pt-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-xl gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{isBn ? 'প্রিন্ট শীট' : 'Print Sheet'}</span>
          </Button>
        </div>
      </div>

      {/* Batch Collection Spreadsheet Table */}
      <form onSubmit={handleBatchSubmit} className="space-y-4">
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-[13.5px]">
              <thead className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-4 py-3.5 w-12 text-center">#</th>
                  <th className="px-4 py-3.5">{isBn ? 'হিসাব নং' : 'Account No'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'সদস্যের নাম' : 'Member Name'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'ঋণ স্থিতি' : 'Loan Due'}</th>
                  <th className="px-4 py-3.5 w-36">{isBn ? 'ঋণ কিস্তি (৳)' : 'Loan Inst. (৳)'}</th>
                  <th className="px-4 py-3.5 w-36">{isBn ? 'সাধারণ সঞ্চয় (৳)' : 'Gen. Savings (৳)'}</th>
                  <th className="px-4 py-3.5 w-36">{isBn ? 'বিশেষ সঞ্চয় (৳)' : 'Spec. Savings (৳)'}</th>
                  <th className="px-4 py-3.5 w-36">{isBn ? 'ডিপিএস কিস্তি (৳)' : 'DPS Inst. (৳)'}</th>
                  <th className="px-4 py-3.5 text-right">{isBn ? 'মোট (৳)' : 'Total (৳)'}</th>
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
                        <td className="px-4 py-3 text-center text-slate-400 dark:text-slate-500 font-mono">{formatNum(idx + 1)}</td>
                        <td className="px-4 py-3 font-mono font-bold text-emerald-800 dark:text-emerald-400">{row.accountNo}</td>
                        <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">{row.name}</td>
                        <td className="px-4 py-3 font-financial tabular-nums text-slate-500 dark:text-slate-400">
                          {row.loanDue > 0 ? formatMoney(row.loanDue) : '—'}
                        </td>

                        <td className="px-3 py-2">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={row.loanInst}
                            onChange={(e) => handleRowChange(idx, 'loanInst', e.target.value)}
                            className="w-full h-10 bg-slate-50/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-financial tabular-nums font-bold text-slate-800 dark:text-slate-100 text-right focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/20 shadow-2xs"
                            disabled={row.loanDue <= 0}
                          />
                        </td>

                        <td className="px-3 py-2">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={row.savingsAmt}
                            onChange={(e) => handleRowChange(idx, 'savingsAmt', e.target.value)}
                            className="w-full h-10 bg-slate-50/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-financial tabular-nums font-bold text-slate-800 dark:text-slate-100 text-right focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/20 shadow-2xs"
                          />
                        </td>

                        <td className="px-3 py-2">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={row.specialSavingsAmt}
                            onChange={(e) => handleRowChange(idx, 'specialSavingsAmt', e.target.value)}
                            className="w-full h-10 bg-slate-50/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-financial tabular-nums font-bold text-slate-800 dark:text-slate-100 text-right focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/20 shadow-2xs"
                          />
                        </td>

                        <td className="px-3 py-2">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={row.dpsAmt}
                            onChange={(e) => handleRowChange(idx, 'dpsAmt', e.target.value)}
                            className="w-full h-10 bg-slate-50/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-financial tabular-nums font-bold text-slate-800 dark:text-slate-100 text-right focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/20 shadow-2xs"
                          />
                        </td>

                        <td className="px-4 py-3 text-right font-financial tabular-nums font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                          {formatMoney(rowTotal)}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={9} className="p-8 text-center text-slate-400 dark:text-slate-500">
                      {isBn ? 'এই কেন্দ্রে এখনো কোনো সদস্য যুক্ত করা হয়নি।' : 'No members found in this center.'}
                    </td>
                  </tr>
                )}
              </tbody>
              <tfoot className="bg-slate-50 dark:bg-slate-800/80 font-bold text-xs sm:text-sm border-t border-slate-200 dark:border-slate-700">
                <tr>
                  <td colSpan={4} className="px-4 py-3.5 text-right uppercase text-slate-700 dark:text-slate-300 font-bold">
                    {isBn ? 'কেন্দ্রের সর্বমোট আদায় (Grand Total):' : 'Batch Grand Total:'}
                  </td>
                  <td className="px-4 py-3.5 text-right text-slate-900 dark:text-slate-100 font-financial tabular-nums font-bold">{formatMoney(totalLoanCollection)}</td>
                  <td className="px-4 py-3.5 text-right text-emerald-700 dark:text-emerald-400 font-financial tabular-nums font-bold">{formatMoney(totalSavingsCollection)}</td>
                  <td className="px-4 py-3.5 text-right text-slate-900 dark:text-slate-100 font-financial tabular-nums font-bold">{formatMoney(totalSpecialSavings)}</td>
                  <td className="px-4 py-3.5 text-right text-slate-900 dark:text-slate-100 font-financial tabular-nums font-bold">{formatMoney(totalDpsCollection)}</td>
                  <td className="px-4 py-3.5 text-right text-emerald-800 dark:text-emerald-300 font-financial tabular-nums text-sm sm:text-base font-black">
                    {formatMoney(grandTotal)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs gap-3.5">
          <div className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400">
            {isBn ? 'মোট সদস্য:' : 'Total Members:'}{' '}
            <span className="font-bold text-slate-900 dark:text-white">{formatNum(batchRows.length)} {isBn ? 'জন' : 'Members'}</span> • {isBn ? 'সর্বমোট আদায়:' : 'Grand Total:'}{' '}
            <span className="font-bold text-emerald-700 dark:text-emerald-400 font-financial tabular-nums text-sm sm:text-base">{formatMoney(grandTotal)}</span>
          </div>

          <Button
            type="submit"
            size="lg"
            className="h-11 px-8 bg-emerald-700 hover:bg-emerald-800 text-white gap-2 shadow-md rounded-xl text-xs sm:text-sm font-bold cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isBn ? '✓ সকল আদায় এক ক্লিকে সংরক্ষণ করুন (Batch Save)' : '✓ Confirm Batch Collection'}</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
