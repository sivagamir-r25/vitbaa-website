import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import DateText from "@/components/shared/DateText";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { getNewsletters } from "@/lib/api/newsletters";
import Reveal from "@/components/ui/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("Newsletters", "Read newsletters and updates from VITBAA.");
}

export default async function NewslettersPage() {
  const newsletters = await getNewsletters();

  return (
    <>
      <PageHeader
        title="Newsletters"
        subtitle="Catch up on updates and stories from VITBAA."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {newsletters.length === 0 ? (
          <EmptyState
            title="No newsletters available"
            text="New issues will appear here when they are published."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {newsletters.map((newsletter, index) => (
              <Reveal key={newsletter.id} delay={(index % 4) as 0 | 1 | 2 | 3}>
              <Card className="h-full">
                <ContentImage
                  src={newsletter.coverImageUrl}
                  alt={newsletter.title}
                  className="aspect-video"
                />
                <h2 className="mt-4 line-clamp-2 font-semibold text-ink">
                  {newsletter.title}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  <DateText value={newsletter.issueDate} />
                </p>
                {newsletter.pdfUrl && (
                  <Button
                    href={newsletter.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    className="mt-5"
                  >
                    Open PDF
                  </Button>
                )}
              </Card>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
