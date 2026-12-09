import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { getPublishedVideos, type PublicVideo } from "@/lib/api/content";
import VideoGallery from "@/components/videos/VideoGallery";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Alert from "@/components/ui/Alert";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("Videos", "Watch stories, conversations, and highlights from the VITBAA community.");
}

export default async function VideosPage() {
  let videos: PublicVideo[];
  try {
    videos = await getPublishedVideos();
  } catch (error) {
    console.error("Could not load published videos.", error);
    return <><PageHeader showDashboardLink title="Videos" subtitle="Watch stories, conversations, and highlights from our community." /><section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"><Alert type="error">Videos are temporarily unavailable. Please try again later.</Alert></section></>;
  }

  return (
    <>
      <PageHeader showDashboardLink
        title="Videos"
        subtitle="Watch stories, conversations, and highlights from our community."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {videos.length === 0 ? (
          <EmptyState
            title="No videos available"
            text="New videos from the VITBAA community will be posted here."
          />
        ) : (
          <VideoGallery videos={videos} />
        )}
      </section>
    </>
  );
}
