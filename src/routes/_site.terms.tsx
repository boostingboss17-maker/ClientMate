import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_site/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — ClientMate" },
      { name: "description", content: "ClientMate Terms of Service — service overview, user responsibilities, payments, AI limitations." },
      { property: "og:title", content: "Terms of Service — ClientMate" },
      { property: "og:description", content: "Read the ClientMate Terms of Service." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

const sections = [
  {
    h: "1. Service Overview",
    p: "ClientMate is an AI-powered assistant for freelancers, delivered primarily through Discord. The service helps generate invoices, manage client history, schedule reminders, and assist with business communication. Features may evolve over time.",
  },
  {
    h: "2. User Responsibilities",
    p: "You're responsible for the accuracy of information you provide and for how you use ClientMate with your clients. You agree not to use the service for unlawful purposes, to spam others, or to attempt to interfere with the platform's operation.",
  },
  {
    h: "3. Payments & Subscriptions",
    p: "ClientMate is a paid monthly subscription. Charges renew automatically until cancelled. You can cancel anytime from your account — your access continues until the end of the current billing period.",
  },
  {
    h: "4. AI Limitations",
    p: "ClientMate uses AI models that can occasionally produce inaccurate or incomplete responses. Always review invoices, reminders, and AI-generated messages before sending them to clients. ClientMate is a tool to assist you, not a replacement for your professional judgement.",
  },
  {
    h: "5. Account Termination",
    p: "We may suspend or terminate accounts that violate these terms or abuse the service. You may close your account at any time. Upon termination, your access to ClientMate ends and your data is handled per our Privacy Policy.",
  },
  {
    h: "6. Contact",
    p: "Questions about these terms? Reach us at support@clientmate.shop.",
  },
];

function TermsPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-6 py-20 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Terms of Service</h1>
          <p className="mt-4 text-muted-foreground">The rules that govern your use of ClientMate. Last updated November 2025.</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="space-y-10">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-xl font-semibold">{s.h}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
