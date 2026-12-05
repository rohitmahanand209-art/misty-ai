"use client";

import {
  deleteMedia,
  persistPoster,
  persistVideo,
  readPosterMedia,
  readVideoMedia,
} from "@/lib/media-db";

type StoredBlob = {
  url: string;
  mime: string;
  size: number;
  /** Present for locally rendered media so a fresh object URL can be made. */
  blob?: Blob;
  /** True for a hosted provider's remote MP4 URL; false for a local blob. */
  remote?: boolean;
};

const registry = new Map<string, StoredBlob>();
const sceneRegistry = new Map<string, StoredBlob>();

export type ResolvedMedia = {
  blob: Blob;
  mime: string;
  size: number;
};

/**
 * Some browsers can hand back a Blob whose `type` is empty even though the
 * media is valid. A typeless blob URL can be rejected by <video> (gray surface,
 * MediaError 4), so re-wrap it with the known MIME before creating a URL.
 */
function withMime(blob: Blob, mime: string, fallback: string): Blob {
  if (blob.type) return blob;
  try {
    return new Blob([blob], { type: mime || fallback });
  } catch {
    return blob;
  }
}

export function registerVideoBlob(id: string, blob: Blob) {
  const existing = registry.get(id);
  if (existing && !existing.remote) URL.revokeObjectURL(existing.url);
  registry.set(id, {
    url: URL.createObjectURL(blob),
    mime: blob.type || "video/webm",
    size: blob.size,
    blob,
    remote: false,
  });
  // Persist for reloads / new tabs. Fire-and-forget so generation stays fast.
  void persistVideo(id, blob);
}

/**
 * Registers a remote video URL returned by a hosted provider (e.g. a PixVerse
 * MP4). The URL is used as-is and never revoked, because it is not an object
 * URL. Blob-based playback and downloads keep working unchanged.
 */
export function registerRemoteVideo(
  id: string,
  input: { url: string; mime?: string; size?: number },
) {
  const existing = registry.get(id);
  if (existing && !existing.remote) URL.revokeObjectURL(existing.url);
  registry.set(id, {
    url: input.url,
    mime: input.mime ?? "video/mp4",
    size: input.size ?? 0,
    remote: true,
  });
}

export function getVideoBlob(id: string | undefined | null): StoredBlob | undefined {
  if (!id) return undefined;
  return registry.get(id);
}

/**
 * Returns the raw video Blob for an id, checking the in-memory registry first
 * and falling back to IndexedDB. Callers create (and revoke) their own object
 * URL so no shared URL ever gets revoked while a preview is still using it.
 */
export async function resolveVideoBlob(
  id: string | undefined | null,
): Promise<ResolvedMedia | null> {
  if (!id) return null;
  const existing = registry.get(id);
  if (existing?.blob) {
    return {
      blob: withMime(existing.blob, existing.mime, "video/webm"),
      mime: existing.mime,
      size: existing.size,
    };
  }
  if (existing?.remote) return null;
  const stored = await readVideoMedia(id);
  if (!stored) return null;
  const mime = stored.blob.type || stored.mime || "video/webm";
  return {
    blob: withMime(stored.blob, mime, "video/webm"),
    mime,
    size: stored.blob.size,
  };
}

export function releaseVideoBlob(id: string) {
  const existing = registry.get(id);
  if (existing) {
    if (!existing.remote) URL.revokeObjectURL(existing.url);
    registry.delete(id);
  }
}

export function registerSceneImage(id: string, blob: Blob) {
  const existing = sceneRegistry.get(id);
  if (existing) URL.revokeObjectURL(existing.url);
  sceneRegistry.set(id, {
    url: URL.createObjectURL(blob),
    mime: blob.type || "image/jpeg",
    size: blob.size,
    blob,
  });
  void persistPoster(id, blob);
}

export function getSceneImage(id: string | undefined | null): StoredBlob | undefined {
  if (!id) return undefined;
  return sceneRegistry.get(id);
}

/** Raw poster Blob for an id, from the registry or IndexedDB. */
export async function resolveSceneImage(
  id: string | undefined | null,
): Promise<ResolvedMedia | null> {
  if (!id) return null;
  const existing = sceneRegistry.get(id);
  if (existing?.blob) {
    return { blob: existing.blob, mime: existing.mime, size: existing.size };
  }
  const stored = await readPosterMedia(id);
  if (!stored) return null;
  return {
    blob: stored.blob,
    mime: stored.blob.type || stored.mime || "image/jpeg",
    size: stored.blob.size,
  };
}

/** Drops a video's media from memory and IndexedDB (used when deleting). */
export async function forgetVideo(id: string) {
  releaseVideoBlob(id);
  const scene = sceneRegistry.get(id);
  if (scene) {
    URL.revokeObjectURL(scene.url);
    sceneRegistry.delete(id);
  }
  await deleteMedia(id);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function videoExtension(mime: string): string {
  if (mime.includes("mp4")) return "mp4";
  return "webm";
}
