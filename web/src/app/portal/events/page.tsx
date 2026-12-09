import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { getUpcomingEvents } from "@/lib/api/events";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";

export default async function PortalEventsPage() {
  const events = await getUpcomingEvents();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-ink">Upcoming events</h1>
        <p className="mt-1 text-sm text-muted">Discover what’s happening across the VITBAA community.</p>
      </header>
      {events.length === 0 ? (
        <EmptyState Icon={CalendarDays} title="No upcoming events" text="New alumni events will be listed here as they are announced." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {events.map((event) => (
            <Card key={event.id}>
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><CalendarDays size={21} aria-hidden="true" /></span>
                <div className="min-w-0">
                  <h2 className="line-clamp-2 text-lg font-semibold text-ink">{event.title}</h2>
                  {event.startDatetime && <p className="mt-2 text-sm text-muted">{new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(event.startDatetime))}</p>}
                  {event.venue && <p className="mt-2 flex items-start gap-2 text-sm text-muted"><MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{event.venue}</p>}
                  {event.description && <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{event.description}</p>}
                  <Link href={`/events/${event.slug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary hover:text-primary-dark">Event details</Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
