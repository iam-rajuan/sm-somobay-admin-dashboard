'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  Language,
  FinancialMetrics,
  Member,
  LoanAccount,
  DpsAccount,
  FdrAccount,
  ShareAccount,
  Voucher,
  SalaryRecord,
  FixedAsset,
  NoticeItem,
  SmsLogItem,
} from '@/types';

export type { Language };
import {
  INITIAL_METRICS,
  INITIAL_MEMBERS,
  INITIAL_LOANS,
  INITIAL_DPS,
  INITIAL_FDR,
  INITIAL_SHARES,
  INITIAL_VOUCHERS,
  INITIAL_SALARIES,
  INITIAL_ASSETS,
  INITIAL_NOTICES,
  INITIAL_SMS_LOGS,
} from '@/data/mockData';
import { splitInstallmentCollection } from '@/lib/calculations';
import { ORGANIZATION_PROFILE } from '@/data/constants';
import {
  t as translateHelper,
  formatNumber,
  formatCurrency,
  formatDate as formatLocalizedDate,
} from '@/lib/localization';

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface ModalState {
  isOpen: boolean;
  title: string;
  content: React.ReactNode | null;
}

interface ErpContextType {
  // Navigation & Shell
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  formatNum: (val: number | string, options?: { decimals?: number; useGrouping?: boolean }) => string;
  formatMoney: (val: number | string, options?: { showSymbol?: boolean; decimals?: number }) => string;
  formatDt: (date: string | Date, options?: { format?: 'short' | 'medium' | 'long' }) => string;
  branch: string;
  setBranch: (branch: string) => void;
  currentRoute: string;
  navigateTo: (route: string) => void;
  routeHistory: string[];
  navigateBack: () => void;
  canGoBack: boolean;

  // Layout UI
  isCalculatorOpen: boolean;
  toggleCalculator: () => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
  toast: ToastState | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  modal: ModalState;
  openModal: (title: string, content: React.ReactNode) => void;
  closeModal: () => void;

  // Gatekeeper 2-step verification
  gatekeeperAccount: string;
  gatekeeperMember: Member | null;
  setGatekeeperAccount: (accountNo: string) => void;

  // Financial Domain Entities
  metrics: FinancialMetrics;
  members: Member[];
  loans: LoanAccount[];
  dpsList: DpsAccount[];
  fdrList: FdrAccount[];
  shareList: ShareAccount[];
  vouchers: Voucher[];
  salaries: SalaryRecord[];
  assets: FixedAsset[];
  notices: NoticeItem[];
  smsLogs: SmsLogItem[];

  // Mutators
  addMember: (memberData: Partial<Member>) => Member;
  updateMember: (accountNo: string, updates: Partial<Member>) => void;
  addLoan: (loanData: Partial<LoanAccount>) => LoanAccount;
  collectInstallment: (params: { accountNo: string; amount: number; collector?: string }) => boolean;
  closeLoan: (loanId: string, closingAmount: number, rebate?: number) => void;
  addDps: (dpsData: Partial<DpsAccount>) => DpsAccount;
  collectDps: (accountNo: string, amount: number) => void;
  closeDps: (dpsId: string, settlementAmount: number) => void;
  addFdr: (fdrData: Partial<FdrAccount>) => FdrAccount;
  disburseFdrProfit: (fdrId: string, amount: number) => void;
  closeFdr: (fdrId: string) => void;
  addShare: (shareData: Partial<ShareAccount>) => ShareAccount;
  collectSavings: (accountNo: string, amount: number, isSpecial?: boolean) => void;
  withdrawSavings: (accountNo: string, amount: number, isSpecial?: boolean) => boolean;
  addVoucher: (voucherData: Partial<Voucher>) => Voucher;
  disburseSalary: (salaryId: string) => void;
  generateMonthlyProfit: () => { count: number; totalProfit: number };
  addAsset: (assetData: Partial<FixedAsset>) => FixedAsset;
  sendSms: (recipient: string, message: string, type?: 'SINGLE' | 'BULK') => void;
  addNotice: (noticeData: Partial<NoticeItem>) => NoticeItem;
}

const ErpContext = createContext<ErpContextType | undefined>(undefined);

export const ErpProvider: React.FC<{ children: React.ReactNode; initialLanguage?: Language }> = ({
  children,
  initialLanguage = 'bn',
}) => {
  const router = useRouter();
  const pathname = usePathname();

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState<Language>(() => {
    if (initialLanguage && (initialLanguage === 'en' || initialLanguage === 'bn')) {
      return initialLanguage;
    }
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('sm_somity_lang') as Language | null;
        if (saved === 'en' || saved === 'bn') return saved;
      } catch {}
    }
    return 'bn';
  });
  const [branch, setBranch] = useState('MB');
  
  // Safe normalization for both SSR and client - avoids hydration mismatch
  const normalizedPath = pathname && pathname !== '/' ? pathname : '/home/dashboard';
  const [currentRoute, setCurrentRoute] = useState<string>(normalizedPath);
  const [routeHistory, setRouteHistory] = useState<string[]>([]);

  // Sync currentRoute whenever Next.js pathname changes
  useEffect(() => {
    if (pathname) {
      const target = pathname === '/' ? '/home/dashboard' : pathname;
      setCurrentRoute(target);
    }
  }, [pathname]);

  // Initialize theme from storage and verify language cookie sync
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('sm_somity_theme') as 'light' | 'dark' | null;
      if (savedTheme) {
        setTheme(savedTheme);
        if (savedTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
      const savedLang = localStorage.getItem('sm_somity_lang') as Language | null;
      if (savedLang === 'bn' || savedLang === 'en') {
        if (savedLang !== language) {
          setLanguage(savedLang);
        }
        document.cookie = `sm_somity_lang=${savedLang}; path=/; max-age=31536000; SameSite=Lax`;
        document.documentElement.lang = savedLang;
        document.documentElement.setAttribute('data-lang', savedLang);
      } else {
        localStorage.setItem('sm_somity_lang', language);
        document.cookie = `sm_somity_lang=${language}; path=/; max-age=31536000; SameSite=Lax`;
        document.documentElement.lang = language;
        document.documentElement.setAttribute('data-lang', language);
      }
    }
  }, []);

  // Dynamic Browser Tab Title and Language HTML attribute sync
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
      document.documentElement.setAttribute('data-lang', language);
      document.cookie = `sm_somity_lang=${language}; path=/; max-age=31536000; SameSite=Lax`;
      document.title =
        language === 'en'
          ? 'S.M. Khudra Sanchay O Rindan Samabay Samity Limited'
          : `${ORGANIZATION_PROFILE.nameBn} — ERP Enterprise Portal`;
    }
  }, [language]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      if (typeof window !== 'undefined') {
        localStorage.setItem('sm_somity_theme', next);
        if (next === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
      return next;
    });
  };

  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [modal, setModal] = useState<ModalState>({ isOpen: false, title: '', content: null });

  // Data State
  const [metrics, setMetrics] = useState<FinancialMetrics>(INITIAL_METRICS);
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [loans, setLoans] = useState<LoanAccount[]>(INITIAL_LOANS);
  const [dpsList, setDpsList] = useState<DpsAccount[]>(INITIAL_DPS);
  const [fdrList, setFdrList] = useState<FdrAccount[]>(INITIAL_FDR);
  const [shareList, setShareList] = useState<ShareAccount[]>(INITIAL_SHARES);
  const [vouchers, setVouchers] = useState<Voucher[]>(INITIAL_VOUCHERS);
  const [salaries, setSalaries] = useState<SalaryRecord[]>(INITIAL_SALARIES);
  const [assets, setAssets] = useState<FixedAsset[]>(INITIAL_ASSETS);
  const [notices, setNotices] = useState<NoticeItem[]>(INITIAL_NOTICES);
  const [smsLogs, setSmsLogs] = useState<SmsLogItem[]>(INITIAL_SMS_LOGS);

  // Gatekeeper active account
  const [gatekeeperAccount, setGatekeeperAccount] = useState<string>('SM-2840-001');

  const gatekeeperMember = members.find((m) => m.accountNo.toLowerCase() === gatekeeperAccount.toLowerCase()) || members[0] || null;

  const setLanguageAndStore = (newLang: Language) => {
    setLanguage(newLang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sm_somity_lang', newLang);
      document.cookie = `sm_somity_lang=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = newLang;
      document.documentElement.setAttribute('data-lang', newLang);
      document.title =
        newLang === 'en'
          ? 'S.M. Khudra Sanchay O Rindan Samabay Samity Limited'
          : `${ORGANIZATION_PROFILE.nameBn} — ERP Enterprise Portal`;
    }
  };

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'bn' : 'en';
      if (typeof window !== 'undefined') {
        localStorage.setItem('sm_somity_lang', next);
        document.cookie = `sm_somity_lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
        document.documentElement.lang = next;
        document.documentElement.setAttribute('data-lang', next);
        document.title =
          next === 'en'
            ? 'S.M. Khudra Sanchay O Rindan Samabay Samity Limited'
            : `${ORGANIZATION_PROFILE.nameBn} — ERP Enterprise Portal`;
      }
      return next;
    });
  };

  const t = (key: string, params?: Record<string, string | number>) =>
    translateHelper(key, language, params);
  const formatNum = (val: number | string, options?: { decimals?: number; useGrouping?: boolean }) =>
    formatNumber(val, language, options);
  const formatMoney = (val: number | string, options?: { showSymbol?: boolean; decimals?: number }) =>
    formatCurrency(val, language, options);
  const formatDt = (date: string | Date, options?: { format?: 'short' | 'medium' | 'long' }) =>
    formatLocalizedDate(date, language, options);

  const toggleCalculator = () => setIsCalculatorOpen((prev) => !prev);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const openModal = (title: string, content: React.ReactNode) => {
    setModal({ isOpen: true, title, content });
  };

  const closeModal = () => {
    setModal({ isOpen: false, title: '', content: null });
  };

  const navigateTo = (route: string) => {
    if (route !== currentRoute) {
      setRouteHistory((prev) => [...prev, currentRoute]);
      setCurrentRoute(route);
      try {
        router.push(route);
      } catch (e) {
        if (typeof window !== 'undefined') {
          window.history.pushState({ route }, '', route);
        }
      }
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    closeSidebar();
  };

  const navigateBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      const fallback = '/home';
      navigateTo(fallback);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const canGoBack =
    routeHistory.length > 0 ||
    (currentRoute !== '/home' && currentRoute !== '/home/dashboard' && currentRoute !== '/');

  // --- ENTITY DISPATCHERS ---

  const addMember = (data: Partial<Member>): Member => {
    const nextId = members.length > 0 ? Math.max(...members.map((m) => Number(m.id) || 0)) + 1 : 101;
    const nextAccountNo = data.accountNo || `SM-2840-${String(nextId).padStart(3, '0')}`;

    const newMember: Member = {
      id: nextId,
      accountNo: nextAccountNo,
      name: data.name || 'নতুন সদস্য',
      mobile: data.mobile || '০১৭০০-০০০০০০',
      somity: data.somity || 'এলেঙ্গা ১ নং কেন্দ্র (রবিবার)',
      joiningDate: data.joiningDate || new Date().toISOString().split('T')[0],
      gender: data.gender || 'Male',
      profession: data.profession || 'ব্যবসা',
      type: data.type || 'Weekly',
      status: 'Active',
      generalTarget: Number(data.generalTarget) || 200,
      generalDeposit: Number(data.generalDeposit) || 0,
      generalWithdraw: 0,
      generalBalance: Number(data.generalDeposit) || 0,
      generalLocked: false,
      specialTarget: Number(data.specialTarget) || 0,
      specialDeposit: Number(data.specialDeposit) || 0,
      specialWithdraw: 0,
      specialBalance: Number(data.specialDeposit) || 0,
      fatherName: data.fatherName || '',
      motherName: data.motherName || '',
      nid: data.nid || '',
      dob: data.dob || '',
      maritalStatus: data.maritalStatus || 'Married',
      village: data.village || 'এলেঙ্গা',
      postOffice: data.postOffice || 'এলেঙ্গা',
      upazila: data.upazila || 'কালিহাতী',
      district: data.district || 'টাঙ্গাইল',
      nomineeName: data.nomineeName || '',
      nomineeRelation: data.nomineeRelation || '',
      introducerAccountNo: data.introducerAccountNo || '',
      introducerName: data.introducerName || '',
      admFee: Number(data.admFee) || 50,
      formFee: Number(data.formFee) || 20,
      passbookFee: Number(data.passbookFee) || 30,
    };

    setMembers((prev) => [newMember, ...prev]);
    setGatekeeperAccount(newMember.accountNo);

    // Update metrics
    setMetrics((prev) => ({
      ...prev,
      totalCustomers: prev.totalCustomers + 1,
      activeCustomers: prev.activeCustomers + 1,
      cashInHand: prev.cashInHand + (newMember.admFee || 50) + (newMember.formFee || 20) + (newMember.passbookFee || 30),
      todayAdmissionFee: prev.todayAdmissionFee + (newMember.admFee || 50),
    }));

    showToast(`সদস্য "${newMember.name}" সফলভাবে যুক্ত করা হয়েছে (হিসাব নং: ${newMember.accountNo})`);
    return newMember;
  };

  const updateMember = (accountNo: string, updates: Partial<Member>) => {
    setMembers((prev) =>
      prev.map((m) => (m.accountNo.toLowerCase() === accountNo.toLowerCase() ? { ...m, ...updates } : m))
    );
    showToast(`সদস্য হিসাব নং ${accountNo} আপডেট করা হয়েছে`);
  };

  const addLoan = (data: Partial<LoanAccount>): LoanAccount => {
    const nextId = `LN-2024-${String(loans.length + 1).padStart(2, '0')}`;
    const newLoan: LoanAccount = {
      id: nextId,
      accountNo: data.accountNo || gatekeeperAccount,
      customerName: data.customerName || gatekeeperMember?.name || 'সদস্য',
      somity: data.somity || gatekeeperMember?.somity || 'এলেঙ্গা ১ নং কেন্দ্র',
      scheme: data.scheme || 'Weekly',
      category: data.category || 'General Micro Business (ক্ষুদ্র ব্যবসা ঋণ)',
      startDate: data.startDate || new Date().toISOString().split('T')[0],
      endDate: data.endDate || new Date().toISOString().split('T')[0],
      installmentCount: Number(data.installmentCount) || 46,
      installmentAmount: Number(data.installmentAmount) || 2500,
      principal: Number(data.principal) || 100000,
      profitPercent: Number(data.profitPercent) || 15,
      profit: Number(data.profit) || 15000,
      totalLoan: Number(data.totalLoan) || 115000,
      paidPrincipal: 0,
      paidProfit: 0,
      totalPaid: 0,
      due: Number(data.totalLoan) || 115000,
      fineBalance: 0,
      status: 'Active',
      guarantor1Name: data.guarantor1Name || '',
      guarantor1Mobile: data.guarantor1Mobile || '',
    };

    setLoans((prev) => [newLoan, ...prev]);

    setMetrics((prev) => ({
      ...prev,
      cashInHand: prev.cashInHand - newLoan.principal,
      loanBalance: prev.loanBalance + newLoan.principal,
      profitOnLoan: prev.profitOnLoan + newLoan.profit,
    }));

    showToast(`ঋণ অ্যাকাউন্ট বিতরণ সম্পন্ন! আইডি: ${newLoan.id}, আসল: ৳${newLoan.principal}`);
    return newLoan;
  };

  const collectInstallment = (params: { accountNo: string; amount: number; collector?: string }): boolean => {
    const targetLoan = loans.find(
      (l) => l.accountNo.toLowerCase() === params.accountNo.toLowerCase() && l.status === 'Active'
    );

    if (!targetLoan) {
      showToast('এই সদস্যের কোনো সক্রিয় ঋণ অ্যাকাউন্ট পাওয়া যায়নি', 'error');
      return false;
    }

    const { principalSplit, profitSplit } = splitInstallmentCollection({
      receivedAmount: params.amount,
      loanPrincipal: targetLoan.principal,
      loanTotalAmount: targetLoan.totalLoan,
    });

    const newPaidPrincipal = targetLoan.paidPrincipal + principalSplit;
    const newPaidProfit = targetLoan.paidProfit + profitSplit;
    const newTotalPaid = targetLoan.totalPaid + params.amount;
    const newDue = Math.max(0, targetLoan.totalLoan - newTotalPaid);
    const newStatus = newDue <= 0 ? 'Closed' : 'Active';

    setLoans((prev) =>
      prev.map((l) =>
        l.id === targetLoan.id
          ? {
              ...l,
              paidPrincipal: newPaidPrincipal,
              paidProfit: newPaidProfit,
              totalPaid: newTotalPaid,
              due: newDue,
              status: newStatus,
            }
          : l
      )
    );

    setMetrics((prev) => ({
      ...prev,
      cashInHand: prev.cashInHand + params.amount,
      loanBalance: Math.max(0, prev.loanBalance - principalSplit),
    }));

    showToast(
      `কিস্তি জমা সফল: ৳${params.amount} (আসল: ৳${principalSplit}, মুনাফা: ৳${profitSplit})। অবশিষ্ট বকেয়া: ৳${newDue}`
    );
    return true;
  };

  const closeLoan = (loanId: string, closingAmount: number, rebate = 0) => {
    setLoans((prev) =>
      prev.map((l) => (l.id === loanId ? { ...l, due: 0, status: 'Closed' } : l))
    );
    setMetrics((prev) => ({
      ...prev,
      cashInHand: prev.cashInHand + closingAmount,
    }));
    showToast(`ঋণ হিসাব #${loanId} সফলভাবে সমন্বয় ও ক্লোজ করা হয়েছে (মওকুফ: ৳${rebate})`);
  };

  const addDps = (data: Partial<DpsAccount>): DpsAccount => {
    const nextId = `DPS-${400 + dpsList.length + 1}`;
    const newDps: DpsAccount = {
      id: nextId,
      accountNo: data.accountNo || gatekeeperAccount,
      customerName: data.customerName || gatekeeperMember?.name || 'সদস্য',
      somity: data.somity || gatekeeperMember?.somity || 'এলেঙ্গা ১ নং কেন্দ্র',
      scheme: data.scheme || 'Monthly Standard 10% (সাধারণ মাসিক ডিপিএস)',
      perInstallment: Number(data.perInstallment) || 1000,
      installmentCount: Number(data.installmentCount) || 60,
      profitPercent: Number(data.profitPercent) || 10,
      totalMaturity: Number(data.totalMaturity) || 78000,
      deposited: Number(data.deposited) || Number(data.perInstallment) || 1000,
      balance: Number(data.deposited) || Number(data.perInstallment) || 1000,
      expireDate: data.expireDate || '2029-12-31',
      status: 'Active',
      nomineeName: data.nomineeName || gatekeeperMember?.nomineeName || '',
    };

    setDpsList((prev) => [newDps, ...prev]);
    setMetrics((prev) => ({
      ...prev,
      cashInHand: prev.cashInHand + newDps.balance,
      dpsBalance: prev.dpsBalance + newDps.balance,
    }));

    showToast(`ডিপিএস হিসাব #${newDps.id} খোলা হয়েছে। মেয়াদান্তে দেয়: ৳${newDps.totalMaturity}`);
    return newDps;
  };

  const collectDps = (accountNo: string, amount: number) => {
    const dps = dpsList.find((d) => d.accountNo.toLowerCase() === accountNo.toLowerCase() && d.status === 'Active');
    if (!dps) {
      showToast('সক্রিয় ডিপিএস হিসাব পাওয়া যায়নি', 'error');
      return;
    }

    setDpsList((prev) =>
      prev.map((d) =>
        d.id === dps.id
          ? {
              ...d,
              deposited: d.deposited + amount,
              balance: d.balance + amount,
            }
          : d
      )
    );

    setMetrics((prev) => ({
      ...prev,
      cashInHand: prev.cashInHand + amount,
      dpsBalance: prev.dpsBalance + amount,
    }));

    showToast(`ডিপিএস কিস্তি জমা সম্পন্ন: ৳${amount} (হিসাব: ${dps.id})`);
  };

  const closeDps = (dpsId: string, settlementAmount: number) => {
    setDpsList((prev) =>
      prev.map((d) => (d.id === dpsId ? { ...d, balance: 0, status: 'Closed' } : d))
    );
    setMetrics((prev) => ({
      ...prev,
      cashInHand: Math.max(0, prev.cashInHand - settlementAmount),
      dpsBalance: Math.max(0, prev.dpsBalance - settlementAmount),
    }));
    showToast(`ডিপিএস হিসাব #${dpsId} নিষ্পত্তি করা হয়েছে। প্রদান: ৳${settlementAmount}`);
  };

  const addFdr = (data: Partial<FdrAccount>): FdrAccount => {
    const nextId = `FDR-${500 + fdrList.length + 1}`;
    const newFdr: FdrAccount = {
      id: nextId,
      accountNo: data.accountNo || gatekeeperAccount,
      customerName: data.customerName || gatekeeperMember?.name || 'সদস্য',
      scheme: data.scheme || 'Monthly Profit Earner (মাসিক মুনাফাভিত্তিক প্রগতি স্কিম)',
      type: data.type || 'Monthly',
      startDate: data.startDate || new Date().toISOString().split('T')[0],
      endDate: data.endDate || '2027-01-01',
      openingAmount: Number(data.openingAmount) || 100000,
      profitPercent: Number(data.profitPercent) || 12,
      balance: Number(data.openingAmount) || 100000,
      profitGet: 0,
      profitBalance: 0,
      status: 'Active',
    };

    setFdrList((prev) => [newFdr, ...prev]);
    setMetrics((prev) => ({
      ...prev,
      cashInHand: prev.cashInHand + newFdr.openingAmount,
      fdrDeposited: prev.fdrDeposited + newFdr.openingAmount,
    }));

    showToast(`এফডিআর জমা গৃহীত হয়েছে: ৳${newFdr.openingAmount} (আইডি: ${newFdr.id})`);
    return newFdr;
  };

  const disburseFdrProfit = (fdrId: string, amount: number) => {
    setFdrList((prev) =>
      prev.map((f) => (f.id === fdrId ? { ...f, profitGet: f.profitGet + amount } : f))
    );
    setMetrics((prev) => ({
      ...prev,
      cashInHand: Math.max(0, prev.cashInHand - amount),
      distributedFdrProfit: prev.distributedFdrProfit + amount,
    }));
    showToast(`এফডিআর মাসিক মুনাফা প্রদান সম্পন্ন: ৳${amount}`);
  };

  const closeFdr = (fdrId: string) => {
    const target = fdrList.find((f) => f.id === fdrId);
    if (!target) return;
    setFdrList((prev) => prev.map((f) => (f.id === fdrId ? { ...f, balance: 0, status: 'Closed' } : f)));
    setMetrics((prev) => ({
      ...prev,
      cashInHand: Math.max(0, prev.cashInHand - target.balance),
      fdrDeposited: Math.max(0, prev.fdrDeposited - target.balance),
    }));
    showToast(`এফডিআর হিসাব #${fdrId} পূর্ণ মেয়াদান্তে সমাপ্ত করা হয়েছে`);
  };

  const addShare = (data: Partial<ShareAccount>): ShareAccount => {
    const nextId = `SH-${String(shareList.length + 1).padStart(3, '0')}`;
    const newShare: ShareAccount = {
      id: nextId,
      shareId: nextId,
      accountNo: data.accountNo || gatekeeperAccount,
      customerName: data.customerName || gatekeeperMember?.name || 'সদস্য',
      somity: data.somity || gatekeeperMember?.somity || 'এলেঙ্গা ১ নং কেন্দ্র',
      nominee: data.nominee || gatekeeperMember?.nomineeName || '',
      deposit: Number(data.deposit) || 1000,
      withdraw: 0,
      balance: Number(data.deposit) || 1000,
      profitGet: 0,
      profitWithdraw: 0,
      status: 'Active',
    };

    setShareList((prev) => [newShare, ...prev]);
    setMetrics((prev) => ({
      ...prev,
      cashInHand: prev.cashInHand + newShare.deposit,
      shareBalance: prev.shareBalance + newShare.deposit,
    }));

    showToast(`শেয়ার হিসাব যোগ করা হয়েছে। জমা: ৳${newShare.deposit}`);
    return newShare;
  };

  const collectSavings = (accountNo: string, amount: number, isSpecial = false) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.accountNo.toLowerCase() === accountNo.toLowerCase()) {
          if (isSpecial) {
            return {
              ...m,
              specialDeposit: m.specialDeposit + amount,
              specialBalance: m.specialBalance + amount,
            };
          } else {
            return {
              ...m,
              generalDeposit: m.generalDeposit + amount,
              generalBalance: m.generalBalance + amount,
            };
          }
        }
        return m;
      })
    );

    setMetrics((prev) => ({
      ...prev,
      cashInHand: prev.cashInHand + amount,
      generalSavings: isSpecial ? prev.generalSavings : prev.generalSavings + amount,
      specialSavings: isSpecial ? prev.specialSavings + amount : prev.specialSavings,
    }));

    showToast(`${isSpecial ? 'বিশেষ' : 'সাধারণ'} সঞ্চয় জমা সম্পন্ন: ৳${amount}`);
  };

  const withdrawSavings = (accountNo: string, amount: number, isSpecial = false): boolean => {
    const member = members.find((m) => m.accountNo.toLowerCase() === accountNo.toLowerCase());
    if (!member) {
      showToast('সদস্য পাওয়া যায়নি', 'error');
      return false;
    }

    const currentBal = isSpecial ? member.specialBalance : member.generalBalance;
    if (amount > currentBal) {
      showToast(`পর্যাপ্ত ব্যালেন্স নেই! বর্তমান স্থিতি: ৳${currentBal}`, 'error');
      return false;
    }

    if (!isSpecial && member.generalLocked) {
      showToast('এই হিসাবটি ঋণ জামানতের জন্য লক (Locked) অবস্থায় রয়েছে', 'warning');
      return false;
    }

    setMembers((prev) =>
      prev.map((m) => {
        if (m.accountNo.toLowerCase() === accountNo.toLowerCase()) {
          if (isSpecial) {
            return {
              ...m,
              specialWithdraw: m.specialWithdraw + amount,
              specialBalance: m.specialBalance - amount,
            };
          } else {
            return {
              ...m,
              generalWithdraw: m.generalWithdraw + amount,
              generalBalance: m.generalBalance - amount,
            };
          }
        }
        return m;
      })
    );

    setMetrics((prev) => ({
      ...prev,
      cashInHand: Math.max(0, prev.cashInHand - amount),
      generalSavings: isSpecial ? prev.generalSavings : Math.max(0, prev.generalSavings - amount),
      specialSavings: isSpecial ? Math.max(0, prev.specialSavings - amount) : prev.specialSavings,
    }));

    showToast(`${isSpecial ? 'বিশেষ' : 'সাধারণ'} সঞ্চয় উত্তোলন সম্পন্ন: ৳${amount}`);
    return true;
  };

  const addVoucher = (data: Partial<Voucher>): Voucher => {
    const nextId = `VCH-${1000 + vouchers.length + 1}`;
    const newVoucher: Voucher = {
      id: nextId,
      branch: data.branch || 'প্রধান কার্যালয় (এলেঙ্গা)',
      date: data.date || new Date().toISOString().split('T')[0],
      somity: data.somity || '',
      customer: data.customer || '',
      category: data.category || 'General Expense',
      type: data.type || 'EXPENSE',
      amount: Number(data.amount) || 0,
      actor: 'admin',
      note: data.note || '',
    };

    setVouchers((prev) => [newVoucher, ...prev]);

    setMetrics((prev) => {
      const isExp = newVoucher.type === 'EXPENSE';
      return {
        ...prev,
        cashInHand: isExp ? prev.cashInHand - newVoucher.amount : prev.cashInHand + newVoucher.amount,
        generalExpense: isExp ? prev.generalExpense + newVoucher.amount : prev.generalExpense,
        generalIncome: !isExp ? prev.generalIncome + newVoucher.amount : prev.generalIncome,
      };
    });

    showToast(`ভাউচার #${newVoucher.id} তৈরি হয়েছে: ৳${newVoucher.amount} (${newVoucher.type})`);
    return newVoucher;
  };

  const disburseSalary = (salaryId: string) => {
    setSalaries((prev) =>
      prev.map((s) => (s.id === salaryId ? { ...s, status: 'PAID' } : s))
    );
    const target = salaries.find((s) => s.id === salaryId);
    if (target) {
      setMetrics((prev) => ({
        ...prev,
        cashInHand: Math.max(0, prev.cashInHand - target.payable),
        generalExpense: prev.generalExpense + target.payable,
      }));
    }
    showToast(`স্টাফ বেতন বিতরণ পরিশোধ হয়েছে: #${salaryId}`);
  };

  const generateMonthlyProfit = () => {
    // 6% annual rate on general savings = 0.5% monthly
    let totalDistributed = 0;
    let count = 0;

    setMembers((prev) =>
      prev.map((m) => {
        if (m.generalBalance > 500) {
          const profit = Math.round((m.generalBalance * 0.005) * 100) / 100;
          totalDistributed += profit;
          count++;
          return {
            ...m,
            generalDeposit: m.generalDeposit + profit,
            generalBalance: m.generalBalance + profit,
          };
        }
        return m;
      })
    );

    setMetrics((prev) => ({
      ...prev,
      generalSavings: prev.generalSavings + totalDistributed,
    }));

    showToast(`মাসিক মুনাফা প্রদান সফল: মোট ${count} জন সদস্যের হিসাবে ৳${totalDistributed.toFixed(2)} জমা করা হয়েছে`);
    return { count, totalProfit: totalDistributed };
  };

  const addAsset = (data: Partial<FixedAsset>): FixedAsset => {
    const nextId = `AST-${String(assets.length + 1).padStart(2, '0')}`;
    const newAsset: FixedAsset = {
      id: nextId,
      name: data.name || 'নতুন অফিস সরঞ্জাম',
      purchase: Number(data.purchase) || 0,
      sale: 0,
      damage: 0,
      balance: Number(data.purchase) || 0,
      profit: 0,
      description: data.description || '',
    };

    setAssets((prev) => [newAsset, ...prev]);
    setMetrics((prev) => ({
      ...prev,
      cashInHand: Math.max(0, prev.cashInHand - newAsset.purchase),
    }));

    showToast(`স্থায়ী সম্পদ অন্তর্ভুক্ত করা হয়েছে: ${newAsset.name}`);
    return newAsset;
  };

  const sendSms = (recipient: string, message: string, type: 'SINGLE' | 'BULK' = 'SINGLE') => {
    const newLog: SmsLogItem = {
      id: `SMS-${100 + smsLogs.length + 1}`,
      recipient,
      message,
      type,
      date: new Date().toLocaleString('en-US'),
      status: 'DELIVERED',
    };

    setSmsLogs((prev) => [newLog, ...prev]);
    showToast(`এসএমএস সফলভাবে প্রেরিত হয়েছে: ${recipient}`);
  };

  const addNotice = (data: Partial<NoticeItem>): NoticeItem => {
    const nextId = `NOT-${String(notices.length + 1).padStart(2, '0')}`;
    const newNotice: NoticeItem = {
      id: nextId,
      title: data.title || 'সাধারণ নোটিশ',
      date: new Date().toISOString().split('T')[0],
      description: data.description || '',
      status: 'Active',
    };

    setNotices((prev) => [newNotice, ...prev]);
    showToast(`নতুন নোটিশ জারি করা হয়েছে: ${newNotice.title}`);
    return newNotice;
  };

  return (
    <ErpContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        setLanguage: setLanguageAndStore,
        toggleLanguage,
        t,
        formatNum,
        formatMoney,
        formatDt,
        branch,
        setBranch,
        currentRoute,
        navigateTo,
        routeHistory,
        navigateBack,
        canGoBack,
        isCalculatorOpen,
        toggleCalculator,
        isSidebarOpen,
        toggleSidebar,
        closeSidebar,
        toast,
        showToast,
        modal,
        openModal,
        closeModal,
        gatekeeperAccount,
        gatekeeperMember,
        setGatekeeperAccount,
        metrics,
        members,
        loans,
        dpsList,
        fdrList,
        shareList,
        vouchers,
        salaries,
        assets,
        notices,
        smsLogs,
        addMember,
        updateMember,
        addLoan,
        collectInstallment,
        closeLoan,
        addDps,
        collectDps,
        closeDps,
        addFdr,
        disburseFdrProfit,
        closeFdr,
        addShare,
        collectSavings,
        withdrawSavings,
        addVoucher,
        disburseSalary,
        generateMonthlyProfit,
        addAsset,
        sendSms,
        addNotice,
      }}
    >
      {children}
    </ErpContext.Provider>
  );
};

export const useErp = () => {
  const context = useContext(ErpContext);
  if (!context) {
    throw new Error('useErp must be used within an ErpProvider');
  }
  return context;
};
