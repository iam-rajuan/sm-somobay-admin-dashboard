'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { Voucher } from '@/types';
import { VOUCHER_CATEGORIES, SOMITY_LIST } from '@/data/constants';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { normalizeNumericInput } from '@/lib/localization';
import {
  PlusCircle,
  Printer,
} from 'lucide-react';

interface VoucherModuleViewProps {
  route?: string;
}

export const VoucherModuleView: React.FC<VoucherModuleViewProps> = ({
  route = '/voucher/general_expense',
}) => {
  const { language, vouchers, addVoucher, openModal, closeModal, showToast, formatMoney, formatNum, formatDt, t } = useErp();
  const isBn = language === 'bn';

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
    let defaultCustomer = isBn ? 'সাধারণ' : 'General';
    let defaultAmount = 1500;

    if (isPassbook) {
      defaultCat = isBn ? 'সদস্য ভর্তি ও পাসবই ফি' : 'Member Admission & Passbook Fee';
      defaultAmount = 50;
    } else if (isDirector) {
      defaultCat = isIncome ? (isBn ? 'পরিচালক তহবিল জমা' : 'Director Equity Deposit') : (isBn ? 'পরিচালক তহবিল উত্তোলন' : 'Director Fund Withdrawal');
      defaultCustomer = isBn ? 'আলহাজ্ব মো: নজরুল ইসলাম (পরিচালক)' : 'Alhaj Md. Nazrul Islam (Director)';
      defaultAmount = 50000;
    } else if (isOutLoan) {
      defaultCat = isIncome ? (isBn ? 'বহিঃস্থ ঋণ গ্রহণ' : 'External Borrowing (Out Loan)') : (isBn ? 'বহিঃস্থ ঋণ পরিশোধ' : 'Repayment of External Loan');
      defaultCustomer = isBn ? 'গ্রামীণ ব্যাংক / প্রাতিষ্ঠানিক ঋণদাতা' : 'Grameen Bank / Institutional Lender';
      defaultAmount = 100000;
    } else if (isStaffSecurity) {
      defaultCat = isIncome ? (isBn ? 'কর্মকর্তা জামানত জমা' : 'Staff Security Money Deposit') : (isBn ? 'কর্মকর্তা জামানত ফেরত' : 'Staff Security Money Refund');
      defaultCustomer = isBn ? 'মো: তারিকুল ইসলাম (মাঠ কর্মকর্তা)' : 'Md. Tariqul Islam (Field Officer)';
      defaultAmount = 20000;
    } else if (isProvidentFund) {
      defaultCat = isBn ? 'কর্মকর্তা প্রভিডেন্ট ফান্ড' : 'Staff Provident Fund Contribution';
      defaultCustomer = isBn ? 'প্রভিডেন্ট ফান্ড ট্রাস্ট' : 'Provident Fund Trust';
      defaultAmount = 12000;
    }

    openModal(
      isBn
        ? `নতুন ${defaultType === 'INCOME' ? 'আয় (Income)' : 'ব্যয় (Expense)'} ভাউচার এন্ট্রি`
        : `New ${defaultType === 'INCOME' ? 'Income' : 'Expense'} Voucher Entry`,
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const cat = (document.getElementById('vchCategory') as HTMLSelectElement)?.value || defaultCat;
          const cust = (document.getElementById('vchCustomer') as HTMLInputElement)?.value || defaultCustomer;
          const somity = (document.getElementById('vchSomity') as HTMLSelectElement)?.value || SOMITY_LIST[0];
          const rawAmt = (document.getElementById('vchAmount') as HTMLInputElement)?.value || '0';
          const amt = parseFloat(normalizeNumericInput(rawAmt)) || 0;
          const actor = (document.getElementById('vchActor') as HTMLInputElement)?.value || 'admin';
          const dt = (document.getElementById('vchDate') as HTMLInputElement)?.value || new Date().toISOString().split('T')[0];
          const nt = (document.getElementById('vchNote') as HTMLTextAreaElement)?.value || '';

          if (amt <= 0) {
            showToast(isBn ? 'ভাউচারের টাকার পরিমাণ ০ এর বেশি হতে হবে' : 'Voucher amount must be greater than 0', 'warning');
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
          showToast(
            isBn
              ? `ভাউচার সফলভাবে সংরক্ষণ করা হয়েছে! পরিমাণ: ${formatMoney(amt)}`
              : `Voucher saved successfully! Amount: ${formatMoney(amt)}`,
            'success'
          );
        }}
        className="space-y-4 sm:space-y-5 text-xs sm:text-[13px] font-sans dark:text-slate-200"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'ভাউচার খাত / ক্যাটাগরি *' : 'Voucher Category *'}
            </label>
            <select
              defaultValue={defaultCat}
              id="vchCategory"
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            >
              {isDirector ? (
                <>
                  <option value="Director Equity Deposit">{isBn ? 'পরিচালক তহবিল জমা' : 'Director Equity Deposit'}</option>
                  <option value="Director Fund Withdrawal">{isBn ? 'পরিচালক তহবিল উত্তোলন' : 'Director Fund Withdrawal'}</option>
                </>
              ) : isOutLoan ? (
                <>
                  <option value="External Borrowing (Out Loan)">{isBn ? 'বহিঃস্থ ঋণ গ্রহণ' : 'External Borrowing (Out Loan)'}</option>
                  <option value="Repayment of External Loan">{isBn ? 'বহিঃস্থ ঋণ পরিশোধ' : 'Repayment of External Loan'}</option>
                </>
              ) : isStaffSecurity ? (
                <>
                  <option value="Staff Security Money Deposit">{isBn ? 'কর্মকর্তা জামানত জমা' : 'Staff Security Money Deposit'}</option>
                  <option value="Staff Security Money Refund">{isBn ? 'কর্মকর্তা জামানত ফেরত' : 'Staff Security Money Refund'}</option>
                </>
              ) : isProvidentFund ? (
                <option value="Staff Provident Fund Contribution">{isBn ? 'কর্মকর্তা প্রভিডেন্ট ফান্ড' : 'Staff Provident Fund Contribution'}</option>
              ) : (
                VOUCHER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))
              )}
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'কেন্দ্র / সমিতি নির্বাচন' : 'Center / Group Selection'}
            </label>
            <select
              id="vchSomity"
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            >
              <option value="General Office">{isBn ? 'প্রধান কার্যালয় (General Office)' : 'Head Office'}</option>
              {SOMITY_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'প্রাপক / প্রদানকারী ব্যক্তি বা সদস্য' : 'Recipient / Payee'}
            </label>
            <input
              type="text"
              id="vchCustomer"
              defaultValue={defaultCustomer}
              placeholder={isBn ? 'ব্যক্তির নাম...' : 'Payee name...'}
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'টাকার পরিমাণ (৳) *' : 'Amount (৳) *'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              defaultValue={defaultAmount}
              id="vchAmount"
              required
              className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-lg font-mono font-semibold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'অনুমোদনকারী কর্মকর্তা' : 'Authorized Officer'}
            </label>
            <input
              type="text"
              id="vchActor"
              defaultValue="admin"
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {isBn ? 'তারিখ' : 'Date'}
            </label>
            <input
              type="date"
              id="vchDate"
              defaultValue={new Date().toISOString().split('T')[0]}
              className="w-full h-10 rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm font-mono bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs sm:text-[13px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            {isBn ? 'মন্তব্য বা বিল ভাউচার বিবরণ' : 'Note / Reference Description'}
          </label>
          <textarea
            id="vchNote"
            rows={2}
            placeholder={isBn ? 'ভাউচারের কারণ বা বিল রেফারেন্স...' : 'Transaction particulars...'}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
        </div>

        <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button variant="outline" size="sm" type="button" onClick={closeModal} className="h-10 px-4 text-xs sm:text-[13px] font-bold rounded-lg">
            {isBn ? 'বাতিল' : 'Cancel'}
          </Button>
          <Button
            type="submit"
            size="sm"
            className={`h-10 px-6 rounded-lg font-bold text-xs sm:text-[13px] cursor-pointer shadow-xs ${defaultType === 'INCOME' ? 'bg-emerald-700 hover:bg-emerald-800 text-white' : 'bg-rose-700 hover:bg-rose-800 text-white'}`}
          >
            {isBn ? '✓ ভাউচার অনুমোদন ও সেভ করুন' : '✓ Approve & Save Voucher'}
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
      header: isBn ? 'ভাউচার আইডি' : 'Voucher ID',
      render: (v) => <span className="font-mono font-bold text-slate-900 dark:text-white text-xs sm:text-[13px]">{v.id}</span>,
    },
    {
      key: 'date',
      header: isBn ? 'তারিখ' : 'Date',
      align: 'center',
      render: (v) => <span className="text-slate-600 dark:text-slate-400 font-mono text-xs sm:text-[13px]">{formatDt(v.date)}</span>,
    },
    {
      key: 'category',
      header: isBn ? 'খাত / হেড' : 'Category',
      render: (v) => <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-[13.5px]">{v.category}</span>,
    },
    {
      key: 'customer',
      header: isBn ? 'প্রাপক / প্রদানকারী' : 'Payee / Customer',
      render: (v) => <span className="text-slate-700 dark:text-slate-300 text-xs sm:text-[13.5px]">{v.customer}</span>,
    },
    {
      key: 'somity',
      header: isBn ? 'সমিতি / শাখা' : 'Center / Group',
      render: (v) => <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-[13px]">{v.somity}</span>,
    },
    {
      key: 'amount',
      header: isBn ? 'টাকার পরিমাণ' : 'Amount',
      align: 'right',
      render: (v) => (
        <span className={`font-financial font-bold text-xs sm:text-sm ${v.type === 'INCOME' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
          {formatMoney(v.amount)}
        </span>
      ),
    },
    {
      key: 'type',
      header: isBn ? 'ধরন' : 'Type',
      align: 'center',
      render: (v) => (
        <div className="flex justify-center">
          <Badge variant={v.type === 'INCOME' ? 'success' : 'danger'}>
            {isBn ? (v.type === 'INCOME' ? 'আয়' : 'ব্যয়') : v.type}
          </Badge>
        </div>
      ),
    },
    {
      key: 'actor',
      header: isBn ? 'অপারেটর' : 'User',
      align: 'center',
      render: (v) => <span className="text-slate-500 dark:text-slate-400 font-mono text-xs sm:text-[13px]">{v.actor}</span>,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Integrated Toolbar & Summary */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200/90 dark:border-slate-800 p-3.5 sm:p-4 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-xs text-slate-500 uppercase font-medium block mb-0.5">
              {isBn ? 'নিবন্ধিত ভাউচার:' : 'Total Vouchers:'}
            </span>
            <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white font-mono">
              {formatNum(filteredVouchers.length)} {isBn ? 'টি' : 'Records'}
            </span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <div>
            <span className="text-xs text-slate-500 uppercase font-medium block mb-0.5">
              {isBn ? 'মোট ভাউচার অংক:' : 'Total Amount:'}
            </span>
            <span className={`text-base sm:text-lg font-financial font-semibold ${defaultType === 'INCOME' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {formatMoney(totalAmount)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="h-9 px-3.5 text-xs sm:text-[13px] font-medium rounded-md gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{isBn ? 'প্রিন্ট' : 'Print'}</span>
          </Button>

          <Button
            size="sm"
            onClick={handleCreateVoucherModal}
            className={`h-10 px-5 rounded-lg font-bold text-xs sm:text-[13px] gap-2 text-white shadow-xs cursor-pointer ${defaultType === 'INCOME' ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-rose-700 hover:bg-rose-800'}`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>
              {defaultType === 'INCOME'
                ? (isBn ? '+ নতুন আয় ভাউচার' : '+ New Income Voucher')
                : (isBn ? '+ নতুন ব্যয় ভাউচার' : '+ New Expense Voucher')}
            </span>
          </Button>
        </div>
      </div>

      {/* Data Table */}
      <DataGrid
        data={filteredVouchers}
        columns={columns}
        searchPlaceholder={isBn ? 'ভাউচার আইডি, খাত বা সদস্য দিয়ে খুঁজুন...' : 'Search voucher ID, category or customer...'}
        exportFilename={`vouchers_${route.replace(/[\/\\]/g, '_')}`}
      />
    </div>
  );
};
