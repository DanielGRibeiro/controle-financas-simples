import { Trash2, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';

interface TransactionHistoryProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: number) => void;
}

export function TransactionHistory({ transactions, onDeleteTransaction }: TransactionHistoryProps) {
  if (transactions.length === 0) {
    return (
      <div>
        <h3 className="text-xl font-bold mb-4 text-slate-700">Histórico</h3>
        <p className="text-center text-slate-500 bg-white p-6 rounded-2xl shadow-md">
          Nenhuma transação registrada.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xl font-bold mb-4 text-slate-700">Histórico</h3>
      
      <ul className="space-y-3">
        {transactions.map(transaction => (
          <li 
            key={transaction.id} 
            className="bg-white p-4 rounded-xl shadow-md flex justify-between items-center"
          >
            <div className="flex items-center">
              {transaction.type === 'income' ? (
                <ArrowUpCircle className="w-6 h-6 text-green-500 mr-3" />
              ) : (
                <ArrowDownCircle className="w-6 h-6 text-red-500 mr-3" />
              )}
              
              <div>
                <span className="font-medium capitalize">{transaction.text}</span>
                <p className="text-xs text-slate-400">{transaction.category}</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <span className={`font-bold ${
                transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
              }`}>
                {formatCurrency(transaction.amount)}
              </span>
              
              <button
                onClick={() => onDeleteTransaction(transaction.id)}
                className="ml-4 text-slate-400 hover:text-red-500"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
