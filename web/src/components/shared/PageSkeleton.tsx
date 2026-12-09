import Skeleton from "@/components/ui/Skeleton";

export default function PageSkeleton() {
  return (
    <div aria-label="Loading content" className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <Skeleton height="12rem" />
      <div className="space-y-3">
        <Skeleton width="12rem" height="1rem" />
        <Skeleton width="22rem" height="2rem" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton height="20rem" />
        <Skeleton height="20rem" />
        <Skeleton height="20rem" />
      </div>
    </div>
  );
}
