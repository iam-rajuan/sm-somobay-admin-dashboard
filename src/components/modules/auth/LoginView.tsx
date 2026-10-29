'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { ORGANIZATION_PROFILE } from '@/data/constants';
import { ShieldCheck, User, Lock, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const LoginView: React.FC = () => {
  const { navigateTo, showToast } = useErp();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('123456');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('লগইন সফল হয়েছে! স্বাগতম admin।');
    navigateTo('/home/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 p-4">
      <div className="bg-white dark:bg-[#0f172a] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 max-w-md w-full overflow-hidden">
        {/* Top Brand Banner */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 px-6 py-8 text-center text-white relative">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/15 mb-3 font-bold text-xl shadow-inner border border-white/20">
            এস,এম
          </div>
          <h1 className="text-base sm:text-lg font-bold tracking-tight">
            {ORGANIZATION_PROFILE.nameBn}
          </h1>
          <p className="text-xs text-emerald-200 mt-1 font-medium">
            {ORGANIZATION_PROFILE.regGovt} • রেজিঃ {ORGANIZATION_PROFILE.regNumber}
          </p>
          <div className="text-[10px] text-emerald-300/80 mt-1">
            প্রধান কার্যালয়: {ORGANIZATION_PROFILE.headOffice}
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="p-6 sm:p-8 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
              ব্যবহারকারী নাম (Username)
            </label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-3 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 font-medium"
              />
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1">
              পাসওয়ার্ড (Password)
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-3 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 font-medium"
              />
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl text-sm transition shadow-md shadow-emerald-700/20"
          >
            লগইন করুন (ERP Login)
          </Button>

          {/* Member Portal redirect */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <a
              href="http://localhost:3000/member"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 dark:text-emerald-400 hover:underline font-bold flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Member Passbook Login</span>
            </a>

            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
              রেজিঃ ট-ক ২৮৪০/২১
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

