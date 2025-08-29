import { Header } from './components/Header';
import { FinancialSummary } from './components/FinancialSummary';
import { SavingsGoal } from './components/SavingsGoal';
import { TransactionForm } from './components/TransactionForm';
import { ExpenseAnalysis } from './components/ExpenseAnalysis';
import { TransactionHistory } from './components/TransactionHistory';
import { Footer } from './components/Footer';
import { useTransactions } from './hooks/useTransactions';
import { useSavingsGoal } from './hooks/useSavingsGoal';

export default function App() {
  const {
    transactions,
    addTransaction,
    deleteTransaction,
    financialSummary,
    expenseByCategory
  } = useTransactions();

  const {
    savingsGoal,
    updateGoal,
    progress,
    hasGoal
  } = useSavingsGoal(financialSummary.balance);

  const handleAddTransaction = (data: {
    text: string;
    amount: number;
    type: 'income' | 'expense';
    category: string;
  }) => {
    addTransaction(data);
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800 flex justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        <Header />
        
        <main>
          <FinancialSummary summary={financialSummary} />
          
          <SavingsGoal
            savingsGoal={savingsGoal}
            progress={progress}
            hasGoal={hasGoal}
            onUpdateGoal={updateGoal}
          />
          
          <TransactionForm onSubmit={handleAddTransaction} />
          
          <ExpenseAnalysis expenses={expenseByCategory} />
          
          <TransactionHistory
            transactions={transactions}
            onDeleteTransaction={deleteTransaction}
          />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}
