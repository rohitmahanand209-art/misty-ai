/**
 * In-memory async job store for hosted video providers.
 *
 * This is a skeleton for the future PixVerse V6 flow (submit → poll). It is
 * intentionally tiny and process-local: jobs disappear on server restart, so
 * a production deployment would back this with a database. Nothing here calls
 * an external API or charges money.
 */

import type { VideoJob } from "@/lib/video-providers";

const jobs = new Map<string, VideoJob>();

export function makeJobId(): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);
  return `job_${random}`;
}

export function saveJob(job: VideoJob): VideoJob {
  jobs.set(job.id, job);
  return job;
}

export function getJob(jobId: string): VideoJob | undefined {
  return jobs.get(jobId);
}

export function deleteJob(jobId: string): void {
  jobs.delete(jobId);
}

/** Keeps the in-memory store from growing without bound in long sessions. */
export function trimJobs(max = 200): void {
  while (jobs.size > max) {
    const oldest = jobs.keys().next().value;
    if (!oldest) break;
    jobs.delete(oldest);
  }
}
