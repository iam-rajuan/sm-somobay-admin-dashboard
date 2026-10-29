'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { NoticeItem } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Bell, PlusCircle, Send, Calendar } from 'lucide-react';

interface NoticeModuleViewProps {
  route?: string;
}

export const NoticeModuleView: React.FC<NoticeModuleViewProps> = ({
  route = '/notice/notice_list',
}) => {
  const { language, notices, addNotice, showToast, formatNum, formatDt } = useErp();
  const isBn = language === 'bn';

  const [activeTab, setActiveTab] = useState<'list' | 'add'>(
    route === '/notice/add_notice' ? 'add' : 'list'
  );

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (route === '/notice/add_notice') {
      setActiveTab('add');
    } else {
      setActiveTab('list');
    }
  }, [route]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast(isBn ? 'দয়া করে নোটিশের শিরোনাম প্রদান করুন' : 'Please provide a notice title', 'error');
      return;
    }

    addNotice({
      title: title.trim(),
      description: description.trim(),
    });

    setTitle('');
    setDescription('');
    showToast(isBn ? 'নতুন নোটিশ সফলভাবে প্রকাশ করা হয়েছে!' : 'Notice published successfully!', 'success');
    setActiveTab('list');
  };

  const columns: Column<NoticeItem>[] = [
    {
      key: 'id',
      header: isBn ? 'নোটিশ নং' : 'Notice ID',
      render: (n) => <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-[13px]">{n.id}</span>,
    },
    {
      key: 'title',
      header: isBn ? 'শিরোনাম ও বিবরণ' : 'Title & Description',
      render: (n) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-[13.5px]">{n.title}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{n.description}</div>
        </div>
      ),
    },
    {
      key: 'date',
      header: isBn ? 'তারিখ' : 'Date',
      align: 'center',
      render: (n) => (
        <span className="font-mono text-slate-500 dark:text-slate-400 text-xs sm:text-[13px] flex items-center justify-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          {formatDt(n.date)}
        </span>
      ),
    },
    {
      key: 'status',
      header: isBn ? 'অবস্থা' : 'Status',
      align: 'center',
      render: (n) => (
        <div className="flex justify-center">
          <Badge variant={n.status === 'Active' ? 'success' : 'neutral'}>
            {isBn ? (n.status === 'Active' ? 'সক্রিয়' : 'নিষ্ক্রিয়') : n.status}
          </Badge>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-2xl border border-slate-200 dark:border-slate-800 p-3.5 sm:p-4 shadow-2xs flex items-center justify-between gap-3">
        <span className="text-xs sm:text-[13px] font-bold text-slate-800 dark:text-slate-200">
          {isBn ? 'মোট নোটিশ:' : 'Total Notices:'} {formatNum(notices.length)} {isBn ? 'টি' : 'Records'}
        </span>

        <div className="flex items-center gap-2.5">
          <Button
            size="sm"
            variant={activeTab === 'list' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('list')}
            className={`text-xs sm:text-[13px] h-9 px-3.5 font-bold rounded-xl ${activeTab === 'list' ? 'bg-slate-900 text-white' : ''}`}
          >
            {isBn ? 'নোটিশ তালিকা' : 'Notice List'} ({formatNum(notices.length)})
          </Button>
          <Button
            size="sm"
            variant={activeTab === 'add' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('add')}
            className={`gap-1.5 text-xs sm:text-[13px] h-9 px-4 font-bold rounded-xl ${
              activeTab === 'add' ? 'bg-emerald-800 hover:bg-emerald-900 text-white shadow-xs' : ''
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>{isBn ? '+ নতুন নোটিশ' : '+ New Notice'}</span>
          </Button>
        </div>
      </div>

      {/* Inline Form */}
      {activeTab === 'add' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-2xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3.5">
            <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg flex items-center gap-2">
              <Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>{isBn ? 'নতুন নোটিশ প্রকাশ ফরম' : 'Publish New Notice Form'}</span>
            </h3>
            <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">STATUS: DRAFT</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'নোটিশ শিরোনাম *' : 'Notice Title *'}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isBn ? 'যেমন: মাসিক সমবায় সভা ও হিসাব সমাপনী বিজ্ঞপ্তি' : 'e.g. Annual General Meeting Notice'}
                className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 shadow-2xs"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isBn ? 'বিস্তারিত বিবরণ *' : 'Detailed Description *'}
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={isBn ? 'বিজ্ঞপ্তির পূর্ণাঙ্গ সারসংক্ষেপ, তারিখ ও সংশ্লিষ্ট নির্দেশনা লিখুন...' : 'Write notice text and details...'}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-3 text-xs sm:text-sm text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 shadow-2xs"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActiveTab('list')}
                className="h-10 px-5 font-bold rounded-xl text-xs sm:text-[13px]"
              >
                {isBn ? 'বাতিল' : 'Cancel'}
              </Button>
              <Button
                type="submit"
                size="sm"
                className="h-10 px-6 gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs sm:text-[13px] shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>{isBn ? '✓ প্রকাশ করুন' : '✓ Publish Notice'}</span>
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Notice Cards feed */}
      <div className="space-y-3">
        <h3 className="text-xs sm:text-[13px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">
          {isBn ? 'সদ্য প্রকাশিত নোটিশসমূহ' : 'Recent Published Notices'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {notices.map((n) => (
            <div
              key={n.id}
              className="p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0f172a] shadow-2xs hover:shadow-xs transition space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
                    {n.id}
                  </span>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base mt-1.5">
                    {n.title}
                  </h4>
                </div>
                <Badge variant={n.status === 'Active' ? 'success' : 'neutral'}>
                  {isBn ? (n.status === 'Active' ? 'সক্রিয়' : 'নিষ্ক্রিয়') : n.status}
                </Badge>
              </div>

              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {n.description}
              </p>

              <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                <span className="flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  {formatDt(n.date)}
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                  {isBn ? 'এস, এম সমবায় নোটিশ বোর্ড' : 'Official Notice Board'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DataGrid View */}
      <DataGrid
        title={isBn ? 'অফিসিয়াল নোটিশ রেকর্ড তালিকা' : 'Official Notice Records Ledger'}
        data={notices}
        columns={columns}
        searchPlaceholder={isBn ? 'শিরোনাম বা বিবরণ দিয়ে খুঁজুন...' : 'Search notice title or content...'}
        exportFilename="somity_official_notices.csv"
      />
    </div>
  );
};
