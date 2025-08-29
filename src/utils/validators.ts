export const validateTransaction = (data: {
  text: string;
  amount: string;
  category: string;
}): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.text.trim()) {
    errors.push('Descrição é obrigatória');
  }

  if (!data.amount.trim()) {
    errors.push('Valor é obrigatório');
  } else {
    const amount = parseFloat(data.amount);
    if (isNaN(amount) || amount <= 0) {
      errors.push('Valor deve ser um número positivo');
    }
  }

  if (!data.category.trim()) {
    errors.push('Categoria é obrigatória');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateSavingsGoal = (data: {
  text: string;
  amount: string;
}): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.text.trim()) {
    errors.push('Descrição da meta é obrigatória');
  }

  if (!data.amount.trim()) {
    errors.push('Valor da meta é obrigatório');
  } else {
    const amount = parseFloat(data.amount);
    if (isNaN(amount) || amount <= 0) {
      errors.push('Valor da meta deve ser um número positivo');
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};
