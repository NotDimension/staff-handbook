import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";

export const Route = createFileRoute("/roles")({
  head: () => ({
    meta: [
      { title: "Roles & Responsibilities — MC SALES Staff" },
      { name: "description", content: "What every staff rank does at MC SALES." },
      { property: "og:title", content: "Roles & Responsibilities — MC SALES Staff" },
      { property: "og:description", content: "What every staff rank does at MC SALES." },
    ],
  }),
  component: RolesPage,
});

const roles = [
  {
    name: "Helper",
    summary: "Entry-level support. Focus on chat and basic tickets.",
    duties: [
      "Answer questions in public channels",
      "Handle low-complexity tickets",
      "Issue warns and short mutes",
      "Escalate anything serious to a Moderator",
    ],
  },
  {
    name: "Moderator",
    summary: "Active chat enforcement and ticket handling.",
    duties: [
      "Full punish access up to kicks and day-long mutes",
      "Take ownership of escalated tickets",
      "Submit /ban_request for serious offenses",
      "Mentor Helpers informally",
    ],
  },
  {
    name: "Senior Moderator",
    summary: "Trusted moderator with broader authority.",
    duties: [
      "Issue bans within guidelines",
      "Review punishment history and adjust as needed",
      "Resolve disputes between staff and members",
      "Help train new Moderators",
    ],
  },
  {
    name: "Junior Admin",
    summary: "First administrative rank. Beginning of management duties.",
    duties: [
      "Oversee ticket queue health",
      "Approve and process /ban_request submissions",
      "Manage LOAs with /loadmin",
      "Report issues up to Admin",
    ],
  },
  {
    name: "Admin",
    summary: "Manages staff workload and enforces standards.",
    duties: [
      "Run /quotareport and follow up with underperformers",
      "Hire via /hire and manage /hirestatus",
      "Issue staff strikes when warranted",
      "Maintain server-wide consistency",
    ],
  },
  {
    name: "Senior Admin",
    summary: "Senior leadership. Final call on most operations.",
    duties: [
      "Direct hiring via /directhire",
      "Set and adjust quotas with /setquota",
      "Approve demotions and major punishments",
      "Mentor Admin team",
    ],
  },
  {
    name: "Head Admin",
    summary: "Top of the staff structure. Sets direction.",
    duties: [
      "Owns staff team strategy and structure",
      "Final authority on disputes, hires, and removals",
      "Coordinates with ownership and partners",
      "Manages rank changes via /rank",
    ],
  },
];

function RolesPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Team"
        title="Roles & Responsibilities"
        description="Every rank has a clear scope. Know yours and respect everyone else's."
      />

      <div className="space-y-4">
        {roles.map((role, i) => (
          <div key={role.name} className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-base font-semibold tracking-tight text-card-foreground">{role.name}</h2>
              <span className="text-xs text-muted-foreground">Tier {i + 1}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{role.summary}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {role.duties.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Layout>
  );
}
