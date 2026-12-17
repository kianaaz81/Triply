
export type ExpenseCategory =
  | "Accommodation"
  | "Food"
  | "Transport"
  | "Activities"
  | "Shopping"
  | "Other";

export interface BudgetExpense {
  id: number;
  tripId: number;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  note?: string;
}
