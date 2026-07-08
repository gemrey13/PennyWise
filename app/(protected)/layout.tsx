import { auth } from "@clerk/nextjs/server";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { AppSidebar } from "@/components/app-sidebar";
import { QuickActions } from "@/components/quick-actions";
import { AddIncomeModal } from "@/components/add-income-modal";
import { AddExpenseModal } from "@/components/add-expense-modal";
import { GamificationNotification } from "@/components/gamification-notification";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await auth.protect();

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-white/10 bg-white/[0.03] backdrop-blur-xl px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <span className="text-sm font-medium">PennyWise</span>
        </header>
        <main className="flex flex-1 flex-col">{children}</main>
        <QuickActions />
        <AddIncomeModal />
        <AddExpenseModal />
        <GamificationNotification />
      </SidebarInset>
    </SidebarProvider>
  );
}
