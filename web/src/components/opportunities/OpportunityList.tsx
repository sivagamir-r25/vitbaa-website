import type { OpportunityRecord } from "@/lib/types";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";
import Badge from "@/components/ui/Badge";
import { BriefcaseBusiness } from "lucide-react";

export default function OpportunityList({ items }: { items: OpportunityRecord[] }) {
  if (!items.length) return <EmptyState Icon={BriefcaseBusiness} title="No opportunities available" text="Approved opportunities shared by the community will appear here." />;
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{items.map((item) => (
    <Card key={item.id}>
      <div className="flex items-start justify-between gap-3"><h2 className="text-lg font-semibold text-ink">{item.title}</h2><Badge status={item.status} /></div>
      <p className="mt-1 text-sm capitalize text-primary">{item.type.replaceAll("_", " ")}</p>
      {item.organization && <p className="mt-2 text-sm font-medium text-ink">{item.organization}</p>}
      <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted">{item.description}</p>
      {item.expiry_date && <p className="mt-3 text-xs text-muted">Expires {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }).format(new Date(item.expiry_date))}</p>}
      {item.external_url && <a href={item.external_url} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary">View opportunity</a>}
    </Card>
  ))}</div>;
}
