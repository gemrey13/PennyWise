"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Transaction, TransactionType, AccountSource } from "@/lib/supabase/types";

export interface TransactionWithCategory extends Transaction {
  category_name: string;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatCurrency(amount: number): string {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

export const columns: ColumnDef<TransactionWithCategory>[] = [
  {
    accessorKey: "transaction_date",
    header: ({ column }) => (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Date
        <ArrowUpDown className="ml-1 size-3" />
      </Button>
    ),
    cell: ({ row }) => formatDate(row.getValue("transaction_date")),
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue("type") as TransactionType;
      return (
        <Badge
          variant={type === "income" ? "default" : "destructive"}
          className={
            type === "income"
              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
              : ""
          }
        >
          {type === "income" ? "Income" : "Expense"}
        </Badge>
      );
    },
    filterFn: (row, id, value: string) => {
      if (value === "all") return true;
      return row.getValue(id) === value;
    },
  },
  {
    accessorKey: "category_name",
    header: "Category",
    cell: ({ row }) => row.getValue("category_name") ?? "—",
  },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <div className="text-right">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Amount
          <ArrowUpDown className="ml-1 size-3" />
        </Button>
      </div>
    ),
    cell: ({ row }) => {
      const amount = Number(row.getValue("amount"));
      const type = row.original.type;
      return (
        <div
          className={`text-right font-medium ${
            type === "income" ? "text-emerald-600" : "text-red-600"
          }`}
        >
          {type === "income" ? "+" : "−"}
          {formatCurrency(amount)}
        </div>
      );
    },
  },
  {
    accessorKey: "source",
    header: "Source",
    cell: ({ row }) => {
      const source = row.getValue("source") as AccountSource;
      return <Badge variant="outline">{source}</Badge>;
    },
  },
  {
    accessorKey: "notes",
    header: "Notes",
    cell: ({ row }) => {
      const notes = row.getValue("notes") as string | null;
      if (!notes) return <span className="text-muted-foreground">—</span>;
      return (
        <span className="max-w-[150px] truncate" title={notes}>
          {notes.length > 30 ? `${notes.slice(0, 30)}...` : notes}
        </span>
      );
    },
  },
];
