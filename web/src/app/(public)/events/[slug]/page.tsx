import { notFound } from "next/navigation";
import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import DateText from "@/components/shared/DateText";
import PageHeader from "@/components/shared/PageHeader";
import RichText from "@/components/shared/RichText";
import { getEventBySlug } from "@/lib/api/events";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import EventActions from "@/components/events/EventActions";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  return pageMetadata(event?.title ?? "Event", event?.description ?? "Event details from the VITBAA community.");
}

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  return (
    <>
      <PageHeader title={event.title} subtitle={event.venue ?? undefined} />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Card className="interactive-card">
          <ContentImage
            src={event.bannerUrl}
            alt={event.title}
            className="aspect-video"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <p className="mt-5 text-sm font-medium text-primary">
            <DateText value={event.startDatetime} />
          </p>
          {event.endDatetime && (
            <p className="mt-1 text-sm text-muted">
              Ends <DateText value={event.endDatetime} />
            </p>
          )}
          {event.venue && (
            <p className="mt-3 text-sm text-muted">{event.venue}</p>
          )}
          <div className="mt-6 border-t border-line pt-6">
            <RichText text={event.description} />
          </div>
          <EventActions
            eventId={event.id}
            eventSlug={event.slug}
            registrationOpen={event.registrationOpen}
            feedbackOpen={event.feedbackOpen}
          />
        </Card>
      </article>
    </>
  );
}
