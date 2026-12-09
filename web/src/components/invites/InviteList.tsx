import type { AlumniInviteRecord } from "@/lib/types";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";
import Badge from "@/components/ui/Badge";
import { MailPlus } from "lucide-react";

export default function InviteList({ items }: { items: AlumniInviteRecord[] }) {
  if (!items.length) return <EmptyState Icon={MailPlus} title="No invitations yet" text="Invited email addresses and their status will appear here." />;
  return <ul className="grid gap-3 sm:grid-cols-2">{items.map((item) => <li key={item.id}>
    <Card className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-4">
      <span className="break-all text-sm font-medium text-ink">{item.email}</span>
      <Badge status={item.status} />
    </Card>
  </li>)}</ul>;
}
