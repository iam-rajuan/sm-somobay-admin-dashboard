'use client';

import React, { useState, useEffect } from 'react';
import { useErp } from '@/context/ErpContext';
import { NoticeItem } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { Bell, PlusCircle, CheckCircle2, Megaphone, Send, Calendar } from 'lucide-react';

interface NoticeModuleViewProps {
  route?: string;
}

export const NoticeModuleView: React.FC<NoticeModuleViewProps> = ({
  route = '/notice/notice_list',
}) => {
  const { language, notices, addNotice, showToast } = useErp();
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
      showToast('দয়া করে নোটিশের শিরোনাম প্রদান করুন', 'error');
      return;
    }

    addNotice({
      title: title.trim(),
      description: description.trim(),
    });

    setTitle('');
    setDescription('');
    showToast('নতুন নোটিশ সফলভাবে প্রকাশ করা হয়েছে!', 'success');
    setActiveTab('list');
  };

  const columns: Column<NoticeItem>[] = [
    {
      key: 'id',
      header: 'নোটিশ নং',
      render: (n) => <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs">{n.id}</span>,
    },
    {
      key: 'title',
      header: 'শিরোনাম ও বিবরণ',
      render: (n) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{n.title}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">{n.description}</div>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'তারিখ',
      align: 'center',
      render: (n) => (
        <span className="font-mono text-slate-500 dark:text-slate-400 text-xs flex items-center justify-center gap-1">
          <Calendar className="w-3 h-3 text-slate-400" />
          {formatDate(n.date)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'অবস্থা',
      align: 'center',
      render: (n) => (
        <div className="flex justify-center">
          <Badge variant={n.status === 'Active' ? 'success' : 'neutral'}>
            {n.status}
          </Badge>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Megaphone className="w-4 h-4" />
            <span>অফিসিয়াল বিজ্ঞপ্তি ও নোটিশ বোর্ড (Notice Module)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {language === 'bn' ? 'সমিতির নোটিশ বোর্ড (Notice Board)' : 'Official Notice Board'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            কর্মকর্তা ও সাধারণ সদস্যদের জন্য ঘোষিত বিজ্ঞপ্তি, জরুরি ঘোষণা ও সমবায় সভা সংক্রান্ত বার্তা।
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={activeTab === 'list' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('list')}
            className={activeTab === 'list' ? 'bg-slate-900 dark:bg-slate-800 text-white' : ''}
          >
            নোটিশ তালিকা ({notices.length})
          </Button>
          <Button
            size="sm"
            variant={activeTab === 'add' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('add')}
            className={`gap-1.5 ${
              activeTab === 'add' ? 'bg-emerald-700 hover:bg-emerald-800 text-white' : ''
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ নতুন নোটিশ প্রকাশ</span>
          </Button>
        </div>
      </div>

      {/* Inline Form matching prototype lines 2540-2544 */}
      {activeTab === 'add' && (
        <div className="bg-white dark:bg-[#0f172a] rounded-xl border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>নতুন নোটিশ প্রকাশ ফরম</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">STATUS: DRAFT</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                নোটিশ শিরোনাম (Notice Title) *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="যেমন: মাসিক সমবায় সভা ও হিসাব সমাপনী বিজ্ঞপ্তি"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-2.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                বিস্তারিত বিবরণ (Notice Description / Details) *
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="বিজ্ঞপ্তির পূর্ণাঙ্গ সারসংক্ষেপ, তারিখ ও সংশ্লিষ্ট নির্দেশনা লিখুন..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 p-2.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActiveTab('list')}
              >
                বাতিল
              </Button>
              <Button
                type="submit"
                size="sm"
                className="gap-2 bg-emerald-700 hover:bg-emerald-800 text-white"
              >
                <Send className="w-3.5 h-3.5" />
                <span>+ প্রকাশ করুন (Publish Notice)</span>
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Notice Cards feed matching prototype line 2546 */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1">
          সদ্য প্রকাশিত নোটিশসমূহ (Recent Published Notices)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {notices.map((n) => (
            <div
              key={n.id}
              className="p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0f172a] shadow-2xs hover:shadow-xs transition space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800/60">
                    {n.id}
                  </span>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm mt-1">
                    {n.title}
                  </h4>
                </div>
                <Badge variant={n.status === 'Active' ? 'success' : 'neutral'}>
                  {n.status}
                </Badge>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {n.description}
              </p>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
                <span className="flex items-center gap-1 font-mono">
                  <Calendar className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                  {formatDate(n.date)}
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">এস, এম সমবায় নোটিশ বোর্ড</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DataGrid View for complete audit list */}
      <DataGrid
        title="অফিসিয়াল নোটিশ রেকর্ড তালিকা"
        data={notices}
        columns={columns}
        searchPlaceholder="শিরোনাম বা বিবরণ দিয়ে খুঁজুন..."
        exportFilename="somity_official_notices.csv"
      />
    </div>
  );
};
