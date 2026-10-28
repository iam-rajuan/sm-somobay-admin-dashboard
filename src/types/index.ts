export type Language = 'en' | 'bn';

export interface User {
  id: string;
  name: string;
  username: string;
  role: 'SUPER_ADMIN' | 'BRANCH_MANAGER' | 'FIELD_OFFICER';
  branchId: string;
  branchName: string;
}

export interface GatekeeperMemberLookupResult {
  memberId: string;
  accountNo: string; // সঞ্চয়ী হিসাব নং
  centerNo: string;  // কেন্দ্র নং
  nameBangla: string; // সদস্য/সদস্যার নাম
  nameEnglish: string;
  fatherOrHusbandName?: string; // পিতা/স্বামীর নাম
  address?: string; // ঠিকানা
  mobile: string;
  photoUrl?: string;
  groupName: string;
  status: 'ACTIVE' | 'INACTIVE' | 'CLOSED';
  balances: {
    generalSavings: number;
    activeLoanBalance: number;
    activeLoanInstallmentDue: number;
    dpsBalance: number;
    dpsInstallmentDue: number;
    fdrBalance: number;
    shareCapital: number;
  };
}

export interface DashboardKPIData {
  totalMembers: number;
  activeBorrowers: number;
  totalSavingsBalance: number;
  totalLoanOutstanding: number;
  todayCollectionsTotal: number;
  todayLoanDisbursed: number;
  defaultedLoansCount: number;
  cashInHand: number;
}

