'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { Button } from '@/components/ui/Button';
import { normalizeNumericInput } from '@/lib/localization';
import { TrendingUp, RefreshCw, Printer, History } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

const MONTHS = [
  { en: 'January', bn: 'জানুয়ারি' },
  { en: 'February', bn: 'ফেব্রুয়ারি' },
  { en: 'March', bn: 'মার্চ' },
  { en: 'April', bn: 'এপ্রিল' },
  { en: 'May', bn: 'মে' },
  { en: 'June', bn: 'জুন' },
  { en: 'July', bn: 'জুলাই' },
  { en: 'August', bn: 'আগস্ট' },
  { en: 'September', bn: 'সেপ্টেম্বর' },
  { en: 'October', bn: 'অক্টোবর' },
  { en: 'November', bn: 'নভেম্বর' },
  { en: 'December', bn: 'ডিসেম্বর' },
];

const YEARS = ['2026', '2025', '2024', '2027'];

const ACCOUNT_TYPES = [
  { en: 'General Account Daily', bn: 'সাধারণ সঞ্চয় দৈনিক' },
  { en: 'General Account Weekly', bn: 'সাধারণ সঞ্চয় সাপ্তাহিক' },
  { en: 'General Account Monthly', bn: 'সাধারণ সঞ্চয় মাসিক' },
  { en: 'Special Savings', bn: 'বিশেষ সঞ্চয় হিসাব' },
];

interface ProfitGeneratorViewProps {
  route?: string;
}

export const ProfitGeneratorView: React.FC<ProfitGeneratorViewProps> = ({
  route = '/voucher/profit_generate_monthly',
}) => {
  const { language, members, updateMember, showToast, formatMoney, formatNum, formatDt } = useErp();
  const isBn = language === 'bn';
  const isHistoryRoute = route === '/voucher/profit_distribution_history';

  // Form states
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [startMonth, setStartMonth] = useState<string>('January');
  const [endMonth, setEndMonth] = useState<string>('October');
  const [year, setYear] = useState<string>('2026');
  const [profitPctStr, setProfitPctStr] = useState<string>('6.0');
  const [accountType, setAccountType] = useState<string>('General Account Weekly');
  const [roundingOption, setRoundingOption] = useState<'WITH' | 'WITHOUT'>('WITH');

  const [running, setRunning] = useState(false);
  const [history, setHistory] = useState<
    Array<{
      date: string;
      accountNo: string;
      customerName: string;
      somity: string;
      balanceBefore: number;
      creditedAmount: number;
      balanceAfter: number;
    }>
  >([
    {
      date: '2026-09-30',
      accountNo: 'SM-2840-001',
      customerName: 'মোঃ রফিকুল ইসলাম',
      somity: 'এলেঙ্গা ১ নং কেন্দ্র (রবিবার)',
      balanceBefore: 12000,
      creditedAmount: 60,
      balanceAfter: 12060,
    },
    {
      date: '2026-09-30',
      accountNo: 'SM-2840-002',
      customerName: 'মোছাঃ পারভীন আক্তার',
      somity: 'পৌজান মহিলা সমিতি (মঙ্গলবার)',
      balanceBefore: 8500,
      creditedAmount: 42.5,
      balanceAfter: 8542.5,
    },
    {
      date: '2026-09-30',
      accountNo: 'SM-2840-003',
      customerName: 'মোঃ শফিকুল আলম',
      somity: 'কালিহাতী বাজার সমিতি (বৃহস্পতিবার)',
      balanceBefore: 15400,
      creditedAmount: 77,
      balanceAfter: 15477,
    },
  ]);

  const profitPct = Math.max(0, parseFloat(normalizeNumericInput(profitPctStr)) || 0);

  const handleGenerateProfit = (e: React.FormEvent) => {
    e.preventDefault();
    setRunning(true);

    setTimeout(() => {
      const withoutPoisa = roundingOption === 'WITHOUT';
      let totalCredited = 0;
      const distributionLog: typeof history = [];

      members.forEach((m) => {
        if (m.status !== 'Active') return;
        const bal = m.generalBalance;
        if (bal <= 0) return;

        let profit = (bal * (profitPct / 100)) / 12;
        profit = withoutPoisa ? Math.round(profit) : Number(profit.toFixed(2));

        if (profit > 0) {
          updateMember(m.accountNo, {
            generalDeposit: m.generalDeposit + profit,
            generalBalance: m.generalBalance + profit,
          });

          totalCredited += profit;
          distributionLog.push({
            date,
            accountNo: m.accountNo,
            customerName: m.name,
            somity: m.somity,
            balanceBefore: bal,
            creditedAmount: profit,
            balanceAfter: bal + profit,
          });
        }
      });

      setHistory(distributionLog);
      setRunning(false);
      showToast(
        isBn
          ? `সফল! মোট ${formatNum(distributionLog.length)} টি হিসাবে সর্বমোট ${formatMoney(totalCredited)} মাসিক মুনাফা ক্রেডিট সম্পন্ন হয়েছে।`
          : `Success! Distributed total ${formatMoney(totalCredited)} monthly profit across ${formatNum(distributionLog.length)} accounts.`,
        'success'
      );
    }, 400);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs sm:text-[13px] font-bold uppercase tracking-wider">
          <TrendingUp className="w-4 h-4" />
          <span>{isBn ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
          {isHistoryRoute
            ? (isBn ? 'সঞ্চয় মুনাফা বিতরণ ইতিহাস খতিয়ান' : 'Savings Profit Distribution History')
            : (isBn ? 'মাসিক সঞ্চয় মুনাফা বণ্টন ইঞ্জিন' : 'Monthly Savings Profit Generation Engine')}
        </h2>
        <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
          {isBn
            ? 'বাৎসরিক নির্ধারিত মুনাফা হার অনুসারে সঞ্চয় স্থিতি হিসাব করে স্বয়ংক্রিয়ভাবে প্রত্যেক সক্রিয় সদস্য হিসাবে ক্রেডিট করা হয়।'
            : 'Automatically calculates and credits proportional profit to active member accounts based on annual percentage.'}
        </p>
      </div>

      {/* Generator Form Box */}
      {!isHistoryRoute && (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-5">
          <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-3">
            {isBn ? 'মুনাফা প্রসেসিং প্যারামিটার (Profit Generation Parameters)' : 'Profit Generation Parameters'}
          </h3>

          <form onSubmit={handleGenerateProfit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {/* 1. Date */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'তারিখ' : 'Date'}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono shadow-2xs font-semibold"
                required
              />
            </div>

            {/* 2. Start Month */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'শুরুর মাস' : 'Start Month'}
              </label>
              <select
                value={startMonth}
                onChange={(e) => setStartMonth(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
              >
                {MONTHS.map((m) => (
                  <option key={m.en} value={m.en}>
                    {isBn ? m.bn : m.en}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. End Month */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'শেষের মাস' : 'End Month'}
              </label>
              <select
                value={endMonth}
                onChange={(e) => setEndMonth(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
              >
                {MONTHS.map((m) => (
                  <option key={m.en} value={m.en}>
                    {isBn ? m.bn : m.en}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Year */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'অর্থবছর' : 'Year'}
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono shadow-2xs"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {formatNum(y)}
                  </option>
                ))}
              </select>
            </div>

            {/* 5. Profit Percentage */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'মুনাফার হার (% বার্ষিক)' : 'Annual Profit Rate %'}
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={profitPctStr}
                onChange={(e) => setProfitPctStr(normalizeNumericInput(e.target.value))}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-financial tabular-nums font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
                required
              />
            </div>

            {/* 6. Account Type */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'হিসাবের ধরণ' : 'Account Type'}
              </label>
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
              >
                {ACCOUNT_TYPES.map((t) => (
                  <option key={t.en} value={t.en}>
                    {isBn ? t.bn : t.en}
                  </option>
                ))}
              </select>
            </div>

            {/* 7. Rounding Option */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'রাউন্ডিং অপশন' : 'Rounding Option'}
              </label>
              <select
                value={roundingOption}
                onChange={(e) => setRoundingOption(e.target.value as any)}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
              >
                <option value="WITH">{isBn ? 'পয়সা সহ (With Poisa)' : 'With Decimals'}</option>
                <option value="WITHOUT">{isBn ? 'পয়সা ছাড়া পূর্ণ সংখ্যা (Without Poisa)' : 'Round to Whole Integer'}</option>
              </select>
            </div>

            {/* 8. Submit button */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={running}
                className="w-full h-10 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${running ? 'animate-spin' : ''}`} />
                <span>{running ? (isBn ? 'প্রসেসিং...' : 'Processing...') : (isBn ? '⚡ মুনাফা বণ্টন সম্পন্ন করুন' : '⚡ Generate & Credit')}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Distribution Summary / Logs */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg flex items-center gap-2">
              <History className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>
                {isHistoryRoute
                  ? (isBn ? 'মুনাফা বিতরণ ঐতিহাসিক রেজিস্টার রেকর্ড' : 'Historical Profit Distribution Ledger')
                  : (isBn ? `মুনাফা বণ্টন বিবরণী শীট (${startMonth} - ${endMonth} ${year})` : `Profit Distribution Sheet (${startMonth} - ${endMonth} ${year})`)}
              </span>
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
              {isBn ? 'মোট ক্রেডিট হিসাব:' : 'Total Credited Accounts:'} {formatNum(history.length)} {isBn ? 'টি' : 'Accounts'} • {isBn ? 'মোট বণ্টন:' : 'Total Credited:'}{' '}
              <span className="font-financial tabular-nums font-bold text-slate-900 dark:text-white">{formatMoney(history.reduce((a, b) => a + b.creditedAmount, 0))}</span>
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="h-10 px-4 gap-2 text-xs sm:text-[13px] font-bold rounded-xl"
          >
            <Printer className="w-4 h-4" />
            <span>{isBn ? 'শীট প্রিন্ট করুন' : 'Print Sheet'}</span>
          </Button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <table className="w-full text-left text-xs sm:text-[13.5px] border-collapse">
            <thead>
              <tr className="bg-slate-900 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-white font-bold text-xs sm:text-[13px]">
                <th className="px-4 py-3.5">{isBn ? 'তারিখ' : 'Date'}</th>
                <th className="px-4 py-3.5">{isBn ? 'হিসাব নং' : 'Account No'}</th>
                <th className="px-4 py-3.5">{isBn ? 'সদস্যের নাম' : 'Member Name'}</th>
                <th className="px-4 py-3.5">{isBn ? 'কেন্দ্র' : 'Center'}</th>
                <th className="px-4 py-3.5 text-right">{isBn ? 'পূর্ববর্তী স্থিতি' : 'Previous Balance'}</th>
                <th className="px-4 py-3.5 text-right">{isBn ? 'ক্রেডিট মুনাফা' : 'Credited Profit'}</th>
                <th className="px-4 py-3.5 text-right">{isBn ? 'বর্তমান স্থিতি' : 'New Balance'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {history.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 text-xs sm:text-[13px]">
                  <td className="px-4 py-3 font-mono text-slate-500 dark:text-slate-400">{formatDt(row.date)}</td>
                  <td className="px-4 py-3 font-mono font-bold text-emerald-800 dark:text-emerald-400">{row.accountNo}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{row.customerName}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{row.somity}</td>
                  <td className="px-4 py-3 text-right font-financial tabular-nums text-slate-700 dark:text-slate-300">{formatMoney(row.balanceBefore)}</td>
                  <td className="px-4 py-3 text-right font-financial tabular-nums font-bold text-emerald-800 dark:text-emerald-400">+{formatMoney(row.creditedAmount)}</td>
                  <td className="px-4 py-3 text-right font-financial tabular-nums font-bold text-slate-900 dark:text-white">{formatMoney(row.balanceAfter)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
