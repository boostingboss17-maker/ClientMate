import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Check, FileText, Bell, Brain, Mic, Sparkles, Gamepad2, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_site/payment-success")({
  head: () => ({
    meta: [
      { title: "Payment Successful — ClientMate" },
      { name: "description", content: "Your ClientMate subscription is now active. Join the Discord server to get started." },
      { property: "og:title", content: "Payment Successful — ClientMate" },
      { property: "og:description", content: "Your ClientMate subscription is now active." },
      { property: "og:url", content: "/payment-success" },
    ],
    links: [{ rel: "canonical", href: "/payment-success" }],
  }),
  component: SuccessPage,
});

const steps = [
  { n: 1, t: "Join the Discord server", cta: "discord" as const },
  { n: 2, t: "Message the ClientMate bot" },
  { n: 3, t: "Receive your pairing code" },
];

const features = [
  { icon: FileText, t: "AI invoices" },
  { icon: Bell, t: "Smart reminders" },
  { icon: Brain, t: "Client memory" },
  { icon: Mic, t: "Voice support" },
  { icon: Sparkles, t: "Business assistant" },
];

function DiscordButton({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size={size} className="rounded-full">Join Now</Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-72 rounded-xl border border-primary/50 bg-[#1a1a1a] p-4 shadow-[0_0_40px_-10px] shadow-primary/50 animate-fade-in"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#5865F2]/15 text-[#5865F2]">
            <Gamepad2 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold">Join ClientMate Discord</div>
            <div className="text-xs text-muted-foreground">Server: ClientMate</div>
          </div>
        </div>
        <Button
          asChild
          className="mt-4 w-full rounded-full bg-[#5865F2] hover:bg-[#5865F2]/90 text-white"
        >
          <a href="https://discord.gg/clientmate" target="_blank" rel="noreferrer noopener">
            Join Server <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </PopoverContent>
    </Popover>
  );
}

function SuccessPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [activated, setActivated] = useState(false);

  const activate = () => {
    if (!code.trim()) {
      toast.error("Please enter a pairing code");
      return;
    }
    setActivated(true);
    toast.success("✅ Assistant activated successfully!");
  };

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 glow-violet" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-6 py-20 md:py-24 text-center">
          <div className="mx-auto grid h-24 w-24 animate-check-pop place-items-center rounded-full bg-primary/15 ring-4 ring-primary/30">
            <Check className="h-12 w-12 text-primary" strokeWidth={3} />
          </div>
          <h1 className="mt-8 text-4xl md:text-6xl font-bold tracking-tight">Payment Successful 🎉</h1>
          <p className="mt-6 text-lg text-muted-foreground">Your ClientMate subscription is now active.</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 className="text-2xl font-bold tracking-tight">Next steps</h2>
        <ol className="mt-6 space-y-3">
          {steps.map((s) => (
            <li
              key={s.n}
              className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
                  {s.n}
                </span>
                <span className="font-medium">{s.t}</span>
              </div>
              {s.cta === "discord" && <DiscordButton />}
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-12">
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <h2 className="text-xl font-bold tracking-tight">Paste Your Pairing Code Here</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Copy the code from your Discord bot and paste it below to activate your assistant.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                disabled={activated}
                placeholder="Paste your pairing code..."
                className="h-12 rounded-lg border-border bg-[#0f0f0f] px-4 focus-visible:ring-primary focus-visible:border-primary disabled:opacity-100"
              />
              {activated && (
                <Check className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-green-500" strokeWidth={3} />
              )}
            </div>
            <Button
              onClick={activate}
              disabled={activated}
              size="lg"
              className="rounded-lg bg-gradient-to-r from-primary to-[oklch(0.55_0.22_270)] sm:w-auto"
            >
              {activated ? "Activated" : "Activate"}
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-12">
        <h2 className="text-2xl font-bold tracking-tight">Features unlocked</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f) => (
            <div key={f.t} className="rounded-2xl border border-border bg-card p-5 text-center">
              <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <div className="mt-3 text-sm font-medium">{f.t}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <Button
          size="lg"
          variant="outline"
          onClick={() => navigate({ to: "/" })}
          className="rounded-full border-primary/60 bg-transparent px-10 text-foreground hover:bg-primary/10 hover:text-foreground"
        >
          Done
        </Button>
        <p className="mt-6 text-sm text-muted-foreground">
          Need help? <Link to="/support" className="text-primary hover:underline">Contact support</Link> anytime.
        </p>
      </section>
    </>
  );
}
