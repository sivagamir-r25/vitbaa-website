import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import EmptyState from "@/components/shared/EmptyState";
import SectionHeading from "@/components/ui/SectionHeading";
import { getSpotlights } from "@/lib/api/alumni";
import Reveal from "@/components/ui/Reveal";

export default async function Spotlights() {
  const spotlights = (await getSpotlights()).slice(0, 3);

  return (
    <section id="notable-alumni" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Where they are now" title="Notable alumni" text="Celebrating alumni making an impact in industry, research, and communities around the world." />
          <Link href="/alumni/spotlights" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-primary">
            View all <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {spotlights.length === 0 ? (
          <EmptyState title="Spotlight archive" text="Alumni stories and notable profiles will appear here when verified community content is available." />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {spotlights.map((person, index) => (
              <Reveal key={person.id} delay={(index % 4) as 0 | 1 | 2 | 3}>
              <Card className="h-full border-l-4 border-l-accent">
                <ContentImage src={person.photoUrl} alt={person.alumniName} className="aspect-[4/3]" />
                <h3 className="mt-4 text-lg font-semibold text-ink">{person.alumniName}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{person.title}</p>
                {person.company && <p className="mt-1 text-sm text-muted">{person.company}</p>}
                {(person.summary || person.story) && <p className="mt-4 text-base italic leading-7 text-muted">“{person.summary || person.story}”</p>}
              </Card>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
