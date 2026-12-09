import { getFileUrl } from "@/lib/files";
import type { AlumniRequestRecord } from "@/lib/types";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";
import Badge from "@/components/ui/Badge";
import { ClipboardList } from "lucide-react";

export default function RequestList({ items }: { items: AlumniRequestRecord[] }) {
  if (!items.length) return <EmptyState Icon={ClipboardList} title="No requests yet" text="Your requests and their statuses will appear here." />;
  return <div className="grid gap-4 md:grid-cols-2">{items.map((item) => {
    const attachment = getFileUrl(item.attachment);
    return <Card key={item.id}>
      <div className="flex flex-wrap items-start justify-between gap-3"><h2 className="font-semibold text-ink">{item.subject}</h2><Badge status={item.status} /></div>
      <p className="mt-1 text-xs capitalize text-muted">{item.request_type.replaceAll("_", " ")}</p>
      <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted">{item.message}</p>
      <p className="mt-3 text-xs text-muted">{new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }).format(new Date(item.date_created))}</p>
      {attachment && <a href={attachment} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary">Open attachment</a>}
    </Card>;
  })}</div>;
}
