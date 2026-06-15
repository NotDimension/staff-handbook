import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MC SALES — Staff Guide" },
      { name: "description", content: "Internal staff handbook for the MC SALES team." },
      { property: "og:title", content: "MC SALES — Staff Guide" },
      { property: "og:description", content: "Internal staff handbook for the MC SALES team." },
    ],
  }),
  component: Index,
});

const cards = [
  { to: "/quota", title: "Quota", desc: "Weekly activity expectations and how points work." },
  { to: "/tickets", title: "Ticket Procedures", desc: "How to claim, handle, and close tickets." },
  { to: "/punishments", title: "Punishment Guidelines", desc: "Warns, mutes, kicks, bans, strikes." },
  { to: "/roles", title: "Roles & Responsibilities", desc: "From Helper to Head Admin." },
  { to: "/faq", title: "FAQ", desc: "Common staff questions answered." },
] as const;

function Index() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Staff Handbook"
        title="MC SALES Staff Guide"
        description="Everything you need to do your job well. Read carefully, follow the rules, and keep the team running smoothly."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="group rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/30"
          >
            <div className="text-sm font-semibold tracking-tight text-card-foreground">{c.title}</div>
            <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
