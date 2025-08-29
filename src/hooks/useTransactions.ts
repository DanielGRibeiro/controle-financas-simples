import { useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Transaction, FinancialSummary, ExpenseByCategory } from '../types';
import { validateTransaction } from '../utils/validators';

export function useTransactions() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);

  const addTransaction = (transactionData: Omit<Transaction, 'id' | 'date'>) => {
    const validation = validateTransaction({
      text: transactionData.text,
      amount: transactionData.amount.toString(),
      category: transactionData.category
    });

    if (!validation.isValid) {
      throw new Error(validation.errors.join(', '));
    }

    const newTransaction: Transaction = {
      ...transactionData,
      id: Date.now(),
      date: new Date()
    };

    setTransactions(prev => [newTransaction, ...prev]);
    return newTransaction;
  };

  const deleteTransaction = (id: number) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const financialSummary: FinancialSummary = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
    
    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    };
  }, [transactions]);

  const expenseByCategory: ExpenseByCategory[] = useMemo(() => {
    const categoryMap: Record<string, number> = {};
    
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        if (!categoryMap[t.category]) {
          categoryMap[t.category] = 0;
        }
        categoryMap[t.category] += t.amount;
      });

    return Object.entries(categoryMap)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: 0 // Será calculado no componente se necessário
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    financialSummary,
    expenseByCategory
  };
}
