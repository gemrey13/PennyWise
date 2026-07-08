"use client";

import { useTransition, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createTransaction } from "@/app/(protected)/actions/transactions";
import { transactionSchema } from "@/lib/validations/transaction";
import { useGamificationStore } from "@/store/gamification-store";
import type { TransactionType, Category } from "@/lib/supabase/types";

interface TransactionFormProps {
  type: TransactionType;
  categories: Category[];
  onSuccess: () => void;
}

export function TransactionForm({
  type,
  categories,
  onSuccess,
}: TransactionFormProps) {
  const [isPending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});

    const formData = new FormData(e.currentTarget);

    const rawAmount = formData.get("amount") as string;
    const rawSource = formData.get("source") as string;
    const rawCategoryId = formData.get("category_id") as string;
    const rawDate = formData.get("transaction_date") as string;
    const rawNotes = formData.get("notes") as string;

    const data = {
      type,
      amount: rawAmount ? parseFloat(rawAmount) : undefined,
      source: rawSource || undefined,
      category_id: rawCategoryId ? parseInt(rawCategoryId, 10) : undefined,
      transaction_date: rawDate || undefined,
      notes: rawNotes || undefined,
    };

    // Client-side validation
    const parsed = transactionSchema.safeParse(data);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field && !fieldErrors[String(field)]) {
          fieldErrors[String(field)] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    // Submit via server action
    startTransition(async () => {
      const result = await createTransaction(parsed.data);

      if (result.success) {
        toast.success(
          type === "income"
            ? "Income recorded successfully!"
            : "Expense recorded successfully!"
        );

        // Trigger gamification notifications for unlocked achievements
        if (result.achievements && result.achievements.length > 0) {
          const { addNotification } = useGamificationStore.getState();
          for (const achievement of result.achievements) {
            const isStreakAchievement =
              achievement.name === "Consistent Logger" ||
              achievement.name === "Streak Master";
            addNotification({
              type: isStreakAchievement ? "streak-milestone" : "badge-unlocked",
              title: achievement.name,
              description: `You earned +${achievement.xpReward} XP!`,
            });
          }
        }

        onSuccess();
      } else {
        toast.error(result.error ?? "Something went wrong.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {/* Amount */}
      <div className="grid gap-2">
        <Label htmlFor="amount">Amount</Label>
        <Input
          id="amount"
          name="amount"
          type="number"
          step="0.01"
          min="0.01"
          placeholder="0.00"
          required
          aria-invalid={!!errors.amount}
        />
        {errors.amount && (
          <p className="text-destructive text-xs">{errors.amount}</p>
        )}
      </div>

      {/* Source */}
      <div className="grid gap-2">
        <Label htmlFor="source">Source</Label>
        <Select name="source" required>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select source" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Bank">Bank</SelectItem>
            <SelectItem value="E-Wallet">E-Wallet</SelectItem>
            <SelectItem value="Cash">Cash</SelectItem>
          </SelectContent>
        </Select>
        {errors.source && (
          <p className="text-destructive text-xs">{errors.source}</p>
        )}
      </div>

      {/* Category */}
      <div className="grid gap-2">
        <Label htmlFor="category_id">Category</Label>
        <Select name="category_id" required>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={String(cat.id)}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.category_id && (
          <p className="text-destructive text-xs">{errors.category_id}</p>
        )}
      </div>

      {/* Date */}
      <div className="grid gap-2">
        <Label htmlFor="transaction_date">Date</Label>
        <Input
          id="transaction_date"
          name="transaction_date"
          type="date"
          defaultValue={today}
          required
          aria-invalid={!!errors.transaction_date}
        />
        {errors.transaction_date && (
          <p className="text-destructive text-xs">{errors.transaction_date}</p>
        )}
      </div>

      {/* Notes */}
      <div className="grid gap-2">
        <Label htmlFor="notes">Notes (optional)</Label>
        <Input
          id="notes"
          name="notes"
          type="text"
          placeholder="Add a note..."
          maxLength={500}
          aria-invalid={!!errors.notes}
        />
        {errors.notes && (
          <p className="text-destructive text-xs">{errors.notes}</p>
        )}
      </div>

      {/* Submit */}
      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? "Saving..." : type === "income" ? "Add Income" : "Add Expense"}
      </Button>
    </form>
  );
}
