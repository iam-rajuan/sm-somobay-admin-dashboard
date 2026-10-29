'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { Button } from '@/components/ui/Button';
import { KeyRound, Trash2 } from 'lucide-react';

interface ChangePasswordViewProps {
  route?: string;
}

export const ChangePasswordView: React.FC<ChangePasswordViewProps> = ({ route }) => {
  const { language, navigateTo, showToast, gatekeeperMember, updateMember } = useErp();
  const isBn = language === 'bn';

  const isDelete = route === '/accounts/delete_ac';

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast(
        isBn ? 'নতুন পাসওয়ার্ড দুইটি হুবহু মেলেনি!' : 'Passwords do not match!',
        'error'
      );
      return;
    }
    showToast(
      isBn ? 'পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে!' : 'Password updated successfully!',
      'success'
    );
    navigateTo('/home/dashboard');
  };

  const handleDeleteAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatekeeperMember) {
      showToast(
        isBn ? 'অনুগ্রহ করে হিসাব নির্বাচন করুন' : 'Please select an account',
        'error'
      );
      return;
    }

    if (deleteConfirmText !== 'DELETE') {
      showToast(
        isBn ? 'নিশ্চিতকরণের জন্য DELETE শব্দটি লিখুন' : 'Please type DELETE to confirm',
        'warning'
      );
      return;
    }

    updateMember(gatekeeperMember.accountNo, { status: 'Closed' });
    showToast(
      isBn
        ? `হিসাব নং ${gatekeeperMember.accountNo} সফলভাবে বন্ধ (Closed) করা হয়েছে।`
        : `Account ${gatekeeperMember.accountNo} closed successfully.`,
      'success'
    );
    navigateTo('/accounts/members');
  };

  return (
    <div className={`space-y-5 mx-auto ${isDelete ? 'w-full max-w-4xl' : 'max-w-lg'}`}>
      <div className="bg-white dark:bg-[#0b1324] p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs sm:text-[13px] font-bold uppercase tracking-wider">
          {isDelete ? <Trash2 className="w-4.5 h-4.5 text-rose-600 dark:text-rose-400" /> : <KeyRound className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />}
          <span>{isDelete ? (isBn ? 'হিসাব বন্ধ ও অবলোপন' : 'Account Termination') : (isBn ? 'নিরাপত্তা সেটিংস' : 'Security Settings')}</span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1">
          {isDelete
            ? (isBn ? 'হিসাব বন্ধ বা অবলোপন (Delete Account)' : 'Close or Delete Account')
            : (isBn ? 'পাসওয়ার্ড পরিবর্তন (Change Password)' : 'Change Login Password')}
        </h2>
        <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-1">
          {isDelete
            ? (isBn ? 'সদস্যের সকল ঋণ ও আমানত হিসাব শূন্য হওয়ার পর হিসাব বন্ধকরণ।' : 'Formal termination after loan and deposit balances are settled.')
            : (isBn ? 'অ্যাডমিন বা অপারেটরের লগইন পাসওয়ার্ড পরিবর্তন।' : 'Update administrative or user login credential.')}
        </p>
      </div>

      {isDelete ? (
        <form onSubmit={handleDeleteAccount} className="bg-white dark:bg-[#0b1324] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
              {isBn ? 'ধাপ ১: বন্ধের জন্য সদস্য নির্বাচন করুন' : 'Step 1: Select Member for Closure'}
            </h3>
            <GatekeeperLookup />
          </div>

          <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-xl p-4 text-xs sm:text-[13px] text-rose-800 dark:text-rose-300 leading-relaxed">
            ⚠️ <b>{isBn ? 'সতর্কতা:' : 'Warning:'}</b>{' '}
            {isBn
              ? 'হিসাব বন্ধ করার পূর্বে সদস্যের সকল ঋণ পরিশোধিত এবং সঞ্চয় উত্তোলন সম্পন্ন হয়েছে কি না যাচাই করুন।'
              : 'Ensure all loans are repaid and all deposit accounts are cleared before closing.'}
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'নিশ্চিত করতে ইংরেজিতে DELETE লিখুন:' : 'Type DELETE in capital letters to confirm:'}
            </label>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="DELETE"
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" onClick={() => navigateTo('/accounts/members')} className="h-11 px-5 text-xs sm:text-[13px] font-bold rounded-xl">
              {isBn ? 'বাতিল' : 'Cancel'}
            </Button>
            <Button type="submit" size="sm" className="h-11 px-7 bg-rose-700 hover:bg-rose-800 text-white gap-2 font-bold rounded-xl text-xs sm:text-sm cursor-pointer shadow-md">
              <Trash2 className="w-4 h-4" />
              <span>{isBn ? 'হিসাব বন্ধ নিশ্চিত করুন' : 'Confirm Account Termination'}</span>
            </Button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleChangePassword} className="bg-white dark:bg-[#0b1324] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs p-5 sm:p-6 space-y-5">
          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'বর্তমান পাসওয়ার্ড' : 'Current Password'}
            </label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'নতুন পাসওয়ার্ড' : 'New Password'}
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'নতুন পাসওয়ার্ড পুনরায় লিখুন' : 'Confirm New Password'}
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm font-mono shadow-2xs"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" size="sm" type="button" onClick={() => navigateTo('/home/dashboard')} className="h-11 px-5 text-xs sm:text-[13px] font-bold rounded-xl">
              {isBn ? 'বাতিল' : 'Cancel'}
            </Button>
            <Button type="submit" size="sm" className="h-11 px-7 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer shadow-md">
              {isBn ? '✓ পাসওয়ার্ড সংরক্ষণ করুন' : '✓ Update Password'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
