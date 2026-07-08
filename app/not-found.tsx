import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-8">
      <div className="text-center">
        <p className="text-muted-foreground text-8xl font-bold">404</p>
        <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
        <p className="text-muted-foreground mt-2 max-w-md text-sm">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Button render={<Link href="/" />}>Go Home</Button>
    </div>
  );
}
