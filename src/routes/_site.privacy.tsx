import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — ClientMate" },
      { name: "description", content: "How ClientMate collects, uses, and protects your data." },
      { property: "og:title", content: "Privacy Policy — ClientMate" },
      { property: "og:description", content: "How ClientMate collects, uses, and protects your data." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

const sections = [
  {
    h: "1. Information We Collect",
    p: "We collect account information (email, Discord username), billing details processed by our payment provider, and the messages and content you send to ClientMate so we can deliver the service.",
  },
  {
    h: "2. How We Use Data",
    p: "Your data powers the features you use — generating invoices, recalling client history, and scheduling reminders. We also use aggregated, non-identifying usage data to improve ClientMate.",
  },
  {
    h: "3. Data Security",
    p: "We encrypt data in transit and at rest, and follow industry best practices for access control. No system is perfect, but we work hard to keep your information safe.",
  },
  {
    h: "4. Third-Party Services",
    p: "ClientMate works with Discord (chat interface), Google (auth and storage where applicable), and payment processors like Stripe and PayPal. Each handles your data per their own privacy policies.",
  },
  {
    h: "5. User Rights",
    p: "You can request to access, export, or delete your data at any time. Cancel your subscription from your account, or contact us directly for assistance.",
  },
  {
    h: "6. Contact",
    p: "Privacy questions or data requests? Email support@clientmate.shop.",
  },
];

function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-6 py-20 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="mt-4 text-muted-foreground">Your data, handled with care. Last updated November 2025.</p>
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
