
import { useEffect, useState } from "react";

import type { BudgetExpense } from "../types/budget";
import { initialExpenses } from "../data/budgetData";

import {
  getStorageItem,
  setStorageItem,
} from "../../../utils/storage";

const STORAGE_KEY = "triply-budget-expenses";

export function useBudget() {
  const [expenses, setExpenses] = useState<BudgetExpense[]>(() =>
    getStorageItem<BudgetExpense[]>(STORAGE_KEY, initialExpenses)
  );

  useEffect(() => {
    setStorageItem(STORAGE_KEY, expenses);
  }, [expenses]);

  const addExpense = (
    expense: Omit<BudgetExpense, "id">
  ) => {
    const newExpense: BudgetExpense = {
      ...expense,
      id: Date.now(),
    };

    setExpenses((current) => [newExpense, ...current]);
  };

  const updateExpense = (updatedExpense: BudgetExpense) => {
    setExpenses((current) =>
      current.map((expense) =>
        expense.id === updatedExpense.id
          ? updatedExpense
          : expense
      )
    );
  };

  const deleteExpense = (expenseId: number) => {
    setExpenses((current) =>
      current.filter((expense) => expense.id !== expenseId)
    );
  };

  return {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
  };
}
