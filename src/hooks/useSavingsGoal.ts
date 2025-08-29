import { useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { SavingsGoal } from '../types';
import { validateSavingsGoal } from '../utils/validators';

export function useSavingsGoal(balance: number) {
  const [savingsGoal, setSavingsGoal] = useLocalStorage<SavingsGoal>('savingsGoal', {
    text: '',
    amount: 0
  });

  const updateGoal = (text: string, amount: string) => {
    const validation = validateSavingsGoal({ text, amount });
    
    if (!validation.isValid) {
      throw new Error(validation.errors.join(', '));
    }

    setSavingsGoal({
      text: text.trim(),
      amount: parseFloat(amount)
    });
  };

  const progress = useMemo(() => {
    if (savingsGoal.amount <= 0 || balance < 0) return 0;
    return Math.min((balance / savingsGoal.amount) * 100, 100);
  }, [balance, savingsGoal.amount]);

  const hasGoal = savingsGoal.amount > 0 && savingsGoal.text.trim() !== '';

  return {
    savingsGoal,
    updateGoal,
    progress,
    hasGoal
  };
}
