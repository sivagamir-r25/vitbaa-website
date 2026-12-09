import Image from "next/image";

export default function ContentImage({
  src,
  alt,
  className = "aspect-video",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  if (!src) {
    return <div aria-hidden="true" className={`overflow-hidden rounded-xl bg-surface ${className}`} />;
  }

  return (
    <div className={`relative overflow-hidden rounded-xl bg-surface ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjUiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjUiIGZpbGw9IiNmNmY3ZmIi8+PC9zdmc+"
        className="object-cover"
      />
    </div>
  );
}
