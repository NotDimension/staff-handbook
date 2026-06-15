import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader, Section } from "@/components/Layout";

export const Route = createFileRoute("/quota")({
  head: () => ({
    meta: [
      { title: "Quota — MC SALES Staff" },
      { name: "description", content: "Weekly activity quota for MC SALES staff." },
      { property: "og:title", content: "Quota — MC SALES Staff" },
      { property: "og:description", content: "Weekly activity quota for MC SALES staff." },
    ],
  }),
  component: QuotaPage,
});

function QuotaPage() {
  return (
    <Layout>
      <PageHeader eyebrow="Activity" title="Quota" description="Stay active. Stay accountable." />

      <Section title="The basics">
        <p>Every staff member has a weekly quota of activity points. Quotas reset each week and are tracked through the bot.</p>
        <p>Use <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/quota</code> at any time to check your own progress.</p>
      </Section>

      <Section title="How you earn points">
        <ul className="list-disc space-y-1 pl-5">
          <li>Answering questions in chat and support channels</li>
          <li>Handling and closing tickets</li>
          <li>Issuing punishments when warranted</li>
          <li>Helping with events or partner outreach</li>
        </ul>
      </Section>

      <Section title="If you can't hit quota">
        <p>Submit an LOA with <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/loa</code> before the week ends. Unannounced inactivity counts against you.</p>
        <p>Repeated misses without an LOA result in a strike, then demotion.</p>
      </Section>

      <Section title="Management commands">
        <ul className="list-disc space-y-1 pl-5">
          <li><code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/viewuser</code> — view a staff member's quota</li>
          <li><code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/setquota</code> — set the weekly requirement</li>
          <li><code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/quotareport</code> — full team report</li>
          <li><code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/addactivity</code> — manually credit points</li>
          <li><code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/loadmin</code> — manage someone's LOA</li>
        </ul>
      </Section>
    </Layout>
  );
}
