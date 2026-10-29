'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { NoticeItem } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { Bell, PlusCircle, CheckCircle2 } from 'lucide-react';

export const NoticeModuleView: React.FC = () => {
  const { language, notices, addNotice, openModal, closeModal } = useErp();

  const handleAddNoticeModal = () => {
    openModal(
      'নতুন নোটিশ জারি করুন (Issue New Notice)',
      <div className="space-y-4 text-xs">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">নোটিশ শিরোনাম (Title)</label>
          <input
            type="text"
            id="noticeTitle"
            placeholder="নোটিশের শিরোনাম লিখুন"
            className="w-full rounded-lg border border-slate-300 p-2 text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">বিস্তারিত বিবরণ (Description)</label>
          <textarea
            id="noticeDesc"
            rows={4}
            placeholder="নোটিশের পূর্ণাঙ্গ বিবরণ..."
            className="w-full rounded-lg border border-slate-300 p-2 text-xs"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className="bg-emerald-700 hover:bg-emerald-800"
            onClick={() => {
              const tEl = document.getElementById('noticeTitle') as HTMLInputElement;
              const dEl = document.getElementById('noticeDesc') as HTMLTextAreaElement;

              if (tEl?.value) {
                addNotice({
                  title: tEl.value,
                  description: dEl?.value || '',
                });
                closeModal();
              }
            }}
          >
            নোটিশ জারি করুন
          </Button>
        </div>
      </div>
    );
  };

  const columns: Column<NoticeItem>[] = [
    { key: 'id', header: 'নোটিশ নং', render: (n) => <span className="font-mono font-bold text-slate-800 text-xs">{n.id}</span> },
    { key: 'title', header: 'শিরোনাম ও বিবরণ', render: (n) => (
      <div>
        <div className="font-bold text-slate-900 text-xs">{n.title}</div>
        <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{n.description}</div>
      </div>
    )},
    { key: 'date', header: 'তারিখ', render: (n) => <span className="font-mono text-slate-500 text-xs">{formatDate(n.date)}</span> },
    { key: 'status', header: 'অবস্থা', render: (n) => (
      <Badge variant={n.status === 'Active' ? 'success' : 'neutral'}>
        {n.status}
      </Badge>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <Bell className="w-4 h-4" />
            <span>অফিসিয়াল বিজ্ঞপ্তি ও নোটিশ বোর্ড</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {language === 'bn' ? 'সমিতির নোটিশ বোর্ড (Notice Board)' : 'Official Notice Board'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            কর্মকর্তা ও সাধারণ সদস্যদের জন্য ঘোষিত বিজ্ঞপ্তি ও সমবায় মিটিং সংক্রান্ত বার্তা।
          </p>
        </div>

        <Button
          size="sm"
          onClick={handleAddNoticeModal}
          className="gap-1.5 bg-emerald-700 hover:bg-emerald-800"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>নতুন নোটিশ দিন</span>
        </Button>
      </div>

      <DataGrid
        title="সক্রিয় নোটিশ তালিকা"
        data={notices}
        columns={columns}
        searchPlaceholder="শিরোনাম বা বিবরণ দিয়ে খুঁজুন..."
      />
    </div>
  );
};

