# 🎯 Meu Controle - Gestão de Finanças

Uma aplicação web moderna e responsiva para controle financeiro pessoal, desenvolvida com React, TypeScript e Tailwind CSS.

## ✨ Funcionalidades

- **Dashboard Financeiro**: Visualização clara do saldo, receitas e despesas
- **Metas de Poupança**: Definição e acompanhamento de objetivos financeiros
- **Gestão de Transações**: Adição de receitas e despesas com categorização
- **Análise de Gastos**: Gráficos e percentuais por categoria
- **Histórico Completo**: Registro de todas as transações com datas
- **Persistência Local**: Dados salvos automaticamente no navegador
- **Interface Responsiva**: Funciona perfeitamente em dispositivos móveis

## 🚀 Tecnologias Utilizadas

- **React 18** com Hooks modernos
- **TypeScript** para tipagem estática
- **Tailwind CSS** para estilização
- **Lucide React** para ícones
- **Vite** como bundler e dev server
- **LocalStorage** para persistência de dados

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React reutilizáveis
│   ├── Header.tsx      # Cabeçalho da aplicação
│   ├── FinancialSummary.tsx  # Resumo financeiro
│   ├── SavingsGoal.tsx       # Gestão de metas
│   ├── TransactionForm.tsx   # Formulário de transações
│   ├── ExpenseAnalysis.tsx   # Análise de despesas
│   ├── TransactionHistory.tsx # Histórico de transações
│   └── Footer.tsx      # Rodapé
├── hooks/              # Hooks customizados
│   ├── useLocalStorage.ts    # Gerenciamento de localStorage
│   ├── useTransactions.ts    # Lógica de transações
│   └── useSavingsGoal.ts     # Lógica de metas
├── types/              # Definições de tipos TypeScript
│   └── index.ts        # Interfaces e tipos
├── utils/              # Funções utilitárias
│   ├── formatters.ts   # Formatação de dados
│   └── validators.ts   # Validações
├── constants/          # Constantes da aplicação
│   └── categories.ts   # Categorias de transações
├── App.tsx             # Componente principal
├── main.tsx            # Ponto de entrada
└── index.css           # Estilos globais
```

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js 16+ 
- npm ou yarn

### Passos para instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd controle-financas-simples
   ```

2. **Instale as dependências**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Execute em modo de desenvolvimento**
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

4. **Acesse a aplicação**
   - Abra seu navegador em `http://localhost:3000`

### Scripts disponíveis

- `npm run dev` - Executa em modo de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza build de produção
- `npm run lint` - Executa verificação de código

## 🎨 Personalização

### Categorias
As categorias podem ser facilmente modificadas em `src/constants/categories.ts`:

```typescript
export const INCOME_CATEGORIES = [
  'Salário',
  'Freelance', 
  'Investimentos',
  'Outros'
];

export const EXPENSE_CATEGORIES = [
  'Moradia',
  'Alimentação',
  'Transporte',
  'Lazer',
  'Saúde',
  'Educação',
  'Outros'
];
```

### Estilos
Os estilos podem ser personalizados através do arquivo `tailwind.config.js` e `src/index.css`.

## 🔧 Melhorias Implementadas

### ✅ **Refatoração Completa**
- Separação de responsabilidades em componentes
- Hooks customizados para lógica de negócio
- Tipagem TypeScript robusta
- Estrutura de arquivos organizada

### ✅ **Validações e Tratamento de Erros**
- Validação de formulários
- Tratamento de erros do localStorage
- Mensagens de erro amigáveis

### ✅ **Experiência do Usuário**
- Transições e animações suaves
- Feedback visual para ações
- Interface mais intuitiva
- Responsividade aprimorada

### ✅ **Manutenibilidade**
- Código modular e reutilizável
- Separação clara de responsabilidades
- Fácil de estender e modificar
- Padrões consistentes

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona perfeitamente em:
- 📱 Dispositivos móveis
- 💻 Tablets
- 🖥️ Desktops

## 🔒 Persistência de Dados

Todos os dados são salvos automaticamente no `localStorage` do navegador:
- Transações
- Metas de poupança
- Configurações

## 🚀 Próximas Funcionalidades

- [ ] Exportação de relatórios (PDF/Excel)
- [ ] Gráficos interativos
- [ ] Múltiplas contas
- [ ] Backup na nuvem
- [ ] Notificações de metas
- [ ] Temas claro/escuro

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests
- Melhorar a documentação

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

**Desenvolvido com ❤️ usando React, TypeScript e Tailwind CSS**
