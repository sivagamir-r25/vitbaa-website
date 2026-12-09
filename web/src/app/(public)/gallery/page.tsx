import Link from "next/link";
import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import DateText from "@/components/shared/DateText";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { getPublishedAlbums, type PublicAlbum } from "@/lib/api/content";
import Reveal from "@/components/ui/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Alert from "@/components/ui/Alert";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("Gallery", "Memories and moments from the VITBAA community.");
}

export default async function GalleryPage() {
  let albums: PublicAlbum[];
  try {
    albums = await getPublishedAlbums();
  } catch (error) {
    console.error("Could not load published gallery albums.", error);
    return <><PageHeader showDashboardLink title="Gallery" subtitle="Memories and moments from the VITBAA community." /><section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"><Alert type="error">The gallery is temporarily unavailable. Please try again later.</Alert></section></>;
  }

  return (
    <>
      <PageHeader showDashboardLink
        title="Gallery"
        subtitle="Memories and moments from the VITBAA community."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {albums.length === 0 ? (
          <EmptyState
            title="No photo albums yet"
            text="Photos from alumni events will be shared here."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {albums.map((album, index) => (
              <Reveal key={album.id} delay={(index % 4) as 0 | 1 | 2 | 3}>
              <Link href={`/gallery/${album.id}`}>
                <Card className="interactive-card h-full">
                  <ContentImage src={album.coverImageUrl} alt={album.title} className="aspect-video" />
                  <h2 className="mt-4 line-clamp-2 font-semibold text-ink">{album.title}</h2>
                  <p className="mt-2 text-sm text-muted">
                    <DateText value={album.eventDate} />
                  </p>
                  {album.description && (
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                      {album.description}
                    </p>
                  )}
                </Card>
              </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
