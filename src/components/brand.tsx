import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function Brand({
  href = "/",
  compact = false,
  className,
}: {
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="Misty AI home"
    >
      <span className="relative grid size-9 place-items-center rounded-xl brand-gradient shadow-lg shadow-amber-900/25 transition-transform group-hover:scale-105">
        <Sparkles className="size-5 text-[#3f3000]" strokeWidth={2.2} />
        <span className="absolute inset-0 rounded-xl ring-1 ring-[#a16207]/30" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-semibold tracking-tight text-[#3f3000]">
          Misty <span className="text-gradient">AI</span>
        </span>
        {!compact && (
          <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#4a3800]/40 sm:block">
            AI Video Studio
          </span>
        )}
      </span>
    </Link>
  );
}
