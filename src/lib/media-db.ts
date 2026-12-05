"use client";

/**
 * Tiny IndexedDB wrapper that keeps rendered media (video + poster) on the
 * device so a preview survives a page reload or a fresh tab. Blobs are far too
 * large for localStorage, so IndexedDB is the only free, keyless option.
 */

export type StoredMedia = {
  blob: Blob;
  mime: string;
};

const DB_NAME = "misty-media";
const DB_VERSION = 1;
const VIDEO_STORE = "videos";
const POSTER_STORE = "posters";

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    let request: IDBOpenDBRequest;
    try {
      request = indexedDB.open(DB_NAME, DB_VERSION);
    } catch {
      dbPromise = null;
      resolve(null);
      return;
    }

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(VIDEO_STORE)) {
        db.createObjectStore(VIDEO_STORE);
      }
      if (!db.objectStoreNames.contains(POSTER_STORE)) {
        db.createObjectStore(POSTER_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      dbPromise = null;
      resolve(null);
    };
    request.onblocked = () => {
      dbPromise = null;
      resolve(null);
    };
  });

  return dbPromise;
}

async function putMedia(store: string, id: string, blob: Blob): Promise<void> {
  const db = await openDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(store, "readwrite");
      tx.objectStore(store).put(
        { blob, mime: blob.type || "" } satisfies StoredMedia,
        id,
      );
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function getMedia(store: string, id: string): Promise<StoredMedia | null> {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, "readonly");
      const request = tx.objectStore(store).get(id);
      request.onsuccess = () => {
        const value = request.result as StoredMedia | undefined;
        if (value && value.blob instanceof Blob) {
          resolve(value);
        } else {
          resolve(null);
        }
      };
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function deleteFromStore(store: string, id: string): Promise<void> {
  const db = await openDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(store, "readwrite");
      tx.objectStore(store).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function persistVideo(id: string, blob: Blob): Promise<void> {
  return putMedia(VIDEO_STORE, id, blob);
}

export function persistPoster(id: string, blob: Blob): Promise<void> {
  return putMedia(POSTER_STORE, id, blob);
}

export function readVideoMedia(id: string): Promise<StoredMedia | null> {
  return getMedia(VIDEO_STORE, id);
}

export function readPosterMedia(id: string): Promise<StoredMedia | null> {
  return getMedia(POSTER_STORE, id);
}

export async function deleteMedia(id: string): Promise<void> {
  await Promise.all([
    deleteFromStore(VIDEO_STORE, id),
    deleteFromStore(POSTER_STORE, id),
  ]);
}
