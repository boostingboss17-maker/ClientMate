import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, LogOut, CreditCard, LifeBuoy, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "./Logo";
import { useAuth } from "@/lib/auth";

const links = [
  { to: "/features", label: "Features" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/support", label: "Support" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();
  const initial = (auth.userName || auth.email || "U").charAt(0).toUpperCase();

  const handleLogout = () => {
    auth.logout();
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />


        <div className="hidden md:flex flex-1 items-center justify-end gap-8">
          <nav className="flex items-center gap-8 text-sm text-muted-foreground">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeProps={{ className: "text-foreground" }}
                className="hover:text-foreground transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {auth.isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="flex items-center gap-1.5 rounded-full pr-2 pl-0.5 py-0.5 hover:bg-muted/60 transition"
                    aria-label="Account menu"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-[oklch(0.55_0.22_270)] text-sm font-semibold text-primary-foreground ring-2 ring-primary/30">
                      {initial}
                    </span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-56 rounded-xl border border-border bg-[#1a1a1a] shadow-lg animate-fade-in"
                >
                  <DropdownMenuLabel className="font-normal opacity-70">
                    <div className="text-xs text-muted-foreground">Welcome,</div>
                    <div className="font-semibold text-muted-foreground">{auth.userName || "Friend"}</div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/pricing"><CreditCard className="mr-2 h-4 w-4" /> View Subscription</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/support"><LifeBuoy className="mr-2 h-4 w-4" /> Get Support</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" /> Log Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button asChild size="sm" variant="outline" className="rounded-full border-primary/60 bg-transparent text-foreground hover:bg-primary/10 hover:text-foreground">
                  <Link to="/login">Log In</Link>
                </Button>
                <Button asChild size="sm" className="rounded-full px-5">
                  <Link to="/signup">Sign Up</Link>
                </Button>
              </>
            )}
          </div>
        </div>


        <div className="md:hidden flex items-center gap-2">
          {auth.isLoggedIn && (
            <button
              onClick={handleLogout}
              className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-[oklch(0.55_0.22_270)] text-sm font-semibold text-primary-foreground"
              aria-label="Account"
            >
              {initial}
            </button>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-border">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="mt-8 flex flex-col gap-1">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-base text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                ))}
                {auth.isLoggedIn ? (
                  <Button onClick={() => { handleLogout(); setOpen(false); }} variant="outline" className="mt-4 rounded-full">
                    Log Out
                  </Button>
                ) : (
                  <>
                    <Button asChild variant="outline" className="mt-4 rounded-full" onClick={() => setOpen(false)}>
                      <Link to="/login">Log In</Link>
                    </Button>
                    <Button asChild className="mt-2 rounded-full" onClick={() => setOpen(false)}>
                      <Link to="/signup">Sign Up</Link>
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
