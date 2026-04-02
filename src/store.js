import { create } from "zustand";

export const useStore = create((set) => ({
  role: "Viewer",
  setRole: (role) => set({ role }),

  transactions: [
    { id: 1, date: "2026-03-01", amount: 2000, category: "Salary", type: "income" },
    { id: 2, date: "2026-03-05", amount: 500, category: "Food", type: "expense" },
    { id: 3, date: "2026-03-10", amount: 1000, category: "Freelance", type: "income" },
  ],

  addTransaction: (txn) =>
    set((state) => ({
      transactions: [...state.transactions, txn],
    })),
}));