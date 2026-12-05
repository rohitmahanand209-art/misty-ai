/**
 * Video provider capability registry.
 *
 * This file is the single source of truth for what each video provider can
 * actually do. The UI reads from here so it never advertises a quality or
 * duration that the active provider cannot deliver.
 *
 * Today the only `available` provider is the keyless procedural renderer that
 * runs in the browser. PixVerse V6 is registered as `planned` with its real,
 * documented capabilities so a future integration can switch it on without
 * touching the UI. No API key, network call or billing exists yet.
 *
 * PixVerse V6 specs below were read from the fal.ai model card
 * (fal-ai/pixverse/v6/image-to-video) — see docsUrl. They are facts about the
 * model, not a claim that Misty AI can call it today.
 */

export type VideoQuality = "360p" | "540p" | "720p" | "1080p" | "4k";

export type VideoProviderId = "procedural" | "pixverse-v6";

export type ProviderStatus = "available" | "planned";

export type QualityCapability = {
  id: VideoQuality;
  label: string;
  width: number;
  height: number;
  supported: boolean;
  /** Present only when the provider supports this quality. */
  pricePerSecondUsd?: number;
  pricePerSecondWithAudioUsd?: number;
  note: string;
};

export type VideoProvider = {
  id: VideoProviderId;
  name: string;
  status: ProviderStatus;
  /** True when the provider needs no account or API key. */
  keyless: boolean;
  requiresApiKey: boolean;
  runsIn: "browser" | "hosted-api";
  durations: {
    minSeconds: number;
    maxSeconds: number;
    /** Set when the provider only offers one length. */
    fixedSeconds?: number;
  };
  qualities: QualityCapability[];
  aspectRatios: ("16:9" | "9:16" | "1:1")[];
  audio: boolean;
  /** Short, honest cost line for UI and docs. */
  costNote: string;
  docsUrl?: string;
  notes: string;
};

const PROCEDURAL: VideoProvider = {
  id: "procedural",
  name: "Procedural demo renderer",
  status: "available",
  keyless: true,
  requiresApiKey: false,
  runsIn: "browser",
  durations: { minSeconds: 10, maxSeconds: 10, fixedSeconds: 10 },
  qualities: [
    {
      id: "540p",
      label: "960 × 540 (actual)",
      width: 960,
      height: 540,
      supported: true,
      note: "What the browser records today. Camera + particle motion, not AI motion.",
    },
  ],
  aspectRatios: ["16:9", "9:16"],
  audio: false,
  costNote: "Free. Renders locally in the browser, no key and no paid API.",
  notes:
    "Default provider. Real AI still image, then simulated camera/particle motion encoded with MediaRecorder. The subject itself is not animated.",
};

const PIXVERSE_V6: VideoProvider = {
  id: "pixverse-v6",
  name: "PixVerse V6",
  status: "planned",
  keyless: false,
  requiresApiKey: true,
  runsIn: "hosted-api",
  durations: { minSeconds: 1, maxSeconds: 15 },
  qualities: [
    {
      id: "360p",
      label: "360p",
      width: 640,
      height: 360,
      supported: true,
      pricePerSecondUsd: 0.025,
      pricePerSecondWithAudioUsd: 0.035,
      note: "Cheapest tier.",
    },
    {
      id: "540p",
      label: "540p",
      width: 960,
      height: 540,
      supported: true,
      pricePerSecondUsd: 0.035,
      pricePerSecondWithAudioUsd: 0.045,
      note: "Same pixel count as today's render.",
    },
    {
      id: "720p",
      label: "720p HD",
      width: 1280,
      height: 720,
      supported: true,
      pricePerSecondUsd: 0.045,
      pricePerSecondWithAudioUsd: 0.06,
      note: "Planned quality tier.",
    },
    {
      id: "1080p",
      label: "1080p Full HD",
      width: 1920,
      height: 1080,
      supported: true,
      pricePerSecondUsd: 0.09,
      pricePerSecondWithAudioUsd: 0.115,
      note: "Planned quality tier.",
    },
    {
      id: "4k",
      label: "4K Ultra HD",
      width: 3840,
      height: 2160,
      supported: false,
      note: "PixVerse V6 does not offer 4K. Do not advertise it.",
    },
  ],
  aspectRatios: ["16:9", "9:16", "1:1"],
  audio: true,
  costNote:
    "Paid API. $0.025–$0.115 per second of video depending on quality and audio; a 10s 720p clip is about $0.45 without audio. Needs a fal.ai key.",
  docsUrl: "https://fal.ai/models/fal-ai/pixverse/v6/image-to-video",
  notes:
    "First planned hosted target. Real image-to-video with genuine subject motion, 1–15s, up to 1080p. Not connected: requires a paid key, so it is disabled in the app.",
};

export const VIDEO_PROVIDERS: VideoProvider[] = [PROCEDURAL, PIXVERSE_V6];

export const DEFAULT_VIDEO_PROVIDER = PROCEDURAL;

export function getVideoProvider(id: VideoProviderId): VideoProvider {
  return VIDEO_PROVIDERS.find((provider) => provider.id === id) ?? DEFAULT_VIDEO_PROVIDER;
}

export function listProviders(): VideoProvider[] {
  return VIDEO_PROVIDERS;
}

export function listPlannedProviders(): VideoProvider[] {
  return VIDEO_PROVIDERS.filter((provider) => provider.status === "planned");
}

export function getQuality(
  provider: VideoProvider,
  quality: VideoQuality,
): QualityCapability | undefined {
  return provider.qualities.find((item) => item.id === quality);
}

export function supportsQuality(provider: VideoProvider, quality: VideoQuality): boolean {
  return Boolean(getQuality(provider, quality)?.supported);
}

export function supportsDuration(provider: VideoProvider, seconds: number): boolean {
  const { minSeconds, maxSeconds, fixedSeconds } = provider.durations;
  if (fixedSeconds !== undefined) return seconds === fixedSeconds;
  return seconds >= minSeconds && seconds <= maxSeconds;
}

export function qualityForSize(
  provider: VideoProvider,
  width: number,
  height: number,
): QualityCapability | undefined {
  return provider.qualities.find(
    (item) => item.width === width && item.height === height,
  );
}

/**
 * Human-readable label of the real output size the procedural renderer
 * produces for an aspect ratio. Used to label videos honestly.
 */
export function proceduralResolutionLabel(aspect: "16:9" | "9:16" | "1:1"): string {
  if (aspect === "9:16") return "540 × 960";
  if (aspect === "1:1") return "720 × 720";
  return "960 × 540";
}

/**
 * Options for the export-quality UI. The active provider's real output is
 * shown as the selected, honest entry; planned qualities are listed but
 * disabled so the app never implies it can output them today.
 */
export type QualityOption = {
  id: string;
  label: string;
  note: string;
  available: boolean;
  selectedByDefault: boolean;
};

export function exportQualityOptions(aspect: "16:9" | "9:16" | "1:1"): QualityOption[] {
  const actual: QualityOption = {
    id: "actual",
    label: `${proceduralResolutionLabel(aspect)} (actual)`,
    note: "What this render really produces today.",
    available: true,
    selectedByDefault: true,
  };

  // Only the tiers the user asked to prepare for a future provider: 720p,
  // 1080p and 4K. 4K is shown but marked unsupported because PixVerse V6
  // cannot produce it.
  const plannedIds: VideoQuality[] = ["720p", "1080p", "4k"];
  const planned = plannedIds.map<QualityOption>((id) => {
    const quality = getQuality(PIXVERSE_V6, id);
    return {
      id,
      label: quality?.label ?? id,
      note: quality?.supported
        ? "Planned · becomes available with PixVerse V6"
        : "Not supported by PixVerse V6",
      available: false,
      selectedByDefault: false,
    };
  });

  return [actual, ...planned];
}

/* ------------------------------------------------------------------ *
 * Provider execution interface (preparation only)
 *
 * These types describe how a hosted provider will be driven once it is
 * connected. Nothing here performs a network call or charges money. The
 * procedural renderer stays the default; PixVerse V6 remains `planned`.
 * ------------------------------------------------------------------ */

export type VideoJobState = "queued" | "processing" | "completed" | "failed";

export type VideoProviderErrorCode =
  | "provider_not_configured"
  | "invalid_request"
  | "rate_limited"
  | "timeout"
  | "content_policy"
  | "upstream_error"
  | "cancelled"
  | "job_not_found";

export class VideoProviderError extends Error {
  code: VideoProviderErrorCode;
  retryAfterSeconds?: number;

  constructor(
    code: VideoProviderErrorCode,
    message: string,
    retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = "VideoProviderError";
    this.code = code;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export type VideoGenerationRequest = {
  prompt: string;
  imageUrl?: string;
  aspect: "16:9" | "9:16";
  durationSeconds: number;
  quality: VideoQuality;
  audio: boolean;
};

export type VideoJobResult = {
  url: string;
  mime: string;
  size?: number;
};

export type VideoJob = {
  id: string;
  provider: VideoProviderId;
  state: VideoJobState;
  /** 0–100. */
  progress: number;
  createdAt: number;
  updatedAt: number;
  result?: VideoJobResult;
  error?: {
    code: VideoProviderErrorCode;
    message: string;
    retryAfterSeconds?: number;
  };
};

/**
 * A hosted provider implements this. The adapter owns the upstream call; the
 * route only validates and delegates. Stubs that are not configured must
 * reject with `provider_not_configured` and never touch the network.
 */
export type VideoProviderAdapter = {
  id: VideoProviderId;
  /** True only when the provider is fully wired (key present + enabled). */
  isConfigured(): boolean;
  submit(request: VideoGenerationRequest): Promise<VideoJob>;
  getJob(jobId: string): Promise<VideoJob>;
};

/** A provider is usable today only when it is available and needs no key. */
export function isProviderConfigured(provider: VideoProvider): boolean {
  return provider.status === "available" && !provider.requiresApiKey;
}

export function providerSetupLabel(provider: VideoProvider): string {
  return isProviderConfigured(provider) ? "Ready" : "Requires API setup";
}

/**
 * Pure cost estimate from the registry rates. Returns null when the provider
 * does not support the quality or has no price for it. This never bills
 * anyone — it only tells the UI what a render would cost.
 */
export function estimateVideoCostUsd(
  provider: VideoProvider,
  quality: VideoQuality,
  durationSeconds: number,
  audio = false,
): number | null {
  const capability = getQuality(provider, quality);
  if (!capability || !capability.supported) return null;
  const rate = audio
    ? capability.pricePerSecondWithAudioUsd
    : capability.pricePerSecondUsd;
  if (rate === undefined) return null;
  return Math.round(rate * durationSeconds * 100) / 100;
}
