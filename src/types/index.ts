export type Language = 'en' | 'bn';

export interface User {
  id: string;
  name: string;
  username: string;
  role: 'SUPER_ADMIN' | 'BRANCH_MANAGER' | 'FIELD_OFFICER';
  branchId: string;
  branchName: string;
}

export interface OrganizationProfile {
  nameBn: string;
  nameEn: string;
  shortName: string;
  headOffice: string;
  regGovt: string;
  regNumber: string;
  passbookTitle: string;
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

export interface MemberNominee {
  name: string;
  relation: string;
  percentage?: number;
  mobile?: string;
  nid?: string;
  photoUrl?: string;
}

export interface Member {
  id: number | string;
  accountNo: string;
  name: string;
  mobile: string;
  somity: string;
  joiningDate: string;
  gender: 'Male' | 'Female' | 'Other';
  profession: string;
  type: 'Daily' | 'Weekly' | 'Half Monthly' | 'Monthly' | 'Half Yearly' | 'Yearly';
  status: 'Active' | 'Inactive' | 'Closed';
  // Financial Targets & Balances
  generalTarget: number;
  generalDeposit: number;
  generalWithdraw: number;
  generalBalance: number;
  generalLocked?: boolean;
  specialTarget: number;
  specialDeposit: number;
  specialWithdraw: number;
  specialBalance: number;
  // Personal & Passbook fields
  fatherName?: string;
  motherName?: string;
  nid?: string;
  dob?: string;
  maritalStatus?: string;
  village?: string;
  postOffice?: string;
  upazila?: string;
  district?: string;
  // Nominees & Introducer
  nomineeName?: string;
  nomineeRelation?: string;
  nominee2Name?: string;
  nominee2Relation?: string;
  introducerAccountNo?: string;
  introducerName?: string;
  photoUrl?: string;
  signatureUrl?: string;
  // Fees paid at admission
  admFee?: number;
  formFee?: number;
  passbookFee?: number;
}

export interface LoanAccount {
  id: string;
  accountNo: string;
  customerName: string;
  somity: string;
  scheme: 'Daily' | 'Weekly' | 'Half Month' | 'Monthly';
  category: string;
  startDate: string;
  endDate: string;
  installmentCount: number;
  installmentAmount: number;
  principal: number;
  profitPercent: number;
  profit: number;
  totalLoan: number;
  paidPrincipal: number;
  paidProfit: number;
  totalPaid: number;
  due: number;
  fineBalance: number;
  status: 'Active' | 'Closed' | 'Overdue' | 'Paid';
  loanType?: 'MICRO_LOAN' | 'CC_LOAN' | 'SPECIAL_LOAN';
  guarantor1Name?: string;
  guarantor1Mobile?: string;
  guarantor2Name?: string;
  guarantor2Mobile?: string;
}

export interface DpsAccount {
  id: string;
  accountNo: string;
  customerName: string;
  somity: string;
  scheme: string;
  perInstallment: number;
  installmentCount: number;
  profitPercent: number;
  totalMaturity: number;
  deposited: number;
  balance: number;
  expireDate: string;
  status: 'Active' | 'Matured' | 'Closed';
  nomineeName?: string;
}

export interface FdrAccount {
  id: string;
  accountNo: string;
  customerName: string;
  scheme: string;
  type: string;
  startDate: string;
  endDate: string;
  openingAmount: number;
  profitPercent: number;
  balance: number;
  profitGet: number;
  profitBalance: number;
  status: 'Active' | 'Matured' | 'Closed';
}

export interface ShareAccount {
  id?: string | number;
  shareId: string;
  accountNo: string;
  customerName: string;
  somity: string;
  nominee: string;
  deposit: number;
  withdraw: number;
  balance: number;
  profitGet: number;
  profitWithdraw: number;
  status: 'Active' | 'Closed';
}

export interface Voucher {
  id: string;
  branch: string;
  date: string;
  somity?: string;
  customer?: string;
  category: string;
  type: 'EXPENSE' | 'INCOME';
  amount: number;
  actor: string;
  note?: string;
}

export interface SalaryRecord {
  id: string;
  date: string;
  year: string;
  month: string;
  staffName: string;
  basic: number;
  others: number;
  deduction: number;
  pf: number;
  payable: number;
  status?: 'PAID' | 'PENDING';
}

export interface FixedAsset {
  id: string;
  name: string;
  purchase: number;
  sale: number;
  damage: number;
  balance: number;
  profit: number;
  description: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  description: string;
  status: 'Active' | 'Archived';
}

export interface SmsLogItem {
  id: string;
  recipient: string;
  message: string;
  type: 'SINGLE' | 'BULK' | 'AUTO';
  date: string;
  status: 'DELIVERED' | 'FAILED' | 'PENDING';
}

export interface SomityCenter {
  id: string;
  centerNo: string;
  name: string;
  meetingDay: string;
  fieldOfficer: string;
  branch: string;
  totalMembers: number;
}

export interface BranchInfo {
  id: string;
  code: string;
  name: string;
  nameBn: string;
  address: string;
  manager: string;
  phone: string;
}

export interface FinancialMetrics {
  cashInHand: number;
  generalSavings: number;
  specialSavings: number;
  dpsBalance: number;
  loanBalance: number;
  profitOnLoan: number;
  ccLoanAmount: number;
  fdrDeposited: number;
  distributedFdrProfit: number;
  distributedDpsProfit: number;
  shareBalance: number;
  shareProfitBalance: number;
  dpsProfitWithdraw: number;
  fdrProfitWithdraw: number;
  insuranceCollection: number;
  insuranceWithdraw: number;
  generalIncome: number;
  generalExpense: number;
  totalCustomers: number;
  activeCustomers: number;
  inactiveCustomers: number;
  dailyCustomers: number;
  weeklyCustomers: number;
  monthlyCustomers: number;
  todayAdmissionFee: number;
  todaySpecialSavings: number;
}
