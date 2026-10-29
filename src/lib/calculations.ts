/**
 * ============================================================================
 * S.M. Somobay Somity — Microfinance & Banking Mathematical Logic Engine
 * ============================================================================
 */

export interface LoanAmortizationResult {
  principal: number;
  profitPercent: number;
  profitAmount: number;
  totalAmount: number;
  installmentCount: number;
  installmentAmount: number;
  principalPerInst: number;
  profitPerInst: number;
  installmentSequence: string;
}

/**
 * Bi-directional Loan Amortization Calculator
 * Computes profit, total amount, per installment amount, and principal/profit sequence.
 */
export function calculateLoanAmortization(params: {
  principal: number;
  profitPercent?: number;
  profitAmount?: number;
  installmentCount: number;
}): LoanAmortizationResult {
  const P = Math.max(0, Number(params.principal) || 0);
  const N = Math.max(1, Math.floor(Number(params.installmentCount) || 1));

  let profitPercent = Number(params.profitPercent ?? 0);
  let profitAmount = Number(params.profitAmount ?? 0);

  if (params.profitPercent !== undefined && params.profitPercent > 0) {
    profitAmount = Math.round(((P * profitPercent) / 100) * 100) / 100;
  } else if (P > 0 && profitAmount > 0) {
    profitPercent = Math.round(((profitAmount / P) * 100) * 100) / 100;
  }

  const totalAmount = Math.round((P + profitAmount) * 100) / 100;
  const installmentAmount = Math.round((totalAmount / N) * 100) / 100;
  const principalPerInst = Math.round((P / N) * 100) / 100;
  const profitPerInst = Math.round((profitAmount / N) * 100) / 100;

  const installmentSequence = `${principalPerInst} (আসল) + ${profitPerInst} (মুনাফা) = ৳${installmentAmount} × ${N} কিস্তি`;

  return {
    principal: P,
    profitPercent,
    profitAmount,
    totalAmount,
    installmentCount: N,
    installmentAmount,
    principalPerInst,
    profitPerInst,
    installmentSequence,
  };
}

/**
 * Proportional Collection Splitter:
 * Splits a received collection into principal and profit portions accurately.
 */
export function splitInstallmentCollection(params: {
  receivedAmount: number;
  loanPrincipal: number;
  loanTotalAmount: number;
}): { principalSplit: number; profitSplit: number } {
  const C = Math.max(0, Number(params.receivedAmount) || 0);
  const P = Math.max(0, Number(params.loanPrincipal) || 0);
  const T = Math.max(P, Number(params.loanTotalAmount) || 1);

  if (C === 0 || T === 0) {
    return { principalSplit: 0, profitSplit: 0 };
  }

  const principalSplit = Math.round(((C * P) / T) * 100) / 100;
  const profitSplit = Math.round((C - principalSplit) * 100) / 100;
  return { principalSplit, profitSplit };
}

/**
 * DPS Maturity Calculator
 */
export function calculateDpsMaturity(params: {
  perInstallment: number;
  installmentCount: number;
  profitPercent: number;
}): { totalDeposit: number; profitAmount: number; totalMaturity: number } {
  const perInst = Math.max(0, Number(params.perInstallment) || 0);
  const count = Math.max(1, Math.floor(Number(params.installmentCount) || 1));
  const rate = Math.max(0, Number(params.profitPercent) || 0);

  const totalDeposit = perInst * count;
  const profitAmount = Math.round(((totalDeposit * rate) / 100) * 100) / 100;
  const totalMaturity = totalDeposit + profitAmount;

  return { totalDeposit, profitAmount, totalMaturity };
}

/**
 * FDR Interest / Profit Calculator
 */
export function calculateFdrProfit(params: {
  principal: number;
  profitPercent: number;
  months: number;
}): { monthlyProfit: number; totalProfit: number; finalAmount: number } {
  const P = Math.max(0, Number(params.principal) || 0);
  const rate = Math.max(0, Number(params.profitPercent) || 0);
  const months = Math.max(1, Math.floor(Number(params.months) || 1));

  const yearlyProfit = (P * rate) / 100;
  const monthlyProfit = Math.round((yearlyProfit / 12) * 100) / 100;
  const totalProfit = Math.round((monthlyProfit * months) * 100) / 100;
  const finalAmount = P + totalProfit;

  return { monthlyProfit, totalProfit, finalAmount };
}

/**
 * Staff Net Payable Salary Calculator
 */
export function calculateNetSalary(params: {
  basic: number;
  others: number;
  deduction: number;
  pfRate?: number; // default 5%
}): { pfAmount: number; netPayable: number } {
  const basic = Math.max(0, Number(params.basic) || 0);
  const others = Math.max(0, Number(params.others) || 0);
  const deduction = Math.max(0, Number(params.deduction) || 0);
  const pfRate = params.pfRate ?? 5;

  const pfAmount = Math.round(((basic * pfRate) / 100) * 100) / 100;
  const netPayable = Math.round((basic + others - deduction - pfAmount) * 100) / 100;

  return { pfAmount, netPayable };
}

