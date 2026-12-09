import EmptyState from "@/components/shared/EmptyState";
import LeaderCard from "@/components/shared/LeaderCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { getLeadership } from "@/lib/api/leadership";
import { getSiteSettings } from "@/lib/api/settings";
import Reveal from "@/components/ui/Reveal";

export default async function Leadership() {
  const [members, settings] = await Promise.all([
    getLeadership(),
    getSiteSettings(),
  ]);
  const details = [settings?.address, settings?.office_room].filter(
    (value): value is string =>
      typeof value === "string" && value.trim().length > 0,
  );

  return (
    <section id="leadership" className="bg-dots bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <Reveal>
          <SectionHeading
            eyebrow="Our team"
            title="Alumni Affairs team"
            text="Meet the dedicated team leading alumni engagement and relations at VIT Bhopal University."
          />
          </Reveal>
        </div>
        {members.length === 0 ? (
          <EmptyState title="Team details coming soon" text="Please check back for leadership updates." />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {members.map((member, index) => (
              <Reveal key={member.id} delay={(index % 4) as 0 | 1 | 2 | 3}>
                <LeaderCard leader={member} />
              </Reveal>
            ))}
          </div>
        )}
        {details.length > 0 && (
          <address className="mt-6 space-y-2 border-t border-line pt-5 text-sm not-italic text-muted">
            {details.map((detail) => <p key={detail}>{detail}</p>)}
          </address>
        )}
      </div>
    </section>
  );
}
