import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff, FileText, CreditCard, MessageSquare, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Logo } from "@/components/site/Logo";
import { useAuth } from "@/lib/auth";
import { Field, Divider, GoogleIcon } from "@/components/site/AuthFormBits";

export const Route = createFileRoute("/_site/signup")({
  head: () => ({
    meta: [
      { title: "Sign Up — ClientMate" },
      { name: "description", content: "Create your ClientMate account and start managing freelance clients smarter." },
      { property: "og:title", content: "Sign Up — ClientMate" },
      { property: "og:description", content: "Create your ClientMate account in under a minute." },
      { property: "og:url", content: "/signup" },
    ],
    links: [{ rel: "canonical", href: "/signup" }],
  }),
  component: SignupPage,
});

const schema = z
  .object({
    name: z.string().trim().min(2, "Name is required").max(100),
    email: z.string().trim().email("Invalid email").max(255),
    discord: z.string().trim().min(2, "Discord username is required").max(50),
    password: z.string().min(6, "At least 6 characters"),
    confirm: z.string(),
    terms: z.literal(true, { errorMap: () => ({ message: "You must accept the terms" }) }),
  })
  .refine((v) => v.password === v.confirm, {
    message: "Passwords don't match",
    path: ["confirm"],
  });

const bullets = [
  { icon: FileText, t: "Generate invoices instantly" },
  { icon: CreditCard, t: "Track client payments & history" },
  { icon: MessageSquare, t: "AI business communication" },
];

function SignupPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    discord: "",
    password: "",
    confirm: "",
    terms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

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
    setBusy(true);
    await new Promise((r) => setTimeout(r, 800));
    auth.signup({ userName: form.name, email: form.email, discordUsername: form.discord });
    toast.success("Account created — welcome aboard!");
    navigate({ to: "/welcome" });
  };

  return (
    <div className="grid min-h-[calc(100vh-64px)] lg:grid-cols-2">
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden border-r border-border bg-[oklch(0.135_0_0)] p-12">
        <div className="absolute inset-0 glow-violet opacity-70" aria-hidden />
        <div className="relative"><Logo size="lg" /></div>
        <div className="relative">
          <h1 className="text-5xl font-bold tracking-tight">
            Start managing clients <span className="accent-italic">smarter.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Your AI freelance assistant is one <span className="accent-italic">step</span> away.
          </p>
          <ul className="mt-10 space-y-4">
            {bullets.map((b) => (
              <li key={b.t} className="flex items-center gap-3 text-foreground/90">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/15 text-primary">
                  <b.icon className="h-4 w-4" />
                </span>
                {b.t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative text-sm text-muted-foreground">Join 500+ freelancers already using ClientMate</div>
      </div>

      <div className="flex items-center justify-center bg-[oklch(0.165_0.005_280)] p-6 md:p-12">
        <div className="w-full max-w-sm animate-fade-up">
          <div className="lg:hidden mb-8 flex justify-center"><Logo size="lg" /></div>
          <h2 className="text-3xl font-bold tracking-tight">Create your account</h2>
          <p className="mt-2 text-sm text-muted-foreground">It takes less than a minute.</p>

          <button
            type="button"
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-100"
            onClick={() => toast.info("Google sign-in is not configured in this demo.")}
          >
            <GoogleIcon /> Continue with Google
          </button>

          <Divider />

          <form className="space-y-4" onSubmit={submit}>
            <Field label="Full Name" error={errors.name}>
              <Input value={form.name} onChange={set("name")} placeholder="Jordan Smith" />
            </Field>
            <Field label="Email Address" error={errors.email}>
              <Input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" />
            </Field>
            <Field label="Discord Username" error={errors.discord}>
              <Input value={form.discord} onChange={set("discord")} placeholder="e.g. john_doe#1234" />
              <p className="mt-1 text-[11px] text-muted-foreground">Required to connect your AI assistant.</p>
            </Field>
            <Field label="Password" error={errors.password}>
              <div className="relative">
                <Input
                  type={show ? "text" : "password"}
                  value={form.password}
                  onChange={set("password")}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Toggle password visibility"
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </Field>
            <Field label="Confirm Password" error={errors.confirm}>
              <Input
                type={show ? "text" : "password"}
                value={form.confirm}
                onChange={set("confirm")}
              />
            </Field>

            <label className="flex items-start gap-2 text-xs text-muted-foreground">
              <Checkbox
                checked={form.terms}
                onCheckedChange={(c) => setForm((p) => ({ ...p, terms: !!c }))}
                className="mt-0.5"
              />
              <span>
                I agree to the{" "}
                <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link> and{" "}
                <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
              </span>
            </label>
            {errors.terms && <p className="text-xs text-destructive">{errors.terms}</p>}

            <Button
              type="submit"
              size="lg"
              disabled={busy}
              className="w-full rounded-full bg-gradient-to-r from-primary to-[oklch(0.55_0.22_270)] hover:opacity-95"
            >
              {busy ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-primary hover:underline font-medium">Log In</Link>
          </p>

          <p className="mt-10 flex items-center justify-center gap-1 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" /> Built for modern freelancers.
          </p>
        </div>
      </div>
    </div>
  );
}
