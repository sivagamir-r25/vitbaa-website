import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import DateText from "@/components/shared/DateText";
import type { PublicNewsItem } from "@/lib/api/content";

export default function NewsCard({ item }: { item: PublicNewsItem }) {
  return (
    <Card className="h-full">
      <ContentImage src={item.imageUrl} alt={item.title} className="aspect-video" />
      <p className="mt-4 text-sm text-muted">
        <DateText value={item.publishDate} />
      </p>
      <h2 className="mt-3 line-clamp-2 text-xl font-semibold text-ink">{item.title}</h2>
      {item.excerpt && (
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{item.excerpt}</p>
      )}
      <Link
        href={`/news/${item.slug}`}
        className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
      >
        Read story <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </Card>
  );
}
