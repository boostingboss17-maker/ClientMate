import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { MessageSquare, CreditCard, LifeBuoy, User, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_site/welcome-back")({
  head: () => ({
    meta: [
      { title: "Welcome Back — ClientMate" },
      { name: "description", content: "Your AI business assistant is ready. Jump back in and keep things running." },
      { property: "og:title", content: "Welcome Back — ClientMate" },
      { property: "og:description", content: "Your AI business assistant is ready." },
      { property: "og:url", content: "/welcome-back" },
    ],
    links: [{ rel: "canonical", href: "/welcome-back" }],
  }),
  component: WelcomeBackPage,
});

const actions = [
  { icon: MessageSquare, t: "Open Discord Assistant", d: "Chat with ClientMate now." },
  { icon: CreditCard, t: "View Subscription", d: "Manage your plan and billing." },
  { icon: LifeBuoy, t: "Get Support", d: "Reach the team if you need help." },
  { icon: User, t: "Manage Account", d: "Update your profile and settings." },
];

function WelcomeBackPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-6 py-20 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Welcome Back 👋</h1>
          <p className="mt-6 text-lg text-muted-foreground">Your AI business assistant is ready.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {actions.map((a) => (
            <button
              key={a.t}
              className="card-hover flex items-start gap-4 rounded-2xl border border-border bg-card p-6 text-left"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <a.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold">{a.t}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{a.d}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 pb-12 text-center">
        <p className="text-muted-foreground">
          Stay organized, follow up faster, and manage your freelance business smarter with ClientMate AI.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <Button asChild size="lg" className="rounded-full px-7">
          <Link to="/pricing">
            Open ClientMate <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </section>
    </>
  );
}
