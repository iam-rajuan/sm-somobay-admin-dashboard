'use client';

import React from 'react';
import Link from 'next/link';
import {
  Users,
  PiggyBank,
  TrendingUp,
  Receipt,
  UserPlus,
  PlusCircle,
  CalendarCheck,
  FileText,
  ArrowUpRight,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { GatekeeperLookup } from '@/components/ui/GatekeeperLookup';
import { DataGrid, Column } from '@/components/ui/DataGrid';
import { formatBDT, formatDate } from '@/lib/utils';

interface RecentTransaction {
  id: string;
  trxId: string;
  accountNo: string;
  memberName: string;
  type: string;
  amount: number;
  collector: string;
  date: string;
  status: 'COMPLETED' | 'PENDING';
}

const mockRecentTransactions: RecentTransaction[] = [
  {
    id: '1',
    trxId: 'TXN-9021',
    accountNo: 'M-10023',
    memberName: 'Md. Rafiqul Islam (রফিকুল)',
    type: 'Loan Installment (#14)',
    amount: 1500,
    collector: 'Field Officer Karim',
    date: new Date().toISOString(),
    status: 'COMPLETED',
  },
  {
    id: '2',
    trxId: 'TXN-9022',
    accountNo: 'M-10045',
    memberName: 'Farhana Akhter (ফারহানা)',
    type: 'DPS Monthly Deposit',
    amount: 1000,
    collector: 'Field Officer Karim',
    date: new Date().toISOString(),
    status: 'COMPLETED',
  },
  {
    id: '3',
    trxId: 'TXN-9023',
    accountNo: 'M-10088',
    memberName: 'Kabir Hossain (কবীর)',
    type: 'General Savings Deposit',
    amount: 500,
    collector: 'Counter Cashier Hasan',
    date: new Date().toISOString(),
    status: 'COMPLETED',
  },
  {
    id: '4',
    trxId: 'TXN-9024',
    accountNo: 'M-10112',
    memberName: 'Nasima Begum (নাসিমা)',
    type: 'Loan Installment (#08)',
    amount: 2200,
    collector: 'Field Officer Rahim',
    date: new Date().toISOString(),
    status: 'COMPLETED',
  },
];

export default function DashboardPage() {
  const columns: Column<RecentTransaction>[] = [
    {
      key: 'trxId',
      header: 'Trx ID / Account',
      render: (item) => (
        <div>
          <div className="font-mono font-semibold text-slate-800">{item.trxId}</div>
          <div className="text-[11px] text-emerald-600 font-mono font-medium">{item.accountNo}</div>
        </div>
      ),
    },
    {
      key: 'memberName',
      header: 'Member Name',
      render: (item) => <div className="font-medium text-slate-900">{item.memberName}</div>,
    },
    {
      key: 'type',
      header: 'Transaction Scheme',
      render: (item) => (
        <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-medium text-slate-700">
          {item.type}
        </span>
      ),
    },
    {
      key: 'amount',
      header: 'Amount (৳)',
      render: (item) => (
        <div className="font-bold text-slate-900">{formatBDT(item.amount)}</div>
      ),
    },
    {
      key: 'collector',
      header: 'Collected By',
      render: (item) => <div className="text-slate-500 text-[11px]">{item.collector}</div>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => (
        <Badge variant={item.status === 'COMPLETED' ? 'success' : 'warning'}>
          {item.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Badge variant="default" className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 mb-2">
            রেজিঃ ট-ক ২৮৪০/২১ • প্রধান কার্যালয় (এলেঙ্গা, কালিহাতী)
          </Badge>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            এস, এম ক্ষুদ্র সঞ্চয় ও ঋণদান সমবায় সমিতি লিঃ
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            সঞ্চয় ও ঋণের পাশ বই হিসাব, কেন্দ্রভিত্তিক সাপ্তাহিক কিস্তি আদায়, এবং আর্থিক স্থিতি ব্যবস্থাপনা।
          </p>
        </div>

        {/* Quick Action Shortcuts */}
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/members">
            <Button size="sm" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 gap-1.5">
              <UserPlus className="w-3.5 h-3.5" />
              New Member
            </Button>
          </Link>
          <Link href="/loans">
            <Button size="sm" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 gap-1.5">
              <PlusCircle className="w-3.5 h-3.5" />
              Disburse Loan
            </Button>
          </Link>
          <Link href="/collections">
            <Button size="sm" variant="primary" className="gap-1.5 shadow-md">
              <CalendarCheck className="w-3.5 h-3.5" />
              Daily Collection Sheet
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Core Financial KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:border-emerald-300 transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Members (সদস্য)
            </CardTitle>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">1,248</div>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium mt-1">
              <ArrowUpRight className="w-3 h-3" />
              <span>+14 newly admitted this month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-emerald-300 transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Loan Outstanding (ঋণ স্থিতি)
            </CardTitle>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{formatBDT(8450000)}</div>
            <div className="text-[11px] text-slate-500 mt-1">
              Across 384 active micro-credit accounts
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-emerald-300 transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Savings & DPS (আমানত)
            </CardTitle>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <PiggyBank className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{formatBDT(6120000)}</div>
            <div className="text-[11px] text-emerald-600 font-medium mt-1">
              <span>99.2% on-time deposit rate</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:border-emerald-300 transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Today Collections (আজকের আদায়)
            </CardTitle>
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <Receipt className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{formatBDT(184200)}</div>
            <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>Target: ৳2,20,000 (83% Collected)</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 2-Step Gatekeeper Member Lookup Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            2-Step Gatekeeper Member Verification
          </h3>
          <span className="text-xs text-slate-500">
            Verify member balance before collection/withdrawal
          </span>
        </div>
        <GatekeeperLookup />
      </div>

      {/* Recent Activity DataGrid */}
      <div>
        <DataGrid
          title="Recent Real-Time Collections & Transactions"
          data={mockRecentTransactions}
          columns={columns}
          searchPlaceholder="Filter recent entries..."
          actionButton={
            <Link href="/collections">
              <Button size="sm" variant="primary" className="gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                View Full Sheet
              </Button>
            </Link>
          }
        />
      </div>
    </div>
  );
}

