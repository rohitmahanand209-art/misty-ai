"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const COMPARISON: { feature: string; values: [string, string, string, string] }[] = [
  { feature: "Videos included", values: ["5 / day", "30 / month", "100 / month", "300 / month"] },
  { feature: "Video length", values: ["10s each", "10s each", "10s each", "10s each"] },
  { feature: "Export quality", values: ["720p", "1080p", "1080p", "1080p"] },
  { feature: "Watermark", values: ["Yes", "No", "No", "No"] },
  { feature: "Hindi + English voice", values: ["English", "Both", "Both", "Both"] },
  { feature: "Image to video", values: ["—", "Yes", "Yes", "Yes"] },
  { feature: "Cartoon styles", values: ["2 styles", "All styles", "All styles", "All styles"] },
  { feature: "Team seats", values: ["1", "1", "1", "5"] },
  { feature: "Commercial licence", values: ["—", "Yes", "Yes", "Yes"] },
];

export function PricingTable() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <div className="mt-8 flex flex-col items-center">
        <div className="inline-flex items-center gap-1 rounded-full border border-[#d9b45a]/50 bg-[#fffdf5] p-1">
          <button
            type="button"
            onClick={() => setYearly(false)}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium transition",
              !yearly ? "bg-[#f3d98b]/12 text-[#3f3000]" : "text-[#4a3800]/50 hover:text-[#3f3000]",
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition",
              yearly ? "bg-[#f3d98b]/12 text-[#3f3000]" : "text-[#4a3800]/50 hover:text-[#3f3000]",
            )}
          >
            Yearly
            <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
              2 months free
            </span>
          </button>
        </div>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-3xl border p-6",
                plan.highlight
                  ? "border-amber-500/60 bg-gradient-to-b from-amber-300/20 to-transparent shadow-2xl shadow-amber-900/25"
                  : "border-[#d9b45a]/40 bg-[#fffdf5]",
              )}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full brand-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#3f3000]">
                  <Sparkles className="size-3" />
                  Most popular
                </span>
              )}
              <h2 className="text-lg font-semibold text-[#3f3000]">{plan.name}</h2>
              <p className="mt-1 text-xs text-[#4a3800]/45">{plan.tagline}</p>

              <div className="mt-5 flex items-end gap-1">
                <span className="text-4xl font-semibold tracking-tight text-[#3f3000]">
                  ₹{price.toLocaleString("en-IN")}
                </span>
                <span className="pb-1 text-xs text-[#4a3800]/40">
                  /{yearly ? "year" : "month"}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-medium text-amber-700">
                {plan.quota}
              </p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-[13px] text-[#4a3800]/65"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={cn(
                  "mt-6 h-11 w-full rounded-xl",
                  plan.highlight
                    ? "brand-gradient text-[#3f3000]"
                    : "border border-[#c9a13a]/60 bg-[#f3d98b]/5 text-[#3f3000] hover:bg-[#f3d98b]/10",
                )}
                variant={plan.highlight ? "default" : "outline"}
              >
                <Link href="/signup">{plan.cta}</Link>
              </Button>
              <p className="mt-2 text-center text-[10px] text-[#4a3800]/30">
                Preview only · no payment collected
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-[#d9b45a]/40 text-left">
                <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-[#4a3800]/40">
                  Feature
                </th>
                {PLANS.map((plan) => (
                  <th
                    key={plan.name}
                    className={cn(
                      "px-4 py-3 text-center text-xs font-medium uppercase tracking-wider",
                      plan.highlight ? "text-amber-700" : "text-[#4a3800]/40",
                    )}
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr
                  key={row.feature}
                  className="border-b border-[#d9b45a]/40 last:border-0"
                >
                  <td className="px-4 py-3 text-[13px] text-[#4a3800]/65">
                    {row.feature}
                  </td>
                  {row.values.map((value, index) => {
                    const highlighted = PLANS[index]?.highlight;
                    return (
                      <td
                        key={PLANS[index]?.name ?? index}
                        className={cn(
                          "px-4 py-3 text-center text-[13px]",
                          highlighted
                            ? "bg-amber-300/[0.06] font-medium text-[#3f3000]"
                            : "text-[#4a3800]/50",
                        )}
                      >
                        {value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
