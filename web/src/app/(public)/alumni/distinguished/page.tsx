import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import RichText from "@/components/shared/RichText";
import { getDistinguished } from "@/lib/api/alumni";
import Reveal from "@/components/ui/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("Distinguished Alumni", "Celebrate the accomplishments of VIT Bhopal graduates.");
}

export default async function DistinguishedAlumniPage() {
  const alumni = await getDistinguished();

  return (
    <>
      <PageHeader
        title="Distinguished alumni"
        subtitle="Celebrating the accomplishments of VIT Bhopal graduates."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {alumni.length === 0 ? (
          <EmptyState
            title="No distinguished alumni listed"
            text="Profiles will be added as they are shared by the community."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {alumni.map((person, index) => (
              <Reveal key={person.id} delay={(index % 4) as 0 | 1 | 2 | 3}>
              <Card className="h-full">
                <ContentImage src={person.photoUrl} alt={person.name} className="aspect-video" />
                <h2 className="mt-4 line-clamp-2 text-lg font-semibold text-ink">
                  {person.name}
                </h2>
                {person.category && (
                  <p className="mt-1 line-clamp-1 text-sm font-medium text-primary">
                    {person.category}
                  </p>
                )}
                {person.batch && (
                  <p className="mt-1 line-clamp-1 text-sm text-muted">Batch {person.batch}</p>
                )}
                <div className="mt-3 line-clamp-5">
                  <RichText text={person.description} />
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
