import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import ContentImage from "@/components/shared/ContentImage";
import { getChapterBySlug } from "@/lib/api/chapters";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Reveal from "@/components/ui/Reveal";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const chapter = await getChapterBySlug(slug);
  return pageMetadata(chapter?.name ?? "Alumni Chapter", chapter?.description ?? "Details for a VIT Bhopal alumni chapter.");
}

export default async function ChapterDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = await getChapterBySlug(slug);
  if (!chapter) notFound();

  const location = [chapter.city, chapter.country].filter(Boolean).join(", ");

  return (
    <>
      <PageHeader title={chapter.name} subtitle={chapter.description ?? undefined} />
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6">
        <Card>
          <ContentImage
            src={chapter.imageUrl}
            alt={chapter.name}
            className="aspect-video"
          />
          {location && (
            <p className="mt-5 flex items-center gap-2 text-sm text-muted">
              <MapPin size={17} aria-hidden="true" />
              {location}
            </p>
          )}
          {chapter.contactEmail && (
            <>
              <h2 className="mt-6 text-lg font-semibold text-ink">
                Contact the chapter
              </h2>
              <a
                href={`mailto:${chapter.contactEmail}`}
                className="mt-2 inline-flex break-all text-sm font-medium text-primary hover:text-primary-dark"
              >
                {chapter.contactEmail}
              </a>
            </>
          )}
        </Card>
        <section>
          <h2 className="mb-4 text-xl font-semibold text-ink">Chapter members</h2>
          {!chapter.members?.length ? (
            <EmptyState
              title="No chapter members listed"
              text="Member details are not available yet."
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {chapter.members.map((member, index) => (
                    <Reveal key={member.id} delay={(index % 4) as 0 | 1 | 2 | 3}>
                    <Card className="h-full">
                  <h3 className="font-semibold text-ink">{member.name}</h3>
                  {member.chapterRole && (
                    <p className="mt-1 text-sm font-medium text-primary">
                      {member.chapterRole}
                    </p>
                  )}
                  {member.designation && (
                    <p className="mt-2 text-sm text-muted">{member.designation}</p>
                  )}
                  {member.company && (
                    <p className="mt-1 text-sm text-muted">{member.company}</p>
                  )}
                </Card>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </section>
    </>
  );
}
