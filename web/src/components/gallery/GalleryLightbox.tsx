"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PublicGalleryImage } from "@/lib/api/content";
import EmptyState from "@/components/shared/EmptyState";

export default function GalleryLightbox({
  images,
  albumTitle,
}: {
  images: PublicGalleryImage[];
  albumTitle: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const photos = images.filter((image): image is PublicGalleryImage & { imageUrl: string } => Boolean(image.imageUrl));

  useEffect(() => {
    if (selected === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") setSelected((value) => value === null ? null : (value + 1) % photos.length);
      if (event.key === "ArrowLeft") setSelected((value) => value === null ? null : (value - 1 + photos.length) % photos.length);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, photos.length]);

  if (!photos.length) return <EmptyState title="No photos in this album" text="Photos for this album are not available yet." />;
  const photo = selected === null ? null : photos[selected];
  return <>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((image, index) => <button key={image.id} type="button" onClick={() => setSelected(index)} aria-label={`View ${image.caption || `photo ${index + 1}`}`} className="group min-w-0 overflow-hidden rounded-2xl border border-line bg-white p-2 text-left shadow-sm transition hover:border-primary focus-visible:outline-offset-2">
        <span className="relative block aspect-square overflow-hidden rounded-xl bg-surface">
          <Image src={image.imageUrl} alt={image.caption || albumTitle} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform group-hover:scale-105" />
        </span>
        {image.caption && <span className="block truncate px-2 py-3 text-sm text-muted">{image.caption}</span>}
      </button>)}
    </div>
    {photo && <div role="dialog" aria-modal="true" aria-label={`${albumTitle} photo viewer`} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={() => setSelected(null)}>
      <button type="button" aria-label="Close photo viewer" onClick={() => setSelected(null)} className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"><X /></button>
      {photos.length > 1 && <>
        <button type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setSelected((selected! - 1 + photos.length) % photos.length); }} className="absolute left-2 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"><ChevronLeft /></button>
        <button type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setSelected((selected! + 1) % photos.length); }} className="absolute right-2 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"><ChevronRight /></button>
      </>}
      <figure className="relative flex h-full w-full max-w-6xl flex-col items-center justify-center gap-3" onClick={(event) => event.stopPropagation()}>
        <div className="relative min-h-0 w-full flex-1">
          <Image src={photo.imageUrl} alt={photo.caption || albumTitle} fill sizes="100vw" className="object-contain" />
        </div>
        {photo.caption && <figcaption className="text-center text-sm text-white">{photo.caption}</figcaption>}
      </figure>
    </div>}
  </>;
}
