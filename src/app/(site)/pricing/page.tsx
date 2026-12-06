import Link from "next/link";
import { Info, ShieldCheck } from "lucide-react";
import { PricingTable } from "@/components/pricing-table";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Pricing Plans",
  description:
    "Simple plans for Misty AI. Start free and upgrade when you grow. Demo pricing only — no payment gateway connected.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-6 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/60 bg-amber-300/10 px-3 py-1.5 text-[11px] font-medium text-amber-700">
          <ShieldCheck className="size-3.5" />
          Simple, honest pricing
        </div>
        <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[#3f3000] sm:text-5xl">
          Pick a plan that fits{" "}
          <span className="text-gradient">your creative pace.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#4a3800]/55">
          Every plan includes the full studio interface with 10-second videos.
          Pick the number of videos that matches your creative pace.
        </p>
      </div>

      <div className="mx-auto mt-5 flex max-w-xl items-start gap-2.5 rounded-2xl border border-amber-500/20 bg-amber-500/[0.07] p-3.5 text-[12px] leading-relaxed text-amber-800/80">
        <Info className="mt-0.5 size-4 shrink-0 text-amber-700" />
        <p>
          This is a design preview. No payment gateway or subscription is
          connected, and selecting a plan will not charge you. Prices shown are
          placeholders for the final launch.
        </p>
      </div>

      <PricingTable />

      <div className="mt-10 rounded-3xl border border-[#d9b45a]/40 bg-gradient-to-br from-amber-300/15 via-transparent to-amber-400/15 p-6 text-center sm:p-8">
        <h2 className="text-xl font-semibold text-[#3f3000] sm:text-2xl">
          Not sure yet? Start on Free.
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#4a3800]/50">
          Create an account, explore all four tools and keep your demo projects
          in one dashboard. Free includes 5 videos per day.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-11 rounded-xl brand-gradient px-6 text-[#3f3000]"
          >
            <Link href="/signup">Create free account</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-11 rounded-xl border-[#c9a13a]/60 bg-[#f3d98b]/5 px-6 text-[#3f3000] hover:bg-[#f3d98b]/10"
          >
            <Link href="/dashboard">See the dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
