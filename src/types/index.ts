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
  accountNo: string;
  nameBangla: string;
  nameEnglish: string;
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

