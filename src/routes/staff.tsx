import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";

export const Route = createFileRoute("/staff")({
  head: () => ({
    meta: [
      { title: "Current Staff / MC SALES" },
      { name: "description", content: "The current MC SALES staff team." },
    ],
  }),
  component: StaffPage,
});

/**
 * EDIT THIS LIST to update the current staff roster.
 * Just add, remove, or change entries. Order = display order.
 * Roles: Head Admin, Senior Admin, Admin, Junior Admin, Sr Moderator, Moderator, Helper
 */
const STAFF: { name: string; role: string }[] = [
  { name: "notdimension", role: "Staff Manager" },
  { name: "Add Name Here", role: "Head Admin" },
  { name: "Add Name Here", role: "Senior Admin" },
  { name: "Add Name Here", role: "Admin" },
  { name: "Add Name Here", role: "Junior Admin" },
  { name: "Add Name Here", role: "Senior Moderator" },
  { name: "Add Name Here", role: "Moderator" },
  { name: "Add Name Here", role: "Helper" },
];

function initials(name: string) {
  return name
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "?";
}

function StaffPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="The Team"
        title="Current Staff"
        description="The people running MC SALES. Edit src/routes/staff.tsx to update the list."
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {STAFF.map((s, i) => (
          <div
            key={`${s.name}-${i}`}
            className="card-hover group flex items-center gap-4 rounded-xl border border-border bg-card/60 backdrop-blur p-4"
            style={{ animation: "var(--animate-fade-up)", animationDelay: `${i * 50}ms` }}
          >
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-gradient-to-br from-primary/25 to-primary/5 text-sm font-bold text-primary group-hover:shadow-glow-sm transition-shadow"
            >
              {initials(s.name)}
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-card-foreground">{s.name}</div>
              <div className="text-xs text-primary font-medium tracking-wide">{s.role}</div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-xs text-muted-foreground">
        Roster out of date? Edit <code className="text-primary">src/routes/staff.tsx</code> and update the STAFF list.
      </p>
    </Layout>
  );
}
