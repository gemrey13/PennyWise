import Link from "next/link";
import {
  LayoutDashboard,
  Receipt,
  Tags,
  TrendingUp,
  Trophy,
  UserPlus,
  Wallet,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: LayoutDashboard,
    title: "Track Everything",
    description:
      "Monitor your income and expenses across Bank, E-Wallet, and Cash sources. Get a real-time snapshot of your financial health with interactive charts and smart breakdowns.",
  },
  {
    icon: Trophy,
    title: "Earn Achievements",
    description:
      "Stay motivated with a gamified XP system. Unlock badges for milestones like your first transaction, 7-day streaks, and reaching 100 logged entries.",
  },
  {
    icon: TrendingUp,
    title: "Climb the Leaderboard",
    description:
      "See how you stack up against other PennyWise users. Maintain streaks, accumulate XP, and compete for the top spot on the community leaderboard.",
  },
  {
    icon: Tags,
    title: "Custom Categories",
    description:
      "Organize your finances with personalized categories tailored to your lifestyle. System defaults get you started, and custom ones let you go further.",
  },
];

const steps = [
  {
    number: 1,
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Sign up instantly with Google or GitHub. No forms, no friction — just one click and you're in.",
  },
  {
    number: 2,
    icon: Receipt,
    title: "Log Your Transactions",
    description:
      "Record every income and expense with our quick-action buttons. Choose a source, pick a category, and you're done.",
  },
  {
    number: 3,
    icon: Trophy,
    title: "Earn & Compete",
    description:
      "Build daily streaks, unlock achievement badges, earn XP, and watch yourself climb the community leaderboard.",
  },
];

const stats = [
  { value: "10+", label: "Achievements to Unlock" },
  { value: "3", label: "Account Sources" },
  { value: "Real-time", label: "Dashboard Analytics" },
  { value: "Global", label: "Community Leaderboard" },
];

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      {/* ===== HERO SECTION ===== */}
      <section className="flex flex-col items-center justify-center gap-6 px-4 py-28 text-center md:py-36">
        <div className="bg-primary/10 text-primary flex size-16 items-center justify-center rounded-2xl">
          <Wallet className="size-8" />
        </div>
        <h1 className="text-gradient max-w-4xl text-4xl font-extrabold md:text-5xl lg:text-6xl">
          Take Control of Your Finances
        </h1>
        <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed md:text-xl">
          PennyWise is the gamified personal finance tracker that makes
          budgeting feel rewarding. Log transactions, earn XP for consistency,
          unlock achievement badges, and compete with friends on a live
          community leaderboard.
        </p>
        <div className="flex gap-3 pt-2">
          <Button
            size="lg"
            className="glow-primary"
            nativeButton={false}
            render={<Link href="/dashboard" />}
          >
            Get Started
          </Button>
          <Button size="lg" nativeButton={false} variant="outline" render={<Link href="/about" />}>
            Learn More
          </Button>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="border-t border-white/10 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
            Everything you need to manage money better
          </h2>
          <p className="text-muted-foreground mx-auto mb-12 max-w-xl text-center text-lg">
            From real-time analytics to gamified motivation — PennyWise gives
            you the complete toolkit.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="glass-subtle border-0"
              >
                <CardHeader>
                  <div className="bg-primary/10 text-primary mb-2 flex size-10 items-center justify-center rounded-lg">
                    <feature.icon className="size-5" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS SECTION ===== */}
      <section className="border-t border-white/10 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
            Get started in 3 simple steps
          </h2>
          <p className="text-muted-foreground mx-auto mb-14 max-w-lg text-center text-lg">
            From zero to financially aware in under a minute.
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center text-center">
                <div className="bg-primary text-primary-foreground mb-4 flex size-12 items-center justify-center rounded-full text-lg font-bold">
                  {step.number}
                </div>
                <div className="text-primary mb-3 flex size-10 items-center justify-center">
                  <step.icon className="size-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="border-t border-white/10 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <span className="text-3xl font-extrabold md:text-4xl">
                  {stat.value}
                </span>
                <span className="text-muted-foreground mt-1 text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="px-4 py-20 md:py-28">
        <div className="glass mx-auto max-w-4xl rounded-2xl p-10 text-center md:p-16">
          <Zap className="text-primary mx-auto mb-4 size-8" />
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Ready to take control of your finances?
          </h2>
          <p className="text-muted-foreground mx-auto mb-8 max-w-lg text-lg">
            Join PennyWise today — it&apos;s free, fast, and built to help you
            build lasting financial habits.
          </p>
          <Button
            size="lg"
            className="glow-primary"
            nativeButton={false}
            render={<Link href="/dashboard" />}
          >
            Get Started for Free
          </Button>
        </div>
      </section>
    </div>
  );
}
