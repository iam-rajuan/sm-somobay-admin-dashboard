'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  PiggyBank,
  TrendingUp,
  BadgePercent,
  Landmark,
  PieChart,
  CalendarCheck,
  Receipt,
  UserCheck,
  FileSpreadsheet,
  Settings,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface NavItem {
  nameEn: string;
  nameBn: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const navigationItems: NavItem[] = [
  { nameEn: 'Dashboard', nameBn: 'ড্যাশবোর্ড', href: '/', icon: LayoutDashboard },
  { nameEn: 'Member Management', nameBn: 'সদস্য ব্যবস্থাপনা', href: '/members', icon: Users },
  { nameEn: 'Savings Accounts', nameBn: 'সাধারণ সঞ্চয়', href: '/savings', icon: PiggyBank },
  { nameEn: 'Loan Management', nameBn: 'ঋণ ব্যবস্থাপনা', href: '/loans', icon: TrendingUp },
  { nameEn: 'DPS Term Deposit', nameBn: 'ডিপিএস হিসাব', href: '/dps', icon: BadgePercent },
  { nameEn: 'FDR Fixed Deposit', nameBn: 'এফডিআর হিসাব', href: '/fdr', icon: Landmark },
  { nameEn: 'Share Capital', nameBn: 'শেয়ার মূলধন', href: '/shares', icon: PieChart },
  { nameEn: 'Daily Collections', nameBn: 'দৈনিক কিস্তি আদায়', href: '/collections', icon: CalendarCheck, badge: 'Live' },
  { nameEn: 'Accounts & Vouchers', nameBn: 'হিসাব ও ভাউচার', href: '/accounts', icon: Receipt },
  { nameEn: 'HR & Payroll', nameBn: 'কর্মকর্তা ও বেতন', href: '/payroll', icon: UserCheck },
  { nameEn: 'Financial Reports', nameBn: 'আর্থিক প্রতিবেদন', href: '/reports', icon: FileSpreadsheet },
  { nameEn: 'System Setup', nameBn: 'সিস্টেম সেটিংস', href: '/settings', icon: Settings },
];

interface SidebarProps {
  language: 'en' | 'bn';
  isOpen: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ language, isOpen, onClose }) => {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 text-slate-300 flex flex-col border-r border-slate-800/80 transition-transform duration-200 lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center px-5 border-b border-slate-800 gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
            <Shield className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-white text-base tracking-tight truncate">
              {language === 'bn' ? 'সমিতি ম্যানেজমেন্ট সিস্টেম' : 'Somity Management System'}
            </h1>
            <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase block">
              Enterprise v1.0
            </span>
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            {language === 'bn' ? 'মডিউল তালিকা (১১টি মডিউল)' : 'ERP Core Modules (11)'}
          </div>

          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all group relative',
                  isActive
                    ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
                )}
              >
                <Icon
                  className={cn(
                    'w-4 h-4 shrink-0 transition-colors',
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-emerald-400'
                  )}
                />
                <span className="flex-1 truncate">
                  {language === 'bn' ? item.nameBn : item.nameEn}
                </span>

                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-amber-500 text-slate-950 rounded uppercase">
                    {item.badge}
                  </span>
                )}

                {isActive && <ChevronRight className="w-3.5 h-3.5 text-emerald-200" />}
              </Link>
            );
          })}
        </div>

        {/* Footer Branch Indicator */}
        <div className="p-3 border-t border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2.5 px-2 py-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <div className="text-[11px] text-slate-400 truncate">
              <span className="text-slate-300 font-medium">Head Office Branch</span>
              <br />
              <span className="text-[10px] text-slate-500">Connected to :5000 REST API</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

