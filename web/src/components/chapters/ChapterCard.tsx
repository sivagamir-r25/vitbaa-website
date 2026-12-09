import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Card from "@/components/ui/Card";
import ContentImage from "@/components/shared/ContentImage";
import type { Chapter } from "@/lib/api/chapters";

export default function ChapterCard({ chapter }: { chapter: Chapter }) {
  const location = [chapter.city, chapter.country].filter(Boolean).join(", ");

  return (
    <Card className="h-full">
      <ContentImage src={chapter.imageUrl} alt={chapter.name} className="aspect-video" />
      {location && (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted">
          <MapPin size={16} aria-hidden="true" />
          {location}
        </p>
      )}
      <h2 className="mt-3 line-clamp-2 text-lg font-semibold text-ink">{chapter.name}</h2>
      {chapter.description && (
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{chapter.description}</p>
      )}
      <Link
        href={`/chapters/${chapter.slug}`}
        className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
      >
        Chapter details <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </Card>
  );
}
