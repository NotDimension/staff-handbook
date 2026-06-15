import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/rules", label: "Rules" },
  { to: "/quota", label: "Quota" },
  { to: "/tickets", label: "Tickets" },
  { to: "/punishments", label: "Punishments" },
  { to: "/roles", label: "Roles" },
  { to: "/commands", label: "Commands" },
  { to: "/staff", label: "Staff" },
  { to: "/faq", label: "FAQ" },
] as const;

function CartLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ filter: "drop-shadow(0 0 6px oklch(0.7 0.25 250 / 0.8))" }}
    >
      <circle cx="9" cy="20" r="1.6" />
      <circle cx="18" cy="20" r="1.6" />
      <path d="M2 3h2.2l2.7 12.2a2 2 0 0 0 2 1.6h8.3a2 2 0 0 0 2-1.5L21.5 7H6" />
    </svg>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <span className="text-primary transition-transform duration-300 group-hover:scale-110">
              <CartLogo />
            </span>
            <span className="gradient-text text-base font-bold">MC SALES</span>
            <span className="text-muted-foreground font-normal hidden sm:inline">/ Staff Guide</span>
          </Link>
          <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {nav.map((item) => {
              const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={active}
                  className="nav-link text-muted-foreground hover:text-foreground data-[active=true]:text-foreground"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-16" style={{ animation: "var(--animate-fade-up)" }}>
        {children}
      </main>
      <footer className="border-t border-border/60 mt-12">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="text-primary"><CartLogo className="h-4 w-4" /></span>
            <span>MC SALES. Internal staff documentation.</span>
          </div>
          <div>
            Made by{" "}
            <span className="font-semibold text-foreground text-glow">notdimension</span>
            {" "}/ Staff Manager
          </div>
        </div>
      </footer>
    </div>
  );
}

export function PageHeader({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="mb-12" style={{ animation: "var(--animate-fade-up)" }}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      ) : null}
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl gradient-text">{title}</h1>
      {description ? (
        <p className="mt-4 text-base text-muted-foreground max-w-2xl">{description}</p>
      ) : null}
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10" style={{ animation: "var(--animate-fade-up)" }}>
      <h2 className="mb-3 text-xl font-semibold tracking-tight text-foreground">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-secondary/80 border border-border px-1.5 py-0.5 text-xs text-primary font-mono">
      {children}
    </code>
  );
}
