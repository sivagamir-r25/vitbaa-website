export default function Skeleton({
  width = "100%",
  height = "1rem",
}: {
  width?: string | number;
  height?: string | number;
}) {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse rounded-xl bg-line/70"
      style={{ width, height }}
    />
  );
}
