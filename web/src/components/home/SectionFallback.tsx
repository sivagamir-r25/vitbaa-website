import Skeleton from "@/components/ui/Skeleton";

export default function SectionFallback() {
  return (
    <div role="status" className="mx-auto max-w-6xl space-y-4 px-4 py-12 sm:px-6 lg:px-8">
      <Skeleton width="12rem" height="1.25rem" />
      <Skeleton width="22rem" height="2rem" />
      <div className="grid gap-4 pt-3 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton height="8rem" />
        <Skeleton height="8rem" />
        <Skeleton height="8rem" />
      </div>
    </div>
  );
}
