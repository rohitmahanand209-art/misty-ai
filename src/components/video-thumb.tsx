"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Film, Play } from "lucide-react";
import type { DemoVideo } from "@/lib/demo-data";
import { resolveSceneImage, resolveVideoBlob } from "@/lib/video-blobs";
import { cn } from "@/lib/utils";

const ASPECT_CLASS: Record<DemoVideo["aspect"], string> = {
  "16:9": "aspect-video",
  "9:16": "aspect-[9/16]",
  "1:1": "aspect-square",
};

type ThumbVideo = Pick<DemoVideo, "title" | "aspect" | "duration" | "gradient"> &
  Partial<Pick<DemoVideo, "id" | "source">>;

export function VideoThumb({
  video,
  className,
  aspect,
  gradient,
  interactive = true,
  controls = false,
}: {
  video?: ThumbVideo;
  className?: string;
  aspect?: DemoVideo["aspect"];
  gradient?: string;
  interactive?: boolean;
  controls?: boolean;
}) {
  const resolvedAspect = aspect ?? video?.aspect ?? "16:9";
  const background =
    gradient ??
    video?.gradient ??
    "linear-gradient(135deg,#fbbf24 0%,#f59e0b 50%,#d97706 100%)";
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const mediaId = video?.id;

  useEffect(() => {
    let cancelled = false;
    let createdVideo: string | null = null;
    let createdPoster: string | null = null;

    setFailed(false);
    setFrameReady(false);
    setPlaying(false);
    setVideoUrl(null);
    setPosterUrl(null);
    if (!mediaId) return;

    void (async () => {
      const [clip, still] = await Promise.all([
        resolveVideoBlob(mediaId),
        resolveSceneImage(mediaId),
      ]);
      if (cancelled) return;
      if (still) {
        createdPoster = URL.createObjectURL(still.blob);
        setPosterUrl(createdPoster);
      }
      if (clip) {
        createdVideo = URL.createObjectURL(clip.blob);
        setVideoUrl(createdVideo);
      }
    })();

    return () => {
      cancelled = true;
      if (createdVideo) URL.revokeObjectURL(createdVideo);
      if (createdPoster) URL.revokeObjectURL(createdPoster);
    };
  }, [mediaId]);

  const playable = Boolean(videoUrl) && !failed;
  const procedural = video?.source === "procedural";
  const expired = procedural && !playable;

  function handlePlay() {
    const element = videoRef.current;
    if (!element) return;
    element.muted = true;
    void element.play().catch(() => {});
  }

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-xl",
        ASPECT_CLASS[resolvedAspect],
        className,
      )}
      style={{
        // Always keep a real poster/gradient behind the video so a slow or
        // missing frame can never leave a bare gray surface.
        backgroundImage: posterUrl ? `url("${posterUrl}")` : background,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {playable ? (
        <>
          <video
            ref={videoRef}
            src={videoUrl ?? undefined}
            poster={posterUrl ?? undefined}
            muted
            playsInline
            loop
            autoPlay={!controls}
            controls={controls}
            preload="auto"
            onLoadedData={() => setFrameReady(true)}
            onCanPlay={() => setFrameReady(true)}
            onPlaying={() => setPlaying(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-200",
              frameReady ? "opacity-100" : "opacity-0",
            )}
          />
          {controls && !playing && (
            <button
              type="button"
              onClick={handlePlay}
              aria-label="Play video"
              className="absolute left-1/2 top-1/2 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              <Play className="ml-0.5 size-6 fill-white text-white" />
            </button>
          )}
        </>
      ) : (
        <>
          {!posterUrl && (
            <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(255,255,255,.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.18)_1px,transparent_1px)] [background-size:28px_28px]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={cn(
                  "grid size-12 place-items-center rounded-full border border-white/30 bg-white/15 backdrop-blur-sm transition",
                  interactive && "group-hover:scale-110 group-hover:bg-white/25",
                )}
              >
                {expired ? (
                  <Film className="size-5 text-white/85" />
                ) : (
                  <Play className="ml-0.5 size-5 fill-white text-white" />
                )}
              </span>
              {expired && (
                <span className="rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-medium text-white/85 backdrop-blur-sm">
                  Render expired
                </span>
              )}
            </div>
          </div>
        </>
      )}
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/35 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-white/85 backdrop-blur-sm">
        <Film className="size-3" />
        {procedural
          ? playable
            ? posterUrl
              ? "AI still · simulated motion"
              : "Abstract render"
            : "Render expired"
          : "Demo preview"}
      </div>
      <div className="absolute bottom-3 right-3 rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] font-medium text-white/90">
        0:{(video?.duration ?? 8).toString().padStart(2, "0")}
      </div>
    </div>
  );
}

export function VideoCard({ video }: { video: DemoVideo }) {
  return (
    <Link
      href={`/videos/${video.id}`}
      className="group flex flex-col gap-3 rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-3 transition hover:-translate-y-0.5 hover:border-amber-500/60 hover:bg-[#fff2c4]"
    >
      <VideoThumb video={video} />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-[#3f3000]">{video.title}</p>
        <p className="mt-1 line-clamp-1 text-xs text-[#4a3800]/45">{video.prompt}</p>
      </div>
      <div className="flex items-center justify-between text-[11px] text-[#4a3800]/45">
        <span className="rounded-full border border-[#d9b45a]/50 bg-[#f3d98b]/5 px-2 py-0.5">
          {video.style}
        </span>
        <span>
          {new Date(video.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          })}
        </span>
      </div>
    </Link>
  );
}
