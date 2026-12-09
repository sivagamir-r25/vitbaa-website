import { notFound } from "next/navigation";
import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { getPublishedAlbum, getPublishedAlbumImages, type PublicAlbum, type PublicGalleryImage } from "@/lib/api/content";
import GalleryLightbox from "@/components/gallery/GalleryLightbox";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Alert from "@/components/ui/Alert";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ albumId: string }>;
}): Promise<Metadata> {
  const { albumId } = await params;
  let album: PublicAlbum | null;
  try {
    album = await getPublishedAlbum(albumId);
  } catch (error) {
    console.error("Could not load the requested gallery album metadata.", error);
    return pageMetadata("Gallery Album", "Photos from the VITBAA community.");
  }
  return pageMetadata(album?.title ?? "Gallery Album", album?.description ?? "Photos from the VITBAA community.");
}

export default async function GalleryAlbumPage({
  params,
}: {
  params: Promise<{ albumId: string }>;
}) {
  const { albumId } = await params;
  let album: PublicAlbum | null;
  try {
    album = await getPublishedAlbum(albumId);
  } catch (error) {
    console.error("Could not load the requested gallery album.", error);
    return <><PageHeader showDashboardLink title="Gallery" subtitle="Memories and moments from the VITBAA community." /><section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"><Alert type="error">This album is temporarily unavailable. Please try again later.</Alert></section></>;
  }
  if (!album) notFound();

  let images: PublicGalleryImage[];
  try {
    images = await getPublishedAlbumImages(album.id);
  } catch (error) {
    console.error("Could not load photos for this gallery album.", error);
    return <><PageHeader showDashboardLink title={album.title} subtitle={album.description ?? undefined} /><section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"><Alert type="error">Photos in this album are temporarily unavailable. Please try again later.</Alert></section></>;
  }

  return (
    <>
      <PageHeader showDashboardLink title={album.title} subtitle={album.description ?? undefined} />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {images.length === 0 ? (
          <EmptyState
            title="No photos in this album"
            text="Photos for this album are not available yet."
          />
        ) : (
          <GalleryLightbox images={images} albumTitle={album.title} />
        )}
      </section>
    </>
  );
}
