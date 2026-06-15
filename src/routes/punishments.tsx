import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader, Section, Code } from "@/components/Layout";

export const Route = createFileRoute("/punishments")({
  head: () => ({
    meta: [
      { title: "Punishment Guidelines / MC SALES Staff" },
      { name: "description", content: "Punishment ladder and rules for MC SALES staff." },
    ],
  }),
  component: PunishmentsPage,
});

const ladder = [
  { offense: "Minor spam / off-topic", action: "Warn, 10m mute, 1h mute" },
  { offense: "Excessive caps, mild toxicity", action: "Warn, 30m mute, 1h mute" },
  { offense: "Harassment / slurs", action: "1d mute, 7d mute, ban" },
  { offense: "Advertising / self-promo", action: "Warn, kick, ban" },
  { offense: "NSFW / gore", action: "Permanent ban" },
  { offense: "Doxxing / threats", action: "Permanent ban" },
  { offense: "Ban evasion", action: "Permanent ban on all accounts" },
  { offense: "Scamming", action: "Permanent ban + blacklist" },
];

function PunishmentsPage() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Enforcement"
        title="Punishment Guidelines"
        description="Be fair, be consistent, and always use the punish command so it's logged."
      />

      <Section title="Use the tools">
        <p>Issue punishments via the right-click <strong className="text-foreground">Apps then Punish</strong> menu, or <Code>/punish</Code>.</p>
        <p>If you don't have ban permissions, use <Code>/ban_request</Code>.</p>
        <p>Check prior history with <Code>/punishmenthistory</Code> before deciding severity.</p>
      </Section>

      <Section title="Standard ladder">
        <div className="overflow-hidden rounded-xl border border-border bg-card/60 backdrop-blur">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/60 text-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">Offense</th>
                <th className="px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {ladder.map((row, i) => (
                <tr
                  key={row.offense}
                  className="border-t border-border transition-colors hover:bg-primary/5"
                  style={{ animation: "var(--animate-fade-up)", animationDelay: `${i * 30}ms` }}
                >
                  <td className="px-4 py-3 text-foreground">{row.offense}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Staff strikes">
        <p>Power abuse: <strong className="text-foreground">2 strikes</strong> and possible demotion depending on severity.</p>
        <p>Leaking staff info, doxxing users, or violating account security rules will result in a strike, demotion, or permanent blacklist.</p>
      </Section>
    </Layout>
  );
}
