import Link from "next/link";
import {
  LayoutDashboard,
  Settings,
  TrendingUp,
  Trophy,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: LayoutDashboard,
    title: "Track Everything",
    description:
      "Log income and expenses across Bank, E-Wallet, and Cash. See your financial health at a glance with real-time dashboard analytics.",
  },
  {
    icon: Trophy,
    title: "Earn Achievements",
    description:
      "Unlock badges and earn XP for building good financial habits. Stay motivated with streaks and milestones.",
  },
  {
    icon: TrendingUp,
    title: "Climb the Leaderboard",
    description:
      "Compete with other PennyWise users. See who saves the most and maintains the longest streaks.",
  },
  {
    icon: Settings,
    title: "Custom Categories",
    description:
      "Create personalized categories that match your lifestyle. Organize finances your way.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
        <div className="bg-primary/10 text-primary flex size-16 items-center justify-center rounded-2xl">
          <Wallet className="size-8" />
        </div>
        <h1 className="text-gradient max-w-3xl text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Take Control of Your Finances
        </h1>
        <p className="text-muted-foreground max-w-xl text-lg md:text-xl">
          PennyWise is a gamified personal finance tracker that makes budgeting
          fun. Earn XP, unlock achievements, and compete with friends.
        </p>
        <div className="flex gap-3">
          <Button size="lg" className="glow-primary" render={<Link href="/dashboard" />}>
            Get Started
          </Button>
          <Button size="lg" variant="outline" render={<Link href="/about" />}>
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t bg-muted/30 px-4 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-bold md:text-3xl">
            Everything you need to manage money better
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 bg-background">
                <CardHeader>
                  <div className="bg-primary/10 text-primary mb-2 flex size-10 items-center justify-center rounded-lg">
                    <feature.icon className="size-5" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
