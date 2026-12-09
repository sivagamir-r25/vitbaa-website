import { notFound } from "next/navigation";
import ContentImage from "@/components/shared/ContentImage";
import DateText from "@/components/shared/DateText";
import PageHeader from "@/components/shared/PageHeader";
import { getPublishedNewsBySlug, sanitizeNewsText, type PublicNewsItem } from "@/lib/api/content";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import Card from "@/components/ui/Card";
import Alert from "@/components/ui/Alert";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let item: PublicNewsItem | null;
  try {
    item = await getPublishedNewsBySlug(slug);
  } catch (error) {
    console.error("Could not load the requested news article.", error);
    return pageMetadata("VITBAA News", "Stories from the VITBAA community.");
  }
  return pageMetadata(item?.title ?? "VITBAA News", item?.excerpt ?? "Stories from the VITBAA community.");
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let item: PublicNewsItem | null;
  try {
    item = await getPublishedNewsBySlug(slug);
  } catch (error) {
    console.error("Could not load the requested news article.", error);
    return <><PageHeader showDashboardLink title="VITBAA News" subtitle="Stories from our community." /><section className="mx-auto max-w-3xl px-4 py-12 sm:px-6"><Alert type="error">This story is temporarily unavailable. Please try again later.</Alert></section></>;
  }
  if (!item) notFound();

  return (
    <>
      <PageHeader showDashboardLink title="VITBAA News" subtitle="Stories from our community." />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Card className="interactive-card">
        <p className="text-sm text-muted"><DateText value={item.publishDate} /></p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
          {item.title}
        </h1>
        {item.excerpt && (
          <p className="mt-5 text-lg leading-8 text-muted">{item.excerpt}</p>
        )}
        <ContentImage
          src={item.imageUrl}
          alt={item.title}
          className="mt-8 aspect-video"
          sizes="(max-width: 768px) 100vw, 768px"
        />
        <div className="mt-8 border-t border-line pt-8">
          <p className="whitespace-pre-line text-sm leading-7 text-muted">{sanitizeNewsText(item.body)}</p>
        </div>
        </Card>
      </article>
    </>
  );
}
