import { createFileRoute } from "@tanstack/react-router";
import { ChatMockup } from "@/components/site/ChatMockup";
import { CTABanner } from "@/components/site/CTABanner";
import { FileText, Brain, Bell, Sparkles, Mic, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_site/features")({
  head: () => ({
    meta: [
      { title: "Features — ClientMate" },
      { name: "description", content: "AI invoice generation, smart client memory, reminders, business writing, and voice support — all in one chat." },
      { property: "og:title", content: "Features — ClientMate" },
      { property: "og:description", content: "AI invoice generation, smart client memory, reminders, business writing, and voice support." },
      { property: "og:url", content: "/features" },
    ],
    links: [{ rel: "canonical", href: "/features" }],
  }),
  component: FeaturesPage,
});

type Feature = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  bullets: string[];
  mockup: React.ReactNode;
};

const features: Feature[] = [
  {
    icon: FileText,
    title: "AI Invoice Generator",
    bullets: [
      "Create invoices by text or voice command",
      "Auto-generated PDF, branded and ready to send",
      "Tax, due dates, and itemized lines handled automatically",
    ],
    mockup: (
      <ChatMockup
        messages={[
          { from: "user", name: "Jordan", text: "Create $300 invoice for Alex for SEO audit" },
          { from: "bot", text: "✅ Invoice generated successfully — PDF attached. Due Nov 28." },
        ]}
      />
    ),
  },
  {
    icon: Brain,
    title: "Smart Client Memory",
    bullets: [
      "Every invoice, payment, and note logged per client",
      "Ask anything — your history is one message away",
      "Never lose context between projects again",
    ],
    mockup: (
      <ChatMockup
        messages={[
          { from: "user", name: "Jordan", text: "Show Alex payment history" },
          { from: "bot", text: "Alex — 4 invoices, $1,250 total. Last payment: $300 on Oct 12. 1 outstanding ($450, due Nov 28)." },
        ]}
      />
    ),
  },
  {
    icon: Bell,
    title: "Reminder Scheduling",
    bullets: [
      "Payment, follow-up, and deadline reminders",
      "Schedule with natural language: \"remind me in 7 days\"",
      "Visual reminder cards so nothing slips",
    ],
    mockup: (
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="text-xs uppercase tracking-wide text-muted-foreground">Upcoming reminder</div>
        <div className="mt-2 text-lg font-semibold">Follow up with Alex on invoice #1042</div>
        <div className="mt-1 text-sm text-muted-foreground">In 3 days · Nov 25, 9:00 AM</div>
        <div className="mt-4 flex gap-2">
          <span className="rounded-full bg-primary/15 px-3 py-1 text-xs text-primary">Payment</span>
          <span className="rounded-full bg-accent/15 px-3 py-1 text-xs text-accent">High priority</span>
        </div>
      </div>
    ),
  },
  {
    icon: Sparkles,
    title: "AI Business Assistant",
    bullets: [
      "Drafts polite payment reminders and follow-up emails",
      "Writes business posts, proposals, and replies",
      "Frees you up to focus on actual client work",
    ],
    mockup: (
      <ChatMockup
        messages={[
          { from: "user", name: "Jordan", text: "Write a polite payment reminder for Alex" },
          { from: "bot", text: "Hi Alex, hope you're well! Just a gentle reminder that invoice #1042 ($450) is due Nov 28. Let me know if you need anything. — Jordan" },
        ]}
      />
    ),
  },
  {
    icon: Mic,
    title: "Voice Support",
    bullets: [
      "Send voice notes from anywhere",
      "AI transcribes and turns speech into actions",
      "Perfect for on-the-go freelancers",
    ],
    mockup: (
      <ChatMockup
        messages={[
          { from: "user", name: "Jordan", text: "🎙️ Voice note (0:08)" },
          { from: "bot", text: "Heard: \"Invoice Maya $500 for the brand refresh.\" ✅ Done — invoice sent." },
        ]}
      />
    ),
  },
];

function FeaturesPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Everything You Need to Manage Freelance Clients with <span className="text-gradient-violet">AI</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            ClientMate helps freelancers generate invoices, organize client history, manage reminders, and stay productive through a powerful AI assistant.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <div className="space-y-24">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={cn(
                "grid items-center gap-10 lg:grid-cols-2",
                i % 2 === 1 && "lg:[&>*:first-child]:order-2",
              )}
            >
              <div>
                <div className="inline-grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-3xl font-bold tracking-tight">{f.title}</h2>
                <ul className="mt-6 space-y-3">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-muted-foreground">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>{f.mockup}</div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Without vs With ClientMate</h2>
          <p className="mt-4 text-muted-foreground">The same freelance day, on hard mode and easy mode.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-7">
            <div className="flex items-center gap-2 text-destructive">
              <X className="h-5 w-5" /> <h3 className="font-semibold">Without ClientMate</h3>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li>Hunting through spreadsheets to remember what each client owes</li>
              <li>Building invoices manually in slow, clunky dashboards</li>
              <li>Forgetting to follow up on overdue payments</li>
              <li>Rewriting the same payment reminder email over and over</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-primary/40 bg-card p-7 shadow-[0_0_60px_-20px] shadow-primary/40">
            <div className="flex items-center gap-2 text-primary">
              <Check className="h-5 w-5" /> <h3 className="font-semibold">With ClientMate</h3>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-foreground/90">
              <li>One chat command pulls a full client history instantly</li>
              <li>"Create $300 invoice for Alex" → PDF ready in seconds</li>
              <li>Reminders sent automatically, on time, every time</li>
              <li>AI writes follow-ups in your voice — you just approve and send</li>
            </ul>
          </div>
        </div>
      </section>

      <CTABanner title="Start Managing Clients Smarter" buttonLabel="Get Started" />
    </>
  );
}
