"use client";

type StoredBlob = {
  url: string;
  mime: string;
  size: number;
  /** True for a hosted provider's remote MP4 URL; false for a local blob. */
  remote?: boolean;
};

const registry = new Map<string, StoredBlob>();
const sceneRegistry = new Map<string, StoredBlob>();

export function registerVideoBlob(id: string, blob: Blob) {
  const existing = registry.get(id);
  if (existing && !existing.remote) URL.revokeObjectURL(existing.url);
  registry.set(id, {
    url: URL.createObjectURL(blob),
    mime: blob.type || "video/webm",
    size: blob.size,
    remote: false,
  });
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
  });
}

export function getSceneImage(id: string | undefined | null): StoredBlob | undefined {
  if (!id) return undefined;
  return sceneRegistry.get(id);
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
