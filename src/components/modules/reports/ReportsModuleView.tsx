'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { FileSpreadsheet, Printer, Filter, ShieldCheck, Download } from 'lucide-react';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';

interface ReportsModuleViewProps {
  route?: string;
}

export const ReportsModuleView: React.FC<ReportsModuleViewProps> = ({ route }) => {
  const { language, metrics, loans, members } = useErp();
  const [selectedReport, setSelectedReport] = useState<string>(route || '/reports/collection_report');
  const [selectedSomity, setSelectedSomity] = useState<string>('ALL');

  const reportTypes = [
    { label: 'আদায় রিপোর্ট (Collection Report)', route: '/reports/collection_report' },
    { label: 'ঋণ বকেয়া ও খেলাপী রিপোর্ট (Loan Due Report)', route: '/reports/loan_due_report' },
    { label: 'সাপ্তাহিক বকেয়া কিস্তি তালিকা (Weekly Due Report)', route: '/reports/weekly_due_loan_report' },
    { label: 'ঋণ আদায় হার শতকরা (Loan Recovery KPI)', route: '/reports/loan_recovery_percentage_report' },
    { label: 'উদ্বৃত্তপত্র / ব্যালেন্স শীট (Balance Sheet)', route: '/reports/balance_sheet' },
    { label: 'লাভ-লোকসান হিসাব (Profit & Loss)', route: '/reports/today_profit_loss' },
    { label: 'রোকড় বহি / ক্যাশ বুক (Cash Book)', route: '/reports/cash_book' },
  ];

  // Active loans for due reports
  const activeLoans =
    selectedSomity === 'ALL' ? loans : loans.filter((l) => l.somity === selectedSomity);

  const dueLoanColumns: Column<any>[] = [
    { key: 'id', header: 'ঋণ আইডি / হিসাব নং', render: (l) => <span className="font-mono font-bold text-slate-800 text-xs">{l.id}</span> },
    { key: 'customerName', header: 'সদস্যের নাম', render: (l) => <span className="font-bold text-slate-900 text-xs">{l.customerName}</span> },
    { key: 'somity', header: 'কেন্দ্র ও সমিতি', render: (l) => <span className="text-slate-600 text-xs">{l.somity}</span> },
    { key: 'totalLoan', header: 'মোট ঋণ', render: (l) => <span className="font-mono text-slate-800 text-xs">{formatBDT(l.totalLoan)}</span> },
    { key: 'totalPaid', header: 'আদায়কৃত জমা', render: (l) => <span className="font-mono text-emerald-700 text-xs">{formatBDT(l.totalPaid)}</span> },
    { key: 'due', header: 'বকেয়া পরিমাণ (Due)', render: (l) => <span className="font-mono font-bold text-rose-700 text-xs">{formatBDT(l.due)}</span> },
    { key: 'recoveryRate', header: 'আদায় হার %', render: (l) => (
      <span className="font-bold text-xs text-sky-700">
        {Math.round((l.totalPaid / l.totalLoan) * 100)}%
      </span>
    )},
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <FileSpreadsheet className="w-4 h-4" />
            <span>আর্থিক ও অডিট প্রতিবেদন শাখা</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            {language === 'bn' ? 'সমিতির অডিট ও খতিয়ান প্রতিবেদন (Reports & Audit)' : 'Financial Reports & Auditing'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            সাপ্তাহিক ও মাসিক কিস্তি আদায়, ঋণ বকেয়া, ব্যালেন্স শীট ও লাভ-লোকসান হিসাব।
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => window.print()} className="gap-1.5">
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট রিপোর্ট</span>
          </Button>
        </div>
      </div>

      {/* Report Selector Pills */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-wrap gap-2">
        {reportTypes.map((rt) => (
          <button
            key={rt.route}
            onClick={() => setSelectedReport(rt.route)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              selectedReport === rt.route
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
            }`}
          >
            {rt.label}
          </button>
        ))}
      </div>

      {/* Render selected report content */}
      {selectedReport.includes('balance_sheet') ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-4">
          <div className="text-center border-b pb-3">
            <h3 className="font-bold text-base text-slate-900">{ORGANIZATION_PROFILE.nameBn}</h3>
            <p className="text-xs text-slate-500">উদ্বৃত্তপত্র / ব্যালেন্স শীট (Balance Sheet as on {new Date().toLocaleDateString('en-GB')})</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Assets */}
            <div className="space-y-2 border-r border-slate-100 pr-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-800 bg-emerald-50 p-2 rounded">
                সম্পদ সমূহ (Assets)
              </h4>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-1.5 flex justify-between"><span>নগদ তহবিল (ক্যাশ):</span><span className="font-mono font-bold">{formatBDT(metrics.cashInHand)}</span></div>
                <div className="py-1.5 flex justify-between"><span>ঋণ গ্রহীতাদের নিকট বকেয়া আসল:</span><span className="font-mono font-bold">{formatBDT(metrics.loanBalance)}</span></div>
                <div className="py-1.5 flex justify-between"><span>সিসি ঋণ স্থিতি:</span><span className="font-mono font-bold">{formatBDT(metrics.ccLoanAmount)}</span></div>
                <div className="py-1.5 flex justify-between"><span>সমিতির স্থায়ী সম্পদ:</span><span className="font-mono font-bold">৳৩,০২,০০০</span></div>
                <div className="py-2 flex justify-between font-bold border-t-2 text-emerald-900">
                  <span>সর্বমোট সম্পদ (Total Assets):</span>
                  <span className="font-mono">{formatBDT(metrics.cashInHand + metrics.loanBalance + metrics.ccLoanAmount + 302000)}</span>
                </div>
              </div>
            </div>

            {/* Liabilities & Equity */}
            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-rose-800 bg-rose-50 p-2 rounded">
                দায় ও শেয়ার মূলধন (Liabilities & Equity)
              </h4>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-1.5 flex justify-between"><span>সদস্য সাধারণ সঞ্চয় আমানত:</span><span className="font-mono font-bold">{formatBDT(metrics.generalSavings)}</span></div>
                <div className="py-1.5 flex justify-between"><span>বিশেষ সঞ্চয় আমানত:</span><span className="font-mono font-bold">{formatBDT(metrics.specialSavings)}</span></div>
                <div className="py-1.5 flex justify-between"><span>ডিপিএস আমানত তহবিল:</span><span className="font-mono font-bold">{formatBDT(metrics.dpsBalance)}</span></div>
                <div className="py-1.5 flex justify-between"><span>এফডিআর আমানত দায়:</span><span className="font-mono font-bold">{formatBDT(metrics.fdrDeposited)}</span></div>
                <div className="py-1.5 flex justify-between"><span>সদস্য শেয়ার মূলধন:</span><span className="font-mono font-bold">{formatBDT(metrics.shareBalance)}</span></div>
                <div className="py-2 flex justify-between font-bold border-t-2 text-rose-900">
                  <span>সর্বমোট দায় ও তহবিল:</span>
                  <span className="font-mono">{formatBDT(metrics.generalSavings + metrics.specialSavings + metrics.dpsBalance + metrics.fdrDeposited + metrics.shareBalance)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <DataGrid
          title="বকেয়া কিস্তি ও ঋণ আদায় খতিয়ান বিবরণী"
          data={activeLoans}
          columns={dueLoanColumns}
          searchPlaceholder="ঋণ আইডি বা সদস্যের নাম দিয়ে খুঁজুন..."
        />
      )}
    </div>
  );
};

