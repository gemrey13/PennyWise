import { auth } from "@clerk/nextjs/server";

export default async function TransactionsPage() {
  await auth.protect();

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <h1 className="text-3xl font-bold">Transactions</h1>
      <p className="text-muted-foreground">
        Manage your income and expenses.
      </p>
    </div>
  );
}
