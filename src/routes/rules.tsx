import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";

export const Route = createFileRoute("/rules")({
  head: () => ({
    meta: [
      { title: "Staff Rules / MC SALES" },
      { name: "description", content: "Rules every MC SALES staff member must follow." },
    ],
  }),
  component: RulesPage,
});

const rules = [
  {
    title: "Staff Adherence to Rules",
    body: "All the rules in the main server rules channel apply to staff. Any violation will result in a strike or demotion.",
  },
  {
    title: "Power Abuse",
    body: "Any abuse of staff power will result in 2 strikes and possibly a demotion depending on severity.",
  },
  {
    title: "Activity",
    body: "All staff are expected to be active in chat, answer questions, and stay below the Head Admin partners.",
  },
  {
    title: "Promotion Requests",
    body: "Promotions happen when they happen. Do NOT ask for promotions. You can fill out an HR application in the support hub.",
  },
  {
    title: "Confidentiality",
    body: "Do not share any staff information with anyone unless told. This will result in a strike or demotion.",
  },
  {
    title: "User Privacy",
    body: "Respect user privacy. Do not disclose personal information shared in private channels or messages without consent. This is doxxing and will get you banned.",
  },
  {
    title: "Account Security",
    body: "Follow TOS regarding account security. Non-compliance is not tolerated. Hacked clients, hacked accounts, or disabled accounts will result in a permanent blacklist from the staff team with no exceptions.",
  },
];

function RulesPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Required Reading"
        title="Staff Rules"
        description="These are non-negotiable. Breaking any of these means strikes, demotion, or blacklist."
      />

      <div className="space-y-4">
        {rules.map((rule, i) => (
          <div
            key={rule.title}
            className="card-hover rounded-xl border border-border bg-card/60 backdrop-blur p-6"
            style={{ animation: "var(--animate-fade-up)", animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <h2 className="text-base font-semibold tracking-tight text-card-foreground">{rule.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{rule.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
