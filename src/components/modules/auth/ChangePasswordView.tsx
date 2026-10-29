'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { Button } from '@/components/ui/Button';
import { KeyRound, Trash2, ShieldCheck, ArrowLeft, Save } from 'lucide-react';

interface ChangePasswordViewProps {
  route?: string;
}

export const ChangePasswordView: React.FC<ChangePasswordViewProps> = ({ route }) => {
  const { language, navigateTo, navigateBack, showToast, gatekeeperMember, updateMember } = useErp();

  const isDelete = route === '/accounts/delete_ac';

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast('নতুন পাসওয়ার্ড দুইটি হুবহু মেলেনি!', 'error');
      return;
    }
    showToast('পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে!');
    navigateTo('/home/dashboard');
  };

  const handleDeleteAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast('অনুগ্রহ করে হিসাব নির্বাচন করুন', 'error');
      return;
    }

    if (deleteConfirmText !== 'DELETE') {
      showToast('নিশ্চিতকরণের জন্য DELETE শব্দটি লিখুন', 'warning');
      return;
    }

    updateMember(gatekeeperMember.accountNo, { status: 'Closed' });
    showToast(`হিসাব নং ${gatekeeperMember.accountNo} সফলভাবে বন্ধ (Closed) করা হয়েছে।`);
    navigateTo('/accounts/members');
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            {isDelete ? <Trash2 className="w-4 h-4 text-rose-600 dark:text-rose-400" /> : <KeyRound className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
            <span>{isDelete ? 'হিসাব বন্ধ ও মুছে ফেলা' : 'নিরাপত্তা সেটিংস'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {isDelete ? 'হিসাব বন্ধ বা অবলোপন (Delete Account)' : 'পাসওয়ার্ড পরিবর্তন (Change Password)'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isDelete
              ? 'সদস্যের সকল ঋণ ও আমানত হিসাব শূন্য হওয়ার পর হিসাব বন্ধকরণ।'
              : 'অ্যাডমিন বা অপারেটরের লগইন পাসওয়ার্ড পরিবর্তন।'}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={navigateBack}
          className="gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'bn' ? 'পূর্ববর্তী' : 'Back'}</span>
        </Button>
      </div>

      {isDelete ? (
        <form onSubmit={handleDeleteAccount} className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-6 space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              ধাপ ১: বন্ধের জন্য সদস্য নির্বাচন করুন
            </h3>
            <GatekeeperLookup />
          </div>

          <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-xl p-3 text-xs text-rose-800 dark:text-rose-300">
            ⚠️ <b>সতর্কতা:</b> হিসাব বন্ধ করার পূর্বে সদস্যের সকল ঋণ পরিশোধিত এবং সঞ্চয় উত্তোলন সম্পন্ন হয়েছে কি না যাচাই করুন।
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              নিশ্চিত করতে ইংরেজিতে <b>DELETE</b> লিখুন:
            </label>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="DELETE"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-2 text-xs font-mono"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={navigateBack}>বাতিল</Button>
            <Button type="submit" className="bg-rose-700 hover:bg-rose-800 text-white gap-1.5">
              <Trash2 className="w-4 h-4" />
              <span>হিসাব বন্ধ নিশ্চিত করুন</span>
            </Button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleChangePassword} className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">পুরাতন পাসওয়ার্ড</label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-2 text-xs"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">নতুন পাসওয়ার্ড</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-2 text-xs"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">নতুন পাসওয়ার্ড নিশ্চিত করুন</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-2 text-xs"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={navigateBack}>বাতিল</Button>
            <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white gap-1.5">
              <Save className="w-4 h-4" />
              <span>পাসওয়ার্ড আপডেট করুন</span>
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

