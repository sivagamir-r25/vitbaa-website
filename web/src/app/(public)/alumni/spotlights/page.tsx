import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import RichText from "@/components/shared/RichText";
import { getSpotlights } from "@/lib/api/alumni";
import Reveal from "@/components/ui/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("Alumni Spotlights", "Stories and achievements from the VIT Bhopal alumni community.");
}

export default async function AlumniSpotlightsPage() {
  const spotlights = await getSpotlights();

  return (
    <>
      <PageHeader
        title="Alumni spotlights"
        subtitle="Stories and achievements from the VIT Bhopal alumni community."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {spotlights.length === 0 ? (
          <EmptyState
            title="No alumni spotlights yet"
            text="Alumni stories will appear here when they are published."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {spotlights.map((item, index) => (
              <Reveal key={item.id} delay={(index % 4) as 0 | 1 | 2 | 3}>
              <Card className="h-full">
                <ContentImage src={item.photoUrl} alt={item.alumniName} className="aspect-video" />
                <h2 className="mt-4 line-clamp-2 text-lg font-semibold text-ink">
                  {item.alumniName}
                </h2>
                <p className="mt-1 line-clamp-2 text-sm font-medium text-primary">{item.title}</p>
                {item.company && (
                  <p className="mt-1 line-clamp-1 text-sm text-muted">{item.company}</p>
                )}
                <div className="mt-3 line-clamp-5">
                  <RichText text={item.summary || item.story} />
                </div>
              </Card>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
