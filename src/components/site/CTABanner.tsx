import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTABanner({
  title,
  buttonLabel = "Get Started Free",
  to = "/signup",
}: {
  title: string;
  buttonLabel?: string;
  to?: "/pricing" | "/signup" | "/features" | "/how-it-works" | "/support" | "/";
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 md:p-16 text-center">
        <div className="absolute inset-0 glow-violet opacity-60" aria-hidden />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-3xl md:text-4xl font-bold tracking-tight">
            {title}
          </h2>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="rounded-full px-7">
              <Link to={to}>
                {buttonLabel}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
