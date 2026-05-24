import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_site/welcome")({
  head: () => ({
    meta: [
      { title: "Welcome to ClientMate" },
      { name: "description", content: "Your AI assistant is ready to help you manage invoices, reminders, and freelance clients smarter." },
      { property: "og:title", content: "Welcome to ClientMate" },
      { property: "og:description", content: "Your AI assistant is ready to help you manage freelance clients smarter." },
      { property: "og:url", content: "/welcome" },
    ],
    links: [{ rel: "canonical", href: "/welcome" }],
  }),
  component: WelcomePage,
});

const benefits = [
  "Generate invoices instantly",
  "Track client payments",
  "Schedule smart reminders",
  "Get AI business assistance",
];

const steps = [
  { n: 1, t: "Choose your subscription" },
  { n: 2, t: "Connect Discord" },
  { n: 3, t: "Activate your AI assistant" },
];

function WelcomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-6 py-20 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Welcome to ClientMate 👋</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Your AI assistant is ready to help you manage invoices, reminders, and freelance clients smarter.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((b) => (
            <div key={b} className="card-hover flex items-center gap-3 rounded-2xl border border-border bg-card p-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 text-primary">
                <Check className="h-5 w-5" />
              </span>
              <span className="font-medium">{b}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 className="text-2xl font-bold tracking-tight">Next steps</h2>
        <ol className="mt-6 space-y-3">
          {steps.map((s) => (
            <li key={s.n} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
                {s.n}
              </span>
              <span className="font-medium">{s.t}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <Button asChild size="lg" className="rounded-full px-7">
          <Link to="/pricing">
            Continue to Pricing <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </section>
    </>
  );
}
