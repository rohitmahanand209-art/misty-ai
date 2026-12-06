"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Clock,
  Download,
  ImageIcon,
  Mic,
  Palette,
  Sparkles,
  TrendingUp,
  Video,
  Wand2,
} from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { VideoCard } from "@/components/video-thumb";
import { Button } from "@/components/ui/button";
import { getVideos, subscribeStore } from "@/lib/demo-store";
import {
  MODE_LABELS,
  VIDEO_SECONDS,
  countVideosInQuota,
  getPlanLimit,
  quotaLabel,
  type DemoVideo,
} from "@/lib/demo-data";

const QUICK = [
  {
    href: "/text-to-video",
    icon: Sparkles,
    label: "Text to Video",
    desc: "Start from a sentence",
    tint: "from-amber-300/20 to-amber-400/5",
  },
  {
    href: "/image-to-video",
    icon: ImageIcon,
    label: "Image to Video",
    desc: "Animate a photo",
    tint: "from-amber-300/20 to-amber-400/5",
  },
  {
    href: "/cartoon-video",
    icon: Palette,
    label: "Cartoon Maker",
    desc: "Anime & 3D styles",
    tint: "from-amber-300/20 to-amber-400/5",
  },
  {
    href: "/voice",
    icon: Mic,
    label: "AI Voice",
    desc: "Hindi + English",
    tint: "from-amber-300/20 to-amber-400/5",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [videos, setVideos] = useState<DemoVideo[]>([]);

  useEffect(() => {
    const sync = () => setVideos(getVideos());
    sync();
    return subscribeStore(sync);
  }, []);

  const plan = user?.plan ?? "Free";
  const planLimit = getPlanLimit(plan);
  const videosUsed = countVideosInQuota(videos, plan);
  const videosLeft = Math.max(0, planLimit.videos - videosUsed);

  const stats = useMemo(() => {
    const totalSeconds = videos.reduce((sum, video) => sum + video.duration, 0);
    return [
      {
        label: "Videos created",
        value: videos.length.toString(),
        icon: Video,
        hint: "All demo projects",
      },
      {
        label: "Videos left",
        value: videosLeft.toString(),
        icon: Wand2,
        hint: `${quotaLabel(plan)}`,
      },
      {
        label: "Total length",
        value: `${totalSeconds}s`,
        icon: Clock,
        hint: "Across your library",
      },
      {
        label: "Ready to export",
        value: videos.filter((video) => video.status === "ready").length.toString(),
        icon: Download,
        hint: "Demo posters available",
      },
    ];
  }, [videos, plan, videosLeft]);

  const recent = videos.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-amber-700">
            Dashboard
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#3f3000] sm:text-3xl">
            Namaste, {user?.name.split(" ")[0]}
          </h1>
          <p className="mt-1.5 text-sm text-[#4a3800]/50">
            Here&apos;s what&apos;s happening in your Misty AI studio today.
          </p>
        </div>
        <Button asChild className="rounded-xl brand-gradient text-[#3f3000]">
          <Link href="/text-to-video">
            <Sparkles className="size-4" />
            New video
          </Link>
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#4a3800]/40">
                  {stat.label}
                </span>
                <span className="grid size-8 place-items-center rounded-lg border border-[#d9b45a]/50 bg-[#f3d98b]/5 text-amber-700">
                  <Icon className="size-4" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-semibold text-[#3f3000]">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] text-[#4a3800]/35">{stat.hint}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#3f3000]">Quick create</h2>
            <span className="text-[11px] text-[#4a3800]/35">Pick a tool</span>
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {QUICK.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl border border-[#d9b45a]/40 bg-gradient-to-br ${item.tint} p-3 transition hover:border-amber-500/60`}
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#c9a13a]/60 bg-[#f3d98b]/10 text-[#3f3000]">
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-[#3f3000]">
                      {item.label}
                    </span>
                    <span className="block truncate text-[11px] text-[#4a3800]/45">
                      {item.desc}
                    </span>
                  </span>
                  <ArrowRight className="size-4 text-[#4a3800]/30 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-700" />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/60 bg-gradient-to-br from-amber-300/15 to-amber-400/10 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#3f3000]">
              {plan} plan usage
            </h2>
            <TrendingUp className="size-4 text-amber-700" />
          </div>
          <div className="mt-3 flex items-end gap-1.5">
            <span className="text-3xl font-semibold text-[#3f3000]">
              {videosUsed}
            </span>
            <span className="pb-1 text-xs text-[#4a3800]/45">
              of {planLimit.videos} videos this {planLimit.period}
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#f3d98b]/10">
            <div
              className="h-full rounded-full brand-gradient"
              style={{
                width: `${Math.min(100, (videosUsed / planLimit.videos) * 100)}%`,
              }}
            />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-[#4a3800]/45">
            {quotaLabel(plan)} · every video is {VIDEO_SECONDS}s. Plan limits
            apply to this interface only — no billing is connected.
          </p>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="mt-3 w-full rounded-lg border-[#c9a13a]/60 bg-[#f3d98b]/5 text-[#3f3000] hover:bg-[#f3d98b]/10"
          >
            <Link href="/pricing">View plans</Link>
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#3f3000]">Recent videos</h2>
          <Link
            href="/my-videos"
            className="inline-flex items-center gap-1 text-[11px] text-amber-700 hover:text-amber-700"
          >
            View all
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
        {recent.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[#d9b45a]/50 p-8 text-center">
            <p className="text-sm text-[#4a3800]/60">No videos yet</p>
            <p className="mt-1 text-xs text-[#4a3800]/35">
              Generate your first demo clip to see it here.
            </p>
            <Button
              asChild
              size="sm"
              className="mt-3 rounded-lg brand-gradient text-[#3f3000]"
            >
              <Link href="/text-to-video">Create a video</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((video) => (
              <div key={video.id} className="space-y-1.5">
                <VideoCard video={video} />
                <p className="px-1 text-[10px] text-[#4a3800]/30">
                  {MODE_LABELS[video.mode]}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-4 text-[12px] leading-relaxed text-[#4a3800]/40">
        <p className="font-medium text-[#4a3800]/60">Demo workspace</p>
        <p className="mt-1">
          Projects are stored in this browser only. No AI model, payment gateway
          or subscription service is connected — everything here is a working
          interface for review.
        </p>
      </div>
    </div>
  );
}
