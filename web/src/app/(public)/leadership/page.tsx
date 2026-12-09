import EmptyState from "@/components/shared/EmptyState";
import LeaderCard from "@/components/shared/LeaderCard";
import PageHeader from "@/components/shared/PageHeader";
import { getLeadership } from "@/lib/api/leadership";
import Reveal from "@/components/ui/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("Leadership", "Meet the VITBAA Alumni Affairs team.");
}

export default async function LeadershipPage() {
  const leaders = await getLeadership();

  return (
    <>
      <PageHeader
        title="Leadership"
        subtitle="Meet the people helping our alumni community grow."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {leaders.length === 0 ? (
          <EmptyState
            title="Leadership details are coming soon"
            text="Please check back later for updates from the VITBAA team."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {leaders.map((leader, index) => (
              <Reveal key={leader.id} delay={(index % 4) as 0 | 1 | 2 | 3}><LeaderCard leader={leader} /></Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
