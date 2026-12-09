import Skeleton from "@/components/ui/Skeleton";

export default function PortalEventsLoading() {
  return (
    <div role="status" aria-label="Loading events" className="space-y-6">
      <Skeleton height="2.5rem" />
      <div className="grid gap-4 md:grid-cols-2">
        <Skeleton height="12rem" />
        <Skeleton height="12rem" />
        <Skeleton height="12rem" />
        <Skeleton height="12rem" />
      </div>
    </div>
  );
}
