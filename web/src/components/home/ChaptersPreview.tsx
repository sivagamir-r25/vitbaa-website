import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ChapterCard from "@/components/chapters/ChapterCard";
import EmptyState from "@/components/shared/EmptyState";
import SectionHeading from "@/components/ui/SectionHeading";
import { getChapters } from "@/lib/api/chapters";
import Reveal from "@/components/ui/Reveal";

export default async function ChaptersPreview() {
  const chapters = await getChapters(4);

  return (
    <section id="chapters" className="bg-dots bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <Reveal><SectionHeading eyebrow="Stay connected" title="Chapters Around the World" /></Reveal>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/chapters" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-primary">
              View all <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/portal/requests" className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-primary hover:text-primary-dark">
              Request a new chapter
            </Link>
          </div>
        </div>
        {chapters.length === 0 ? (
          <EmptyState title="Chapters coming soon" text="Regional alumni groups will be listed here." />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {chapters.map((chapter, index) => (
              <Reveal key={chapter.id} delay={(index % 4) as 0 | 1 | 2 | 3}>
                <ChapterCard chapter={chapter} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
