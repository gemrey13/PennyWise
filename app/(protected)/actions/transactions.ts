"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  transactionSchema,
  type TransactionFormData,
} from "@/lib/validations/transaction";

export interface ActionResult {
  success: boolean;
  error?: string;
}

export async function createTransaction(
  data: TransactionFormData
): Promise<ActionResult> {
  // Validate input with Zod
  const parsed = transactionSchema.safeParse(data);

  if (!parsed.success) {
    const firstError = parsed.error.issues[0];
    return {
      success: false,
      error: firstError?.message ?? "Invalid form data.",
    };
  }

  // Insert into Supabase
  const supabase = createServerSupabaseClient();

  const { error } = await supabase.from("transactions").insert({
    type: parsed.data.type,
    amount: parsed.data.amount,
    source: parsed.data.source,
    category_id: parsed.data.category_id,
    transaction_date: parsed.data.transaction_date,
    notes: parsed.data.notes || null,
  });

  if (error) {
    return {
      success: false,
      error: "Failed to save transaction. Please try again.",
    };
  }

  // Revalidate relevant pages
  revalidatePath("/dashboard");
  revalidatePath("/transactions");

  return { success: true };
}
