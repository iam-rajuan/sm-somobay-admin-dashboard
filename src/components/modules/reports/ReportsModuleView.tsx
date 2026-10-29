'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { formatBDT, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import {
  FileSpreadsheet,
  Printer,
  Filter,
  ShieldCheck,
  Download,
  Calendar,
  Layers,
  Scale,
  TrendingUp,
} from 'lucide-react';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';

interface ReportsModuleViewProps {
  route?: string;
}

export const ReportsModuleView: React.FC<ReportsModuleViewProps> = ({
  route = '/reports/collection_report',
}) => {
  const { language, metrics, loans, members, vouchers, dpsList, fdrList } = useErp();

  const [selectedReport, setSelectedReport] = useState<string>(route);
  const [selectedSomity, setSelectedSomity] = useState<string>('ALL');
  const [fromDate, setFromDate] = useState<string>('2026-01-01');
  const [toDate, setToDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Keep state in sync with URL / route prop
  useEffect(() => {
    if (route) {
      setSelectedReport(route);
    }
  }, [route]);

  const reportPills = [
    { label: 'দৈনিক আদায় রিপোর্ট', route: '/reports/collection_report' },
    { label: 'ঋণ বকেয়া ও খেলাপী তালিকা', route: '/reports/loan_due_report' },
    { label: 'আজকের ঋণ খেলাপী', route: '/reports/daily_due_loan_report' },
    { label: 'সাপ্তাহিক বকেয়া কিস্তি', route: '/reports/weekly_due_loan_report' },
    { label: 'ঋণ আদায় হার শতকরা (KPI)', route: '/reports/loan_recovery_percentage_report' },
    { label: 'উদ্বৃত্তপত্র (Balance Sheet)', route: '/reports/balance_sheet' },
    { label: 'লাভ-লোকসান বিবরণী', route: '/reports/today_profit_loss' },
    { label: 'রোকড় বহি (Cash Book)', route: '/reports/cash_book' },
    { label: 'রেওয়ামিল (Trial Balance)', route: '/reports/trial_balance' },
    { label: 'ব্যাংক হিসাব বিবরণী', route: '/reports/bank_statement' },
    { label: 'সদস্য ব্যালেন্স লেজার', route: '/reports/member_balance' },
    { label: 'সাধারণ খতিয়ান (General Ledger)', route: '/reports/general_ledger' },
  ];

  const isFinancialStatement =
    selectedReport === '/reports/balance_sheet' ||
    selectedReport === '/reports/trial_balance' ||
    selectedReport === '/reports/today_profit_loss' ||
    selectedReport === '/reports/cash_book' ||
    selectedReport === '/reports/general_ledger';

  const currentReportTitle = reportPills.find((rp) => rp.route === selectedReport)?.label || 'আর্থিক খতিয়ান ও অডিট প্রতিবেদন';

  // Filter loans for due reports
  const activeLoans =
    selectedSomity === 'ALL' ? loans : loans.filter((l) => l.somity === selectedSomity);

  const dueLoanColumns: Column<any>[] = [
    {
      key: 'id',
      header: 'ঋণ আইডি / হিসাব নং',
      render: (l) => <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs">{l.id}</span>,
    },
    {
      key: 'customerName',
      header: 'সদস্যের নাম',
      render: (l) => <span className="font-bold text-slate-900 dark:text-white text-xs">{l.customerName}</span>,
    },
    {
      key: 'somity',
      header: 'কেন্দ্র ও সমিতি',
      render: (l) => <span className="text-slate-600 dark:text-slate-400 text-xs">{l.somity}</span>,
    },
    {
      key: 'scheme',
      header: 'স্কিম',
      render: (l) => <span className="text-slate-700 dark:text-slate-300 text-xs">{l.scheme}</span>,
    },
    {
      key: 'totalLoan',
      header: 'মোট বিতরণ ঋণ',
      align: 'right',
      render: (l) => <span className="font-mono text-slate-800 dark:text-slate-200 text-xs">{formatBDT(l.totalLoan)}</span>,
    },
    {
      key: 'installmentAmount',
      header: 'কিস্তি অংক',
      align: 'right',
      render: (l) => <span className="font-mono text-slate-700 dark:text-slate-300 text-xs">{formatBDT(l.installmentAmount)}</span>,
    },
    {
      key: 'totalPaid',
      header: 'আদায়কৃত জমা',
      align: 'right',
      render: (l) => <span className="font-mono text-emerald-700 dark:text-emerald-400 text-xs">{formatBDT(l.totalPaid)}</span>,
    },
    {
      key: 'due',
      header: 'বকেয়া পরিমাণ (Due)',
      align: 'right',
      render: (l) => <span className="font-mono font-bold text-rose-600 dark:text-rose-400 text-xs">{formatBDT(l.due)}</span>,
    },
    {
      key: 'recoveryRate',
      header: 'আদায় হার %',
      align: 'center',
      render: (l) => (
        <span className="font-bold text-xs text-emerald-700 dark:text-emerald-400 font-mono">
          {Math.round((l.totalPaid / l.totalLoan) * 100)}%
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs no-print">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <FileSpreadsheet className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {currentReportTitle}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            শাখা: MB (এলেঙ্গা প্রধান কার্যালয়) • সময়সীমা: {fromDate} হতে {toDate} পর্যন্ত।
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
            <span>প্রিন্ট স্টেটমেন্ট (Print)</span>
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-[#0f172a] p-4 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">হতে:</span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">পর্যন্ত:</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-2 py-1 font-mono text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">সমিতি / কেন্দ্র:</span>
            <select
              value={selectedSomity}
              onChange={(e) => setSelectedSomity(e.target.value)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-2 py-1 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="ALL">সকল কেন্দ্র (All Somities)</option>
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
          মোট রেকর্ড: <strong className="text-slate-900 dark:text-white">{activeLoans.length}</strong> টি
        </div>
      </div>

      {/* Report Switcher Pills */}
      <div className="bg-white dark:bg-[#0f172a] p-3 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs flex flex-wrap gap-2 no-print">
        {reportPills.map((rp) => (
          <button
            key={rp.route}
            onClick={() => setSelectedReport(rp.route)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              selectedReport === rp.route
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700'
            }`}
          >
            {rp.label}
          </button>
        ))}
      </div>

      {/* RENDER 1: DOUBLE-ENTRY BALANCE SHEET & AUDIT STATEMENT (Prototype lines 2382-2419) */}
      {isFinancialStatement ? (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-6 space-y-6">
          <div className="text-center border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{ORGANIZATION_PROFILE.nameBn}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              রেজিঃ {ORGANIZATION_PROFILE.regNumber} • {ORGANIZATION_PROFILE.headOffice}
            </p>
            <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-400 underline mt-1">
              {selectedReport === '/reports/balance_sheet'
                ? 'আর্থিক স্থিতিপত্র ও উদ্বৃত্তপত্র (Balance Sheet)'
                : selectedReport === '/reports/trial_balance'
                ? 'রেওয়ামিল বিবরণী (Trial Balance Statement)'
                : selectedReport === '/reports/cash_book'
                ? 'দৈনিক রোকড় বহি (Cash Book Ledger)'
                : 'লাভ-লোকসান হিসাব (Profit & Loss Statement)'}
            </h4>
            <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-0.5">
              হিসাবকাল: {fromDate} হতে {toDate} পর্যন্ত
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Assets / Debits */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <div className="bg-slate-900 dark:bg-slate-800 text-white font-bold p-3 text-xs flex justify-between">
                <span>সম্পদ ও ডেবিট খাতসমূহ (Assets & Inflows)</span>
                <span>পরিমাণ (BDT)</span>
              </div>
              <table className="w-full text-xs">
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">নগদ তহবিল (ভল্ট ক্যাশ)</td>
                    <td className="p-3 text-right font-mono font-bold dark:text-slate-100">{formatBDT(metrics.cashInHand)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">সক্রিয় ঋণ পোর্টফোলিও প্রাপ্যতা</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">{formatBDT(metrics.loanBalance)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">সিসি ঋণ পোর্টফোলিও (CC Loans)</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">{formatBDT(metrics.ccLoanAmount)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">বাণিজ্যিক ব্যাংক নগদ স্থিতি</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">৳ ১,২৫,০০০.০০</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">স্থায়ী সম্পত্তি মূল্যায়ন (Fixed Assets)</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">৳ ২,১৫,০০০.০০</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">বিতরণকৃত এফডিআর মুনাফা সমন্বয়</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">{formatBDT(metrics.distributedFdrProfit)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">সাধারণ পরিচালনা ব্যয় (Expenses)</td>
                    <td className="p-3 text-right font-mono text-rose-600 dark:text-rose-400">{formatBDT(metrics.generalExpense)}</td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-100 dark:bg-slate-800/80 font-bold border-t border-slate-200 dark:border-slate-700">
                  <tr>
                    <td className="p-3 text-slate-900 dark:text-white">সর্বমোট সম্পদ ও খরচ:</td>
                    <td className="p-3 text-right font-mono text-emerald-800 dark:text-emerald-400 text-sm">
                      {formatBDT(
                        metrics.cashInHand +
                          metrics.loanBalance +
                          metrics.ccLoanAmount +
                          125000 +
                          215000 +
                          metrics.distributedFdrProfit +
                          metrics.generalExpense
                      )}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Liabilities / Credits */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <div className="bg-slate-900 dark:bg-slate-800 text-white font-bold p-3 text-xs flex justify-between">
                <span>দায় ও ক্রেডিট খাতসমূহ (Liabilities & Credits)</span>
                <span>পরিমাণ (BDT)</span>
              </div>
              <table className="w-full text-xs">
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">এফডিআর মেয়াদী আমানত দায় (FDR Principal)</td>
                    <td className="p-3 text-right font-mono font-bold dark:text-slate-100">{formatBDT(metrics.fdrDeposited)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">সাধারণ সঞ্চয় হিসাব দায় (General Savings)</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">{formatBDT(metrics.generalSavings)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">বিশেষ সঞ্চয় স্থিতি (Special Savings)</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">{formatBDT(metrics.specialSavings)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">ডিপিএস আমানত দায় (DPS Pool)</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">{formatBDT(metrics.dpsBalance)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">সদস্য শেয়ার মূলধন (Equity Capital)</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">{formatBDT(metrics.shareBalance)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">কল্যাণ ও বিমা তহবিল সংস্থান</td>
                    <td className="p-3 text-right font-mono dark:text-slate-100">{formatBDT(metrics.insuranceCollection)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">ঋণ হতে অর্জিত নিট মুনাফা (Profit on Loan)</td>
                    <td className="p-3 text-right font-mono text-emerald-700 dark:text-emerald-400 font-bold">{formatBDT(metrics.profitOnLoan)}</td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-100 dark:bg-slate-800/80 font-bold border-t border-slate-200 dark:border-slate-700">
                  <tr>
                    <td className="p-3 text-slate-900 dark:text-white">সর্বমোট দায় ও তহবিল:</td>
                    <td className="p-3 text-right font-mono text-emerald-800 dark:text-emerald-400 text-sm">
                      {formatBDT(
                        metrics.fdrDeposited +
                          metrics.generalSavings +
                          metrics.specialSavings +
                          metrics.dpsBalance +
                          metrics.shareBalance +
                          metrics.insuranceCollection +
                          metrics.profitOnLoan
                      )}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>প্রস্তুতকারীর স্বাক্ষর</span>
            <span>হিসাবরক্ষক (Accountant)</span>
            <span>ব্যবস্থাপক ও নিরীক্ষক (Auditor Seal)</span>
          </div>
        </div>
      ) : (
        /* RENDER 2: MASTER ARREARS & DUE LOANS DATAGRID */
        <DataGrid
          data={activeLoans}
          columns={dueLoanColumns}
          searchPlaceholder="ঋণ হিসাব নং বা সদস্যের নাম দিয়ে খুঁজুন..."
          exportFilename={`due_loans_report_${selectedSomity}`}
        />
      )}
    </div>
  );
};
