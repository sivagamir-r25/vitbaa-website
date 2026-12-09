import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import SectionHeading from "@/components/ui/SectionHeading";
import { getDistinguished } from "@/lib/api/alumni";
import Reveal from "@/components/ui/Reveal";
import EmptyState from "@/components/shared/EmptyState";

const awards = [
  {
    name: "Alumni Achievement Award",
    description:
      "Recognizing exceptional professional achievements and contributions to industry and society.",
  },
  {
    name: "Young Achiever Award",
    description:
      "Celebrating alumni under 40 who have made significant impacts early in their careers.",
  },
  {
    name: "Service Excellence Award",
    description:
      "Honoring alumni who have demonstrated outstanding service to VIT and the community.",
  },
];

export default async function DistinguishedAlumni() {
  const alumni = await getDistinguished();

  return (
    <section id="distinguished-alumni" className="bg-dots bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Making a difference" title="Distinguished alumni" />
          <Link href="/alumni/distinguished" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-primary">
            View all <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {alumni.length === 0 && (
          <div className="mb-5">
            <EmptyState title="Profiles coming soon" text="We look forward to sharing alumni stories here." />
          </div>
        )}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {awards.map((award, index) => (
            <Reveal key={award.name} delay={(index % 4) as 0 | 1 | 2 | 3}>
            <AwardCard award={award} alumni={alumni} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AwardCard({ award, alumni }: {
  award: (typeof awards)[number];
  alumni: Awaited<ReturnType<typeof getDistinguished>>;
}) {
  const recipients = alumni.filter(
    (person) => person.category?.trim().toLowerCase() === award.name.toLowerCase(),
  );
  return (
    <Card className="h-full min-w-0 border-t-[3px] border-t-accent">
      <h3 className="text-lg font-semibold text-ink">{award.name}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{award.description}</p>
      {recipients.length === 0 ? (
        <p className="mt-5 text-sm text-muted">No recipients published yet.</p>
      ) : (
        <ul className="mt-5 space-y-4 border-t border-line pt-4">
          {recipients.map((person) => (
            <li key={person.id} className="flex min-w-0 items-start gap-3">
              {person.photoUrl ? (
                <ContentImage src={person.photoUrl} alt={person.name} className="size-12 shrink-0 rounded-full" sizes="48px" />
              ) : (
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                  {person.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}
                </span>
              )}
              <div className="min-w-0">
                <p className="break-words font-semibold text-ink">{person.name}</p>
                {person.batch && <p className="mt-1 text-sm text-muted">Class of {person.batch}</p>}
                {person.description && <p className="mt-2 line-clamp-4 text-sm leading-6 text-muted">{person.description}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
