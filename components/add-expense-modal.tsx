"use client";

import { useEffect, useState } from "react";
import { useSession } from "@clerk/nextjs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { TransactionForm } from "@/components/transaction-form";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { useModalStore } from "@/store/modal-store";
import type { Category } from "@/lib/supabase/types";

export function AddExpenseModal() {
  const { isAddExpenseOpen, closeAddExpense } = useModalStore();
  const { session } = useSession();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAddExpenseOpen || !session) return;

    async function fetchCategories() {
      setLoading(true);
      const supabase = createBrowserSupabaseClient(session);
      const { data } = await supabase
        .from("categories")
        .select("*")
        .eq("type", "expense")
        .order("name");

      if (data) {
        setCategories(data as Category[]);
      }
      setLoading(false);
    }

    fetchCategories();
  }, [isAddExpenseOpen, session]);

  return (
    <Dialog
      open={isAddExpenseOpen}
      onOpenChange={(open) => {
        if (!open) closeAddExpense();
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Expense</DialogTitle>
          <DialogDescription>
            Record a new expense entry.
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="grid gap-4 py-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : (
          <TransactionForm
            type="expense"
            categories={categories}
            onSuccess={closeAddExpense}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
