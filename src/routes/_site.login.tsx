import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, Sparkles, FileText, Bell, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Logo } from "@/components/site/Logo";
import { useAuth } from "@/lib/auth";
import { Field, Divider, GoogleIcon } from "@/components/site/AuthFormBits";

export const Route = createFileRoute("/_site/login")({
  head: () => ({
    meta: [
      { title: "Log In — ClientMate" },
      { name: "description", content: "Log in to your ClientMate account and pick up where you left off." },
      { property: "og:title", content: "Log In — ClientMate" },
      { property: "og:description", content: "Log in to your ClientMate account." },
      { property: "og:url", content: "/login" },
    ],
    links: [{ rel: "canonical", href: "/login" }],
  }),
  component: LoginPage,
});

const schema = z.object({
  email: z.string().trim().email("Invalid email").max(255),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const bullets = [
  { icon: FileText, t: "AI invoice generation" },
  { icon: Bell, t: "Smart client reminders" },
  { icon: MessageSquare, t: "Business communication assistant" },
];

function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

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
    await new Promise((r) => setTimeout(r, 700));
    auth.login({ userName: form.email.split("@")[0], email: form.email });
    toast.success("Welcome back!");
    navigate({ to: "/welcome-back" });
  };

  return (
    <div className="grid min-h-[calc(100vh-64px)] lg:grid-cols-2">
      {/* LEFT */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden border-r border-border bg-[oklch(0.135_0_0)] p-12">
        <div className="absolute inset-0 glow-violet opacity-70" aria-hidden />
        <div className="relative">
          <Logo size="lg" />
        </div>
        <div className="relative">
          <h1 className="text-5xl font-bold tracking-tight">
            Welcome <span className="accent-italic">back.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Manage your freelance business <span className="accent-italic">smarter</span> with AI — through Discord.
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
        <div className="relative text-sm text-muted-foreground">Trusted by 500+ freelancers worldwide</div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center justify-center bg-[oklch(0.165_0.005_280)] p-6 md:p-12">
        <div className="w-full max-w-sm animate-fade-up">
          <div className="lg:hidden mb-8 flex justify-center"><Logo size="lg" /></div>
          <h2 className="text-3xl font-bold tracking-tight">Log in to ClientMate</h2>
          <p className="mt-2 text-sm text-muted-foreground">Pick up where you left off.</p>

          <button
            type="button"
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 transition hover:bg-neutral-100"
            onClick={() => toast.info("Google sign-in is not configured in this demo.")}
          >
            <GoogleIcon /> Continue with Google
          </button>

          <Divider />

          <form className="space-y-4" onSubmit={submit}>
            <Field label="Email" error={errors.email}>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="you@example.com"
              />
            </Field>
            <Field
              label="Password"
              error={errors.password}
              right={
                <Link to="/login" className="text-xs text-primary hover:underline" onClick={(e) => { e.preventDefault(); toast.info("Reset link coming soon."); }}>
                  Forgot password?
                </Link>
              }
            >
              <div className="relative">
                <Input
                  type={show ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </Field>

            <Button
              type="submit"
              size="lg"
              disabled={busy}
              className="w-full rounded-full bg-gradient-to-r from-primary to-[oklch(0.55_0.22_270)] hover:opacity-95"
            >
              {busy ? "Logging in..." : "Log In"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary hover:underline font-medium">Sign Up</Link>
          </p>

          <p className="mt-10 flex items-center justify-center gap-1 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" /> AI-powered, freelancer-built.
          </p>
        </div>
      </div>
    </div>
  );
}
