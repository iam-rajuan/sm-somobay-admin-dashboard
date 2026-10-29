'use client';

import React from 'react';
import { useErp } from '@/context/ErpContext';

// Views
import { ShortcutsView } from '@/components/modules/home/ShortcutsView';
import { DashboardView } from '@/components/modules/home/DashboardView';
import { AddMemberForm } from '@/components/modules/members/AddMemberForm';
import { MemberListView } from '@/components/modules/members/MemberListView';
import { SavingsListView } from '@/components/modules/savings/SavingsListView';
import { AddLoanForm } from '@/components/modules/loans/AddLoanForm';
import { LoanListView } from '@/components/modules/loans/LoanListView';
import { AddDpsForm } from '@/components/modules/dps/AddDpsForm';
import { DpsListView } from '@/components/modules/dps/DpsListView';
import { AddFdrForm } from '@/components/modules/fdr/AddFdrForm';
import { FdrListView } from '@/components/modules/fdr/FdrListView';
import { ShareModuleView } from '@/components/modules/shares/ShareModuleView';
import { CommonCollectionSlip } from '@/components/modules/collections/CommonCollectionSlip';
import { InstallmentCollectionView } from '@/components/modules/collections/InstallmentCollectionView';
import { SomityWiseBatchCollectionView } from '@/components/modules/collections/SomityWiseBatchCollectionView';
import { LoanCloseView } from '@/components/modules/collections/LoanCloseView';
import { WithdrawalsAndBankView } from '@/components/modules/withdrawals/WithdrawalsAndBankView';
import { VoucherModuleView } from '@/components/modules/vouchers/VoucherModuleView';
import { StaffSalaryView } from '@/components/modules/payroll/StaffSalaryView';
import { ProfitGeneratorView } from '@/components/modules/profit/ProfitGeneratorView';
import { ReportsModuleView } from '@/components/modules/reports/ReportsModuleView';
import { FixedAssetsView } from '@/components/modules/assets/FixedAssetsView';
import { PrimarySetupView } from '@/components/modules/setup/PrimarySetupView';
import { SheetDownloadView } from '@/components/modules/sheets/SheetDownloadView';
import { SmsModuleView } from '@/components/modules/sms/SmsModuleView';
import { NoticeModuleView } from '@/components/modules/notice/NoticeModuleView';
import { LoginView } from '@/components/modules/auth/LoginView';
import { ChangePasswordView } from '@/components/modules/auth/ChangePasswordView';

export default function MasterRouterPage() {
  const { currentRoute } = useErp();
  const r = currentRoute;

  // Module 0: Auth
  if (r === '/login') {
    return <LoginView />;
  }

  // Module 1: Home
  if (r === '/home') {
    return <ShortcutsView />;
  }
  if (r === '/home/dashboard') {
    return <DashboardView mode="master" />;
  }
  if (r === '/home/today_dashboard') {
    return <DashboardView mode="today" />;
  }
  if (r === '/home/monthly_dashboard') {
    return <DashboardView mode="monthly" />;
  }

  // Module 2: Accounts
  if (r === '/accounts/add_member' || r === '/members/add') {
    return <AddMemberForm />;
  }
  if (r === '/accounts/members' || r === '/members') {
    return <MemberListView />;
  }
  if (r === '/accounts/general_savings_list' || r === '/savings') {
    return <SavingsListView savingsType="GENERAL" />;
  }
  if (r === '/accounts/special_savings_list') {
    return <SavingsListView savingsType="SPECIAL" />;
  }
  if (r === '/accounts/add_loan_ac' || r === '/loans/add') {
    return <AddLoanForm loanType="MICRO_LOAN" />;
  }
  if (r === '/accounts/add_cc_loan_ac') {
    return <AddLoanForm loanType="CC_LOAN" />;
  }
  if (r === '/accounts/add_special_loan_ac') {
    return <AddLoanForm loanType="SPECIAL_LOAN" />;
  }
  if (
    r === '/accounts/loan_ac_list' ||
    r === '/accounts/cc_loan_ac_list' ||
    r === '/accounts/special_loan_ac_list' ||
    r === '/loans'
  ) {
    return <LoanListView route={r} />;
  }
  if (r === '/accounts/add_dps_ac' || r === '/dps/add') {
    return <AddDpsForm />;
  }
  if (r === '/accounts/dps_ac_list' || r === '/dps') {
    return <DpsListView />;
  }
  if (r === '/accounts/add_fdr_ac' || r === '/fdr/add') {
    return <AddFdrForm />;
  }
  if (r === '/accounts/fdr_ac_list' || r === '/fdr') {
    return <FdrListView />;
  }
  if (r === '/accounts/add_share_ac' || r === '/accounts/share_ac_list' || r === '/shares') {
    return <ShareModuleView route={r} />;
  }
  if (r === '/accounts/delete_ac') {
    return <ChangePasswordView route={r} />;
  }

  // Module 3: Collection
  if (
    r === '/credits/common_collection' ||
    r === '/credits/general_savings_collection' ||
    r === '/credits/special_savings_collection' ||
    r === '/credits/dps_collection' ||
    r === '/credits/share_collection' ||
    r === '/credits/fdr_collection'
  ) {
    return <CommonCollectionSlip route={r} />;
  }
  if (
    r === '/credits/installment_collection' ||
    r === '/credits/installment_collection_from_general' ||
    r === '/credits/cc_loan_collection'
  ) {
    return <InstallmentCollectionView route={r} />;
  }
  if (
    r === '/credits/somity_wise_installment_collection' ||
    r === '/credits/somity_wise_general_savings' ||
    r === '/credits/somity_wise_dps_collection' ||
    r === '/collections'
  ) {
    return <SomityWiseBatchCollectionView route={r} />;
  }
  if (
    r === '/credits/loan_close' ||
    r === '/credits/cc_loan_close' ||
    r === '/credits/special_loan_close'
  ) {
    return <LoanCloseView />;
  }

  // Module 4: Withdraw & Bank
  if (r.startsWith('/debits/') || r === '/credits/bank_withdraw' || r === '/withdrawals') {
    return <WithdrawalsAndBankView route={r} />;
  }

  // Module 5: Transactions & Payroll & Profit
  if (r === '/payroll/staff_salary' || r === '/payroll') {
    return <StaffSalaryView />;
  }
  if (
    r === '/voucher/profit_generate_monthly' ||
    r === '/voucher/profit_distribution_history'
  ) {
    return <ProfitGeneratorView route={r} />;
  }
  if (r.startsWith('/voucher/') || r.startsWith('/payroll/')) {
    return <VoucherModuleView route={r} />;
  }

  // Module 6: Reports
  if (r.startsWith('/reports/') || r === '/reports') {
    return <ReportsModuleView route={r} />;
  }

  // Module 7: Fixed Assets
  if (r.startsWith('/fixed_assets/') || r === '/assets') {
    return <FixedAssetsView route={r} />;
  }

  // Module 8: Primary Setup
  if (r.startsWith('/primary/') || r === '/settings') {
    return <PrimarySetupView route={r} />;
  }

  // Module 9: Sheets & Downloads
  if (r.startsWith('/sheet/') || r === '/sheets') {
    return <SheetDownloadView route={r} />;
  }

  // Module 10: SMS
  if (r.startsWith('/sms/') || r === '/sms') {
    return <SmsModuleView route={r} />;
  }

  // Module 11: Notice
  if (r.startsWith('/notice/') || r === '/notice') {
    return <NoticeModuleView route={r} />;
  }

  // User Settings
  if (r === '/user/change-password') {
    return <ChangePasswordView route={r} />;
  }

  // Fallback to Master Dashboard
  return <DashboardView mode="master" />;
}
