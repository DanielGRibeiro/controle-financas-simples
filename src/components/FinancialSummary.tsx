import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { FinancialSummary as FinancialSummaryType } from '../types';
import { formatCurrency } from '../utils/formatters';

interface FinancialSummaryProps {
  summary: FinancialSummaryType;
}

export function FinancialSummary({ summary }: FinancialSummaryProps) {
  const { balance, totalIncome, totalExpense } = summary;

  return (
    <>
      {/* Saldo Atual */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-6 text-center">
        <h2 className="text-sm font-medium text-slate-500 uppercase tracking-wider">
          Saldo Atual
        </h2>
        <p className={`text-4xl font-bold mt-2 ${
          balance >= 0 ? 'text-blue-700' : 'text-red-600'
        }`}>
          {formatCurrency(balance)}
        </p>
      </div>

      {/* Resumo de Receitas e Despesas */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-green-100 text-green-800 p-4 rounded-xl shadow-md flex items-center">
          <ArrowUpCircle className="w-8 h-8 mr-3 text-green-600" />
          <div>
            <h3 className="font-semibold">Receitas</h3>
            <p className="text-xl font-bold">{formatCurrency(totalIncome)}</p>
          </div>
        </div>
        
        <div className="bg-red-100 text-red-800 p-4 rounded-xl shadow-md flex items-center">
          <ArrowDownCircle className="w-8 h-8 mr-3 text-red-600" />
          <div>
            <h3 className="font-semibold">Despesas</h3>
            <p className="text-xl font-bold">{formatCurrency(totalExpense)}</p>
          </div>
        </div>
      </div>
    </>
  );
}
