import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";

export function Logo({
  size = "md",
  withWordmark = true,
  asLink = true,
  className,
}: {
  size?: "sm" | "md" | "lg" | "xl";
  withWordmark?: boolean;
  asLink?: boolean;
  className?: string;
}) {
  const dims = { sm: "h-7 w-7", md: "h-8 w-8", lg: "h-10 w-10", xl: "h-14 w-14" }[size];
  const text = { sm: "text-base", md: "text-lg", lg: "text-xl", xl: "text-2xl" }[size];

  const inner = (
    <span className={cn("inline-flex items-center gap-2.5 font-display font-bold tracking-tight", className)}>
      <img src={logo} alt="ClientMate logo" className={cn(dims, "rounded-[22%] shadow-lg shadow-primary/20")} />
      {withWordmark && <span className={text}>ClientMate</span>}
    </span>
  );

  if (!asLink) return inner;
  return (
    <Link to="/" className="inline-flex">
      {inner}
    </Link>
  );
}
