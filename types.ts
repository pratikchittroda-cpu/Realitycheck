export interface FinancialProfile {
  monthlyIncome: number;
  currentSavings: number;
  rentOrMaintenance: number;
  emis: number;
  groceriesAndUtilities: number;
  schoolFees: number;
  medicalExpenses: number;
  dependents: number;
  age: number;
  cityTier: 'Tier 1' | 'Tier 2' | 'Tier 3';
}

export interface CalculatedMetrics {
  totalExpenses: number;
  disposableIncome: number;
  debtToIncomeRatio: number;
  emergencyFundMonths: number;
  savingsRate: number;
}

export interface AiAnalysis {
  financialSnapshot: string;
  monthlyRealityBreakdown: string;
  hiddenRisks: string[];
  sustainableStrategy: string;
  warning: string;
}

export interface FullAnalysis extends CalculatedMetrics {
  aiAnalysis: AiAnalysis | null;
}