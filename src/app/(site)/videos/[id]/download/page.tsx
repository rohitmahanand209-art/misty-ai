"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Download,
  FileText,
  ImageDown,
  Info,
  Lock,
  MonitorPlay,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { VideoThumb } from "@/components/video-thumb";
import { getVideo } from "@/lib/demo-store";
import {
  formatBytes,
  getVideoBlob,
  resolveSceneImage,
  resolveVideoBlob,
  videoExtension,
} from "@/lib/video-blobs";
import { MODE_LABELS, type DemoVideo } from "@/lib/demo-data";
import { detectCharacterAction } from "@/lib/motion-intent";
import { exportQualityOptions } from "@/lib/video-providers";
import { cn } from "@/lib/utils";

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
): number {
  const words = text.split(/\s+/);
  let line = "";
  let lines = 0;
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight);
      line = words[i];
      lines += 1;
      if (lines >= maxLines) return lines;
    } else {
      line = test;
    }
  }
  if (line && lines < maxLines) {
    ctx.fillText(line, x, y + lines * lineHeight);
    lines += 1;
  }
  return lines;
}

export default function DownloadPage() {
  const params = useParams<{ id: string }>();
  const [video, setVideo] = useState<DemoVideo | null>(null);
  const [ready, setReady] = useState(false);
  const [quality, setQuality] = useState("actual");
  const [copied, setCopied] = useState(false);
  const [clip, setClip] = useState<{
    url: string;
    mime: string;
    size: number;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    let createdUrl: string | null = null;

    setVideo(getVideo(params.id) ?? null);
    setClip(null);

    void (async () => {
      const resolved = await resolveVideoBlob(params.id);
      if (cancelled) return;
      if (resolved) {
        createdUrl = URL.createObjectURL(resolved.blob);
        setClip({ url: createdUrl, mime: resolved.mime, size: resolved.size });
      } else {
        const remote = getVideoBlob(params.id);
        if (remote?.remote) {
          setClip({ url: remote.url, mime: remote.mime, size: remote.size });
        }
      }
      setReady(true);
    })();

    return () => {
      cancelled = true;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [params.id]);

  if (!ready) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="h-64 animate-pulse rounded-2xl bg-[#f3d98b]/5" />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-xl font-semibold text-[#3f3000]">Video not found</h1>
        <p className="mt-2 text-sm text-[#4a3800]/45">
          The demo project you tried to download is no longer available.
        </p>
        <Button asChild className="mt-5 rounded-xl brand-gradient text-[#3f3000]">
          <Link href="/my-videos">Back to My Videos</Link>
        </Button>
      </div>
    );
  }

  const activeVideo = video;
  const qualityOptions = exportQualityOptions(activeVideo.aspect);

  async function downloadPoster() {
    const aspect = activeVideo.aspect;
    const width = aspect === "9:16" ? 720 : aspect === "1:1" ? 900 : 1280;
    const height = aspect === "9:16" ? 1280 : aspect === "1:1" ? 900 : 720;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      toast.error("Could not create the poster in this browser.");
      return;
    }

    const scene = await resolveSceneImage(activeVideo.id);
    let paintedScene = false;
    if (scene) {
      const sceneUrl = URL.createObjectURL(scene.blob);
      try {
        const image = await new Promise<HTMLImageElement>((resolve, reject) => {
          const element = new Image();
          element.onload = () => resolve(element);
          element.onerror = () => reject(new Error("poster image failed"));
          element.src = sceneUrl;
        });
        const scale = Math.max(width / image.width, height / image.height);
        const drawW = image.width * scale;
        const drawH = image.height * scale;
        ctx.drawImage(
          image,
          (width - drawW) / 2,
          (height - drawH) / 2,
          drawW,
          drawH,
        );
        paintedScene = true;
      } catch {
        paintedScene = false;
      } finally {
        URL.revokeObjectURL(sceneUrl);
      }
    }

    if (!paintedScene) {
      const colors = activeVideo.gradient.match(/#[0-9a-fA-F]{3,8}/g) ?? [
        "#fbbf24",
        "#f59e0b",
        "#d97706",
      ];
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      colors.forEach((color, index) => {
        gradient.addColorStop(index / Math.max(1, colors.length - 1), color);
      });
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }

    ctx.fillStyle = "rgba(0,0,0,0.32)";
    ctx.fillRect(0, height * 0.55, width, height * 0.45);

    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = `600 ${Math.round(width * 0.018)}px system-ui, sans-serif`;
    ctx.fillText(
      activeVideo.source === "procedural"
        ? "MISTY AI · AI STILL · SIMULATED MOTION"
        : "MISTY AI · DEMO PREVIEW",
      width * 0.06,
      height * 0.1,
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 ${Math.round(width * 0.055)}px system-ui, sans-serif`;
    const titleLineHeight = width * 0.062;
    const titleLines = wrapText(
      ctx,
      activeVideo.title,
      width * 0.06,
      height * 0.68,
      width * 0.88,
      titleLineHeight,
      2,
    );

    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.font = `400 ${Math.round(width * 0.021)}px system-ui, sans-serif`;
    const promptTop =
      height * 0.68 + Math.max(1, titleLines) * titleLineHeight + width * 0.014;
    wrapText(
      ctx,
      activeVideo.prompt,
      width * 0.06,
      promptTop,
      width * 0.88,
      width * 0.028,
      2,
    );

    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.font = `500 ${Math.round(width * 0.018)}px system-ui, sans-serif`;
    ctx.fillText(
      `${activeVideo.style} · ${activeVideo.aspect} · ${activeVideo.duration}s · ${MODE_LABELS[activeVideo.mode]}`,
      width * 0.06,
      height * 0.95,
    );

    canvas.toBlob((blob) => {
      if (!blob) {
        toast.error("Could not export the poster.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${activeVideo.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-poster.png`;
      anchor.click();
      URL.revokeObjectURL(url);
      toast.success("Demo poster downloaded.");
    }, "image/png");
  }

  function downloadProject() {
    const lines = [
      "MISTY AI — DEMO PROJECT EXPORT",
      "==================================",
      "",
      `Title: ${activeVideo.title}`,
      `Tool: ${MODE_LABELS[activeVideo.mode]}`,
      `Style: ${activeVideo.style}`,
      `Aspect ratio: ${activeVideo.aspect}`,
      `Duration: ${activeVideo.duration} seconds`,
      `Voice over: ${activeVideo.voice}`,
      `Resolution: ${activeVideo.resolution}`,
      `Selected quality: ${
        qualityOptions.find((option) => option.id === quality)?.label ?? quality
      }`,
      `Created: ${new Date(activeVideo.createdAt).toLocaleString("en-IN")}`,
      "",
      "PROMPT",
      "------",
      activeVideo.prompt,
      "",
      "NOTE",
      "----",
      "This is a design preview. No real AI video was generated and no",
      "paid API, payment gateway or subscription is connected.",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${activeVideo.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-details.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("Project details downloaded.");
  }

  async function copyLink() {
    const link = `${window.location.origin}/videos/${activeVideo.id}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      toast.success("Preview link copied.");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy the link.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-6 pt-6 sm:px-6 sm:pt-9 lg:px-8">
      <Link
        href={`/videos/${activeVideo.id}`}
        className="inline-flex items-center gap-1.5 text-xs text-[#4a3800]/45 hover:text-[#3f3000]"
      >
        <ArrowLeft className="size-3.5" />
        Back to video
      </Link>

      <div className="mt-4">
        <h1 className="text-2xl font-semibold tracking-tight text-[#3f3000] sm:text-3xl">
          Download your video
        </h1>
        <p className="mt-1.5 text-sm text-[#4a3800]/50">
          Choose an export option for{" "}
          <span className="text-[#4a3800]/75">{activeVideo.title}</span>.
        </p>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="ring-gradient overflow-hidden rounded-3xl bg-[#fff2c4] p-2.5">
            <VideoThumb video={activeVideo} interactive={false} controls />
          </div>
          <div className="mt-3 rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-[#4a3800]/35">
              Project
            </p>
            <p className="mt-1 text-sm font-medium text-[#3f3000]">
              {activeVideo.title}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] text-[#4a3800]/45">
              <span className="rounded-full bg-[#f3d98b]/5 px-2 py-0.5">
                {MODE_LABELS[activeVideo.mode]}
              </span>
              <span className="rounded-full bg-[#f3d98b]/5 px-2 py-0.5">
                {activeVideo.aspect}
              </span>
              <span className="rounded-full bg-[#f3d98b]/5 px-2 py-0.5">
                {activeVideo.duration}s
              </span>
              <span className="rounded-full bg-[#f3d98b]/5 px-2 py-0.5">
                {activeVideo.resolution}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#4a3800]/40">
              Quality
            </p>
            <div className="mt-2 space-y-1.5">
              {qualityOptions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={!item.available}
                  onClick={() => item.available && setQuality(item.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition",
                    !item.available
                      ? "cursor-not-allowed border-[#d9b45a]/40 bg-[#fffdf5] opacity-60"
                      : quality === item.id
                        ? "border-amber-500/60 bg-amber-300/15"
                        : "border-[#d9b45a]/50 bg-[#fffdf5] hover:border-[#c9a13a]/60",
                  )}
                >
                  <span>
                    <span className="flex items-center gap-1.5 text-xs font-medium text-[#3f3000]">
                      <MonitorPlay className="size-3.5 text-amber-700" />
                      {item.label}
                      {!item.available && <Lock className="size-3 text-[#4a3800]/35" />}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-[#4a3800]/40">
                      {item.note}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "grid size-4 place-items-center rounded-full border",
                      quality === item.id && item.available
                        ? "border-amber-500/40 bg-amber-300"
                        : "border-[#c9a13a]/60",
                    )}
                  >
                    {quality === item.id && item.available && (
                      <Check className="size-2.5 text-[#3f3000]" />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-[10px] leading-relaxed text-[#4a3800]/35">
              Today the download is the actual render ({activeVideo.resolution}).
              720p and 1080p become selectable only when the PixVerse V6 provider
              is connected; PixVerse V6 does not offer 4K.
            </p>
          </div>

          <div className="rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#4a3800]/40">
              Export options
            </p>

            <div className="mt-2 space-y-2">
              <button
                type="button"
                onClick={downloadPoster}
                className="flex w-full items-center gap-3 rounded-xl border border-amber-500/60 bg-amber-300/10 p-3 text-left transition hover:bg-amber-300/20"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg brand-gradient text-[#3f3000]">
                  <ImageDown className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium text-[#3f3000]">
                    {activeVideo.source === "procedural"
                      ? "Download scene poster (PNG)"
                      : "Download demo poster (PNG)"}
                  </span>
                  <span className="block text-[10px] text-[#4a3800]/45">
                    Real image export · {activeVideo.aspect} ratio
                  </span>
                </span>
                <Download className="size-4 text-amber-700" />
              </button>

              <button
                type="button"
                onClick={downloadProject}
                className="flex w-full items-center gap-3 rounded-xl border border-[#d9b45a]/50 bg-[#fffdf5] p-3 text-left transition hover:border-[#c9a13a]/60 hover:bg-[#fffdf5]"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#d9b45a]/50 bg-[#f3d98b]/5 text-[#4a3800]/80">
                  <FileText className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium text-[#3f3000]">
                    Download project details (TXT)
                  </span>
                  <span className="block text-[10px] text-[#4a3800]/45">
                    Prompt, settings and metadata
                  </span>
                </span>
                <Download className="size-4 text-[#4a3800]/50" />
              </button>

              {clip ? (
                <a
                  href={clip.url}
                  download={`misty-${activeVideo.id}.${videoExtension(clip.mime)}`}
                  className="flex w-full items-center gap-3 rounded-xl border border-emerald-600/25 bg-emerald-500/[0.06] p-3 text-left transition hover:border-emerald-600/40 hover:bg-emerald-500/10"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-emerald-600/25 bg-emerald-500/10 text-emerald-700">
                    <Download className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-[#3f3000]">
                      Download video ({videoExtension(clip.mime).toUpperCase()})
                    </span>
                    <span className="block text-[10px] text-[#4a3800]/45">
                      {formatBytes(clip.size)} · rendered in this browser
                    </span>
                  </span>
                  <Download className="size-4 text-emerald-700/80" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="flex w-full cursor-not-allowed items-center gap-3 rounded-xl border border-[#d9b45a]/40 bg-[#fffdf5] p-3 text-left opacity-60"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#d9b45a]/50 bg-[#f3d98b]/5 text-[#4a3800]/50">
                    <Lock className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-[#4a3800]/80">
                      Video file (MP4)
                    </span>
                    <span className="block text-[10px] text-[#4a3800]/40">
                      Available after a live render in this browser
                    </span>
                  </span>
                  <span className="rounded-full bg-[#f3d98b]/10 px-2 py-0.5 text-[9px] uppercase tracking-wide text-[#4a3800]/50">
                    Soon
                  </span>
                </button>
              )}
            </div>

            <div className="mt-3 flex gap-2">
              <Button
                onClick={copyLink}
                variant="outline"
                className="h-9 flex-1 rounded-lg border-[#d9b45a]/50 bg-[#fffdf5] text-[11px] text-[#4a3800]/75 hover:bg-[#f3d98b]/10 hover:text-[#3f3000]"
              >
                {copied ? (
                  <Check className="size-3.5" />
                ) : (
                  <Share2 className="size-3.5" />
                )}
                {copied ? "Link copied" : "Copy preview link"}
              </Button>
              <Button
                asChild
                className="h-9 rounded-lg brand-gradient px-3 text-[11px] text-[#3f3000]"
              >
                <Link href="/my-videos">My Videos</Link>
              </Button>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] p-3.5 text-[11px] leading-relaxed text-amber-800/75">
            <Info className="mt-0.5 size-4 shrink-0 text-amber-700" />
            <p>
              {activeVideo.source === "procedural"
                ? `The scene image is real (free Pollinations service, no key). The 10s movement — camera dolly, parallax, butterflies, leaves and glowing particles — is simulated in your browser by Misty AI, not generated by an AI video model.${
                    detectCharacterAction(activeVideo.prompt)
                      ? ` Your prompt asks the subject to ${detectCharacterAction(activeVideo.prompt)}, but its legs, body and head stay still.`
                      : ""
                  } The file is saved on this device so it survives a reload, and is never uploaded.`
                : "This is a demo download. Poster and project files are generated in your browser; no real video is rendered and no paid API is used."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
