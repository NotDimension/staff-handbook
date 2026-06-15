import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader, Section } from "@/components/Layout";

export const Route = createFileRoute("/tickets")({
  head: () => ({
    meta: [
      { title: "Ticket Procedures — MC SALES Staff" },
      { name: "description", content: "How to claim, handle, and close tickets at MC SALES." },
      { property: "og:title", content: "Ticket Procedures — MC SALES Staff" },
      { property: "og:description", content: "How to claim, handle, and close tickets at MC SALES." },
    ],
  }),
  component: TicketsPage,
});

function TicketsPage() {
  return (
    <Layout>
      <PageHeader eyebrow="Support" title="Ticket Procedures" description="A simple flow from claim to close." />

      <Section title="1. Claim">
        <p>Only claim tickets you can handle. If you're unsure, leave it for someone with more permissions.</p>
        <p>One claimer per ticket. Don't double-claim or hijack.</p>
      </Section>

      <Section title="2. Greet & gather">
        <p>Greet the user politely. Ask for the details you need: order ID, screenshots, what they expected vs. what happened.</p>
        <p>Keep responses professional. No slang, no joking around in tickets.</p>
      </Section>

      <Section title="3. Resolve">
        <p>Solve what you can yourself. If it's outside your scope, ping the correct role rather than escalating to everyone.</p>
        <p>For freelancer tickets that need releasing, management can use <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/forceunclaim</code>.</p>
      </Section>

      <Section title="4. Close">
        <p>Confirm the user is satisfied before closing. Add a brief internal note so the next staff member has context.</p>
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
