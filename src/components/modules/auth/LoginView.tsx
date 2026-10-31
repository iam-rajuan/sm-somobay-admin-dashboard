'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { ORGANIZATION_PROFILE } from '@/data/constants';
import { User, Lock, BookOpen, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const LoginView: React.FC = () => {
  const { language, setLanguage, navigateTo, showToast } = useErp();
  const isBn = language === 'bn';
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('123456');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      isBn ? 'লগইন সফল হয়েছে! স্বাগতম admin।' : 'Sign-in successful! Welcome admin.',
      'success'
    );
    navigateTo('/home/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 dark:bg-slate-950 p-4">
      <div className="bg-white dark:bg-[#0b1324] rounded-lg shadow-dropdown border border-slate-200 dark:border-slate-800 max-w-md w-full overflow-hidden">
        {/* Top Brand Banner */}
        <div className="bg-emerald-800 dark:bg-emerald-900 px-7 py-8 text-center text-white relative">
          <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-1 text-xs">
            <button
              onClick={() => setLanguage('bn')}
              className={`px-2 py-0.5 rounded-full font-bold cursor-pointer transition ${isBn ? 'bg-white text-emerald-900 shadow-xs' : 'text-emerald-100 hover:text-white'}`}
            >
              বাংলা
            </button>
            <span className="text-white/40">|</span>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded-full font-bold cursor-pointer transition ${!isBn ? 'bg-white text-emerald-900 shadow-xs' : 'text-emerald-100 hover:text-white'}`}
            >
              EN
            </button>
          </div>

          <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-white/15 mb-3 font-semibold text-xl shadow-inner border border-white/20">
            {isBn ? 'এস,এম' : 'SM'}
          </div>
          <h1 className="text-lg sm:text-xl font-semibold tracking-tight">
            {isBn ? ORGANIZATION_PROFILE.nameBn : ORGANIZATION_PROFILE.nameEn}
          </h1>
          <p className="text-xs sm:text-[13px] text-emerald-200 mt-1 font-medium">
            {isBn ? ORGANIZATION_PROFILE.regGovt : 'Govt Approved Co-operative Society'} • {isBn ? 'রেজিঃ' : 'Reg:'} {ORGANIZATION_PROFILE.regNumber}
          </p>
          <div className="text-[11px] text-emerald-300/80 mt-0.5">
            {isBn ? 'প্রধান কার্যালয়:' : 'Head Office:'} {ORGANIZATION_PROFILE.headOffice}
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="p-6 sm:p-7 space-y-5">
          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'ব্যবহারকারী নাম (Username)' : 'Username'}
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
                className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-11 pr-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-semibold shadow-2xs"
              />
              <User className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'পাসওয়ার্ড (Password)' : 'Password'}
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-11 pr-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-semibold shadow-2xs"
              />
              <Lock className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            </div>
          </div>

          <Button
            type="submit"
            size="md"
            className="w-full h-11 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs sm:text-sm transition shadow-md cursor-pointer"
          >
            {isBn ? 'লগইন করুন (ERP Login)' : 'Sign In to ERP Portal'}
          </Button>

          {/* Member Portal redirect */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-[13px]">
            <a
              href="http://localhost:3000/member"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-800 dark:text-emerald-400 hover:underline font-bold flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>{isBn ? 'সদস্য ডিজিটাল পাসবই লগইন' : 'Member Passbook Portal'}</span>
            </a>

            <span className="text-xs text-slate-400 dark:text-slate-500 font-mono font-medium">
              {isBn ? 'রেজিঃ ট-ক ২৮৪০/২১' : 'Reg: T-K 2840/21'}
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};
