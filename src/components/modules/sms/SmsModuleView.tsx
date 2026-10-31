'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
import { Send, MessageSquare } from 'lucide-react';

interface SmsModuleViewProps {
  route?: string;
}

export const SmsModuleView: React.FC<SmsModuleViewProps> = ({
  route = '/sms/send_bulk_sms',
}) => {
  const { language, smsLogs, sendSms, showToast, formatNum, formatDt } = useErp();
  const isBn = language === 'bn';
  const [activeRoute, setActiveRoute] = useState(route);

  useEffect(() => {
    setActiveRoute(route);
  }, [route]);

  const smsTabs = [
    { label: 'Send Bulk SMS', bn: 'বাল্ক এসএমএস পাঠান', route: '/sms/send_bulk_sms' },
    { label: 'Send Single SMS', bn: 'সিঙ্গেল এসএমএস পাঠান', route: '/sms/send_single_sms' },
    { label: 'Send to Customers', bn: 'গ্রাহকদের এসএমএস পাঠান', route: '/sms/send_sms_customers' },
    { label: 'SMS Report', bn: 'এসএমএস রিপোর্ট', route: '/sms/sms_report' },
  ];

  const [targetSomity, setTargetSomity] = useState('ALL');
  const [recipient, setRecipient] = useState('01711223344');
  const [smsBody, setSmsBody] = useState(
    isBn
      ? 'সমিতি হিসাব: আপনার সঞ্চয় ও কিস্তির লেনদেন সফল হয়েছে। ধন্যবাদ।'
      : 'Samity Hisab: Your savings and installment payment was successful. Thank you.'
  );

  const isReportOnly = activeRoute === '/sms/sms_report';

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsBody.trim()) {
      showToast(isBn ? 'এসএমএস বার্তা আবশ্যক' : 'SMS message text is required', 'warning');
      return;
    }

    sendSms(recipient, smsBody, targetSomity === 'ALL' ? 'BULK' : 'SINGLE');
    showToast(isBn ? 'এসএমএস সফলভাবে প্রেরণ করা হয়েছে!' : 'SMS dispatched via gateway!', 'success');
  };

  const activeSmsTab = smsTabs.find((st) => st.route === activeRoute);
  const currentSmsLabel = isBn ? (activeSmsTab?.bn || 'এসএমএস সেবা') : (activeSmsTab?.label || 'SMS Service');

  return (
    <div className="bg-white dark:bg-[#0f172a] rounded-lg shadow-sm border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800 flex-wrap gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>
              {isBn ? 'মোবাইল এসএমএস সম্প্রচার ও গেটওয়ে লগ' : 'Mobile SMS Broadcast & Gateway Log'} — {currentSmsLabel}
            </span>
          </h3>
          <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            {isBn ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn} • {isBn ? 'টেলিকম বাল্ক এসএমএস সার্ভিস' : 'Telecom Bulk SMS Notification System'}
          </p>
        </div>

        {/* Route Selector Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
          {smsTabs.map((st) => (
            <button
              key={st.route}
              onClick={() => setActiveRoute(st.route)}
              className={`px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-medium whitespace-nowrap transition cursor-pointer ${
                activeRoute === st.route
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700'
              }`}
            >
              {isBn ? st.bn : st.label}
            </button>
          ))}
        </div>
      </div>

      {!isReportOnly && (
        <form onSubmit={handleSend} className="space-y-4 max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-[13px] font-bold mb-1.5 text-slate-700 dark:text-slate-300">
                {isBn ? 'প্রাপক সমিতি / গ্রুপ' : 'Target Center / Group'}
              </label>
              <select
                value={targetSomity}
                onChange={(e) => setTargetSomity(e.target.value)}
                className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
              >
                <option value="ALL">{isBn ? 'সকল সমিতি (৮৯ জন সক্রিয় সদস্য)' : 'All Centers (89 Active Members)'}</option>
                {SOMITY_LIST.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold mb-1.5 text-slate-700 dark:text-slate-300">
                {isBn ? 'প্রাপক মোবাইল নম্বর' : 'Recipient Mobile'}
              </label>
              <input
                id="smsRecipient"
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300">
                {isBn ? 'এসএমএস বার্তা লিখুন *' : 'SMS Message Body *'}
              </label>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-mono">
                {formatNum(smsBody.length)} {isBn ? 'অক্ষর' : 'chars'} | {formatNum(Math.ceil(smsBody.length / 70) || 1)} SMS
              </span>
            </div>
            <textarea
              id="smsBody"
              rows={3}
              value={smsBody}
              onChange={(e) => setSmsBody(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-3 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
          </div>

          <button
            type="submit"
            className="h-11 px-6 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm shadow-md transition cursor-pointer flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>{isBn ? '📤 এখনই এসএমএস প্রেরণ করুন' : '📤 Send SMS Now'}</span>
          </button>
        </form>
      )}

      {/* Delivered SMS Log */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <h4 className="font-bold mb-3.5 text-slate-900 dark:text-white text-sm sm:text-base">
          {isBn ? 'ডেলিভার্ড এসএমএস হিস্ট্রি লগ' : 'Delivered SMS Log & Gateway Receipts'}
        </h4>
        <ul className="space-y-2.5">
          {smsLogs.map((s) => (
            <li
              key={s.id}
              className="p-3.5 sm:p-4 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2 text-xs sm:text-[13px]"
            >
              <div>
                <strong className="text-slate-900 dark:text-white font-mono">{s.recipient}:</strong>{' '}
                <span className="text-slate-700 dark:text-slate-300">{s.message}</span>
                <span className="text-[11px] text-slate-400 dark:text-slate-500 ml-2 font-mono">({formatDt(s.date)})</span>
              </div>
              <span className="text-emerald-800 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 rounded-full text-xs">
                {s.status === 'DELIVERED' ? (isBn ? 'বিতরিত' : 'Delivered') : s.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
