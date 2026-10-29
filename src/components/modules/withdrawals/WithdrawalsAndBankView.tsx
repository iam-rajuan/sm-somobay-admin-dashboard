'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { formatBDT } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight, ArrowDownLeft, Landmark, ShieldCheck, Save } from 'lucide-react';

interface WithdrawalsAndBankViewProps {
  route?: string;
}

export const WithdrawalsAndBankView: React.FC<WithdrawalsAndBankViewProps> = ({ route }) => {
  const { language, gatekeeperMember, withdrawSavings, showToast, navigateTo } = useErp();

  const isBankDeposit = route === '/debits/bank_deposit';
  const isBankWithdraw = route === '/credits/bank_withdraw';
  const isSpecialWithdraw = route === '/debits/withdraw_special_ac';

  const [withdrawAmount, setWithdrawAmount] = useState<number>(1000);
  const [bankName, setBankName] = useState<string>('সোনালী ব্যাংক পিএলসি, এলেঙ্গা শাখা');
  const [bankAccNo, setBankAccNo] = useState<string>('012345678901');

  const maxBalance = isSpecialWithdraw
    ? gatekeeperMember?.specialBalance || 0
    : gatekeeperMember?.generalBalance || 0;

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isBankDeposit || isBankWithdraw) {
      showToast(
        `${isBankDeposit ? 'ব্যাংকে জমা' : 'ব্যাংক হতে উত্তোলন'} সফল: ৳${withdrawAmount} (${bankName})`
      );
      navigateTo('/home/dashboard');
      return;
    }

    if (!gatekeeperMember) {
      showToast('অনুগ্রহ করে সদস্য নির্বাচন ও যাচাই করুন', 'error');
      return;
    }

    const ok = withdrawSavings(gatekeeperMember.accountNo, withdrawAmount, isSpecialWithdraw);
    if (ok) {
      navigateTo('/accounts/general_savings_list');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
          {isBankDeposit || isBankWithdraw ? <Landmark className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
          <span>
            {isBankDeposit
              ? 'ব্যাংকে নগদ তহবিল জমা'
              : isBankWithdraw
              ? 'ব্যাংক হিসাব হতে নগদ উত্তোলন'
              : isSpecialWithdraw
              ? 'বিশেষ সঞ্চয় উত্তোলন'
              : 'সাধারণ সঞ্চয় উত্তোলন'}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
          {isBankDeposit
            ? 'ব্যাংক জমা ভাউচার (Bank Deposit)'
            : isBankWithdraw
            ? 'ব্যাংক উত্তোলন ভাউচার (Bank Withdrawal)'
            : 'সঞ্চয় উত্তোলন ফরম (Savings Withdrawal Form)'}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          {isBankDeposit || isBankWithdraw
            ? 'সমিতির বাণিজ্যিক ব্যাংক অ্যাকাউন্টের সাথে নগদ অর্থ লেনদেন ভাউচার।'
            : 'সদস্যের সঞ্চয় হিসাব হতে টাকা উত্তোলন ও ব্যালেন্স সমন্বয়।'}
        </p>
      </div>

      {!isBankDeposit && !isBankWithdraw && (
        <div>
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            ধাপ ১: উত্তোলনকারী সদস্য যাচাই
          </h3>
          <GatekeeperLookup />
        </div>
      )}

      <form onSubmit={handleWithdrawSubmit} className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 space-y-4">
        <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">
          {isBankDeposit || isBankWithdraw ? 'ব্যাংক লেনদেনের বিবরণ' : 'উত্তোলনের অংক ও অনুমোদন'}
        </h3>

        {isBankDeposit || isBankWithdraw ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ব্যাংক ও শাখার নাম</label>
              <select
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white"
              >
                <option value="সোনালী ব্যাংক পিএলসি, এলেঙ্গা শাখা">সোনালী ব্যাংক পিএলসি, এলেঙ্গা শাখা</option>
                <option value="ইসলামী ব্যাংক বাংলাদেশ লিঃ, কালিহাতী শাখা">ইসলামী ব্যাংক বাংলাদেশ লিঃ, কালিহাতী শাখা</option>
                <option value="ডাচ-বাংলা ব্যাংক লিঃ, টাঙ্গাইল শাখা">ডাচ-বাংলা ব্যাংক লিঃ, টাঙ্গাইল শাখা</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">হিসাব নম্বর (A/C No)</label>
              <input
                type="text"
                value={bankAccNo}
                onChange={(e) => setBankAccNo(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2 text-xs font-mono"
              />
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 p-3 rounded-xl border flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-500 block">বর্তমান উত্তলনযোগ্য স্থিতি:</span>
              <span className="font-bold text-emerald-700 text-sm">{formatBDT(maxBalance)}</span>
            </div>
            {gatekeeperMember?.generalLocked && !isSpecialWithdraw && (
              <span className="text-rose-600 font-bold bg-rose-50 px-2 py-1 rounded">
                🔒 ঋণ জামানতের জন্য লকড রয়েছে
              </span>
            )}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            টাকার পরিমাণ (৳) <span className="text-rose-500">*</span>
          </label>
          <input
            type="number"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 p-2.5 text-base font-mono font-bold text-slate-900"
            min="100"
            max={!isBankDeposit && !isBankWithdraw ? maxBalance : undefined}
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={() => navigateTo('/home/dashboard')}>বাতিল</Button>
          <Button type="submit" size="lg" className="bg-rose-700 hover:bg-rose-800 gap-2">
            <Save className="w-4 h-4" />
            <span>লেনদেন সম্পন্ন করুন</span>
          </Button>
        </div>
      </form>
    </div>
  );
};

