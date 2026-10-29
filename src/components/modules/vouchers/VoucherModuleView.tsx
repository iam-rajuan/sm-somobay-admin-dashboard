'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { Voucher } from '@/types';
import { VOUCHER_CATEGORIES, SOMITY_LIST, BRANCHES, ORGANIZATION_PROFILE } from '@/data/constants';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import {
  Receipt,
  PlusCircle,
  ArrowUpRight,
  ArrowDownLeft,
  Printer,
  ShieldCheck,
  UserCheck,
  Building,
  Calendar,
} from 'lucide-react';

interface VoucherModuleViewProps {
  route?: string;
}

export const VoucherModuleView: React.FC<VoucherModuleViewProps> = ({
  route = '/voucher/general_expense',
}) => {
  const { language, vouchers, addVoucher, openModal, closeModal, showToast } = useErp();

  const isIncome =
    route === '/voucher/general_income' ||
    route === '/voucher/pass_book' ||
    route === '/voucher/deposit_from_director' ||
    route === '/voucher/get_out_loan' ||
    route === '/payroll/staff_security_deposit';

  const isDirector = route.includes('director');
  const isOutLoan = route.includes('out_loan');
  const isStaffSecurity = route.includes('staff_security');
  const isProvidentFund = route.includes('provident_fund');
  const isPassbook = route === '/voucher/pass_book';

  const defaultType: 'INCOME' | 'EXPENSE' = isIncome ? 'INCOME' : 'EXPENSE';

  // Modal open for creating voucher
  const handleCreateVoucherModal = () => {
    let defaultCat = VOUCHER_CATEGORIES[0];
    let defaultCustomer = 'General';
    let defaultAmount = 1500;

    if (isPassbook) {
      defaultCat = 'Member Admission & Passbook Fee';
      defaultAmount = 50;
    } else if (isDirector) {
      defaultCat = isIncome ? 'Director Equity Deposit' : 'Director Fund Withdrawal';
      defaultCustomer = 'Alhaj Md. Nazrul Islam (Director)';
      defaultAmount = 50000;
    } else if (isOutLoan) {
      defaultCat = isIncome ? 'External Borrowing (Out Loan)' : 'Repayment of External Loan';
      defaultCustomer = 'Grameen Bank / Institutional Lender';
      defaultAmount = 100000;
    } else if (isStaffSecurity) {
      defaultCat = isIncome ? 'Staff Security Money Deposit' : 'Staff Security Money Refund';
      defaultCustomer = 'Md. Tariqul Islam (Field Officer)';
      defaultAmount = 20000;
    } else if (isProvidentFund) {
      defaultCat = 'Staff Provident Fund Contribution';
      defaultCustomer = 'Provident Fund Trust';
      defaultAmount = 12000;
    }

    openModal(
      `নতুন ${defaultType === 'INCOME' ? 'আয় (Income)' : 'ব্যয় (Expense)'} ভাউচার এন্ট্রি`,
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const cat = (document.getElementById('vchCategory') as HTMLSelectElement)?.value || defaultCat;
          const cust = (document.getElementById('vchCustomer') as HTMLInputElement)?.value || defaultCustomer;
          const somity = (document.getElementById('vchSomity') as HTMLSelectElement)?.value || SOMITY_LIST[0];
          const amt = Number((document.getElementById('vchAmount') as HTMLInputElement)?.value || 0);
          const actor = (document.getElementById('vchActor') as HTMLInputElement)?.value || 'admin';
          const dt = (document.getElementById('vchDate') as HTMLInputElement)?.value || new Date().toISOString().split('T')[0];
          const nt = (document.getElementById('vchNote') as HTMLTextAreaElement)?.value || '';

          if (amt <= 0) {
            showToast('ভাউচারের টাকার পরিমাণ ০ এর বেশি হতে হবে', 'warning');
            return;
          }

          addVoucher({
            branch: 'Main Branch',
            date: dt,
            somity,
            customer: cust,
            category: cat,
            type: defaultType,
            amount: amt,
            actor,
            note: nt,
          });

          closeModal();
          showToast(`ভাউচার সফলভাবে সংরক্ষণ করা হয়েছে! পরিমাণ: ৳${amt.toLocaleString()}`, 'success');
        }}
        className="space-y-4 text-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">ভাউচার খাত / ক্যাটাগরি *</label>
            <select
              defaultValue={defaultCat}
              id="vchCategory"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {isDirector ? (
                <>
                  <option value="Director Equity Deposit">Director Equity Deposit</option>
                  <option value="Director Fund Withdrawal">Director Fund Withdrawal</option>
                </>
              ) : isOutLoan ? (
                <>
                  <option value="External Borrowing (Out Loan)">External Borrowing (Out Loan)</option>
                  <option value="Repayment of External Loan">Repayment of External Loan</option>
                </>
              ) : isStaffSecurity ? (
                <>
                  <option value="Staff Security Money Deposit">Staff Security Money Deposit</option>
                  <option value="Staff Security Money Refund">Staff Security Money Refund</option>
                </>
              ) : isProvidentFund ? (
                <option value="Staff Provident Fund Contribution">Staff Provident Fund Contribution</option>
              ) : (
                VOUCHER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))
              )}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">কেন্দ্র / সমিতি নির্বাচন</label>
            <select
              id="vchSomity"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="General Office">প্রধান কার্যালয় (General Office)</option>
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">প্রাপক / প্রদানকারী ব্যক্তি বা সদস্য</label>
            <input
              type="text"
              id="vchCustomer"
              defaultValue={defaultCustomer}
              placeholder="ব্যক্তির নাম..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">টাকার পরিমাণ (৳) *</label>
            <input
              type="number"
              defaultValue={defaultAmount}
              id="vchAmount"
              required
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-base font-mono font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              min="1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">অনুমোদনকারী কর্মকর্তা (Actor)</label>
            <input
              type="text"
              id="vchActor"
              defaultValue="admin"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">তারিখ (Date)</label>
            <input
              type="date"
              id="vchDate"
              defaultValue={new Date().toISOString().split('T')[0]}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">মন্তব্য বা বিল ভাউচার বিবরণ</label>
          <textarea
            id="vchNote"
            rows={2}
            placeholder="ভাউচারের কারণ বা বিল রেফারেন্স..."
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 p-2 text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" type="button" onClick={closeModal}>বাতিল</Button>
          <Button
            type="submit"
            size="sm"
            className={defaultType === 'INCOME' ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-rose-700 hover:bg-rose-800'}
          >
            ভাউচার অনুমোদন ও সেভ করুন
          </Button>
        </div>
      </form>
    );
  };

  // Filter vouchers according to current route
  const filteredVouchers = vouchers.filter((v) => {
    if (isDirector) return v.category.toLowerCase().includes('director');
    if (isOutLoan) return v.category.toLowerCase().includes('loan') || v.category.toLowerCase().includes('external');
    if (isStaffSecurity) return v.category.toLowerCase().includes('security');
    if (isProvidentFund) return v.category.toLowerCase().includes('provident');
    if (isPassbook) return v.category.toLowerCase().includes('passbook');
    return v.type === defaultType;
  });

  const totalAmount = filteredVouchers.reduce((sum, v) => sum + v.amount, 0);

  const columns: Column<Voucher>[] = [
    {
      key: 'id',
      header: 'ভাউচার আইডি',
      render: (v) => <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">{v.id}</span>,
    },
    {
      key: 'date',
      header: 'তারিখ',
      align: 'center',
      render: (v) => <span className="text-slate-600 dark:text-slate-400 font-mono text-xs">{formatDate(v.date)}</span>,
    },
    {
      key: 'category',
      header: 'খাত / হেড',
      render: (v) => <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">{v.category}</span>,
    },
    {
      key: 'customer',
      header: 'প্রাপক / প্রদানকারী',
      render: (v) => <span className="text-slate-700 dark:text-slate-300 text-xs">{v.customer}</span>,
    },
    {
      key: 'somity',
      header: 'সমিতি / শাখা',
      render: (v) => <span className="text-slate-500 dark:text-slate-400 text-xs">{v.somity}</span>,
    },
    {
      key: 'amount',
      header: 'টাকার পরিমাণ',
      align: 'right',
      render: (v) => (
        <span className={`font-mono font-bold text-xs ${v.type === 'INCOME' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
          {formatBDT(v.amount)}
        </span>
      ),
    },
    {
      key: 'type',
      header: 'ধরন',
      align: 'center',
      render: (v) => (
        <div className="flex justify-center">
          <Badge variant={v.type === 'INCOME' ? 'success' : 'danger'}>
            {v.type === 'INCOME' ? 'আয় (Income)' : 'ব্যয় (Expense)'}
          </Badge>
        </div>
      ),
    },
    {
      key: 'actor',
      header: 'অপারেটর',
      align: 'center',
      render: (v) => <span className="text-slate-500 dark:text-slate-400 font-mono text-xs">{v.actor}</span>,
    },
  ];

  const getPageTitle = () => {
    if (isPassbook) return 'পাসবই ফি ও বিতরণ লেজার (Pass Book Fee Register)';
    if (route === '/voucher/deposit_from_director') return 'পরিচালকের নিকট হতে তহবিল গ্রহণ (Deposit from Director)';
    if (route === '/voucher/withdraw_for_director') return 'পরিচালককে অর্থ প্রদান ভাউচার (Withdraw for Director)';
    if (route === '/voucher/get_out_loan') return 'বাইরের ঋণ গ্রহণ ভাউচার (Get Out Loan)';
    if (route === '/voucher/return_out_loan') return 'বাইরের ঋণ পরিশোধ ভাউচার (Return Out Loan)';
    if (route === '/voucher/provident_fund') return 'কর্মকর্তা প্রভিডেন্ট ফান্ড লেজার (Provident Fund)';
    if (route === '/payroll/staff_security_deposit') return 'কর্মকর্তা নিরাপত্তা জামানত জমা (Staff Security Deposit)';
    if (route === '/payroll/staff_security_withdraw') return 'কর্মকর্তা জামানত ফেরত ভাউচার (Staff Security Withdraw)';
    if (isIncome) return 'সাধারণ আয় ভাউচার রেজিস্টার (General Income)';
    return 'সাধারণ পরিচালনা ব্যয় রেজিস্টার (General Expense)';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#0f172a] p-5 sm:p-6 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Receipt className="w-4 h-4" />
            <span>{ORGANIZATION_PROFILE.nameBn}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {getPageTitle()}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            সমিতির দৈনন্দিন সকল অভ্যন্তরীণ ও বহিঃস্থ দ্বৈত-দাখিলা নগদ লেনদেন ভাউচার।
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>ভাউচার প্রিন্ট</span>
          </Button>

          <Button
            size="sm"
            onClick={handleCreateVoucherModal}
            className={`gap-1.5 ${defaultType === 'INCOME' ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-rose-700 hover:bg-rose-800'}`}
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{defaultType === 'INCOME' ? '+ নতুন আয় ভাউচার' : '+ নতুন ব্যয় ভাউচার'}</span>
          </Button>
        </div>
      </div>

      {/* Summary KPI Banner */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-5 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <span className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300">
            <Receipt className="w-5 h-5" />
          </span>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">নিবন্ধিত ভাউচার সংখ্যা:</div>
            <div className="text-xl font-bold text-slate-900 dark:text-white">{filteredVouchers.length} টি</div>
          </div>
        </div>

        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium text-right">মোট ভাউচার অংক:</div>
          <div className={`text-2xl font-black font-mono ${defaultType === 'INCOME' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
            {formatBDT(totalAmount)}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <DataGrid
        data={filteredVouchers}
        columns={columns}
        searchPlaceholder="ভাউচার আইডি, খাত বা সদস্য দিয়ে খুঁজুন..."
        exportFilename={`vouchers_${route.replace(/[\/\\]/g, '_')}`}
      />
    </div>
  );
};
