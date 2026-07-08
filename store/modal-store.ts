import { create } from "zustand";

export interface ModalState {
  isAddIncomeOpen: boolean;
  isAddExpenseOpen: boolean;
}

export interface ModalActions {
  openAddIncome: () => void;
  closeAddIncome: () => void;
  openAddExpense: () => void;
  closeAddExpense: () => void;
}

export const useModalStore = create<ModalState & ModalActions>((set) => ({
  isAddIncomeOpen: false,
  isAddExpenseOpen: false,

  openAddIncome: () => set({ isAddIncomeOpen: true }),
  closeAddIncome: () => set({ isAddIncomeOpen: false }),
  openAddExpense: () => set({ isAddExpenseOpen: true }),
  closeAddExpense: () => set({ isAddExpenseOpen: false }),
}));
