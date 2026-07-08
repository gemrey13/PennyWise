"use client";

import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TransactionsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <AlertCircle className="size-10 text-destructive" />
      <h2 className="text-xl font-bold">Transactions Error</h2>
      <p className="text-muted-foreground text-sm">
        Failed to load your transactions. Please try again.
      </p>
      <Button onClick={reset}>Retry</Button>
    </div>
  );
}
