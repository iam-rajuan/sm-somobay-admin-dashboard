'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { SOMITY_LIST, ORGANIZATION_PROFILE } from '@/data/constants';
import { Button } from '@/components/ui/Button';
import { Send, MessageSquare, CheckCircle2 } from 'lucide-react';

interface SmsModuleViewProps {
  route?: string;
}

export const SmsModuleView: React.FC<SmsModuleViewProps> = ({
  route = '/sms/send_bulk_sms',
}) => {
  const { language, smsLogs, sendSms, showToast } = useErp();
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
    'সমিতি হিসাব: আপনার সঞ্চয় ও কিস্তির লেনদেন সফল হয়েছে। ধন্যবাদ।'
  );

  const isReportOnly = activeRoute === '/sms/sms_report';

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsBody.trim()) {
      showToast('এসএমএস বার্তা আবশ্যক', 'warning');
      return;
    }

    sendSms(recipient, smsBody, targetSomity === 'ALL' ? 'BULK' : 'SINGLE');
    showToast('SMS dispatched via gateway!', 'success');
  };

  return (
    <div className="bg-white rounded-2xl shadow-xs border border-slate-200/90 p-5 space-y-4 text-xs">
      {/* Header matching prototype line 2499 */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 flex-wrap gap-2">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900">
            {language === 'bn' ? 'মোবাইল এসএমএস সম্প্রচার ও গেটওয়ে লগ' : 'Mobile SMS Dispatch & Gateway Log'} ({activeRoute})
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {ORGANIZATION_PROFILE.nameBn} • টেলিকম বাল্ক এসএমএস সার্ভিস
          </p>
        </div>

        {/* Route Selector Tabs matching prototype 10. Mobile SMS */}
        <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
          {smsTabs.map((st) => (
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
      </div>

      {!isReportOnly && (
        <form onSubmit={handleSend} className="space-y-3 max-w-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1 text-slate-700">Target Somity/Group</label>
              <select
                value={targetSomity}
                onChange={(e) => setTargetSomity(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white text-xs"
              >
                <option value="ALL">All Somities (89 Active Members)</option>
                {SOMITY_LIST.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1 text-slate-700">Recipient Mobile</label>
              <input
                id="smsRecipient"
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="font-semibold text-slate-700">SMS Message Body *</label>
              <span className="text-[10px] text-slate-400 font-mono">
                {smsBody.length} chars | {Math.ceil(smsBody.length / 70) || 1} SMS
              </span>
            </div>
            <textarea
              id="smsBody"
              rows={3}
              value={smsBody}
              onChange={(e) => setSmsBody(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs shadow-xs transition"
          >
            📤 Send SMS Now
          </button>
        </form>
      )}

      {/* Delivered SMS Log matching prototype lines 2518-2524 */}
      <div className="pt-4 border-t border-slate-100">
        <h4 className="font-bold mb-3 text-slate-900 text-xs">
          {language === 'bn' ? 'ডেলিভার্ড এসএমএস লগ (Delivered SMS Log)' : 'Delivered SMS Log'}
        </h4>
        <ul className="space-y-2">
          {smsLogs.map((s) => (
            <li
              key={s.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between flex-wrap gap-2 text-xs"
            >
              <div>
                <strong className="text-slate-900 font-mono">{s.recipient}:</strong>{' '}
                <span className="text-slate-700">{s.message}</span>
                <span className="text-[10px] text-slate-400 ml-2 font-mono">({s.date})</span>
              </div>
              <span className="text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px]">
                {s.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
