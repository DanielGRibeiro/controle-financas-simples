export const INCOME_CATEGORIES = [
  'Salário',
  'Freelance', 
  'Investimentos',
  'Outros'
] as const;

export const EXPENSE_CATEGORIES = [
  'Moradia',
  'Alimentação',
  'Transporte',
  'Lazer',
  'Saúde',
  'Educação',
  'Outros'
] as const;

export type IncomeCategory = typeof INCOME_CATEGORIES[number];
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
export type Category = IncomeCategory | ExpenseCategory;
