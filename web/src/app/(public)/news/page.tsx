import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import NewsCard from "@/components/news/NewsCard";
import { getPublishedNews, type PublicNewsItem } from "@/lib/api/content";
import Reveal from "@/components/ui/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Alert from "@/components/ui/Alert";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("News", "Updates and stories from the VIT Bhopal alumni community.");
}

export default async function NewsPage() {
  let news: PublicNewsItem[];
  try {
    news = await getPublishedNews();
  } catch (error) {
    console.error("Could not load published news.", error);
    return <><PageHeader showDashboardLink title="News" subtitle="Updates and stories from the VIT Bhopal alumni community." /><section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"><Alert type="error">News is temporarily unavailable. Please try again later.</Alert></section></>;
  }

  return (
    <>
      <PageHeader showDashboardLink
        title="News"
        subtitle="Updates and stories from the VIT Bhopal alumni community."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {news.length === 0 ? (
          <EmptyState
            title="No news to share yet"
            text="Check back soon for the latest VITBAA updates."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {news.map((item, index) => <Reveal key={item.id} delay={(index % 4) as 0 | 1 | 2 | 3}><NewsCard item={item} /></Reveal>)}
          </div>
        )}
      </section>
    </>
  );
}
