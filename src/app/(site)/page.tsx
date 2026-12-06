import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clapperboard,
  Download,
  Globe2,
  ImageIcon,
  Languages,
  LayoutDashboard,
  Mic,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wand2,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimeHero } from "@/components/anime-hero";
import { PromptStudio } from "@/components/prompt-studio";
import { RecentShowcase } from "@/components/recent-showcase";
import { ScrollReveal } from "@/components/scroll-reveal";
import { VoiceSamples } from "@/components/voice-samples";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PLANS } from "@/lib/demo-data";

const TOOLS = [
  {
    href: "/text-to-video",
    icon: Sparkles,
    title: "Text to Video",
    desc: "Describe a scene and watch it become a cinematic clip.",
    tint: "from-amber-300/25 to-amber-400/10",
  },
  {
    href: "/image-to-video",
    icon: ImageIcon,
    title: "Image to Video",
    desc: "Upload a photo and add gentle motion, zoom and light.",
    tint: "from-amber-300/25 to-amber-400/10",
  },
  {
    href: "/cartoon-video",
    icon: Palette,
    title: "Cartoon Maker",
    desc: "Turn stories into anime, 3D or storybook cartoons.",
    tint: "from-amber-300/25 to-amber-400/10",
  },
  {
    href: "/voice",
    icon: Mic,
    title: "Hindi + English Voice",
    desc: "Natural narration for reels, ads and explainers.",
    tint: "from-amber-300/25 to-amber-400/10",
  },
];

const FEATURES = [
  {
    icon: Smartphone,
    title: "Android-first design",
    desc: "Large tap targets, sticky actions and one-hand layouts that feel native on mobile.",
  },
  {
    icon: Languages,
    title: "Hindi + English voices",
    desc: "Switch narration language per project with natural pacing and clear pronunciation.",
  },
  {
    icon: Zap,
    title: "Fast demo flow",
    desc: "Prompt, preview and export in a single screen — no complex timeline editing.",
  },
  {
    icon: Globe2,
    title: "Made for Indian creators",
    desc: "Reels, YouTube Shorts and square ads with the aspect ratios you actually post.",
  },
  {
    icon: Download,
    title: "One-tap downloads",
    desc: "Grab a demo poster or export package from any clip in your library.",
  },
  {
    icon: ShieldCheck,
    title: "Private by default",
    desc: "Demo projects live in your browser. No paid APIs, no hidden uploads.",
  },
];

const STEPS = [
  {
    icon: Wand2,
    title: "Write your prompt",
    desc: "Type a sentence, paste a script, or upload a photo. Pick a style, ratio and voice.",
  },
  {
    icon: Clapperboard,
    title: "Preview the demo",
    desc: "Misty AI shows a simulated render flow so you can feel the full studio experience.",
  },
  {
    icon: Download,
    title: "Save & download",
    desc: "Keep clips in My Videos, then download a demo poster or share the preview link.",
  },
];

const TESTIMONIALS = [
  {
    name: "Ananya R.",
    role: "Reels creator, Bengaluru",
    quote:
      "The Hindi voice over is exactly what my audience needed. I drafted three reels on my phone during a commute.",
  },
  {
    name: "Karan M.",
    role: "Small business owner, Jaipur",
    quote:
      "I made a product teaser for my store in ten minutes. The interface is simple enough for my whole team.",
  },
  {
    name: "Fatima S.",
    role: "Teacher & YouTuber, Hyderabad",
    quote:
      "Cartoon mode is perfect for my explainer channel. The storybook style looks premium and loads fast.",
  },
];

const FAQS = [
  {
    q: "Does Misty AI generate real videos right now?",
    a: "Not yet. This is a design preview with a working interface. Generating shows a simulated render and saves a demo project locally. No AI model or paid API is connected.",
  },
  {
    q: "Will my Hindi and English voice over work?",
    a: "Voice samples on this demo use your device's built-in speech engine so you can hear the pacing. Studio-grade voice models will be enabled at launch.",
  },
  {
    q: "Do I need a credit card to try it?",
    a: "No. The Free plan is open to everyone and no payment gateway is connected in this preview. Pricing pages are informational only.",
  },
  {
    q: "Where are my projects stored?",
    a: "Demo projects are stored in your browser's local storage on this device. Clearing site data removes them, so download anything you want to keep.",
  },
  {
    q: "Can I use Misty AI on Android?",
    a: "Yes. The whole studio is designed mobile-first, with large tap targets, sticky generate buttons and layouts that work from 360px upward.",
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <ScrollReveal />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] grid-bg" />

      <AnimeHero />

      <section
        id="studio"
        data-reveal
        className="relative mx-auto w-full max-w-3xl scroll-mt-24 px-4 pb-10 pt-2 sm:px-6 lg:px-8"
      >
        <PromptStudio compact />
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-[#4a3800]/40">
          <span className="flex items-center gap-1">
            <Check className="size-3 text-emerald-700" /> No card needed
          </span>
          <span className="flex items-center gap-1">
            <Check className="size-3 text-emerald-700" /> Works on Android
          </span>
          <span className="flex items-center gap-1">
            <Check className="size-3 text-emerald-700" /> Hindi + English
          </span>
        </div>
      </section>

      <section data-reveal className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] px-6 py-5 text-xs text-[#4a3800]/35">
          <span className="font-medium uppercase tracking-[0.18em] text-[#4a3800]/45">
            Built for
          </span>
          {["YouTube Shorts", "Instagram Reels", "WhatsApp Status", "Product Ads", "Kids Channels"].map(
            (item) => (
              <span key={item} className="font-medium text-[#4a3800]/55">
                {item}
              </span>
            ),
          )}
        </div>
      </section>

      <section data-reveal className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
              The studio
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#3f3000] sm:text-3xl">
              Four ways to make your next video
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4a3800]/50">
            Each tool shares the same simple flow: prompt, preview, download.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className={`group relative overflow-hidden rounded-2xl border border-[#d9b45a]/40 bg-gradient-to-br ${tool.tint} p-5 transition hover:-translate-y-1 hover:border-amber-500/60`}
              >
                <span className="grid size-11 place-items-center rounded-xl border border-[#c9a13a]/60 bg-[#f3d98b]/10 text-[#3f3000]">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#3f3000]">
                  {tool.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#4a3800]/55">
                  {tool.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                  Open tool
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <div data-reveal>
        <RecentShowcase />
      </div>

      <section
        id="how-it-works"
        data-reveal
        className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-[#d9b45a]/40 bg-[#fffdf5] p-6 sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
              How it works
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#3f3000] sm:text-3xl">
              From an idea to a clip in three steps
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl brand-gradient text-[#3f3000] shadow-lg shadow-amber-900/25">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4a3800]/30">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-semibold text-[#3f3000]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#4a3800]/55">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section data-reveal className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
              AI voice
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#3f3000] sm:text-3xl">
              Hindi and English narration that sounds human
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#4a3800]/55">
              Add a voice over to any project in one tap. Choose a language and
              tone, preview it instantly, then drop it into your clip.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#4a3800]/65">
              {[
                "Male and female voices in both languages",
                "Adjustable pacing for reels and explainers",
                "Works without an account for quick previews",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                  {item}
                </li>
              ))}
            </ul>
            <Button
              asChild
              className="mt-6 rounded-xl brand-gradient text-[#3f3000] shadow-lg shadow-amber-900/25"
            >
              <Link href="/voice">
                <Mic className="size-4" />
                Try the voice studio
              </Link>
            </Button>
          </div>
          <div className="ring-gradient rounded-3xl bg-[#fffdf5] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-[#3f3000]">Voice preview</p>
              <span className="rounded-full border border-[#d9b45a]/50 bg-[#f3d98b]/5 px-2 py-0.5 text-[10px] text-[#4a3800]/50">
                Live device sample
              </span>
            </div>
            <VoiceSamples />
          </div>
        </div>
      </section>

      <section data-reveal className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            Why Misty
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#3f3000] sm:text-3xl">
            Everything you need, nothing you don&apos;t
          </h2>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-5 transition hover:border-amber-500/60 hover:bg-[#fffdf5]"
              >
                <span className="grid size-10 place-items-center rounded-xl border border-amber-500/60 bg-amber-300/15 text-amber-700">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-3.5 text-sm font-semibold text-[#3f3000]">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#4a3800]/50">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section data-reveal className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#d9b45a]/40 bg-gradient-to-br from-amber-300/15 via-transparent to-amber-400/15 p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
                Pricing
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#3f3000] sm:text-3xl">
                Start free, upgrade when you grow
              </h2>
              <p className="mt-2 max-w-lg text-sm text-[#4a3800]/50">
                Plans are previews only in this demo. No payment gateway is
                connected and nothing is charged.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="rounded-xl border-[#c9a13a]/60 bg-[#f3d98b]/5 text-[#3f3000] hover:bg-[#f3d98b]/10"
            >
              <Link href="/pricing">
                Compare all plans
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-5 ${
                  plan.highlight
                    ? "border-amber-500/60 bg-amber-300/10"
                    : "border-[#d9b45a]/40 bg-[#fffdf5]"
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-2.5 left-4 rounded-full brand-gradient px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#3f3000]">
                    Popular
                  </span>
                )}
                <p className="text-sm font-semibold text-[#3f3000]">{plan.name}</p>
                <p className="mt-1 text-xs text-[#4a3800]/45">{plan.tagline}</p>
                <p className="mt-3 text-2xl font-semibold text-[#3f3000]">
                  {plan.monthly === 0 ? "₹0" : `₹${plan.monthly}`}
                  <span className="text-xs font-normal text-[#4a3800]/40"> /mo</span>
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-[#4a3800]/55">
                  {plan.features.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <Check className="mt-0.5 size-3 shrink-0 text-emerald-700" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant={plan.highlight ? "default" : "outline"}
                  className={`mt-4 w-full rounded-xl ${
                    plan.highlight
                      ? "brand-gradient text-[#3f3000]"
                      : "border-[#c9a13a]/60 bg-[#f3d98b]/5 text-[#3f3000] hover:bg-[#f3d98b]/10"
                  }`}
                >
                  <Link href="/pricing">{plan.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] p-5"
            >
              <div className="flex gap-0.5 text-amber-700">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-3.5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-3 text-[13px] leading-relaxed text-[#4a3800]/70">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-full brand-gradient text-xs font-semibold text-[#3f3000]">
                  {item.name[0]}
                </span>
                <span>
                  <span className="block text-xs font-medium text-[#3f3000]">
                    {item.name}
                  </span>
                  <span className="block text-[11px] text-[#4a3800]/40">
                    {item.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section
        id="faq"
        data-reveal
        className="mx-auto w-full max-w-4xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            FAQ
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#3f3000] sm:text-3xl">
            Questions, answered
          </h2>
        </div>
        <Accordion
          type="single"
          collapsible
          className="mt-6 rounded-2xl border border-[#d9b45a]/40 bg-[#fffdf5] px-4 sm:px-6"
        >
          {FAQS.map((faq, index) => (
            <AccordionItem
              key={faq.q}
              value={`faq-${index}`}
              className="border-[#d9b45a]/40"
            >
              <AccordionTrigger className="text-left text-sm font-medium text-[#3f3000] hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-[13px] leading-relaxed text-[#4a3800]/55">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section data-reveal className="mx-auto w-full max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl brand-gradient p-8 text-center sm:p-12">
          <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_20%_20%,#fff_0,transparent_40%),radial-gradient(circle_at_80%_60%,#fff_0,transparent_35%)]" />
          <h2 className="relative text-2xl font-semibold tracking-tight text-[#3f3000] sm:text-4xl">
            Your next video starts with one sentence.
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-[#4a3800]/80 sm:text-base">
            Open the studio, type an idea and see the Misty AI experience in
            under a minute. Free to try on any Android phone.
          </p>
          <div className="relative mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-xl bg-[#fffdf5] px-6 text-[15px] font-semibold text-amber-700 hover:bg-[#f3d98b]/90"
            >
              <Link href="/signup">
                <Sparkles className="size-5" />
                Create free account
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-xl border-[#c9a13a]/70 bg-[#f3d98b]/10 px-6 text-[15px] text-[#3f3000] hover:bg-[#f3d98b]/20"
            >
              <Link href="/dashboard">
                <LayoutDashboard className="size-4" />
                Explore dashboard
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
