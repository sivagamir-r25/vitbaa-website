import Skeleton from "@/components/ui/Skeleton";

export default function PublicLoading() {
  return (
    <main aria-label="Loading page" className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <Skeleton height="12rem" />
      <Skeleton width="14rem" height="2rem" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton height="18rem" />
        <Skeleton height="18rem" />
        <Skeleton height="18rem" />
      </div>
    </main>
  );
}
