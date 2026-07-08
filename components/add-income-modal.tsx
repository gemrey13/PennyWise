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

export function AddIncomeModal() {
  const { isAddIncomeOpen, closeAddIncome } = useModalStore();
  const { session } = useSession();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAddIncomeOpen || !session) return;

    async function fetchCategories() {
      setLoading(true);
      const supabase = createBrowserSupabaseClient(session);
      const { data } = await supabase
        .from("categories")
        .select("*")
        .eq("type", "income")
        .order("name");

      if (data) {
        setCategories(data as Category[]);
      }
      setLoading(false);
    }

    fetchCategories();
  }, [isAddIncomeOpen, session]);

  return (
    <Dialog
      open={isAddIncomeOpen}
      onOpenChange={(open) => {
        if (!open) closeAddIncome();
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Income</DialogTitle>
          <DialogDescription>
            Record a new income entry.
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
            type="income"
            categories={categories}
            onSuccess={closeAddIncome}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
