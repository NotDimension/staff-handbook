import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader, Code } from "@/components/Layout";

export const Route = createFileRoute("/commands")({
  head: () => ({
    meta: [
      { title: "Commands / MC SALES Staff" },
      { name: "description", content: "All staff and management commands for MC SALES." },
    ],
  }),
  component: CommandsPage,
});

const staffCmds = [
  { cmd: "/loa", desc: "Create an inactivity request." },
  { cmd: "/quota", desc: "View your activity for the week." },
  { cmd: "punish", desc: 'Right-click a user, "Apps" then Punish (message).' },
  { cmd: "/ban_request", desc: "Request a ban when you don't have ban perms." },
];

const mgmtCmds = [
  { cmd: "/viewuser", desc: "View a user's quota." },
  { cmd: "/setquota", desc: "Set the weekly quota requirement." },
  { cmd: "/quotareport", desc: "Check quotas for all staff." },
  { cmd: "/loadmin", desc: "Manage a user's LOA." },
  { cmd: "/hire", desc: "Hire a user to the staff team." },
  { cmd: "/hirestatus", desc: "Check a user's hire status." },
  { cmd: "/cancelhire", desc: "Cancel a pending hire." },
  { cmd: "/addactivity", desc: "Add points to a user's quota." },
  { cmd: "/cooldown reset", desc: "Reset a user's application cooldown." },
  { cmd: "/panel", desc: "Post the freelancer panel." },
  { cmd: "/rank", desc: "Change a user's rank or hire a freelancer." },
  { cmd: "/directhire", desc: "Directly hire a user without staff application." },
  { cmd: "/forceunclaim", desc: "Force a freelancer to unclaim a ticket." },
  { cmd: "/punishmenthistory", desc: "View a user's punishment history." },
];

function Block({ title, items, eyebrow }: { title: string; eyebrow: string; items: { cmd: string; desc: string }[] }) {
  return (
    <section className="mb-10" style={{ animation: "var(--animate-fade-up)" }}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 className="mb-5 text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
      <div className="grid gap-2.5">
        {items.map((it, i) => (
          <div
            key={it.cmd}
            className="card-hover flex items-start gap-4 rounded-lg border border-border bg-card/60 backdrop-blur p-4"
            style={{ animation: "var(--animate-fade-up)", animationDelay: `${i * 40}ms` }}
          >
            <div className="min-w-[160px]"><Code>{it.cmd}</Code></div>
            <p className="text-sm text-muted-foreground">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CommandsPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Reference"
        title="Commands"
        description="Bookmark this page. Use the right command for the situation."
      />
      <Block eyebrow="For all staff" title="Staff Commands" items={staffCmds} />
      <Block eyebrow="Leadership only" title="Management Commands" items={mgmtCmds} />
    </Layout>
  );
}
