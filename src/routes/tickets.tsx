import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader, Section, Code } from "@/components/Layout";

export const Route = createFileRoute("/tickets")({
  head: () => ({
    meta: [
      { title: "Ticket Procedures / MC SALES Staff" },
      { name: "description", content: "How to claim, handle, and close tickets at MC SALES." },
    ],
  }),
  component: TicketsPage,
});

const steps = [
  { n: 1, t: "Claim", b: "Only claim tickets you can handle. If you're unsure, leave it for someone with more permissions. One claimer per ticket. Don't double-claim or hijack." },
  { n: 2, t: "Greet & Gather", b: "Greet the user politely. Ask for the details you need: order ID, screenshots, what they expected vs what happened. Keep responses professional." },
  { n: 3, t: "Resolve", b: "Solve what you can yourself. If it's outside your scope, ping the correct role rather than escalating to everyone." },
  { n: 4, t: "Close", b: "Confirm the user is satisfied before closing. Add a brief internal note so the next staff member has context." },
];

function TicketsPage() {
  return (
    <Layout>
      <PageHeader eyebrow="Support" title="Ticket Procedures" description="A simple flow from claim to close." />

      <div className="space-y-4 mb-12">
        {steps.map((s, i) => (
          <div
            key={s.n}
            className="card-hover rounded-xl border border-border bg-card/60 backdrop-blur p-6"
            style={{ animation: "var(--animate-fade-up)", animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 border border-primary/40 text-base font-bold text-primary">
                {s.n}
              </div>
              <div>
                <h2 className="text-base font-semibold tracking-tight text-card-foreground">{s.t}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.b}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Section title="Freelancer tickets">
        <p>For freelancer tickets that need releasing, management can use <Code>/forceunclaim</Code>.</p>
      </Section>

      <Section title="Don'ts">
        <ul className="list-disc space-y-1 pl-5">
          <li>Don't share ticket contents outside the staff team.</li>
          <li>Don't ghost a ticket. Hand it off if you can't continue.</li>
          <li>Don't make promises (refunds, exceptions) you don't have authority to keep.</li>
        </ul>
      </Section>
    </Layout>
  );
}
