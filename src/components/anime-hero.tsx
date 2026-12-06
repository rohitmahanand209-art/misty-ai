export function AnimeHero() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0818]/60 p-2 shadow-2xl shadow-violet-950/50 sm:max-w-[420px] lg:max-w-[460px]">
      <div className="pointer-events-none absolute -left-16 top-6 size-56 rounded-full bg-violet-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 size-56 rounded-full bg-blue-500/25 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-30 grid-bg" />

      <div className="relative flex aspect-[4/5] w-full items-end justify-center">
        <svg
          viewBox="0 0 360 460"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Mia, an original animated anime studio mascot standing in a purple-blue futuristic studio"
        >
          <defs>
            <radialGradient id="ah-halo" cx="50%" cy="46%" r="55%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
              <stop offset="55%" stopColor="#6366f1" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0a0818" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ah-ground" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ah-hair-back" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#4c2c93" />
              <stop offset="45%" stopColor="#6d43c9" />
              <stop offset="80%" stopColor="#3b2a7a" />
              <stop offset="100%" stopColor="#2a1f5c" />
            </linearGradient>
            <linearGradient id="ah-hair-front" x1="0" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#9a6ef0" />
              <stop offset="55%" stopColor="#7c4dd8" />
              <stop offset="100%" stopColor="#5b3ba8" />
            </linearGradient>
            <linearGradient id="ah-skin" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor="#ffe6da" />
              <stop offset="60%" stopColor="#fbd3c2" />
              <stop offset="100%" stopColor="#f0b7a2" />
            </linearGradient>
            <linearGradient id="ah-dress" x1="0" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#5b21b6" />
              <stop offset="50%" stopColor="#6d28d9" />
              <stop offset="100%" stopColor="#4338ca" />
            </linearGradient>
            <linearGradient id="ah-dress-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <linearGradient id="ah-iris" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id="ah-neon" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="50%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <radialGradient id="ah-orb" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="45%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.1" />
            </radialGradient>
          </defs>

          <circle cx="180" cy="210" r="168" fill="url(#ah-halo)" />
          <circle
            cx="180"
            cy="210"
            r="150"
            fill="none"
            stroke="url(#ah-neon)"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="3 10"
            className="anime-spin"
          />
          <circle
            cx="180"
            cy="210"
            r="120"
            fill="none"
            stroke="#67e8f9"
            strokeOpacity="0.18"
            strokeWidth="1"
          />

          <g className="anime-float-slow">
            <rect
              x="34"
              y="238"
              width="42"
              height="62"
              rx="10"
              fill="#8b5cf6"
              fillOpacity="0.08"
              stroke="#67e8f9"
              strokeOpacity="0.28"
            />
            <rect
              x="42"
              y="250"
              width="26"
              height="3"
              rx="1.5"
              fill="#67e8f9"
              fillOpacity="0.4"
            />
            <rect
              x="42"
              y="258"
              width="18"
              height="3"
              rx="1.5"
              fill="#c4b5fd"
              fillOpacity="0.3"
            />
          </g>
          <g className="anime-float">
            <rect
              x="286"
              y="196"
              width="40"
              height="52"
              rx="10"
              fill="#6366f1"
              fillOpacity="0.08"
              stroke="#c4b5fd"
              strokeOpacity="0.26"
            />
            <circle cx="306" cy="214" r="7" fill="url(#ah-orb)" fillOpacity="0.7" />
            <rect
              x="296"
              y="230"
              width="20"
              height="3"
              rx="1.5"
              fill="#a5b4fc"
              fillOpacity="0.35"
            />
          </g>

          <g className="anime-pulse">
            <circle cx="66" cy="130" r="5" fill="url(#ah-orb)" fillOpacity="0.8" />
            <circle cx="296" cy="120" r="3.5" fill="#c4b5fd" fillOpacity="0.7" />
          </g>

          <path
            d="M70 168 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z"
            fill="#e0f2fe"
            fillOpacity="0.8"
            className="anime-pulse"
          />
          <path
            d="M300 292 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 z"
            fill="#a5f3fc"
            fillOpacity="0.7"
            className="anime-pulse"
          />

          <g>
            <circle cx="96" cy="330" r="2.4" fill="#a5f3fc" className="anime-particle" style={{ animationDelay: "0s", animationDuration: "6.5s" }} />
            <circle cx="120" cy="360" r="1.8" fill="#c4b5fd" className="anime-particle" style={{ animationDelay: "-1.4s", animationDuration: "7.2s" }} />
            <circle cx="252" cy="352" r="2.2" fill="#7dd3fc" className="anime-particle" style={{ animationDelay: "-2.2s", animationDuration: "6s" }} />
            <circle cx="278" cy="322" r="1.6" fill="#e0f2fe" className="anime-particle" style={{ animationDelay: "-3.1s", animationDuration: "7.8s" }} />
            <circle cx="150" cy="388" r="2" fill="#a78bfa" className="anime-particle" style={{ animationDelay: "-0.8s", animationDuration: "6.8s" }} />
            <circle cx="214" cy="392" r="1.7" fill="#67e8f9" className="anime-particle" style={{ animationDelay: "-2.6s", animationDuration: "7.4s" }} />
            <circle cx="86" cy="250" r="1.6" fill="#c4b5fd" className="anime-particle" style={{ animationDelay: "-1.1s", animationDuration: "8s" }} />
            <circle cx="286" cy="262" r="2" fill="#93c5fd" className="anime-particle" style={{ animationDelay: "-3.6s", animationDuration: "6.6s" }} />
          </g>

          <ellipse cx="180" cy="438" rx="126" ry="20" fill="url(#ah-ground)" />

          <g className="anime-hair-back">
            <path
              d="M180 88 C 132 88 106 122 106 168 C 106 214 96 262 88 312 C 84 338 94 358 112 360 C 120 322 128 286 136 258 C 140 296 140 336 152 356 L 208 356 C 220 336 220 296 224 258 C 232 286 240 322 248 360 C 266 358 276 338 272 312 C 264 262 254 214 254 168 C 254 122 228 88 180 88 Z"
              fill="url(#ah-hair-back)"
            />
            <path
              d="M132 156 C 126 208 118 262 114 312 C 122 274 130 236 138 200 Z"
              fill="#9a6ef0"
              fillOpacity="0.28"
            />
            <path
              d="M228 156 C 234 208 242 262 246 312 C 238 274 230 236 222 200 Z"
              fill="#9a6ef0"
              fillOpacity="0.22"
            />
          </g>

          <g className="anime-breathe">
            <ellipse cx="136" cy="162" rx="9" ry="10" fill="url(#ah-skin)" />
            <ellipse cx="224" cy="162" rx="9" ry="10" fill="url(#ah-skin)" />

            <path
              d="M168 204 h24 v18 c 0 6 -4 10 -10 10 h-4 c -6 0 -10 -4 -10 -10 z"
              fill="url(#ah-skin)"
            />
            <path
              d="M168 214 h24 v8 c 0 4 -5 7 -12 7 s-12 -3 -12 -7 z"
              fill="#e8a68f"
              fillOpacity="0.5"
            />

            <path
              d="M150 224 C 156 214 204 214 210 224 C 214 252 206 278 198 294 L 162 294 C 154 278 146 252 150 224 Z"
              fill="url(#ah-dress)"
            />
            <path
              d="M162 294 L198 294 C 206 312 222 360 232 400 C 210 410 150 410 128 400 C 138 360 154 312 162 294 Z"
              fill="url(#ah-dress)"
            />
            <path
              d="M168 296 C 176 330 184 362 190 398 L 170 402 C 164 364 160 328 162 296 Z"
              fill="#a78bfa"
              fillOpacity="0.18"
            />
            <path
              d="M128 400 C 150 410 210 410 232 400 L 234 406 C 210 416 150 416 126 406 Z"
              fill="#67e8f9"
              fillOpacity="0.85"
            />
            <rect x="158" y="286" width="44" height="11" rx="5.5" fill="#4338ca" />
            <rect x="158" y="286" width="44" height="11" rx="5.5" fill="#67e8f9" fillOpacity="0.25" />

            <path
              d="M168 222 L180 238 L192 222 L186 236 L180 244 L174 236 Z"
              fill="#67e8f9"
              fillOpacity="0.9"
            />
            <circle cx="180" cy="262" r="8" fill="#0a0818" fillOpacity="0.35" />
            <circle cx="180" cy="262" r="6" fill="url(#ah-orb)" />
            <path
              d="M180 257 l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6 z"
              fill="#0a0818"
              fillOpacity="0.55"
            />

            <ellipse cx="146" cy="234" rx="15" ry="13" fill="url(#ah-dress-light)" />
            <ellipse cx="214" cy="234" rx="15" ry="13" fill="url(#ah-dress-light)" />

            <path
              d="M144 240 C 134 272 128 304 126 340"
              fill="none"
              stroke="url(#ah-skin)"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M126 340 c -3 4 -7 6 -10 5"
              fill="none"
              stroke="url(#ah-skin)"
              strokeWidth="13"
              strokeLinecap="round"
            />

            <path
              d="M214 240 C 226 252 236 262 242 270"
              fill="none"
              stroke="url(#ah-skin)"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <g className="anime-hand">
              <path
                d="M242 270 C 249 256 252 238 251 222"
                fill="none"
                stroke="url(#ah-skin)"
                strokeWidth="13.5"
                strokeLinecap="round"
              />
              <ellipse cx="251" cy="216" rx="9" ry="10" fill="url(#ah-skin)" />
              <path
                d="M248 208 c 1 -6 5 -8 7 -4 c 2 -5 6 -4 6 1 c 3 -3 6 0 5 4"
                fill="none"
                stroke="#fbd3c2"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <ellipse cx="247" cy="222" rx="3.6" ry="5" fill="#f0b7a2" />
            </g>
          </g>

          <g>
            <path
              d="M136 104 C 152 92 208 92 224 104 C 236 114 240 134 236 152 C 224 128 210 116 198 124 C 192 110 176 108 168 124 C 156 112 140 126 136 150 C 130 132 128 114 136 104 Z"
              fill="url(#ah-hair-back)"
            />
            <path
              d="M180 100 C 156 100 138 118 136 150 C 148 128 160 118 172 126 C 178 112 188 112 194 126 C 206 118 220 132 224 150 C 222 118 204 100 180 100 Z"
              fill="url(#ah-hair-front)"
              className="anime-hair-front"
            />
            <path
              d="M136 146 C 128 180 124 216 130 254 C 136 218 140 184 148 158 Z"
              fill="url(#ah-hair-front)"
              className="anime-lock-left"
            />
            <path
              d="M224 146 C 232 180 236 216 230 254 C 224 218 220 184 212 158 Z"
              fill="url(#ah-hair-front)"
              className="anime-lock-right"
            />
            <path
              d="M158 108 C 168 104 180 104 190 110 C 178 108 166 110 158 114 Z"
              fill="#c4b5fd"
              fillOpacity="0.5"
            />

            <path
              d="M180 104 C 152 104 136 126 136 152 C 136 176 146 194 158 203 C 166 209 174 212 180 212 C 186 212 194 209 202 203 C 214 194 224 176 224 152 C 224 126 208 104 180 104 Z"
              fill="url(#ah-skin)"
            />
            <path
              d="M143 168 C 150 186 164 198 180 200 C 196 198 210 186 217 168 C 210 190 198 206 180 208 C 162 206 150 190 143 168 Z"
              fill="#f0b7a2"
              fillOpacity="0.28"
            />

            <ellipse cx="150" cy="178" rx="10" ry="5.5" fill="#fb7185" fillOpacity="0.3" />
            <ellipse cx="210" cy="178" rx="10" ry="5.5" fill="#fb7185" fillOpacity="0.3" />

            <g className="anime-blink">
              <ellipse cx="162" cy="158" rx="12" ry="15" fill="#fefeff" />
              <ellipse cx="198" cy="158" rx="12" ry="15" fill="#fefeff" />
              <circle cx="163" cy="159" r="10.5" fill="url(#ah-iris)" />
              <circle cx="197" cy="159" r="10.5" fill="url(#ah-iris)" />
              <circle cx="163" cy="159" r="4.6" fill="#1e1b4b" />
              <circle cx="197" cy="159" r="4.6" fill="#1e1b4b" />
              <circle cx="159" cy="153" r="4" fill="#ffffff" fillOpacity="0.95" />
              <circle cx="193" cy="153" r="4" fill="#ffffff" fillOpacity="0.95" />
              <circle cx="166" cy="164" r="2" fill="#ffffff" fillOpacity="0.8" />
              <circle cx="200" cy="164" r="2" fill="#ffffff" fillOpacity="0.8" />
              <path
                d="M150 148 C 155 143 168 142 174 147"
                fill="none"
                stroke="#3b2a7a"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M186 147 C 192 142 205 143 210 148"
                fill="none"
                stroke="#3b2a7a"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </g>

            <path
              d="M151 136 C 157 132 168 132 174 136"
              fill="none"
              stroke="#5b3ba8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.8"
            />
            <path
              d="M186 136 C 192 132 203 132 209 136"
              fill="none"
              stroke="#5b3ba8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.8"
            />

            <path
              d="M177 176 c 2 2 4 2 6 0"
              fill="none"
              stroke="#e8a68f"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M172 190 C 176 195 184 195 188 190"
              fill="none"
              stroke="#c2447a"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M174 189 C 178 192 182 192 186 189"
              fill="#f472b6"
              fillOpacity="0.55"
            />

            <path
              d="M112 356 C 118 322 126 288 136 262 L 140 300 C 132 330 124 356 112 366 Z"
              fill="url(#ah-hair-front)"
              fillOpacity="0.9"
            />
            <path
              d="M248 356 C 242 322 234 288 224 262 L 220 300 C 228 330 236 356 248 366 Z"
              fill="url(#ah-hair-front)"
              fillOpacity="0.9"
            />
          </g>

          <path
            d="M158 400 L154 428 M202 400 L206 428"
            stroke="url(#ah-skin)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <rect x="146" y="422" width="18" height="18" rx="7" fill="#312e81" />
          <rect x="198" y="422" width="18" height="18" rx="7" fill="#312e81" />
          <rect x="146" y="422" width="18" height="5" rx="2.5" fill="#67e8f9" fillOpacity="0.5" />
          <rect x="198" y="422" width="18" height="5" rx="2.5" fill="#67e8f9" fillOpacity="0.5" />
        </svg>

        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/12 bg-[#0a0818]/80 px-3 py-1 text-[10px] font-medium text-white/70 backdrop-blur">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan-300 opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan-300" />
          </span>
          Animated studio mascot · Mia
        </div>
      </div>
    </div>
  );
}
