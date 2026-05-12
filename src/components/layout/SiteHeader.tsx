import { Link, useLocation } from "@tanstack/react-router";
import { Activity, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "Home" },
  { to: "/scan", label: "AI Scan" },
  { to: "/progress", label: "Progress" },
  { to: "/hospitals", label: "Hospitals" },
  { to: "/voice", label: "Voice" },
  { to: "/assistant", label: "Assistant" },
] as const;

export function SiteHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 glass border-b border-border/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="text-base font-semibold tracking-tight">DermaVision <span className="text-gradient">AI</span></div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Skin Health Intelligence</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map(n => (
            <Link key={n.to} to={n.to}
              className={cn(
                "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                pathname === n.to ? "text-primary bg-secondary" : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              )}>{n.label}</Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <Button asChild variant="default" size="sm" className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
            <Link to="/scan">Start Scan</Link>
          </Button>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/60 bg-card animate-fade-in">
          <nav className="flex flex-col p-2">
            {nav.map(n => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium",
                  pathname === n.to ? "text-primary bg-secondary" : "text-foreground hover:bg-secondary/60"
                )}>{n.label}</Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-6 md:grid-cols-3 text-sm">
        <div>
          <div className="font-semibold mb-2">DermaVision AI</div>
          <p className="text-muted-foreground">AI-assisted early skin cancer detection — bringing dermatology to every village.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Platform</div>
          <ul className="space-y-1 text-muted-foreground">
            <li><Link to="/scan" className="hover:text-foreground">AI Skin Scan</Link></li>
            <li><Link to="/progress" className="hover:text-foreground">Progress Tracking</Link></li>
            <li><Link to="/hospitals" className="hover:text-foreground">Find Dermatologists</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Disclaimer</div>
          <p className="text-muted-foreground">DermaVision AI assists screening only. It is not a medical diagnosis. Consult a licensed dermatologist for treatment.</p>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">© 2026 DermaVision AI</div>
    </footer>
  );
}
