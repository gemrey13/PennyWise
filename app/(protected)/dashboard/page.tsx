import { auth } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { MetricsCards } from "@/components/dashboard/metrics-cards";
import { MonthlyChart } from "@/components/dashboard/monthly-chart";
import { CategoryChart } from "@/components/dashboard/category-chart";
import type { Transaction, Category } from "@/lib/supabase/types";

export default async function DashboardPage() {
  await auth.protect();

  const supabase = createServerSupabaseClient();

  // Fetch all transactions for the user
  const { data: transactions, error: txError } = await supabase
    .from("transactions")
    .select("*")
    .order("transaction_date", { ascending: false });

  // Fetch categories for name mapping
  const { data: categories } = await supabase
    .from("categories")
    .select("*");

  if (txError) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-destructive">
          Failed to load dashboard data. Please try again.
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

  // Current month calculations
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0-indexed

  const currentMonthTransactions = allTransactions.filter((tx) => {
    const d = new Date(tx.transaction_date);
    return d.getFullYear() === currentYear && d.getMonth() === currentMonth;
  });

  const totalIncome = currentMonthTransactions
    .filter((tx) => tx.type === "income")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const totalExpenses = currentMonthTransactions
    .filter((tx) => tx.type === "expense")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const netBalance = totalIncome - totalExpenses;

  // Last 6 months data for bar chart
  const monthlyData: { month: string; income: number; expense: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(currentYear, currentMonth - i, 1);
    const year = d.getFullYear();
    const month = d.getMonth();
    const label = d.toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });

    const monthTx = allTransactions.filter((tx) => {
      const txDate = new Date(tx.transaction_date);
      return txDate.getFullYear() === year && txDate.getMonth() === month;
    });

    const income = monthTx
      .filter((tx) => tx.type === "income")
      .reduce((sum, tx) => sum + Number(tx.amount), 0);

    const expense = monthTx
      .filter((tx) => tx.type === "expense")
      .reduce((sum, tx) => sum + Number(tx.amount), 0);

    monthlyData.push({ month: label, income, expense });
  }

  // Current month expense breakdown by category
  const expenseByCategory = new Map<number, number>();
  for (const tx of currentMonthTransactions) {
    if (tx.type === "expense" && tx.category_id) {
      const current = expenseByCategory.get(tx.category_id) ?? 0;
      expenseByCategory.set(tx.category_id, current + Number(tx.amount));
    }
  }

  const categoryData = Array.from(expenseByCategory.entries()).map(
    ([catId, amount]) => ({
      category: categoryMap.get(catId) ?? "Unknown",
      amount,
      fill: "",
    })
  );

  // Empty state
  if (allTransactions.length === 0) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <MetricsCards
          totalIncome={0}
          totalExpenses={0}
          netBalance={0}
        />
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12">
          <p className="text-muted-foreground text-lg">
            Welcome to PennyWise! 🎉
          </p>
          <p className="text-muted-foreground text-sm">
            Use the floating buttons to log your first income or expense.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-4">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <MetricsCards
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        netBalance={netBalance}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <MonthlyChart data={monthlyData} />
        <CategoryChart data={categoryData} />
      </div>
    </div>
  );
}
