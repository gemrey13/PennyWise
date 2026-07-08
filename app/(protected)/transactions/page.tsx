import { auth } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { DataTable } from "@/components/transactions/data-table";
import {
  columns,
  type TransactionWithCategory,
} from "@/components/transactions/columns";
import type { Transaction, Category } from "@/lib/supabase/types";

export default async function TransactionsPage() {
  await auth.protect();

  const supabase = createServerSupabaseClient();

  // Fetch transactions ordered by date descending
  const { data: transactions, error: txError } = await supabase
    .from("transactions")
    .select("*")
    .order("transaction_date", { ascending: false });

  // Fetch categories for name mapping
  const { data: categories } = await supabase.from("categories").select("*");

  if (txError) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4">
        <h1 className="text-3xl font-bold">Transactions</h1>
        <p className="text-destructive">
          Failed to load transactions. Please try again.
        </p>
      </div>
    );
  }

  const allTransactions = (transactions ?? []) as Transaction[];
  const allCategories = (categories ?? []) as Category[];

  // Build category name map
  const categoryMap = new Map<number, string>();
  for (const cat of allCategories) {
    categoryMap.set(cat.id, cat.name);
  }

  // Map transactions to include category name
  const tableData: TransactionWithCategory[] = allTransactions.map((tx) => ({
    ...tx,
    category_name: tx.category_id
      ? categoryMap.get(tx.category_id) ?? "Unknown"
      : "Uncategorized",
  }));

  // Empty state
  if (tableData.length === 0) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4">
        <h1 className="text-3xl font-bold">Transactions</h1>
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12">
          <p className="text-muted-foreground text-lg">
            No transactions yet.
          </p>
          <p className="text-muted-foreground text-sm">
            Use the floating buttons in the bottom-right to log your first
            income or expense.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <h1 className="text-3xl font-bold">Transactions</h1>
      <DataTable columns={columns} data={tableData} />
    </div>
  );
}
