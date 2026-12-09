import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import EventCard from "@/components/events/EventCard";
import { getUpcomingEvents } from "@/lib/api/events";
import Reveal from "@/components/ui/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("Events", "Discover upcoming events in the VIT Bhopal alumni community.");
}

export default async function EventsPage() {
  const events = await getUpcomingEvents();

  return (
    <>
      <PageHeader
        title="Events"
        subtitle="Discover upcoming events in the VIT Bhopal alumni community."
      />
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {events.length === 0 ? (
          <EmptyState
            title="No events yet"
            text="Check back soon for upcoming events."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event, index) => <Reveal key={event.id} delay={(index % 4) as 0 | 1 | 2 | 3}><EventCard event={event} /></Reveal>)}
          </div>
        )}
      </section>
    </>
  );
}
