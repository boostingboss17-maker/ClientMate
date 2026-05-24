import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Check, X, CreditCard, Lock, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Field } from "@/components/site/AuthFormBits";
import { ProgressBar } from "@/components/site/ProgressBar";
import { cn } from "@/lib/utils";
import {
  useAuth,
  getDaysUsed,
  getDaysRemaining,
  getPlanProgress,
  getRenewalDate,
  formatDate,
} from "@/lib/auth";

export const Route = createFileRoute("/_site/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — ClientMate" },
      { name: "description", content: "Start free, upgrade when you're ready. Pro is just $5/month — everything you need to run your freelance business." },
      { property: "og:title", content: "Pricing — ClientMate" },
      { property: "og:description", content: "Free trial, then $5/month for unlimited everything." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: PricingPage,
});

const cardSchema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  cardNumber: z.string().refine((v) => v.replace(/\s/g, "").length >= 13, "Invalid card number"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "MM/YY"),
  cvv: z.string().regex(/^\d{3,4}$/, "3–4 digits"),
});

const starterFeatures = [
  { ok: true, t: "AI Business Assistant on Discord" },
  { ok: true, t: "Invoice generation (up to 5/month)" },
  { ok: true, t: "Basic email drafting" },
  { ok: true, t: "Basic payment reminders" },
  { ok: false, t: "Smart client memory" },
  { ok: false, t: "Voice support" },
  { ok: false, t: "Priority support" },
];

const proFeatures = [
  "Everything in Starter",
  "Unlimited invoices",
  "Smart client memory & history",
  "Advanced reminders & follow-ups",
  "Voice note support",
  "AI business communication",
  "Priority support",
];

const proFeatureCards = [
  "Unlimited Invoices",
  "Smart Client Memory",
  "Voice Support",
  "AI Business Communication",
  "Priority Support",
];

const trialFeatureCards: { t: string; locked?: boolean }[] = [
  { t: "AI Business Assistant" },
  { t: "Invoice generation (up to 5/month)" },
  { t: "Basic email drafting" },
  { t: "Basic reminders" },
  { t: "Smart client memory (Pro only)", locked: true },
  { t: "Voice support (Pro only)", locked: true },
];

const faqs = [
  { q: "Can I upgrade from Free to Pro anytime?", a: "Yes — upgrade in one click from your account. Your trial doesn't have to end before you go Pro." },
  { q: "Is there a contract?", a: "No, cancel anytime. You'll keep access through the end of your billing period." },
];

function PricingPage() {
  const auth = useAuth();

  if (auth.isLoggedIn && auth.planType) {
    return <Dashboard />;
  }
  return <PricingMarketing />;
}

/* =================== DASHBOARD =================== */

function Dashboard() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [showUpgrade, setShowUpgrade] = useState(false);

  const isPro = auth.planType === "pro";
  const total = isPro ? 30 : 7;
  const used = getDaysUsed(auth.planStartDate);
  const remaining = getDaysRemaining(auth.planStartDate, total);

  return (
    <>
      <section className="mx-auto max-w-3xl px-6 pt-16 pb-8">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Your Subscription</h1>
        <p className="mt-3 text-muted-foreground">
          {isPro ? "You're on ClientMate Pro." : "You're on the ClientMate free trial."}
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-10">
        <div
          className={cn(
            "rounded-3xl border bg-card p-6 md:p-8",
            isPro
              ? "border-primary/50 shadow-[0_0_80px_-20px] shadow-primary/50"
              : "border-cyan-400/40 shadow-[0_0_80px_-20px] shadow-cyan-400/40"
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-lg font-semibold">
                <span>{isPro ? "✅" : "🆓"}</span>
                <span>{isPro ? "ClientMate Pro" : "ClientMate Starter"}</span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                Status: {isPro ? "Active" : "Free Trial Active"}
              </div>
            </div>
            <div className="text-right text-sm">
              <div className="text-muted-foreground">Amount</div>
              <div className="font-semibold">{isPro ? "$5/month" : "Free"}</div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 text-sm">
            <div>
              <div className="text-muted-foreground">{isPro ? "Plan Started" : "Trial Started"}</div>
              <div className="font-medium">{formatDate(auth.planStartDate)}</div>
            </div>
            <div>
              <div className="text-muted-foreground">{isPro ? "Next Renewal" : "Trial Ends"}</div>
              <div className="font-medium">{getRenewalDate(auth.planStartDate)}</div>
            </div>
            <div className="sm:col-span-2">
              <div className="text-muted-foreground">Days Remaining</div>
              <div className="font-medium">{remaining} {remaining === 1 ? "day" : "days"}</div>
            </div>
          </div>

          <div className="mt-6">
            <ProgressBar current={Math.min(used, total)} total={total} color={isPro ? "violet" : "cyan"} />
          </div>

          <div className="mt-6">
            {isPro ? (
              <Button
                variant="ghost"
                onClick={() => {
                  auth.cancelPlan();
                  toast.success("Subscription cancelled");
                }}
                className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                Cancel Subscription
              </Button>
            ) : (
              <Button
                onClick={() => setShowUpgrade(true)}
                size="lg"
                className="rounded-full bg-gradient-to-r from-primary to-[oklch(0.55_0.22_270)]"
              >
                Upgrade to Pro — $5/month
              </Button>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 className="text-xl font-bold tracking-tight">{isPro ? "Features Active" : "Trial Features"}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {isPro
            ? proFeatureCards.map((t) => (
                <div key={t} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
                  <Check className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-medium">{t}</span>
                </div>
              ))
            : trialFeatureCards.map((f) => (
                <div
                  key={f.t}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border bg-card p-4",
                    f.locked ? "border-border opacity-70" : "border-border"
                  )}
                >
                  {f.locked ? (
                    <Lock className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <Check className="h-5 w-5 text-green-500" />
                  )}
                  <span className="text-sm font-medium">{f.t}</span>
                </div>
              ))}
        </div>

        {!isPro && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-primary/40 bg-primary/5 p-5 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-primary" />
              <p className="text-sm font-medium">Unlock everything with Pro for just $5/month</p>
            </div>
            <Button
              onClick={() => setShowUpgrade(true)}
              className="rounded-full bg-gradient-to-r from-primary to-[oklch(0.55_0.22_270)]"
            >
              Upgrade Now
            </Button>
          </div>
        )}
      </section>

      {showUpgrade && (
        <section id="upgrade" className="mx-auto max-w-md px-6 pb-20 animate-fade-up">
          <PaymentForm
            onSuccess={() => {
              auth.activatePro();
              toast.success("Subscription activated!");
              navigate({ to: "/payment-success" });
            }}
          />
        </section>
      )}
    </>
  );
}

/* =================== MARKETING =================== */

function PricingMarketing() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [showTrialModal, setShowTrialModal] = useState(false);

  const handleStartTrial = () => {
    if (!auth.isLoggedIn) {
      navigate({ to: "/signup" });
      return;
    }
    auth.startFreeTrial();
    setShowTrialModal(true);
  };

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-6 py-20 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Simple, <span className="accent-italic">transparent</span> pricing
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">Start free. Upgrade when you're ready.</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-10">
        <div className="grid gap-6 md:grid-cols-2 items-stretch">
          <div className="flex flex-col rounded-3xl border border-border bg-card p-8">
            <div className="inline-flex w-fit items-center rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent">
              Start Free
            </div>
            <h2 className="mt-4 text-xl font-semibold">Starter</h2>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-5xl font-bold">$0</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              7-day free trial — no credit card required.
            </p>
            <ul className="mt-6 space-y-3 flex-1">
              {starterFeatures.map((f) => (
                <li key={f.t} className={cn("flex gap-3 text-sm", !f.ok && "text-muted-foreground")}>
                  {f.ok ? (
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                  ) : (
                    <X className="h-5 w-5 shrink-0 text-muted-foreground/60" />
                  )}
                  <span>{f.t}</span>
                </li>
              ))}
            </ul>
            <Button
              onClick={handleStartTrial}
              size="lg"
              variant="outline"
              className="mt-8 w-full rounded-full border-primary/60 bg-transparent hover:bg-primary/10"
            >
              Start Free Trial
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">Automatically ends after 7 days</p>
          </div>

          <div className="relative flex flex-col rounded-3xl border border-primary/50 bg-card p-8 shadow-[0_0_80px_-20px] shadow-primary/50">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              Most Popular
            </div>
            <div className="inline-flex w-fit items-center rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
              Best Value
            </div>
            <h2 className="mt-4 text-xl font-semibold">Pro</h2>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-5xl font-bold">$5</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Everything you need to run your freelance business.
            </p>
            <ul className="mt-6 space-y-3 flex-1">
              {proFeatures.map((f) => (
                <li key={f} className="flex gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            {!showForm ? (
              <Button
                size="lg"
                onClick={() => setShowForm(true)}
                className="mt-8 w-full rounded-full bg-gradient-to-r from-primary to-[oklch(0.55_0.22_270)] hover:opacity-95"
              >
                Get Started
              </Button>
            ) : (
              <p className="mt-8 text-center text-xs text-muted-foreground">↓ Complete checkout below</p>
            )}
          </div>
        </div>
      </section>

      {showForm && (
        <section className="mx-auto max-w-md px-6 pb-16 animate-fade-up">
          <PaymentForm
            onSuccess={() => {
              auth.activatePro();
              toast.success("Subscription activated!");
              navigate({ to: "/payment-success" });
            }}
          />
        </section>
      )}

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <h2 className="text-2xl font-bold tracking-tight text-center">Frequently asked</h2>
        <Accordion type="single" collapsible className="mt-6">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <Dialog open={showTrialModal} onOpenChange={setShowTrialModal}>
        <DialogContent className="rounded-2xl border border-primary/40 bg-[#1a1a1a] mx-4 sm:max-w-md">
          <div className="text-center">
            <div className="mx-auto grid h-16 w-16 animate-check-pop place-items-center rounded-full bg-green-500/15 ring-4 ring-green-500/30">
              <Check className="h-8 w-8 text-green-500" strokeWidth={3} />
            </div>
            <DialogTitle className="mt-4 text-2xl font-bold">🎉 Trial Activated!</DialogTitle>
            <DialogDescription className="mt-2 text-muted-foreground">
              Your 7-day free trial has started. Explore ClientMate Starter now.
            </DialogDescription>
            <p className="mt-4 text-sm font-medium">Trial ends in: 7 days</p>
            <Button
              onClick={() => {
                setShowTrialModal(false);
                navigate({ to: "/pricing" });
              }}
              size="lg"
              className="mt-6 w-full rounded-full bg-gradient-to-r from-primary to-[oklch(0.55_0.22_270)]"
            >
              Go to Dashboard
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* =================== PAYMENT FORM =================== */

function PaymentForm({ onSuccess }: { onSuccess: () => void }) {
  const [method, setMethod] = useState<"card" | "paypal">("card");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", cardNumber: "", expiry: "", cvv: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let v = e.target.value;
    if (k === "cardNumber") {
      v = v.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
    } else if (k === "expiry") {
      v = v.replace(/\D/g, "").slice(0, 4);
      if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
    } else if (k === "cvv") {
      v = v.replace(/\D/g, "").slice(0, 4);
    }
    setForm((p) => ({ ...p, [k]: v }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (method === "card") {
      const r = cardSchema.safeParse(form);
      if (!r.success) {
        const errs: Record<string, string> = {};
        r.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
        setErrors(errs);
        return;
      }
      setErrors({});
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1100));
    onSuccess();
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
      <h3 className="text-lg font-semibold">Complete your Pro subscription</h3>
      <p className="mt-1 text-sm text-muted-foreground">$5/month · cancel anytime</p>
      <div className="mt-5 grid grid-cols-2 gap-2 rounded-full border border-border bg-background p-1">
        <button
          type="button"
          onClick={() => setMethod("card")}
          className={`rounded-full px-3 py-2 text-sm font-medium transition ${
            method === "card" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
          }`}
        >
          💳 Card
        </button>
        <button
          type="button"
          onClick={() => setMethod("paypal")}
          className={`rounded-full px-3 py-2 text-sm font-medium transition ${
            method === "paypal" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
          }`}
        >
          🅿 PayPal
        </button>
      </div>

      <form className="mt-6 space-y-4" onSubmit={submit}>
        {method === "card" ? (
          <>
            <Field label="Full Name" error={errors.name}>
              <Input value={form.name} onChange={update("name")} placeholder="Jordan Smith" />
            </Field>
            <Field label="Email Address" error={errors.email}>
              <Input type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" />
            </Field>
            <Field label="Card Number" error={errors.cardNumber}>
              <div className="relative">
                <Input
                  value={form.cardNumber}
                  onChange={update("cardNumber")}
                  placeholder="4242 4242 4242 4242"
                  inputMode="numeric"
                  className="pl-9"
                />
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Expiry (MM/YY)" error={errors.expiry}>
                <Input value={form.expiry} onChange={update("expiry")} placeholder="12/27" inputMode="numeric" />
              </Field>
              <Field label="CVV" error={errors.cvv}>
                <Input value={form.cvv} onChange={update("cvv")} placeholder="123" inputMode="numeric" />
              </Field>
            </div>
            <Button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-primary to-[oklch(0.55_0.22_270)]"
              size="lg"
              disabled={submitting}
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Subscribe Now — $5/month"}
            </Button>
          </>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              You'll be redirected to PayPal to complete your $5/month subscription securely.
            </p>
            <Button
              type="submit"
              className="w-full rounded-full bg-[#ffc439] text-black hover:bg-[#ffc439]/90"
              size="lg"
              disabled={submitting}
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Pay with PayPal"}
            </Button>
          </div>
        )}
        <div className="flex items-center justify-center gap-2 pt-2 text-xs text-muted-foreground">
          <Lock className="h-3 w-3" />
          Secured by Stripe. Cancel anytime.
        </div>
      </form>
    </div>
  );
}
