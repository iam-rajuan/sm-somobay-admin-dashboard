'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { TrendingUp, RefreshCw, CheckCircle2, ShieldCheck, Printer, Calendar, Percent, History } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const YEARS = ['2026', '2025', '2024', '2027'];

const ACCOUNT_TYPES = [
  'General Account Daily',
  'General Account Weekly',
  'General Account Monthly',
  'Special Savings',
];

interface ProfitGeneratorViewProps {
  route?: string;
}

export const ProfitGeneratorView: React.FC<ProfitGeneratorViewProps> = ({
  route = '/voucher/profit_generate_monthly',
}) => {
  const { language, members, updateMember, showToast } = useErp();
  const isHistoryRoute = route === '/voucher/profit_distribution_history';

  // Form states matching prototype
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [startMonth, setStartMonth] = useState<string>('January');
  const [endMonth, setEndMonth] = useState<string>('October');
  const [year, setYear] = useState<string>('2026');
  const [profitPct, setProfitPct] = useState<number>(6.0);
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
        `সফল! মোট ${distributionLog.length} টি হিসাবে সর্বমোট ৳${totalCredited.toLocaleString()} মাসিক মুনাফা ক্রেডিট সম্পন্ন হয়েছে।`
      );
    }, 400);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <TrendingUp className="w-4 h-4" />
          <span>{ORGANIZATION_PROFILE.nameBn}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
          {isHistoryRoute
            ? 'সঞ্চয় মুনাফা বিতরণ ইতিহাস খতিয়ান (/voucher/profit_distribution_history)'
            : 'মাসিক সঞ্চয় মুনাফা বণ্টন ইঞ্জিন (/voucher/profit_generate_monthly)'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          বাৎসরিক নির্ধারিত মুনাফা হার অনুসারে সঞ্চয় স্থিতি হিসাব করে স্বয়ংক্রিয়ভাবে প্রত্যেক সক্রিয় সদস্য হিসাবে ক্রেডিট করা হয়।
        </p>
      </div>

      {/* Generator Form Box - Only if not history-only route */}
      {!isHistoryRoute && (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 sm:p-6 space-y-5">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2.5">
            মুনাফা প্রসেসিং প্যারামিটার (Profit Generation Parameters)
          </h3>

          <form onSubmit={handleGenerateProfit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 text-xs">
            {/* 1. Date */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">তারিখ (Date)</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            {/* 2. Start Month */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">শুরুর মাস (Start Month)</label>
              <select
                value={startMonth}
                onChange={(e) => setStartMonth(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. End Month */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">শেষের মাস (End Month)</label>
              <select
                value={endMonth}
                onChange={(e) => setEndMonth(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Year */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">অর্থবছর (Year)</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            {/* 5. Profit Percentage */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">মুনাফার হার (% বার্ষিক)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="30"
                value={profitPct}
                onChange={(e) => setProfitPct(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs font-mono font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            {/* 6. Account Type */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">হিসাবের ধরণ (Account Type)</label>
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {ACCOUNT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* 7. Rounding Option */}
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">রাউন্ডিং অপশন (Rounding)</label>
              <select
                value={roundingOption}
                onChange={(e) => setRoundingOption(e.target.value as any)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="WITH">পয়সা সহ (With Poisa)</option>
                <option value="WITHOUT">পয়সা ছাড়া পূর্ণ সংখ্যা (Without Poisa)</option>
              </select>
            </div>

            {/* 8. Submit button */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={running}
                className="w-full py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${running ? 'animate-spin' : ''}`} />
                <span>{running ? 'প্রসেসিং...' : '⚡ Sheet Generate & Credit'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Distribution Summary / Logs matching prototype line 2320 */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-1.5">
              <History className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>
                {isHistoryRoute
                  ? 'মুনাফা বিতরণ ঐতিহাসিক রেজিস্টার রেকর্ড'
                  : `মুনাফা বণ্টন বিবরণী শীট (${startMonth} - ${endMonth} ${year})`}
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              মোট ক্রেডিট হিসাব: {history.length} টি • মোট বণ্টন: ৳
              {history.reduce((a, b) => a + b.creditedAmount, 0).toLocaleString()}
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="gap-1.5 text-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>শীট প্রিন্ট করুন</span>
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[11px]">
                <th className="p-2.5">তারিখ</th>
                <th className="p-2.5">হিসাব নং</th>
                <th className="p-2.5">সদস্যের নাম</th>
                <th className="p-2.5">কেন্দ্র</th>
                <th className="p-2.5 text-right">আগের স্থিতি</th>
                <th className="p-2.5 text-right">ক্রেডিট মুনাফা</th>
                <th className="p-2.5 text-right">বর্তমান স্থিতি</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {history.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 font-mono text-[11px]">
                  <td className="p-2.5 text-slate-500 dark:text-slate-400">{row.date}</td>
                  <td className="p-2.5 font-bold text-emerald-800 dark:text-emerald-400">{row.accountNo}</td>
                  <td className="p-2.5 font-sans font-medium text-slate-900 dark:text-white">{row.customerName}</td>
                  <td className="p-2.5 font-sans text-slate-600 dark:text-slate-400">{row.somity}</td>
                  <td className="p-2.5 text-right text-slate-700 dark:text-slate-300">{formatBDT(row.balanceBefore)}</td>
                  <td className="p-2.5 text-right font-bold text-emerald-700 dark:text-emerald-400">+{formatBDT(row.creditedAmount)}</td>
                  <td className="p-2.5 text-right font-bold text-slate-900 dark:text-white">{formatBDT(row.balanceAfter)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
