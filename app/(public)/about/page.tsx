import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target } from "lucide-react";

const techStack = [
  {
    name: "Next.js 16",
    description: "Server-first architecture with Turbopack, streaming, and App Router.",
  },
  {
    name: "TypeScript",
    description: "End-to-end type safety from database to UI components.",
  },
  {
    name: "Supabase",
    description: "PostgreSQL database with Row Level Security for strict data isolation.",
  },
  {
    name: "Clerk",
    description: "Secure OAuth authentication with Google and GitHub providers.",
  },
  {
    name: "Tailwind CSS",
    description: "Utility-first styling with custom glass-morphism design tokens.",
  },
  {
    name: "Shadcn UI",
    description: "Accessible, composable component primitives built on Base UI.",
  },
  {
    name: "Recharts",
    description: "Interactive data visualization for financial analytics.",
  },
  {
    name: "Zustand",
    description: "Lightweight global state for modals and gamification notifications.",
  },
  {
    name: "Zod",
    description: "Runtime schema validation on both client and server.",
  },
];

const featureGroups = [
  {
    category: "Finance",
    items: [
      "Track income and expenses with one-click quick actions",
      "Multiple account sources: Bank, E-Wallet, Cash",
      "Custom categories with strict per-user data isolation",
      "Real-time dashboard with metrics, bar charts, and pie charts",
      "Full transaction history with sorting, filtering, and pagination",
    ],
  },
  {
    category: "Gamification",
    items: [
      "Earn +10 XP for every transaction logged",
      "Unlock achievement badges for milestones and consistency",
      "Track daily streaks with automatic calculations",
      "Animated celebration pop-ups on achievement unlock",
      "Progressive reward system that scales with engagement",
    ],
  },
  {
    category: "Social",
    items: [
      "Global community leaderboard ranked by total XP",
      "Visual Top 3 podium with gold, silver, and bronze",
      "Public profile visibility for competitive motivation",
      "Streak tracking visible across the community",
      "Username customization for leaderboard identity",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col items-center px-4 py-16 md:py-24">
      <div className="w-full max-w-3xl space-y-16">
        {/* ===== HERO / INTRO ===== */}
        <section className="space-y-6 text-center">
          <h1 className="text-gradient text-4xl font-extrabold md:text-5xl">
            About PennyWise
          </h1>
          <div className="text-muted-foreground space-y-4 text-lg leading-relaxed">
            <p>
              PennyWise was built on a simple belief: managing your money
              shouldn&apos;t feel like a chore. Traditional budgeting tools are
              either too complex, too boring, or too disconnected from real
              motivation. We set out to change that.
            </p>
            <p>
              By combining the precision of modern financial tracking with the
              engagement of gamification, PennyWise transforms your daily money
              decisions into a rewarding experience. Every transaction logged
              earns you XP. Every streak maintained unlocks achievements. Every
              good habit built moves you up the leaderboard.
            </p>
            <p>
              This isn&apos;t about restriction — it&apos;s about awareness,
              consistency, and community-driven accountability.
            </p>
          </div>
        </section>

        {/* ===== MISSION CARD ===== */}
        <section>
          <Card className="glass">
            <CardContent className="flex flex-col items-center gap-4 p-8 text-center md:p-12">
              <Target className="text-primary size-8" />
              <blockquote className="text-xl font-semibold leading-relaxed md:text-2xl">
                &ldquo;Our mission is to make personal finance management
                accessible, engaging, and rewarding for everyone.&rdquo;
              </blockquote>
              <p className="text-muted-foreground text-sm">
                Built with intention. Designed for impact.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* ===== BUILT WITH ===== */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Built With</h2>
          <p className="text-muted-foreground">
            Every technology in the stack was chosen with purpose — performance,
            security, developer experience, and user delight.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="glass-subtle rounded-lg p-4 space-y-1"
              >
                <Badge variant="secondary" className="text-xs font-semibold">
                  {tech.name}
                </Badge>
                <p className="text-muted-foreground text-sm">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== KEY FEATURES ===== */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold">Key Features</h2>
          <div className="space-y-8">
            {featureGroups.map((group) => (
              <div key={group.category} className="space-y-3">
                <h3 className="text-lg font-semibold">{group.category}</h3>
                <ul className="text-muted-foreground space-y-2 text-sm">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="bg-primary mt-1.5 block size-1.5 shrink-0 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ===== DESIGN PHILOSOPHY ===== */}
        <section className="space-y-4">
          <h2 className="text-3xl font-bold">Design Philosophy</h2>
          <div className="text-muted-foreground space-y-4 leading-relaxed">
            <p>
              PennyWise embraces a premium dark fintech aesthetic inspired by
              modern payment platforms. The pure-black foundation provides
              maximum contrast for financial data, while glass-morphism surfaces
              create depth and hierarchy without visual noise.
            </p>
            <p>
              Ambient gradient orbs add warmth to the interface, and the
              purple-accented color palette conveys sophistication without
              compromising readability. Every design choice — from tracking-tight
              typography to subtle button glows — is intentional, serving both
              clarity and delight.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
