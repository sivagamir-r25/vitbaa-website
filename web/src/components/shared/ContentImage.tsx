import Image from "next/image";

export default function ContentImage({
  src,
  alt,
  className = "aspect-video",
  sizes = "(max-width: 768px) 100vw, 50vw",
  unoptimized = false,
}: {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  unoptimized?: boolean;
}) {
  if (!src) {
    return <div aria-hidden="true" className={`overflow-hidden rounded-xl bg-surface ${className}`} />;
  }

  const isLocalDirectusAsset =
    process.env.NODE_ENV === "development" &&
    /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?\/assets\//i.test(src);

  return (
    <div className={`relative overflow-hidden rounded-xl bg-surface ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={unoptimized || isLocalDirectusAsset}
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjUiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjUiIGZpbGw9IiNmNmY3ZmIi8+PC9zdmc+"
        className="object-cover"
      />
    </div>
  );
}
