
import type { BudgetExpense } from "../types/budget";

export const initialExpenses: BudgetExpense[] = [
  {
    id: 1,
    tripId: 1,
    title: "Hotel Booking",
    amount: 450,
    category: "Accommodation",
    date: "2026-12-10",
    note: "Three nights in Paris",
  },
  {
    id: 2,
    tripId: 1,
    title: "Restaurant Dinner",
    amount: 85,
    category: "Food",
    date: "2026-12-11",
  },
  {
    id: 3,
    tripId: 1,
    title: "Airport Transfer",
    amount: 35,
    category: "Transport",
    date: "2026-12-11",
  },
  {
    id: 4,
    tripId: 2,
    title: "Temple Tour",
    amount: 60,
    category: "Activities",
    date: "2026-12-12",
    note: "Guided Kyoto tour",
  },
  {
    id: 5,
    tripId: 2,
    title: "Souvenir Shopping",
    amount: 40,
    category: "Shopping",
    date: "2026-12-13",
  },
  {
    id: 6,
    tripId: 3,
    title: "Beach Resort",
    amount: 520,
    category: "Accommodation",
    date: "2026-12-14",
  },
];
