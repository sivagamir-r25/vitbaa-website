import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import DateText from "@/components/shared/DateText";
import type { Event } from "@/lib/api/events";

export default function EventCard({ event }: { event: Event }) {
  return (
    <Card className="h-full">
      <ContentImage src={event.bannerUrl} alt={event.title} className="aspect-video" />
      <p className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
        <CalendarDays size={17} aria-hidden="true" />
        <DateText value={event.startDatetime} />
      </p>
      <h2 className="mt-4 line-clamp-2 text-lg font-semibold text-ink">{event.title}</h2>
      {event.venue && (
        <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-muted">
          <MapPin size={16} className="mt-1 shrink-0" aria-hidden="true" />
          <span className="line-clamp-2">{event.venue}</span>
        </p>
      )}
      <Link
        href={`/events/${event.slug}`}
        className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:text-primary-dark"
      >
        Event details
      </Link>
    </Card>
  );
}
