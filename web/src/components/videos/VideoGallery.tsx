"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import Card from "@/components/ui/Card";
import type { PublicVideo } from "@/lib/api/content";

function youtubeEmbedUrl(value: string): string | null {
  try {
    const url = new URL(value);
    let id: string | null = null;
    if (url.hostname === "youtu.be" || url.hostname === "www.youtu.be") id = url.pathname.split("/").filter(Boolean)[0] ?? null;
    if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
      id = url.pathname === "/watch" ? url.searchParams.get("v") : url.pathname.split("/").filter(Boolean).at(-1) ?? null;
    }
    return id && /^[\w-]{11}$/.test(id) ? `https://www.youtube.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

export default function VideoGallery({ videos }: { videos: PublicVideo[] }) {
  const [selected, setSelected] = useState<PublicVideo | null>(null);
  const embedUrl = selected?.videoUrl ? youtubeEmbedUrl(selected.videoUrl) : null;
  useEffect(() => {
    if (!selected) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  return <>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {videos.map((video) => <Card key={video.id} className="h-full">
        <button type="button" onClick={() => video.videoUrl && setSelected(video)} disabled={!video.videoUrl} aria-label={`Play ${video.title}`} className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-surface focus-visible:outline-offset-2 disabled:cursor-not-allowed">
          {video.thumbnailUrl && <Image src={video.thumbnailUrl} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform group-hover:scale-105" />}
          <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-white transition group-hover:bg-black/40">{video.videoUrl ? <span className="flex size-14 items-center justify-center rounded-full bg-primary"><Play fill="currentColor" size={22} /></span> : <span className="rounded-full bg-ink/80 px-4 py-2 text-sm">Unavailable</span>}</span>
        </button>
        {video.category && <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary">{video.category}</p>}
        <h2 className="mt-3 line-clamp-2 text-lg font-semibold text-ink">{video.title}</h2>
        <button type="button" onClick={() => video.videoUrl && setSelected(video)} disabled={!video.videoUrl} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary disabled:cursor-not-allowed disabled:text-muted">
          {video.videoUrl ? "Watch video" : "Video link unavailable"}{video.videoUrl && <Play size={15} aria-hidden="true" />}
        </button>
      </Card>)}
    </div>
    {selected && <div role="dialog" aria-modal="true" aria-label={selected.title} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4" onClick={() => setSelected(null)}>
      <div className="w-full max-w-4xl rounded-2xl bg-white p-3 sm:p-5" onClick={(event) => event.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-4"><h2 className="font-semibold text-ink">{selected.title}</h2><button type="button" aria-label="Close video" onClick={() => setSelected(null)} className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface"><X /></button></div>
        {embedUrl ? <div className="aspect-video overflow-hidden rounded-xl bg-black"><iframe src={embedUrl} title={selected.title} className="size-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> : <p role="alert" className="rounded-xl bg-rose-50 p-4 text-sm text-rose-800">This video link is not a valid YouTube URL.</p>}
      </div>
    </div>}
  </>;
}
