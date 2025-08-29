import { ExpenseByCategory } from '../types';
import { formatCurrency } from '../utils/formatters';

interface ExpenseAnalysisProps {
  expenses: ExpenseByCategory[];
}

export function ExpenseAnalysis({ expenses }: ExpenseAnalysisProps) {
  if (expenses.length === 0) {
    return null;
  }

  const totalExpensesForChart = expenses.reduce((sum, { amount }) => sum + amount, 0);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg mb-6">
      <h3 className="text-xl font-bold mb-4 text-slate-700">Análise de Despesas</h3>
      
      <div className="space-y-3">
        {expenses.map(({ category, amount }) => {
          const percentage = (amount / totalExpensesForChart) * 100;
          return (
            <div key={category}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-slate-600">{category}</span>
                <span className="text-sm font-bold">{formatCurrency(amount)}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5">
                <div 
                  className="bg-red-400 h-2.5 rounded-full"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
