import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EmptyState from "@/components/shared/EmptyState";
import EventCard from "@/components/events/EventCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { getUpcomingEvents } from "@/lib/api/events";
import Reveal from "@/components/ui/Reveal";

export default async function EventsPreview() {
  const events = await getUpcomingEvents(3);

  return (
    <section id="events" className="bg-dots bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal><SectionHeading eyebrow="Stay connected" title="Upcoming events" /></Reveal>
          <Link href="/events" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary">
            View all <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {events.length === 0 ? (
          <EmptyState title="No upcoming events" text="New alumni events will be shared here as they are announced." />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event, index) => (
              <Reveal key={event.id} delay={(index % 4) as 0 | 1 | 2 | 3}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
