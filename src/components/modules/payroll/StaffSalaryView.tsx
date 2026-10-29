'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';
import { SalaryRecord } from '@/types';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatBDT } from '@/lib/utils';
import { Building, CheckCircle2, Printer, ShieldCheck } from 'lucide-react';
import { ORGANIZATION_PROFILE } from '@/data/constants';

export const StaffSalaryView: React.FC = () => {
  const { language, salaries, disburseSalary } = useErp();

  const totalPayable = salaries.reduce((acc, curr) => acc + curr.payable, 0);

  const columns: Column<SalaryRecord>[] = [
    {
      key: 'id',
      header: 'বেতন ভাউচার নং',
      render: (s) => <span className="font-mono font-bold text-slate-900 dark:text-white text-xs">{s.id}</span>,
    },
    {
      key: 'staffName',
      header: 'কর্মকর্তা / স্টাফের নাম',
      render: (s) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white text-xs">{s.staffName}</div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">{s.month} {s.year}</div>
        </div>
      ),
    },
    {
      key: 'basic',
      header: 'মূল বেতন (Basic)',
      align: 'right',
      render: (s) => <span className="font-mono text-slate-700 dark:text-slate-300 text-xs">{formatBDT(s.basic)}</span>,
    },
    {
      key: 'others',
      header: 'ভাতা ও অন্যান্য',
      align: 'right',
      render: (s) => <span className="font-mono text-emerald-700 dark:text-emerald-400 text-xs">+{formatBDT(s.others)}</span>,
    },
    {
      key: 'pf',
      header: 'পিএফ ও কর্তন (PF)',
      align: 'right',
      render: (s) => <span className="font-mono text-rose-600 dark:text-rose-400 text-xs">-{formatBDT(s.pf + s.deduction)}</span>,
    },
    {
      key: 'payable',
      header: 'নিট প্রদেয় বেতন',
      align: 'right',
      render: (s) => <span className="font-bold text-slate-900 dark:text-white font-mono text-xs">{formatBDT(s.payable)}</span>,
    },
    {
      key: 'status',
      header: 'পরিশোধ অবস্থা',
      align: 'center',
      render: (s) => (
        <div className="flex justify-center">
          <Badge variant={s.status === 'PAID' ? 'success' : 'warning'}>
            {s.status === 'PAID' ? 'পরিশোধিত' : 'বকেয়া'}
          </Badge>
        </div>
      ),
    },
    {
      key: 'actions' as any,
      header: 'অ্যাকশন',
      align: 'center',
      render: (s) => (
        <div className="flex justify-center">
          {s.status !== 'PAID' && (
            <button
              onClick={() => disburseSalary(s.id)}
              className="px-2.5 py-1 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer transition shadow-2xs"
            >
              বিতরণ করুন
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      {/* Integrated Toolbar */}
      <div className="bg-white dark:bg-[#0b1324] rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 sm:p-3 shadow-2xs flex items-center justify-between gap-2.5 text-xs">
        <div>
          <span className="text-slate-500 text-[10px] uppercase font-semibold block">মোট প্রদেয় বেতন তহবিল:</span>
          <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">{formatBDT(totalPayable)}</span>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => window.print()}
          className="gap-1 text-xs h-7.5 px-2.5"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>প্রিন্ট পেরোল শীট</span>
        </Button>
      </div>

      <DataGrid
        title="চলতি মাসের কর্মকর্তা ও কর্মচারীদের বেতন শীট"
        data={salaries}
        columns={columns}
        searchPlaceholder="স্টাফের নাম দিয়ে খুঁজুন..."
      />
    </div>
  );
};

