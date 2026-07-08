import { Badge } from "@/components/ui/badge";

const techStack = [
  "Next.js 16",
  "TypeScript",
  "Tailwind CSS",
  "Shadcn UI",
  "Supabase",
  "Clerk Auth",
  "Recharts",
  "Zustand",
  "Zod",
];

const features = [
  "Track income and expenses across multiple account sources",
  "Interactive dashboard with charts and analytics",
  "Gamified XP and achievement system to motivate saving",
  "Global community leaderboard with streak tracking",
  "Custom categories with strict data isolation (RLS)",
  "Server-side rendering with streaming and loading states",
  "Full CRUD with Zod-validated Server Actions",
  "Responsive design with collapsible sidebar navigation",
];

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col items-center px-4 py-16 md:py-24">
      <div className="max-w-2xl space-y-12">
        {/* Intro */}
        <section className="space-y-4 text-center">
          <h1 className="text-4xl font-bold">About PennyWise</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            PennyWise is a modern, gamified personal finance tracker designed to
            help you build better money habits. Log income and expenses, earn XP
            for consistency, unlock achievement badges, and compete with others
            on the community leaderboard.
          </p>
        </section>

        {/* Tech Stack */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Built With</h2>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Key Features</h2>
          <ul className="text-muted-foreground space-y-2 text-sm">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="mt-1.5 block size-1.5 shrink-0 rounded-full bg-primary" />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
