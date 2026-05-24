import { createFileRoute } from "@tanstack/react-router";
import { CTABanner } from "@/components/site/CTABanner";
import { Zap, Smartphone, MessageCircle, Clock } from "lucide-react";

export const Route = createFileRoute("/_site/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — ClientMate" },
      { name: "description", content: "Set up your AI assistant in minutes and start managing clients directly through Discord." },
      { property: "og:title", content: "How It Works — ClientMate" },
      { property: "og:description", content: "Set up your AI assistant in minutes and start managing clients directly through Discord." },
      { property: "og:url", content: "/how-it-works" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
  component: HowPage,
});

const steps = [
  { t: "Create Account", d: "Sign up with your email and Discord username. Secure onboarding in under a minute." },
  { t: "Subscribe", d: "Pick the monthly plan. Secure checkout with instant activation — start using ClientMate right away." },
  { t: "Join Discord Server", d: "Hop into the private ClientMate community where your AI assistant lives." },
  { t: "Verify Pairing Code", d: "The bot gives you a unique code. Paste it into the website to link your account." },
  {
    t: "Start Using ClientMate",
    d: "Type or say commands like:",
    examples: [
      "Create $200 invoice for Alex",
      "Remind me in 7 days",
      "Write a polite payment reminder",
    ],
  },
];

const why = [
  { icon: Zap, t: "Faster than dashboards", d: "Skip menus. Type what you need." },
  { icon: Smartphone, t: "Works on mobile", d: "Manage clients from anywhere Discord runs." },
  { icon: MessageCircle, t: "Easy communication", d: "Chat is how you already work — no new tool to learn." },
  { icon: Clock, t: "Real-time assistant", d: "Instant replies, instant invoices, instant reminders." },
];

function HowPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">How ClientMate Works</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Set up your AI assistant in minutes and start managing clients directly through Discord.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-10">
        <ol className="relative space-y-10 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-primary/60 before:to-transparent">
          {steps.map((s, i) => (
            <li key={s.t} className="relative pl-16">
              <div className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-primary/40 bg-card text-primary font-bold">
                {i + 1}
              </div>
              <h3 className="text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
              {s.examples && (
                <ul className="mt-4 space-y-2">
                  {s.examples.map((ex) => (
                    <li
                      key={ex}
                      className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-mono text-foreground/90"
                    >
                      "{ex}"
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why Discord?</h2>
          <p className="mt-4 text-muted-foreground">Because the best tool is the one you're already using.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <div key={w.t} className="card-hover rounded-2xl border border-border bg-card p-7">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <w.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-semibold">{w.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner title="Ready to Try ClientMate?" buttonLabel="Start Now" />
    </>
  );
}
