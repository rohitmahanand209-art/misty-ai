/**
 * Server-only PixVerse V6 adapter — KEYLESS STUB.
 *
 * This file is the seam where the real fal.ai call will live later. Right now
 * it deliberately performs NO network request, reads NO key and charges
 * nothing. Any call rejects with `provider_not_configured` so the app can show
 * an honest "Requires API setup" state instead of pretending to render.
 *
 * Do not import this from client components: it belongs to the server route.
 */

import {
  VideoProviderError,
  type VideoGenerationRequest,
  type VideoJob,
  type VideoProviderAdapter,
} from "@/lib/video-providers";

export const PIXVERSE_V6_ADAPTER: VideoProviderAdapter = {
  id: "pixverse-v6",

  /**
   * The integration is disabled in this build. When a key is added later,
   * this should check `process.env.FAL_KEY` and a server-side enable flag.
   * For now it is always false so nothing can accidentally call upstream.
   */
  isConfigured(): boolean {
    return false;
  },

  async submit(_request: VideoGenerationRequest): Promise<VideoJob> {
    throw new VideoProviderError(
      "provider_not_configured",
      "PixVerse V6 requires an API key and is not connected. No request was sent.",
    );
  },

  async getJob(_jobId: string): Promise<VideoJob> {
    throw new VideoProviderError(
      "provider_not_configured",
      "PixVerse V6 is not connected, so no job status is available.",
    );
  },
};

export function getPixVerseAdapter(): VideoProviderAdapter {
  return PIXVERSE_V6_ADAPTER;
}
