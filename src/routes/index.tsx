import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import splash from "@/assets/mc-splash.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MC SALES Staff Guide" },
      { name: "description", content: "Internal staff handbook for the MC SALES team." },
    ],
  }),
  component: Index,
});

const cards = [
  { to: "/rules", title: "Staff Rules", desc: "Conduct standards every staff member follows." },
  { to: "/quota", title: "Quota", desc: "Weekly activity expectations and how points work." },
  { to: "/tickets", title: "Ticket Procedures", desc: "How to claim, handle, and close tickets." },
  { to: "/punishments", title: "Punishment Guidelines", desc: "Warns, mutes, kicks, bans, strikes." },
  { to: "/roles", title: "Roles & Responsibilities", desc: "From Helper to Head Admin." },
  { to: "/commands", title: "Commands", desc: "Every staff and management command." },
  { to: "/staff", title: "Current Staff", desc: "Who's running the team right now." },
  { to: "/faq", title: "FAQ", desc: "Common staff questions answered." },
] as const;

function Index() {
  return (
    <Layout>
      <section className="relative mb-16 overflow-hidden rounded-2xl border border-border/60">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `url(${splash.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/85 to-background/40" />
        <div className="relative px-8 py-16 sm:px-12 sm:py-24" style={{ animation: "var(--animate-fade-up)" }}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" style={{ animation: "var(--animate-glow-pulse)" }} />
            Staff Handbook
          </p>
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl gradient-text text-glow">
            MC SALES Staff Guide
          </h1>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Everything you need to do your job well. Read carefully, follow the rules, and keep the team running smoothly.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/rules"
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-105 hover:shadow-glow"
            >
              Read the Rules
              <span className="transition-transform group-hover:translate-x-1">›</span>
            </Link>
            <Link
              to="/commands"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/50 px-5 py-2.5 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-primary/60 hover:bg-secondary"
            >
              View Commands
            </Link>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((c, i) => (
          <Link
            key={c.to}
            to={c.to}
            className="card-hover group rounded-xl border border-border bg-card/60 backdrop-blur p-6"
            style={{ animation: "var(--animate-fade-up)", animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="text-base font-semibold tracking-tight text-card-foreground group-hover:text-primary transition-colors">
                {c.title}
              </div>
              <span className="text-primary opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1">›</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
