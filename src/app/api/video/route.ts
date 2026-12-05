import { NextResponse } from "next/server";
import { z } from "zod";
import {
  estimateVideoCostUsd,
  getVideoProvider,
  isProviderConfigured,
  supportsDuration,
  supportsQuality,
} from "@/lib/video-providers";
import { getPixVerseAdapter } from "@/lib/video-provider-fal";

/**
 * Video job submission — SKELETON ONLY.
 *
 * Validates the request against the provider capability registry, then stops.
 * It never calls an external video API and never charges money. Because
 * PixVerse V6 is still `planned`, a valid request gets a 503
 * `provider_not_configured` with the estimated cost so the UI can be honest.
 *
 * The procedural renderer is not routed through here — it runs in the browser.
 */

export const runtime = "nodejs";

const requestSchema = z.object({
  provider: z.literal("pixverse-v6"),
  prompt: z.string().trim().min(8).max(2000),
  imageUrl: z.string().url().optional(),
  aspect: z.enum(["16:9", "9:16"]).default("16:9"),
  durationSeconds: z.number().int().min(1).max(15).default(10),
  quality: z.enum(["360p", "540p", "720p", "1080p", "4k"]).default("720p"),
  audio: z.boolean().default(false),
});

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { code: "invalid_request", error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        code: "invalid_request",
        error: "One or more fields are invalid.",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const provider = getVideoProvider(data.provider);

  if (!supportsDuration(provider, data.durationSeconds)) {
    return NextResponse.json(
      {
        code: "invalid_request",
        error: `${provider.name} supports ${provider.durations.minSeconds}–${provider.durations.maxSeconds}s videos.`,
      },
      { status: 400 },
    );
  }

  if (!supportsQuality(provider, data.quality)) {
    return NextResponse.json(
      {
        code: "invalid_request",
        error: `${provider.name} does not support ${data.quality}.`,
      },
      { status: 400 },
    );
  }

  const estimatedCostUsd = estimateVideoCostUsd(
    provider,
    data.quality,
    data.durationSeconds,
    data.audio,
  );

  const adapter = getPixVerseAdapter();
  if (!isProviderConfigured(provider) || !adapter.isConfigured()) {
    return NextResponse.json(
      {
        code: "provider_not_configured",
        error:
          "PixVerse V6 requires an API key and is not connected. No request was sent.",
        provider: provider.id,
        configured: false,
        estimatedCostUsd,
        durationSeconds: data.durationSeconds,
        quality: data.quality,
      },
      { status: 503 },
    );
  }

  // Unreachable in this build: the adapter is never configured. The real
  // submit/poll flow is wired in a later step once a key is available.
  try {
    const job = await adapter.submit({
      prompt: data.prompt,
      imageUrl: data.imageUrl,
      aspect: data.aspect,
      durationSeconds: data.durationSeconds,
      quality: data.quality,
      audio: data.audio,
    });
    return NextResponse.json({ job, estimatedCostUsd }, { status: 202 });
  } catch (reason) {
    return NextResponse.json(
      {
        code: "provider_not_configured",
        error:
          reason instanceof Error
            ? reason.message
            : "The video provider is not available.",
        provider: provider.id,
        configured: false,
      },
      { status: 503 },
    );
  }
}
