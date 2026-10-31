'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { SalaryRecord } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Printer } from 'lucide-react';

export const StaffSalaryView: React.FC = () => {
  const { language, salaries, disburseSalary, formatMoney, showToast } = useErp();
  const isBn = language === 'bn';

  const totalPayable = salaries.reduce((acc, curr) => acc + curr.payable, 0);

  const columns: Column<SalaryRecord>[] = [
    {
      key: 'id',
      header: isBn ? 'বেতন ভাউচার নং' : 'Voucher No.',
      render: (s) => <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">{s.id}</span>,
    },
    {
      key: 'staffName',
      header: isBn ? 'কর্মকর্তা / স্টাফের নাম' : 'Employee Name',
      render: (s) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{s.staffName}</div>
          <div className="text-xs text-slate-400 dark:text-slate-500 font-mono">{s.month} {s.year}</div>
        </div>
      ),
    },
    {
      key: 'basic',
      header: isBn ? 'মূল বেতন (Basic)' : 'Basic Salary',
      align: 'right',
      render: (s) => <span className="font-financial tabular-nums text-slate-700 dark:text-slate-300 text-xs sm:text-sm">{formatMoney(s.basic)}</span>,
    },
    {
      key: 'others',
      header: isBn ? 'ভাতা ও অন্যান্য' : 'Allowances',
      align: 'right',
      render: (s) => <span className="font-financial tabular-nums text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm font-semibold">+{formatMoney(s.others)}</span>,
    },
    {
      key: 'pf',
      header: isBn ? 'পিএফ ও কর্তন (PF)' : 'Deductions (PF)',
      align: 'right',
      render: (s) => <span className="font-financial tabular-nums text-rose-600 dark:text-rose-400 text-xs sm:text-sm font-semibold">-{formatMoney(s.pf + s.deduction)}</span>,
    },
    {
      key: 'payable',
      header: isBn ? 'নিট প্রদেয় বেতন' : 'Net Payable',
      align: 'right',
      render: (s) => <span className="font-bold text-slate-900 dark:text-white font-financial tabular-nums text-xs sm:text-sm">{formatMoney(s.payable)}</span>,
    },
    {
      key: 'status',
      header: isBn ? 'পরিশোধ অবস্থা' : 'Payment Status',
      align: 'center',
      render: (s) => (
        <div className="flex justify-center">
          <Badge variant={s.status === 'PAID' ? 'success' : 'warning'}>
            {isBn ? (s.status === 'PAID' ? 'পরিশোধিত' : 'বকেয়া') : s.status}
          </Badge>
        </div>
      ),
    },
    {
      key: 'actions' as any,
      header: isBn ? 'অ্যাকশন' : 'Actions',
      align: 'center',
      render: (s) => (
        <div className="flex justify-center">
          {s.status !== 'PAID' && (
            <button
              onClick={() => {
                disburseSalary(s.id);
                showToast(
                  isBn ? `${s.staffName}-এর বেতন বিতরণ সম্পন্ন হয়েছে!` : `Salary disbursed for ${s.staffName}!`,
                  'success'
                );
              }}
              className="h-8.5 px-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-[13px] font-bold cursor-pointer transition shadow-sm"
            >
              {isBn ? 'বিতরণ করুন' : 'Disburse'}
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200/90 dark:border-slate-800 p-3.5 sm:p-4 shadow-sm flex items-center justify-between gap-3 text-xs sm:text-sm">
        <div>
          <span className="text-slate-500 text-xs uppercase font-medium block mb-0.5">
            {isBn ? 'মোট প্রদেয় বেতন তহবিল:' : 'Total Payable Payroll Fund:'}
          </span>
          <span className="text-base sm:text-lg font-financial tabular-nums font-semibold text-slate-900 dark:text-white">{formatMoney(totalPayable)}</span>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => window.print()}
          className="h-9 px-3.5 text-xs sm:text-[13px] font-medium rounded-md gap-2 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>{isBn ? 'প্রিন্ট পেরোল শীট' : 'Print Payroll Sheet'}</span>
        </Button>
      </div>

      <DataGrid
        title={isBn ? 'চলতি মাসের কর্মকর্তা ও কর্মচারীদের বেতন শীট' : 'Monthly Staff Salary & Payroll Sheet'}
        data={salaries}
        columns={columns}
        searchPlaceholder={isBn ? 'স্টাফের নাম দিয়ে খুঁজুন...' : 'Search by employee name...'}
      />
    </div>
  );
};
