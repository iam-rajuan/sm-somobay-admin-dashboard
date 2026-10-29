'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { SmsLogItem } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Send, MessageSquare, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SOMITY_LIST } from '@/data/constants';

export const SmsModuleView: React.FC = () => {
  const { language, smsLogs, sendSms, showToast } = useErp();

  const [recipient, setRecipient] = useState('01711-223344');
  const [template, setTemplate] = useState('INSTALLMENT');
  const [customMsg, setCustomMsg] = useState(
    'জনাব মোঃ আব্দুল করিম, এস, এম সমবায় সমিতিতে আপনার কিস্তি বাবদ ২৫০০ টাকা জমা হয়েছে। বর্তমান বকেয়া: ৫৭,৫০০ টাকা। ধন্যবাদ। - এস, এম সমিতি'
  );

  const handleTemplateChange = (tmpl: string) => {
    setTemplate(tmpl);
    if (tmpl === 'INSTALLMENT') {
      setCustomMsg('জনাব সদস্য, এস, এম সমবায় সমিতিতে আপনার কিস্তি বাবদ টাকা জমা হয়েছে। ধন্যবাদ। - এস, এম সমিতি');
    } else if (tmpl === 'DUE') {
      setCustomMsg('সম্মানিত সদস্য, এস, এম সমবায় সমিতিতে আপনার চলতি সপ্তাহের কিস্তি অপরিশোধিত রয়েছে। দ্রুত পরিশোধের অনুরোধ করা হচ্ছে।');
    } else if (tmpl === 'WELCOME') {
      setCustomMsg('এস, এম ক্ষুদ্র সঞ্চয় ও ঋণদান সমবায় সমিতি লিঃ-এ আপনাকে স্বাগতম! আপনার সঞ্চয়ী হিসাব চালু হয়েছে।');
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient || !customMsg) return;
    sendSms(recipient, customMsg, 'SINGLE');
  };

  const columns: Column<SmsLogItem>[] = [
    { key: 'id', header: 'এসএমএস আইডি', render: (s) => <span className="font-mono font-bold text-slate-800 text-xs">{s.id}</span> },
    { key: 'recipient', header: 'প্রাপকের মোবাইল', render: (s) => <span className="font-mono font-semibold text-slate-900 text-xs">{s.recipient}</span> },
    { key: 'message', header: 'মেসেজ টেক্সট', render: (s) => <span className="text-slate-700 text-xs truncate max-w-sm block">{s.message}</span> },
    { key: 'date', header: 'সময় ও তারিখ', render: (s) => <span className="text-slate-500 font-mono text-[11px]">{s.date}</span> },
    { key: 'status', header: 'ডেলিভারি স্থিতি', render: (s) => (
      <Badge variant={s.status === 'DELIVERED' ? 'success' : 'neutral'}>
        {s.status}
      </Badge>
    )},
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
          <MessageSquare className="w-4 h-4" />
          <span>মোবাইল মেসেজিং সার্ভিস</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
          {language === 'bn' ? 'এসএমএস নোটিফিকেশন সেন্টার (SMS Module)' : 'SMS Notification Center'}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          কিস্তি জমা, বকেয়া তাগাদা ও সঞ্চয় স্থিতি সংক্রান্ত স্বয়ংক্রিয় এসএমএস প্রেরণ।
        </p>
      </div>

      {/* SMS Composer */}
      <form onSubmit={handleSend} className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
        <h3 className="font-bold text-slate-900 text-sm border-b pb-2 flex items-center gap-2">
          <Send className="w-4 h-4 text-emerald-600" />
          <span>একক / বাল্ক এসএমএস পাঠান</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">প্রাপক মোবাইল নম্বর</label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-2 text-xs font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">এসএমএস টেমপ্লেট</label>
            <select
              value={template}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white"
            >
              <option value="INSTALLMENT">কিস্তি প্রাপ্তি স্বীকার মেসেজ</option>
              <option value="DUE">বকেয়া কিস্তি তাগাদা মেসেজ</option>
              <option value="WELCOME">নতুন সদস্য স্বাগতম মেসেজ</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">মেসেজ কন্টেন্ট (বার্তা)</label>
          <textarea
            rows={3}
            value={customMsg}
            onChange={(e) => setCustomMsg(e.target.value)}
            className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-800"
            required
          />
          <div className="text-[10px] text-slate-400 mt-1 flex justify-between">
            <span>বাংলা অক্ষর গণনা: {customMsg.length} টি বর্ণ</span>
            <span>১টি এসএমএস অংশ</span>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 gap-2">
            <Send className="w-4 h-4" />
            <span>এসএমএস প্রেরণ করুন (Send SMS)</span>
          </Button>
        </div>
      </form>

      {/* Logs Table */}
      <DataGrid
        title="প্রেরিত এসএমএস ডেলিভারি লগ (SMS Delivery Logs)"
        data={smsLogs}
        columns={columns}
        searchPlaceholder="মোবাইল বা বার্তা দিয়ে খুঁজুন..."
      />
    </div>
  );
};

