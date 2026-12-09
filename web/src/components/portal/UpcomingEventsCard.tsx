"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { getUpcomingEvents, type Event } from "@/lib/api/events";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";
import Skeleton from "@/components/ui/Skeleton";
import Alert from "@/components/ui/Alert";

export default function UpcomingEventsCard({
  onCount,
}: {
  onCount: (count: number) => void;
}) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getUpcomingEvents().then((items) => {
      if (!active) return;
      setEvents(items.slice(0, 3));
      onCount(items.length);
    }).catch(() => {
      if (active) setError("Could not load upcoming events.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [onCount]);

  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <div><h2 className="text-lg font-semibold text-ink">Upcoming events</h2><p className="mt-1 text-sm text-muted">Connect with alumni at what’s next.</p></div>
        <Link href="/portal/events" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:text-primary-dark">View all</Link>
      </div>
      {loading ? <div role="status" aria-label="Loading events" className="mt-4 space-y-4"><Skeleton height="3rem" /><Skeleton height="3rem" /><Skeleton height="3rem" /></div> : error ? <Alert type="error">{error}</Alert> : events.length === 0 ? (
        <div className="mt-4"><EmptyState title="No upcoming events" text="New events will be listed here." /></div>
      ) : (
        <ul className="mt-4 divide-y divide-line">
          {events.map((event) => (
            <li key={event.id} className="flex gap-3 py-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><CalendarDays size={18} aria-hidden="true" /></span>
              <div className="min-w-0"><Link href={`/events/${event.slug}`} className="line-clamp-2 text-sm font-semibold text-ink hover:text-primary">{event.title}</Link><p className="mt-1 flex items-start gap-1.5 text-xs text-muted"><MapPin size={14} className="mt-0.5 shrink-0" />{event.venue}</p></div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
