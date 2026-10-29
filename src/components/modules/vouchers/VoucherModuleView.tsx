'use client';

import React, { useState } from 'react';
import { useErp } from '@/context/ErpContext';
import { Voucher } from '@/types';
import { VOUCHER_CATEGORIES, BRANCHES, ORGANIZATION_PROFILE } from '@/data/constants';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT, formatDate } from '@/lib/utils';
import { Receipt, PlusCircle, ArrowUpRight, ArrowDownLeft, Printer } from 'lucide-react';

interface VoucherModuleViewProps {
  route?: string;
}

export const VoucherModuleView: React.FC<VoucherModuleViewProps> = ({ route }) => {
  const { language, vouchers, addVoucher, openModal, closeModal } = useErp();

  const isIncome = route === '/voucher/general_income';
  const isPassbook = route === '/voucher/pass_book';

  const defaultType = isIncome || isPassbook ? 'INCOME' : 'EXPENSE';

  const handleCreateVoucherModal = () => {
    let category = isPassbook ? 'Member Admission & Passbook Fee' : VOUCHER_CATEGORIES[0];
    let amount = isPassbook ? 100 : 1500;
    let customer = '';
    let note = '';

    openModal(
      `নতুন ${defaultType === 'INCOME' ? 'আয়' : 'ব্যয়'} ভাউচার এন্ট্রি`,
      <div className="space-y-4 text-xs">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">ভাউচার খাত / ক্যাটাগরি</label>
          <select
            defaultValue={category}
            id="vchCategory"
            className="w-full rounded-lg border border-slate-300 p-2 text-xs bg-white"
          >
            {VOUCHER_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">প্রাপক / প্রদানকারী ব্যক্তি বা সদস্য</label>
          <input
            type="text"
            id="vchCustomer"
            placeholder="ব্যক্তির নাম"
            className="w-full rounded-lg border border-slate-300 p-2 text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">টাকার পরিমাণ (৳)</label>
          <input
            type="number"
            defaultValue={amount}
            id="vchAmount"
            className="w-full rounded-lg border border-slate-300 p-2 text-sm font-mono font-bold"
            min="10"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">মন্তব্য বা বিল ভাউচার বিবরণ</label>
          <textarea
            id="vchNote"
            rows={2}
            placeholder="বিবরণ লিখুন..."
            className="w-full rounded-lg border border-slate-300 p-2 text-xs"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={closeModal}>বাতিল</Button>
          <Button
            size="sm"
            className={defaultType === 'INCOME' ? 'bg-emerald-700' : 'bg-rose-700'}
            onClick={() => {
              const catEl = document.getElementById('vchCategory') as HTMLSelectElement;
              const cusEl = document.getElementById('vchCustomer') as HTMLInputElement;
              const amtEl = document.getElementById('vchAmount') as HTMLInputElement;
              const noteEl = document.getElementById('vchNote') as HTMLTextAreaElement;

              addVoucher({
                category: catEl?.value || category,
                customer: cusEl?.value || '',
                type: defaultType,
                amount: Number(amtEl?.value) || amount,
                note: noteEl?.value || '',
              });

              closeModal();
            }}
          >
            ভাউচার সংরক্ষণ করুন
          </Button>
        </div>
      </div>
    );
  };

  const columns: Column<Voucher>[] = [
    {
      key: 'id',
      header: 'ভাউচার নং',
      render: (v) => <span className="font-mono font-bold text-slate-900 text-xs">{v.id}</span>,
    },
    {
      key: 'date',
      header: 'তারিখ',
      render: (v) => <span className="font-mono text-slate-500 text-xs">{formatDate(v.date)}</span>,
    },
    {
      key: 'category',
      header: 'খাত ও প্রাপক/প্রদানকারী',
      render: (v) => (
        <div>
          <div className="font-bold text-slate-900 text-xs">{v.category}</div>
          {v.customer && <div className="text-[11px] text-slate-500">{v.customer}</div>}
        </div>
      ),
    },
    {
      key: 'type',
      header: 'ভাউচার ধরন',
      render: (v) => (
        <Badge variant={v.type === 'INCOME' ? 'success' : 'danger'}>
          {v.type === 'INCOME' ? 'ক্রেডিট (আয়)' : 'ডেবিট (ব্যয়)'}
        </Badge>
      ),
    },
    {
      key: 'amount',
      header: 'টাকার পরিমাণ',
      render: (v) => (
        <span className={`font-bold font-mono text-xs ${v.type === 'INCOME' ? 'text-emerald-700' : 'text-rose-700'}`}>
          {formatBDT(v.amount)}
        </span>
      ),
    },
    {
      key: 'note',
      header: 'বিবরণ ও এন্ট্রি ইউজার',
      render: (v) => (
        <div>
          <div className="text-slate-700 text-xs truncate max-w-xs">{v.note || '—'}</div>
          <div className="text-[10px] text-slate-400">এন্ট্রি: {v.actor}</div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
            <Receipt className="w-4 h-4" />
            <span>সমিতির হিসাব ও ভাউচার রেজিস্টার</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {isIncome
              ? 'সাধারণ আয় ভাউচার (General Income)'
              : isPassbook
              ? 'পাসবই ও ভর্তি ফি রেজিস্টার (Pass Book Fees)'
              : 'সাধারণ ব্যয় ভাউচার (General Expense)'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            মোট ভাউচার এন্ট্রি: {vouchers.length} টি
          </p>
        </div>

        <Button
          size="sm"
          onClick={handleCreateVoucherModal}
          className={`gap-1.5 ${defaultType === 'INCOME' ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-rose-700 hover:bg-rose-800'}`}
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>{language === 'bn' ? 'নতুন ভাউচার এন্ট্রি' : 'Create Voucher'}</span>
        </Button>
      </div>

      <DataGrid
        title="দৈনিক সাধারণ আয় ও ব্যয় ভাউচার খতিয়ান"
        data={vouchers}
        columns={columns}
        searchPlaceholder="ভাউচার নং, ক্যাটাগরি বা বিবরণ দিয়ে খুঁজুন..."
      />
    </div>
  );
};

