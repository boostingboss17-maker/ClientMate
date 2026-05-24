import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageSquare, Clock } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/_site/support")({
  head: () => ({
    meta: [
      { title: "Support — ClientMate" },
      { name: "description", content: "Need help with ClientMate? Reach our team by email, Discord, or contact form." },
      { property: "og:title", content: "Support — ClientMate" },
      { property: "og:description", content: "Contact the ClientMate support team anytime." },
      { property: "og:url", content: "/support" },
    ],
    links: [{ rel: "canonical", href: "/support" }],
  }),
  component: SupportPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().min(1, "Subject required").max(150),
  message: z.string().trim().min(10, "Tell us a bit more").max(1000),
});

const faqs = [
  { q: "Do I need Discord?", a: "Yes — ClientMate runs through Discord, so you'll need a free Discord account to chat with your assistant." },
  { q: "Can I cancel anytime?", a: "Yes. Cancel from your account in one click. You keep access until the end of your current billing period." },
  { q: "Does ClientMate support voice notes?", a: "Yes. Send a voice note in Discord and the assistant will transcribe it and act on what you said." },
];

function SupportPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSending(true);
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Message sent! We'll reply within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
    setSending(false);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-6 py-20 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Need Help?</h1>
          <p className="mt-6 text-lg text-muted-foreground">Contact the ClientMate support team anytime.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Mail, t: "Email", d: "support@clientmate.shop", sub: "We typically reply same day." },
            { icon: MessageSquare, t: "Discord Community", d: "Join the server", sub: "Get help from the team and other freelancers." },
            { icon: Clock, t: "Response Time", d: "Within 24 hours", sub: "Most messages get a reply much sooner." },
          ].map((c) => (
            <div key={c.t} className="card-hover rounded-2xl border border-border bg-card p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <c.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-semibold">{c.t}</h3>
              <p className="mt-1 text-foreground/90">{c.d}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.sub}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 pb-16">
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
          <h2 className="text-xl font-semibold">Send us a message</h2>
          <form className="mt-6 space-y-4" onSubmit={submit}>
            <Row label="Name" error={errors.name}>
              <Input value={form.name} onChange={set("name")} />
            </Row>
            <Row label="Email" error={errors.email}>
              <Input type="email" value={form.email} onChange={set("email")} />
            </Row>
            <Row label="Subject" error={errors.subject}>
              <Input value={form.subject} onChange={set("subject")} />
            </Row>
            <Row label="Message" error={errors.message}>
              <Textarea rows={5} value={form.message} onChange={set("message")} />
            </Row>
            <Button type="submit" className="w-full rounded-full" size="lg" disabled={sending}>
              {sending ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <h2 className="text-2xl font-bold tracking-tight">Frequently asked</h2>
        <Accordion type="single" collapsible className="mt-6">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}

function Row({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
