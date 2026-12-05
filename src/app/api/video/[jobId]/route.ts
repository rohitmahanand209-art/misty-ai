import { NextResponse } from "next/server";
import { getJob } from "@/lib/video-jobs";

/**
 * Video job status — SKELETON ONLY.
 *
 * Reads the in-memory job store. Because no provider is connected yet, there
 * are never any jobs, so this returns 404 `job_not_found`. No external API is
 * contacted. The shape (state/progress/result/error) is what a future polling
 * client will consume.
 */

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ jobId: string }> },
) {
  const { jobId } = await params;
  const job = getJob(jobId);

  if (!job) {
    return NextResponse.json(
      {
        code: "job_not_found",
        error: "This video job does not exist or has expired.",
        jobId,
      },
      { status: 404 },
    );
  }

  return NextResponse.json({ job });
}
