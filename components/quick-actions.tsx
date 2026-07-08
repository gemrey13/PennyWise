"use client";

import { Plus, TrendingDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/store/modal-store";

export function QuickActions() {
  const { openAddIncome, openAddExpense } = useModalStore();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <Button
        onClick={openAddIncome}
        size="lg"
        className="bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 glow-emerald"
      >
        <Plus className="size-4" />
        <TrendingUp className="size-4" />
        <span className="sr-only sm:not-sr-only sm:ml-1">Income</span>
      </Button>
      <Button
        onClick={openAddExpense}
        size="lg"
        variant="destructive"
        className="shadow-lg glow-destructive"
      >
        <Plus className="size-4" />
        <TrendingDown className="size-4" />
        <span className="sr-only sm:not-sr-only sm:ml-1">Expense</span>
      </Button>
    </div>
  );
}
