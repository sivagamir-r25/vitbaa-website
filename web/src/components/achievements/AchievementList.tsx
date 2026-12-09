import { getFileUrl } from "@/lib/files";
import type { AchievementRecord } from "@/lib/types";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";
import Badge from "@/components/ui/Badge";
import { Award } from "lucide-react";

export default function AchievementList({ items }: { items: AchievementRecord[] }) {
  if (!items.length) return <EmptyState Icon={Award} title="No achievements yet" text="Share your achievements with the alumni community." />;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <Card key={item.id}>
          <div className="flex items-start justify-between gap-3"><h2 className="text-lg font-semibold text-ink">{item.title}</h2><Badge status={item.status} /></div>
          {item.details && <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted">{item.details}</p>}
          <p className="mt-3 text-xs text-muted">{new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }).format(new Date(item.date_created))}</p>
          <FileLink id={item.image} label="Achievement image" />
          <FileLink id={item.certificate} label="Certificate" />
        </Card>
      ))}
    </div>
  );
}

function FileLink({ id, label }: { id: string | null; label: string }) {
  const url = getFileUrl(id);
  return url ? <a href={url} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center pr-4 text-sm font-semibold text-primary">{label}</a> : null;
}
