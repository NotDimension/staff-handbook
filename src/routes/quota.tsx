import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader, Section, Code } from "@/components/Layout";

export const Route = createFileRoute("/quota")({
  head: () => ({
    meta: [
      { title: "Quota / MC SALES Staff" },
      { name: "description", content: "Weekly activity quota for MC SALES staff." },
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
        <p>Use <Code>/quota</Code> at any time to check your own progress.</p>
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
        <p>Submit an LOA with <Code>/loa</Code> before the week ends. Unannounced inactivity counts against you.</p>
        <p>Repeated misses without an LOA result in a strike, then demotion.</p>
      </Section>

      <Section title="Management commands">
        <ul className="list-disc space-y-1 pl-5">
          <li><Code>/viewuser</Code> view a staff member's quota</li>
          <li><Code>/setquota</Code> set the weekly requirement</li>
          <li><Code>/quotareport</Code> full team report</li>
          <li><Code>/addactivity</Code> manually credit points</li>
          <li><Code>/loadmin</Code> manage someone's LOA</li>
        </ul>
      </Section>
    </Layout>
  );
}
