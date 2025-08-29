export interface Transaction {
  id: number;
  text: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: Date;
}

export interface SavingsGoal {
  text: string;
  amount: number;
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export interface ExpenseByCategory {
  category: string;
  amount: number;
  percentage: number;
}

export type TransactionType = 'income' | 'expense';

export interface TransactionFormData {
  text: string;
  amount: string;
  type: TransactionType;
  category: string;
}
