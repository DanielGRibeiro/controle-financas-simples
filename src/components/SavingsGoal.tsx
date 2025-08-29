import { useState } from 'react';
import { Target, Edit2 } from 'lucide-react';
import { SavingsGoal as SavingsGoalType } from '../types';
import { formatCurrency, formatPercentage } from '../utils/formatters';

interface SavingsGoalProps {
  savingsGoal: SavingsGoalType;
  progress: number;
  hasGoal: boolean;
  onUpdateGoal: (text: string, amount: string) => void;
}

export function SavingsGoal({ savingsGoal, progress, hasGoal, onUpdateGoal }: SavingsGoalProps) {
  const [isEditing, setIsEditing] = useState(!hasGoal);
  const [goalText, setGoalText] = useState(savingsGoal.text);
  const [goalAmount, setGoalAmount] = useState(savingsGoal.amount > 0 ? String(savingsGoal.amount) : '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      onUpdateGoal(goalText, goalAmount);
      setIsEditing(false);
    } catch (error) {
      alert(`Erro ao salvar meta: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-slate-700 flex items-center">
          <Target className="w-6 h-6 mr-2 text-blue-600" />
          Meta de Poupança
        </h3>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="text-slate-500 hover:text-blue-600"
        >
          <Edit2 size={18} />
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave}>
          <input
            type="text"
            value={goalText}
            onChange={(e) => setGoalText(e.target.value)}
            placeholder="Ex: Viagem de férias"
            className="w-full p-3 mb-2 bg-slate-100 rounded-lg border focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="number"
            value={goalAmount}
            onChange={(e) => setGoalAmount(e.target.value)}
            placeholder="Valor da meta (R$)"
            className="w-full p-3 mb-3 bg-slate-100 rounded-lg border focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700"
          >
            Salvar Meta
          </button>
        </form>
      ) : (
        hasGoal ? (
          <div>
            <p className="font-semibold">{savingsGoal.text}</p>
            <p className="text-slate-500 text-sm mb-2">
              Meta: {formatCurrency(savingsGoal.amount)}
            </p>
            <div className="w-full bg-slate-200 rounded-full h-4">
              <div 
                className="bg-green-500 h-4 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-right text-sm font-semibold mt-1">
              {formatPercentage(progress)}
            </p>
          </div>
        ) : (
          <p className="text-slate-500 text-center">
            Defina sua primeira meta de poupança!
          </p>
        )
      )}
    </div>
  );
}
