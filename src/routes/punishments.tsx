import { createFileRoute } from "@tanstack/react-router";
import { Layout, PageHeader, Section } from "@/components/Layout";

export const Route = createFileRoute("/punishments")({
  head: () => ({
    meta: [
      { title: "Punishment Guidelines — MC SALES Staff" },
      { name: "description", content: "Punishment ladder and rules for MC SALES staff." },
      { property: "og:title", content: "Punishment Guidelines — MC SALES Staff" },
      { property: "og:description", content: "Punishment ladder and rules for MC SALES staff." },
    ],
  }),
  component: PunishmentsPage,
});

const ladder = [
  { offense: "Minor spam / off-topic", action: "Warn → 10m mute → 1h mute" },
  { offense: "Excessive caps, mild toxicity", action: "Warn → 30m mute → 1h mute" },
  { offense: "Harassment / slurs", action: "1d mute → 7d mute → ban" },
  { offense: "Advertising / self-promo", action: "Warn → kick → ban" },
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
        <p>Issue punishments via the right-click <strong className="text-foreground">Apps → Punish</strong> menu, or <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/punish</code>.</p>
        <p>If you don't have ban permissions, use <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/ban_request</code>.</p>
        <p>Check prior history with <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">/punishmenthistory</code> before deciding severity.</p>
      </Section>

      <Section title="Standard ladder">
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-foreground">
              <tr>
                <th className="px-4 py-2 font-medium">Offense</th>
                <th className="px-4 py-2 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {ladder.map((row) => (
                <tr key={row.offense} className="border-t border-border">
                  <td className="px-4 py-2 text-foreground">{row.offense}</td>
                  <td className="px-4 py-2">{row.action}</td>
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
