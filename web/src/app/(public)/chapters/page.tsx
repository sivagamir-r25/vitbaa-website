import ChapterCard from "@/components/chapters/ChapterCard";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { getChapters } from "@/lib/api/chapters";
import Reveal from "@/components/ui/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("Alumni Chapters", "Find VIT Bhopal alumni chapters around the world.");
}

export default async function ChaptersPage() {
  const chapters = await getChapters();

  return (
    <>
      <PageHeader
        title="Alumni chapters"
        subtitle="Meet VIT Bhopal alumni in your city and region."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {chapters.length === 0 ? (
          <EmptyState
            title="Chapter information is coming soon"
            text="We’re working on connecting alumni in more places."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {chapters.map((chapter, index) => (
              <Reveal key={chapter.id} delay={(index % 4) as 0 | 1 | 2 | 3}><ChapterCard chapter={chapter} /></Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
