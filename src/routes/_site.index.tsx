import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ChatMockup } from "@/components/site/ChatMockup";
import { CTABanner } from "@/components/site/CTABanner";
import { ArrowRight, Star, FileText, Brain, Bell, Sparkles } from "lucide-react";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "ClientMate — AI Business Assistant for Freelancers" },
      { name: "description", content: "Manage invoices, client history, reminders, and business communication through a simple Discord chat." },
      { property: "og:title", content: "ClientMate — AI Business Assistant for Freelancers" },
      { property: "og:description", content: "Manage invoices, client history, reminders, and business communication through a simple Discord chat." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              Now in beta · Works through Discord
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
              Your <span className="text-gradient-violet">AI Business Assistant</span> for Freelancers
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Manage invoices, client history, reminders, and business communication — all through a simple chat. No dashboards. No spreadsheets. Just talk.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link to="/pricing">
                  Join Beta <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7 border-border bg-transparent">
                <Link to="/how-it-works">See How It Works</Link>
              </Button>
            </div>
          </div>
          <div className="lg:pl-6">
            <ChatMockup
              messages={[
                { from: "user", name: "Jordan", text: "Create $300 invoice for Alex for SEO services" },
                { from: "bot", text: "✅ Invoice generated for Alex — $300 | SEO Services | Due in 7 days" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-6 py-6 text-sm text-muted-foreground">
          <span>Trusted by freelancers worldwide</span>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-primary text-primary" />
            ))}
          </div>
          <span>500+ beta users</span>
        </div>
      </section>

      {/* FEATURES OVERVIEW */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Everything in one chat window</h2>
          <p className="mt-4 text-muted-foreground">Three core capabilities that replace your scattered freelance tools.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: FileText, title: "AI Invoice Generator", desc: "Generate PDF invoices by chat or voice. Send in seconds, never miss a detail." },
            { icon: Brain, title: "Smart Client Memory", desc: "Remembers every client — invoices, payments, notes, and history at a glance." },
            { icon: Bell, title: "Reminder Scheduling", desc: "Set follow-ups, payment reminders, and deadlines that actually get sent on time." },
          ].map((f) => (
            <div key={f.title} className="card-hover rounded-2xl border border-border bg-card p-7">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS TEASER */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Up and running in 3 steps</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { n: "1", t: "Sign Up", d: "Create your ClientMate account in under a minute." },
              { n: "2", t: "Connect Discord", d: "Join the private server and pair your account." },
              { n: "3", t: "Start Talking", d: "Send your first command and watch invoices fly." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-border bg-card p-7">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
                  {s.n}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/how-it-works" className="inline-flex items-center gap-1 text-primary hover:underline">
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner title="Stop managing tools. Start talking to your business assistant." />
    </>
  );
}
