import { useState } from 'react';
import { PlusCircle, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { TransactionType } from '../types';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../constants/categories';

interface TransactionFormProps {
  onSubmit: (data: { text: string; amount: number; type: TransactionType; category: string }) => void;
}

export function TransactionForm({ onSubmit }: TransactionFormProps) {
  const [formData, setFormData] = useState({
    text: '',
    amount: '',
    type: 'expense' as TransactionType,
    category: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.text.trim() === '' || formData.amount.trim() === '' || formData.category.trim() === '') {
      alert('Por favor, preencha todos os campos');
      return;
    }

    try {
      onSubmit({
        text: formData.text.trim(),
        amount: parseFloat(formData.amount),
        type: formData.type,
        category: formData.category
      });

      // Limpar formulário
      setFormData({
        text: '',
        amount: '',
        type: 'expense',
        category: ''
      });
    } catch (error) {
      alert(`Erro ao adicionar transação: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
    }
  };

  const handleTypeChange = (newType: TransactionType) => {
    setFormData(prev => ({
      ...prev,
      type: newType,
      category: '' // Reset categoria ao mudar tipo
    }));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg mb-6">
      <h3 className="text-xl font-bold mb-4 text-slate-700">Adicionar Transação</h3>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={formData.text}
          onChange={(e) => setFormData(prev => ({ ...prev, text: e.target.value }))}
          placeholder="Descrição"
          className="w-full p-3 mb-3 bg-slate-100 rounded-lg border focus:ring-2 focus:ring-blue-500"
          required
        />
        
        <input
          type="number"
          value={formData.amount}
          onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
          placeholder="Valor (R$)"
          step="0.01"
          className="w-full p-3 mb-3 bg-slate-100 rounded-lg border focus:ring-2 focus:ring-blue-500"
          required
        />
        
        <select
          value={formData.category}
          onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
          className="w-full p-3 mb-3 bg-slate-100 rounded-lg border focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="" disabled>Selecione a Categoria</option>
          <optgroup label="Receitas">
            {INCOME_CATEGORIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </optgroup>
          <optgroup label="Despesas">
            {EXPENSE_CATEGORIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </optgroup>
        </select>
        
        <div className="mb-4 grid grid-cols-2 gap-3">
          <label className={`flex items-center justify-center p-3 rounded-lg cursor-pointer border-2 ${
            formData.type === 'income' ? 'border-green-500 bg-green-50' : 'border-slate-200'
          }`}>
            <input
              type="radio"
              name="type"
              value="income"
              checked={formData.type === 'income'}
              onChange={() => handleTypeChange('income')}
              className="hidden"
            />
            <ArrowUpCircle className="w-5 h-5 mr-2 text-green-600"/>
            <span className="font-semibold text-green-800">Receita</span>
          </label>
          
          <label className={`flex items-center justify-center p-3 rounded-lg cursor-pointer border-2 ${
            formData.type === 'expense' ? 'border-red-500 bg-red-50' : 'border-slate-200'
          }`}>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={formData.type === 'expense'}
              onChange={() => handleTypeChange('expense')}
              className="hidden"
            />
            <ArrowDownCircle className="w-5 h-5 mr-2 text-red-600"/>
            <span className="font-semibold text-red-800">Despesa</span>
          </label>
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          Adicionar
        </button>
      </form>
    </div>
  );
}
