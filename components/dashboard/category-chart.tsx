"use client";

import { Pie, PieChart, Cell } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CategoryChartProps {
  data: { category: string; amount: number; fill: string }[];
}

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export function CategoryChart({ data }: CategoryChartProps) {
  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Expense Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="flex h-[300px] items-center justify-center">
          <p className="text-muted-foreground text-sm">
            No expenses this month. Keep it up!
          </p>
        </CardContent>
      </Card>
    );
  }

  // Build dynamic chart config from data
  const chartConfig: ChartConfig = data.reduce(
    (acc, item, index) => {
      acc[item.category] = {
        label: item.category,
        color: CHART_COLORS[index % CHART_COLORS.length],
      };
      return acc;
    },
    {} as ChartConfig
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">
          Expense Breakdown (This Month)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto min-h-[300px] w-full max-w-[350px]">
          <PieChart accessibilityLayer>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={data}
              dataKey="amount"
              nameKey="category"
              innerRadius={60}
              outerRadius={100}
              strokeWidth={2}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.category}
                  fill={CHART_COLORS[index % CHART_COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
