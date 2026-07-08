import { TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricsCardsProps {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
}

function formatCurrency(amount: number): string {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

export function MetricsCards({
  totalIncome,
  totalExpenses,
  netBalance,
}: MetricsCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* Total Income */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          <TrendingUp className="size-4 text-emerald-600" />
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-emerald-600">
            {formatCurrency(totalIncome)}
          </p>
          <p className="text-muted-foreground text-xs">This month</p>
        </CardContent>
      </Card>

      {/* Total Expenses */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <TrendingDown className="size-4 text-red-600" />
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-red-600">
            {formatCurrency(totalExpenses)}
          </p>
          <p className="text-muted-foreground text-xs">This month</p>
        </CardContent>
      </Card>

      {/* Net Balance */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Net Balance</CardTitle>
          <Wallet className="size-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <p
            className={cn(
              "text-2xl font-bold",
              netBalance >= 0 ? "text-emerald-600" : "text-red-600"
            )}
          >
            {formatCurrency(netBalance)}
          </p>
          <p className="text-muted-foreground text-xs">Income − Expenses</p>
        </CardContent>
      </Card>
    </div>
  );
}
