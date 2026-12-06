import Link from "next/link";
import { Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Full-screen homepage hero. The character is an original hand-drawn
 * ANIMATED SVG illustration (2.5D) — not a real-time 3D model. Idle motion
 * (blink, breathing, hair sway, hand gesture, particles) is driven by CSS.
 */
export function AnimeHero() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col overflow-hidden">
      {/* Studio background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_-10%,#fff3bf_0%,#ffedb0_38%,#fff8e6_72%,#fff8e6_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 grid-bg" />
      <div className="pointer-events-none absolute -left-24 top-10 size-[26rem] rounded-full bg-amber-300/30 blur-[110px] anime-pulse" />
      <div className="pointer-events-none absolute -right-24 top-32 size-[26rem] rounded-full bg-amber-300/25 blur-[120px] anime-float-slow" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#fff8e6] via-[#fff8e6]/70 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[70svh] w-[70vmax] -translate-x-1/2 rotate-12 bg-[linear-gradient(180deg,rgba(167,139,250,0.18),transparent_70%)] blur-2xl" />

      {/* Floating studio panels */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="anime-float absolute left-[6%] top-[34%] h-16 w-12 rounded-lg border border-amber-500/50 bg-amber-300/5 backdrop-blur-sm">
          <span className="absolute left-2 top-3 h-[2px] w-6 rounded bg-amber-300/40" />
          <span className="absolute left-2 top-5 h-[2px] w-4 rounded bg-amber-300/30" />
        </div>
        <div className="anime-float-slow absolute right-[7%] top-[26%] h-14 w-11 rounded-lg border border-amber-500/60 bg-amber-300/10 backdrop-blur-sm">
          <span className="absolute left-1/2 top-3 size-2.5 -translate-x-1/2 rounded-full bg-gradient-to-br from-amber-300 to-amber-400" />
          <span className="absolute left-2 top-7 h-[2px] w-5 rounded bg-amber-300/35" />
        </div>
      </div>

      {/* Particle field */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {[
          ["12%", "62%", "4px", "0s", "7s"],
          ["22%", "42%", "3px", "-1.4s", "8s"],
          ["78%", "58%", "4px", "-2.2s", "7.5s"],
          ["88%", "40%", "3px", "-3.1s", "9s"],
          ["34%", "74%", "3px", "-0.8s", "8.5s"],
          ["66%", "70%", "3px", "-2.6s", "7.8s"],
          ["48%", "34%", "2px", "-1.1s", "6.8s"],
          ["8%", "82%", "2px", "-3.6s", "8.2s"],
          ["92%", "76%", "2px", "-2.8s", "9.2s"],
        ].map(([left, top, size, delay, dur], i) => (
          <span
            key={i}
            className="anime-particle absolute rounded-full bg-amber-300/80 shadow-[0_0_10px_2px_rgba(103,232,249,0.5)]"
            style={{
              left,
              top,
              width: size,
              height: size,
              animationDelay: delay,
              animationDuration: dur,
            }}
          />
        ))}
      </div>

      {/* Overlay copy — above her hair, never over the face */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pt-7 sm:px-6 sm:pt-10 lg:px-8">
        <div className="max-w-md animate-fade-up lg:mt-[6svh] lg:max-w-lg">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/60 bg-[#f3d98b]/8 px-3 py-1.5 text-[11px] font-medium text-amber-700 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-amber-300" />
            New · Hindi + English AI voice over
          </div>

          <h1 className="mt-3 text-[2.4rem] font-semibold leading-none tracking-tight text-[#3f3000] drop-shadow-[0_2px_16px_rgba(10,8,24,0.8)] sm:text-5xl">
            Misty <span className="text-gradient">AI</span>
          </h1>
          <p className="mt-2 text-[1.15rem] font-semibold leading-snug tracking-tight text-[#4a3800]/95 drop-shadow-[0_2px_12px_rgba(10,8,24,0.9)] sm:text-2xl">
            Create Amazing{" "}
            <span className="text-gradient">Videos with AI</span>
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-xl brand-gradient px-6 text-[15px] font-semibold text-[#3f3000] shadow-xl shadow-amber-900/25"
            >
              <Link href="#studio">
                <Sparkles className="size-5" />
                Create Your Video
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-12 rounded-xl border border-[#c9a13a]/60 bg-[#f3d98b]/8 px-5 text-[14px] text-[#3f3000] backdrop-blur-md hover:bg-[#f3d98b]/15"
            >
              <Link href="/my-videos">
                <Play className="size-4" />
                Demo clips
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Character — full body, centred, fills the screen */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center">
        <svg
          viewBox="0 0 400 820"
          className="h-[76svh] w-auto max-h-[900px] sm:h-[84svh] lg:h-[88svh]"
          role="img"
          aria-label="Mia, an original animated anime studio mascot standing full body in a glowing purple-blue creative studio"
        >
          <defs>
            <radialGradient id="ah-floor" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ah-hair-back" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#4c2c93" />
              <stop offset="45%" stopColor="#6d43c9" />
              <stop offset="80%" stopColor="#3b2a7a" />
              <stop offset="100%" stopColor="#241a52" />
            </linearGradient>
            <linearGradient id="ah-hair-front" x1="0" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#a17cf5" />
              <stop offset="55%" stopColor="#7c4dd8" />
              <stop offset="100%" stopColor="#5b3ba8" />
            </linearGradient>
            <linearGradient id="ah-skin" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#ffe9df" />
              <stop offset="60%" stopColor="#fbd5c4" />
              <stop offset="100%" stopColor="#eeb39e" />
            </linearGradient>
            <linearGradient id="ah-dress" x1="0" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#6d28d9" />
              <stop offset="50%" stopColor="#5b21b6" />
              <stop offset="100%" stopColor="#3730a3" />
            </linearGradient>
            <linearGradient id="ah-dress-light" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <linearGradient id="ah-boot" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
            <linearGradient id="ah-iris" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <radialGradient id="ah-orb" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="45%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.15" />
            </radialGradient>
          </defs>

          <ellipse cx="200" cy="792" rx="156" ry="26" fill="url(#ah-floor)" />

          {/* back hair */}
          <g className="anime-hair-back">
            <path
              d="M200 84 C 152 84 122 116 120 164 C 118 200 112 234 104 274 C 96 318 92 380 94 450 C 96 490 110 516 132 526 C 136 478 140 440 148 402 C 154 440 156 480 170 514 L 230 514 C 244 480 246 440 252 402 C 260 440 264 478 268 526 C 290 516 304 490 306 450 C 308 380 304 318 296 274 C 288 234 282 200 280 164 C 278 116 248 84 200 84 Z"
              fill="url(#ah-hair-back)"
            />
            <path d="M132 150 C 124 210 116 280 112 350 C 122 300 130 240 140 190 Z" fill="#a17cf5" fillOpacity="0.25" />
            <path d="M268 150 C 276 210 284 280 288 350 C 278 300 270 240 260 190 Z" fill="#a17cf5" fillOpacity="0.2" />
          </g>

          {/* legs + boots */}
          <path d="M178 532 C 172 600 170 668 174 728" stroke="url(#ah-skin)" strokeWidth="26" strokeLinecap="round" />
          <path d="M222 532 C 228 600 230 668 226 728" stroke="url(#ah-skin)" strokeWidth="26" strokeLinecap="round" />
          <path d="M172 700 C 167 730 166 754 168 766 L 196 766 C 198 748 200 726 199 700 Z" fill="url(#ah-boot)" />
          <path d="M228 700 C 230 726 232 748 234 766 L 206 766 C 204 754 203 730 208 700 Z" fill="url(#ah-boot)" />
          <rect x="166" y="760" width="33" height="9" rx="4.5" fill="#0f0c2b" />
          <rect x="204" y="760" width="33" height="9" rx="4.5" fill="#0f0c2b" />
          <path d="M166 762 h33" stroke="#67e8f9" strokeWidth="2.4" strokeOpacity="0.7" />
          <path d="M204 762 h33" stroke="#67e8f9" strokeWidth="2.4" strokeOpacity="0.7" />

          {/* upper body */}
          <g className="anime-breathe">
            {/* skirt */}
            <path
              d="M158 376 L242 376 C 260 428 284 486 298 534 C 260 550 140 550 102 534 C 116 486 140 428 158 376 Z"
              fill="url(#ah-dress)"
            />
            <path d="M178 384 C 182 448 186 500 184 540 L 166 540 C 164 486 162 432 164 384 Z" fill="#a78bfa" fillOpacity="0.16" />
            <path d="M240 384 C 244 432 246 486 244 540 L 226 540 C 224 500 228 448 232 384 Z" fill="#6366f1" fillOpacity="0.18" />
            <path d="M102 534 C 140 550 260 550 298 534 L 300 542 C 258 560 142 560 100 542 Z" fill="#67e8f9" fillOpacity="0.85" />

            {/* neck */}
            <rect x="188" y="212" width="24" height="36" rx="11" fill="url(#ah-skin)" />
            <path d="M190 224 h20 v10 c 0 5 -4 8 -10 8 s-10 -3 -10 -8 z" fill="#e8a68f" fillOpacity="0.5" />

            {/* left arm (resting) */}
            <path d="M148 268 C 126 306 118 344 118 380" fill="none" stroke="url(#ah-skin)" strokeWidth="21" strokeLinecap="round" />
            <ellipse cx="118" cy="386" rx="11" ry="13" fill="url(#ah-skin)" />

            {/* raised right arm (gentle gesture) */}
            <path d="M252 268 C 276 286 290 302 296 318" fill="none" stroke="url(#ah-skin)" strokeWidth="21" strokeLinecap="round" />
            <g className="anime-hand">
              <path d="M296 318 C 302 298 304 272 302 250" fill="none" stroke="url(#ah-skin)" strokeWidth="19" strokeLinecap="round" />
              <ellipse cx="302" cy="244" rx="10" ry="12" fill="url(#ah-skin)" />
              <path d="M298 236 c 1 -7 5 -9 8 -4 c 2 -6 7 -4 7 2 c 3 -4 7 0 6 5" fill="none" stroke="#fbd5c4" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="295" cy="250" rx="4" ry="5.5" fill="#eeb39e" />
            </g>
            <circle cx="318" cy="206" r="10" fill="url(#ah-orb)" fillOpacity="0.85" className="anime-pulse" />
            <path d="M318 198 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z" fill="#e0f2fe" fillOpacity="0.8" className="anime-pulse" />

            {/* bodice */}
            <path
              d="M200 240 C 174 240 152 252 146 274 C 140 300 150 350 158 380 L 242 380 C 250 350 260 300 254 274 C 248 252 226 240 200 240 Z"
              fill="url(#ah-dress)"
            />
            <path
              d="M158 380 C 170 356 186 340 200 336 C 214 340 230 356 242 380 Z"
              fill="url(#ah-dress-light)"
              fillOpacity="0.55"
            />
            <path d="M176 244 L200 276 L224 244 L216 264 L200 288 L184 264 Z" fill="#67e8f9" fillOpacity="0.9" />
            <circle cx="200" cy="312" r="9" fill="#0a0818" fillOpacity="0.4" />
            <circle cx="200" cy="312" r="7" fill="url(#ah-orb)" />
            <path d="M200 306 l1.8 3.8 3.8 1.8 -3.8 1.8 -1.8 3.8 -1.8 -3.8 -3.8 -1.8 3.8 -1.8 z" fill="#0a0818" fillOpacity="0.55" />
            <rect x="150" y="370" width="100" height="14" rx="7" fill="#312e81" />
            <rect x="150" y="370" width="100" height="14" rx="7" fill="#67e8f9" fillOpacity="0.22" />

            {/* head */}
            <path d="M146 160 c -6 2 -9 9 -7 15 c 2 6 8 9 13 7 z" fill="url(#ah-skin)" />
            <path d="M254 160 c 6 2 9 9 7 15 c -2 6 -8 9 -13 7 z" fill="url(#ah-skin)" />
            <path
              d="M200 96 C 168 96 148 120 148 156 C 148 186 160 210 176 220 C 184 225 192 227 200 227 C 208 227 216 225 224 220 C 240 210 252 186 252 156 C 252 120 232 96 200 96 Z"
              fill="url(#ah-skin)"
            />
            <path
              d="M158 170 C 164 190 178 204 200 208 C 222 204 236 190 242 170 C 234 196 220 214 200 218 C 180 214 166 196 158 170 Z"
              fill="#eeb39e"
              fillOpacity="0.28"
            />
            <ellipse cx="166" cy="182" rx="12" ry="6" fill="#fb7185" fillOpacity="0.3" />
            <ellipse cx="234" cy="182" rx="12" ry="6" fill="#fb7185" fillOpacity="0.3" />

            <g className="anime-blink">
              <ellipse cx="176" cy="160" rx="14" ry="17" fill="#fefeff" />
              <ellipse cx="224" cy="160" rx="14" ry="17" fill="#fefeff" />
              <circle cx="177" cy="161" r="12" fill="url(#ah-iris)" />
              <circle cx="223" cy="161" r="12" fill="url(#ah-iris)" />
              <circle cx="177" cy="161" r="5.2" fill="#1e1b4b" />
              <circle cx="223" cy="161" r="5.2" fill="#1e1b4b" />
              <circle cx="172" cy="154" r="4.4" fill="#fff" />
              <circle cx="218" cy="154" r="4.4" fill="#fff" />
              <circle cx="181" cy="167" r="2.2" fill="#fff" fillOpacity="0.85" />
              <circle cx="227" cy="167" r="2.2" fill="#fff" fillOpacity="0.85" />
              <path d="M162 148 C 168 142 183 141 190 147" fill="none" stroke="#3b2a7a" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M210 147 C 217 141 232 142 238 148" fill="none" stroke="#3b2a7a" strokeWidth="2.8" strokeLinecap="round" />
            </g>
            <path d="M164 134 C 171 129 183 129 190 134" fill="none" stroke="#5b3ba8" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />
            <path d="M210 134 C 217 129 229 129 236 134" fill="none" stroke="#5b3ba8" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />

            <path d="M197 184 c 2 2 4 2 6 0" fill="none" stroke="#e08e78" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M190 200 C 195 206 205 206 210 200" fill="none" stroke="#c2447a" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M192 199 C 197 202 203 202 208 199" fill="#f472b6" fillOpacity="0.55" />
          </g>

          {/* front hair over the face */}
          <g className="anime-hair-front">
            <path
              d="M200 82 C 164 82 138 106 132 150 C 146 126 162 114 178 122 C 184 104 198 102 206 120 C 220 108 238 116 252 142 C 252 102 236 82 200 82 Z"
              fill="url(#ah-hair-front)"
            />
            <path d="M198 84 C 190 96 186 108 186 120 C 194 112 202 110 208 118 C 206 104 204 94 198 84 Z" fill="#c4b5fd" fillOpacity="0.45" />
          </g>
          <g className="anime-lock-left">
            <path d="M138 140 C 128 196 124 268 130 336 C 136 300 140 240 148 186 Z" fill="url(#ah-hair-front)" />
          </g>
          <g className="anime-lock-right">
            <path d="M262 140 C 272 196 276 268 270 336 C 264 300 260 240 252 186 Z" fill="url(#ah-hair-front)" />
          </g>

          <g className="anime-pulse">
            <circle cx="120" cy="470" r="3" fill="#a5f3fc" />
            <circle cx="284" cy="452" r="2.4" fill="#c4b5fd" />
          </g>
        </svg>
      </div>

      {/* scroll hint */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center">
        <span className="rounded-full border border-[#d9b45a]/50 bg-[#f3d98b]/5 px-3 py-1 text-[10px] font-medium tracking-wide text-[#4a3800]/50 backdrop-blur">
          Scroll to explore ↓
        </span>
      </div>
    </section>
  );
}
