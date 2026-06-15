import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader } from "@/components/Layout";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — MC SALES Staff" },
      { name: "description", content: "Common questions from the MC SALES staff team." },
      { property: "og:title", content: "FAQ — MC SALES Staff" },
      { property: "og:description", content: "Common questions from the MC SALES staff team." },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  {
    q: "How do I get promoted?",
    a: "You don't ask. Promotions happen when leadership decides you're ready. If you want to express interest, fill out the HR application in the support hub.",
  },
  {
    q: "I can't be active this week. What do I do?",
    a: "Submit an LOA with /loa before your inactivity starts. Unannounced absences count against your quota.",
  },
  {
    q: "Someone asked about another staff member's punishment. Can I share it?",
    a: "No. Staff info is confidential. Sharing it results in a strike or demotion.",
  },
  {
    q: "A user DMed me personal info — can I share it in staff chat?",
    a: "No. Respect user privacy. Sharing personal info without consent is doxxing and is bannable.",
  },
  {
    q: "What if my account gets hacked?",
    a: "It's your responsibility to keep your account secure. Hacked, compromised, or disabled accounts result in a permanent staff blacklist with no exceptions.",
  },
  {
    q: "I think another staff member abused their power. What now?",
    a: "Report it privately to an Admin or Head Admin with evidence. Don't call them out publicly.",
  },
  {
    q: "Can I issue a ban if I don't have ban perms?",
    a: "Use /ban_request and a higher rank will review and apply it.",
  },
  {
    q: "Where do I check my activity?",
    a: "Run /quota to see your weekly progress at any time.",
  },
];

function FaqPage() {
  return (
    <Layout>
      <PageHeader eyebrow="Help" title="FAQ" description="Quick answers to the questions we get most." />

      <div className="divide-y divide-border rounded-lg border border-border bg-card">
        {faqs.map((item) => (
          <details key={item.q} className="group p-5">
            <summary className="cursor-pointer list-none text-sm font-medium text-card-foreground marker:hidden">
              <span className="mr-2 inline-block transition-transform group-open:rotate-90 text-muted-foreground">›</span>
              {item.q}
            </summary>
            <p className="mt-3 pl-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </Layout>
  );
}
