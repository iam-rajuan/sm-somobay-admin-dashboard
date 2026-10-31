'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Button } from '@/components/ui/Button';
import { Printer } from 'lucide-react';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';

interface ReportsModuleViewProps {
  route?: string;
}

export const ReportsModuleView: React.FC<ReportsModuleViewProps> = ({
  route = '/reports/collection_report',
}) => {
  const { language, metrics, loans, members, vouchers, dpsList, fdrList, formatMoney, formatNum, formatDt } = useErp();
  const isBn = language === 'bn';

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
    { labelBn: 'দৈনিক আদায় রিপোর্ট', labelEn: 'Daily Collection Report', route: '/reports/collection_report' },
    { labelBn: 'ঋণ বকেয়া ও খেলাপী তালিকা', labelEn: 'Loan Arrears & Default List', route: '/reports/loan_due_report' },
    { labelBn: 'আজকের ঋণ খেলাপী', labelEn: 'Today Overdue Loans', route: '/reports/daily_due_loan_report' },
    { labelBn: 'সাপ্তাহিক বকেয়া কিস্তি', labelEn: 'Weekly Overdue Installments', route: '/reports/weekly_due_loan_report' },
    { labelBn: 'ঋণ আদায় হার শতকরা (KPI)', labelEn: 'Recovery Rate % (KPI)', route: '/reports/loan_recovery_percentage_report' },
    { labelBn: 'উদ্বৃত্তপত্র (Balance Sheet)', labelEn: 'Balance Sheet Statement', route: '/reports/balance_sheet' },
    { labelBn: 'লাভ-লোকসান বিবরণী', labelEn: 'Profit & Loss Statement', route: '/reports/today_profit_loss' },
    { labelBn: 'রোকড় বহি (Cash Book)', labelEn: 'Daily Cash Book Ledger', route: '/reports/cash_book' },
    { labelBn: 'রেওয়ামিল (Trial Balance)', labelEn: 'Trial Balance Statement', route: '/reports/trial_balance' },
    { labelBn: 'ব্যাংক হিসাব বিবরণী', labelEn: 'Bank Account Statement', route: '/reports/bank_statement' },
    { labelBn: 'সদস্য ব্যালেন্স লেজার', labelEn: 'Member Balance Ledger', route: '/reports/member_balance' },
    { labelBn: 'সাধারণ খতিয়ান (General Ledger)', labelEn: 'General Ledger Report', route: '/reports/general_ledger' },
  ];

  const isFinancialStatement =
    selectedReport === '/reports/balance_sheet' ||
    selectedReport === '/reports/trial_balance' ||
    selectedReport === '/reports/today_profit_loss' ||
    selectedReport === '/reports/cash_book' ||
    selectedReport === '/reports/general_ledger';

  // Filter loans for due reports
  const activeLoans =
    selectedSomity === 'ALL' ? loans : loans.filter((l) => l.somity === selectedSomity);

  const dueLoanColumns: Column<any>[] = [
    {
      key: 'id',
      header: isBn ? 'ঋণ আইডি / হিসাব নং' : 'Loan ID / Account No',
      render: (l) => <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-[13px]">{l.id}</span>,
    },
    {
      key: 'customerName',
      header: isBn ? 'সদস্যের নাম' : 'Member Name',
      render: (l) => <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-[13.5px]">{l.customerName}</span>,
    },
    {
      key: 'somity',
      header: isBn ? 'কেন্দ্র ও সমিতি' : 'Center / Group',
      render: (l) => <span className="text-slate-600 dark:text-slate-400 text-xs sm:text-[13px]">{l.somity}</span>,
    },
    {
      key: 'scheme',
      header: isBn ? 'স্কিম' : 'Scheme',
      render: (l) => <span className="text-slate-700 dark:text-slate-300 text-xs sm:text-[13px]">{l.scheme}</span>,
    },
    {
      key: 'totalLoan',
      header: isBn ? 'মোট বিতরণ ঋণ' : 'Disbursed Loan',
      align: 'right',
      render: (l) => <span className="font-financial text-slate-800 dark:text-slate-200 text-xs sm:text-sm">{formatMoney(l.totalLoan)}</span>,
    },
    {
      key: 'installmentAmount',
      header: isBn ? 'কিস্তি অংক' : 'Installment Target',
      align: 'right',
      render: (l) => <span className="font-financial text-slate-700 dark:text-slate-300 text-xs sm:text-sm">{formatMoney(l.installmentAmount)}</span>,
    },
    {
      key: 'totalPaid',
      header: isBn ? 'আদায়কৃত জমা' : 'Collected Amount',
      align: 'right',
      render: (l) => <span className="font-financial text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm">{formatMoney(l.totalPaid)}</span>,
    },
    {
      key: 'due',
      header: isBn ? 'বকেয়া পরিমাণ (Due)' : 'Outstanding Due',
      align: 'right',
      render: (l) => <span className="font-financial font-semibold text-rose-600 dark:text-rose-400 text-xs sm:text-sm">{formatMoney(l.due)}</span>,
    },
    {
      key: 'recoveryRate',
      header: isBn ? 'আদায় হার %' : 'Recovery %',
      align: 'center',
      render: (l) => (
        <span className="font-bold text-xs sm:text-[13px] text-emerald-700 dark:text-emerald-400 font-financial">
          {formatNum(Math.round((l.totalPaid / l.totalLoan) * 100))}%
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="bg-white dark:bg-[#0b1324] p-3.5 sm:p-4 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3.5 flex-wrap">
          <div className="flex items-center gap-2 text-xs sm:text-[13px]">
            <span className="text-slate-600 dark:text-slate-400 font-medium">{isBn ? 'হতে:' : 'From:'}</span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="h-9 rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-mono text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-[13px]">
            <span className="text-slate-600 dark:text-slate-400 font-medium">{isBn ? 'পর্যন্ত:' : 'To:'}</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="h-9 rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-mono text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-[13px]">
            <span className="text-slate-600 dark:text-slate-400 font-medium">{isBn ? 'সমিতি / কেন্দ্র:' : 'Center:'}</span>
            <select
              value={selectedSomity}
              onChange={(e) => setSelectedSomity(e.target.value)}
              className="h-9 rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs sm:text-[13px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none cursor-pointer"
            >
              <option value="ALL">{isBn ? 'সকল কেন্দ্র (All)' : 'All Centers'}</option>
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="h-9 px-3.5 text-xs sm:text-[13px] font-medium rounded-md gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{isBn ? 'প্রিন্ট স্টেটমেন্ট' : 'Print Statement'}</span>
          </Button>
        </div>
      </div>

      {/* Report Switcher Pills */}
      <div className="bg-white dark:bg-[#0b1324] p-3 sm:p-3.5 rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-wrap gap-2 no-print">
        {reportPills.map((rp) => (
          <button
            key={rp.route}
            onClick={() => setSelectedReport(rp.route)}
            className={`px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-medium transition cursor-pointer ${
              selectedReport === rp.route
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {isBn ? rp.labelBn : rp.labelEn}
          </button>
        ))}
      </div>

      {/* RENDER 1: DOUBLE-ENTRY BALANCE SHEET & AUDIT STATEMENT */}
      {isFinancialStatement ? (
        <div className="bg-white dark:bg-[#0f172a] rounded-lg border border-slate-200/90 dark:border-slate-800 shadow-xs p-6 sm:p-7 space-y-6">
          <div className="text-center border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isBn ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
              {isBn ? 'রেজিঃ' : 'Reg:'} {ORGANIZATION_PROFILE.regNumber} • {isBn ? ORGANIZATION_PROFILE.headOffice : 'Tangail'}
            </p>
            <h4 className="text-sm sm:text-base font-bold text-emerald-800 dark:text-emerald-400 underline mt-1.5">
              {selectedReport === '/reports/balance_sheet'
                ? (isBn ? 'আর্থিক স্থিতিপত্র ও উদ্বৃত্তপত্র (Balance Sheet)' : 'Balance Sheet & Financial Position Statement')
                : selectedReport === '/reports/trial_balance'
                ? (isBn ? 'রেওয়ামিল বিবরণী (Trial Balance Statement)' : 'Trial Balance Statement')
                : selectedReport === '/reports/cash_book'
                ? (isBn ? 'দৈনিক রোকড় বহি (Cash Book Ledger)' : 'Daily Cash Book Ledger')
                : (isBn ? 'লাভ-লোকসান হিসাব (Profit & Loss Statement)' : 'Statement of Profit & Loss')}
            </h4>
            <div className="text-xs font-mono text-slate-400 dark:text-slate-500 mt-1">
              {isBn ? 'হিসাবকাল:' : 'Period:'} {formatDt(fromDate)} {isBn ? 'হতে' : 'to'} {formatDt(toDate)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Assets / Debits */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden shadow-sm">
              <div className="bg-slate-900 dark:bg-slate-800 text-white font-bold px-4 py-3 text-xs sm:text-[13px] flex justify-between">
                <span>{isBn ? 'সম্পদ ও ডেবিট খাতসমূহ' : 'Assets & Inflows'}</span>
                <span>{isBn ? 'পরিমাণ (BDT)' : 'Amount (BDT)'}</span>
              </div>
              <table className="w-full text-xs sm:text-[13.5px]">
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'নগদ তহবিল (ভল্ট ক্যাশ)' : 'Cash in Hand (Vault)'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial font-bold dark:text-slate-100">{formatMoney(metrics.cashInHand)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'সক্রিয় ঋণ পোর্টফোলিও প্রাপ্যতা' : 'Active Micro-Loan Portfolio'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(metrics.loanBalance)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'সিসি ঋণ পোর্টফোলিও' : 'CC Loan Portfolio'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(metrics.ccLoanAmount)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'বাণিজ্যিক ব্যাংক নগদ স্থিতি' : 'Commercial Bank Balance'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(125000)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'স্থায়ী সম্পত্তি মূল্যায়ন' : 'Fixed Assets Valuation'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(215000)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'বিতরণকৃত এফডিআর মুনাফা সমন্বয়' : 'Disbursed FDR Profit'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(metrics.distributedFdrProfit)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'সাধারণ পরিচালনা ব্যয়' : 'Operating Expenses'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial text-rose-600 dark:text-rose-400 font-bold">{formatMoney(metrics.generalExpense)}</td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-100 dark:bg-slate-800/80 font-bold border-t border-slate-200 dark:border-slate-700">
                  <tr>
                    <td className="px-4 py-3.5 text-slate-900 dark:text-white font-bold">{isBn ? 'সর্বমোট সম্পদ ও খরচ:' : 'Total Assets & Debits:'}</td>
                    <td className="px-4 py-3.5 text-right font-financial text-emerald-800 dark:text-emerald-400 text-sm sm:text-base font-semibold">
                      {formatMoney(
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
            <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden shadow-sm">
              <div className="bg-slate-900 dark:bg-slate-800 text-white font-bold px-4 py-3 text-xs sm:text-[13px] flex justify-between">
                <span>{isBn ? 'দায় ও ক্রেডিট খাতসমূহ' : 'Liabilities & Funds'}</span>
                <span>{isBn ? 'পরিমাণ (BDT)' : 'Amount (BDT)'}</span>
              </div>
              <table className="w-full text-xs sm:text-[13.5px]">
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'এফডিআর মেয়াদী আমানত দায়' : 'FDR Fixed Deposit Principal'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial font-bold dark:text-slate-100">{formatMoney(metrics.fdrDeposited)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'সাধারণ সঞ্চয় হিসাব দায়' : 'General Savings Liability'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(metrics.generalSavings)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'বিশেষ সঞ্চয় স্থিতি' : 'Special Savings Balance'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(metrics.specialSavings)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'ডিপিএস আমানত দায়' : 'DPS Savings Liability'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(metrics.dpsBalance)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'সদস্য শেয়ার মূলধন' : 'Member Share Capital'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(metrics.shareBalance)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'কল্যাণ ও বিমা তহবিল সংস্থান' : 'Insurance & Welfare Fund'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial dark:text-slate-100">{formatMoney(metrics.insuranceCollection)}</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isBn ? 'ঋণ হতে অর্জিত নিট মুনাফা' : 'Interest Earned on Loans'}
                    </td>
                    <td className="px-4 py-3 text-right font-financial text-emerald-700 dark:text-emerald-400 font-bold">{formatMoney(metrics.profitOnLoan)}</td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-100 dark:bg-slate-800/80 font-bold border-t border-slate-200 dark:border-slate-700">
                  <tr>
                    <td className="px-4 py-3.5 text-slate-900 dark:text-white font-bold">{isBn ? 'সর্বমোট দায় ও তহবিল:' : 'Total Liabilities & Funds:'}</td>
                    <td className="px-4 py-3.5 text-right font-financial text-emerald-800 dark:text-emerald-400 text-sm sm:text-base font-semibold">
                      {formatMoney(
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
            <span>{isBn ? 'প্রস্তুতকারীর স্বাক্ষর' : 'Prepared By'}</span>
            <span>{isBn ? 'হিসাবরক্ষক (Accountant)' : 'Accountant'}</span>
            <span>{isBn ? 'ব্যবস্থাপক ও নিরীক্ষক (Auditor Seal)' : 'Manager / Auditor'}</span>
          </div>
        </div>
      ) : (
        /* RENDER 2: MASTER ARREARS & DUE LOANS DATAGRID */
        <DataGrid
          data={activeLoans}
          columns={dueLoanColumns}
          searchPlaceholder={isBn ? 'ঋণ হিসাব নং বা সদস্যের নাম দিয়ে খুঁজুন...' : 'Search loan ID or customer...'}
          exportFilename={`due_loans_report_${selectedSomity}`}
        />
      )}
    </div>
  );
};
