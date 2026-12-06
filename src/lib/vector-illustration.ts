/**
 * Original vector "Animated Illustration" renderer.
 *
 * Draws an original cartoon elephant on a 2D canvas whose parts are truly
 * articulated and animated frame-by-frame: four two-segment legs in a diagonal
 * walk gait, a bobbing body, nodding head, flapping ears, a tapering swaying
 * trunk and a swinging tail. This is NOT an AI photo with camera zoom — every
 * part moves on its own via drawn geometry. It uses no API, key or network.
 *
 * Output is encoded locally with canvas.captureStream + MediaRecorder (WebM),
 * matching the existing procedural renderer's output and lifecycle.
 */
import { applyWebmDuration, canRenderProcedurally } from "@/lib/procedural-render";

const MIME_CANDIDATES = [
  "video/webm;codecs=vp9",
  "video/webm;codecs=vp8",
  "video/webm",
];

function pickMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "";
  return MIME_CANDIDATES.find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

export type VectorIllustrationInput = {
  duration: number;
  aspect: "16:9" | "9:16";
  onProgress?: (value: number) => void;
  signal?: AbortSignal;
};

const STRIDES = 3;

type LegSpec = {
  hipX: number;
  hipY: number;
  phase: number;
  color: string;
  width: number;
  z: "back" | "front";
};

function designUnits(width: number, height: number) {
  // Elephant design box is roughly 300 x 210 units. Fit ~78% of the frame.
  const box = Math.min((width * 0.78) / 300, (height * 0.78) / 210);
  return Math.max(0.4, box);
}

function drawBackground(ctx: CanvasRenderingContext2D, width: number, height: number, elapsed: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#24135c");
  sky.addColorStop(0.45, "#1a1445");
  sky.addColorStop(1, "#0a0a1e");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Soft studio glows.
  ctx.globalCompositeOperation = "lighter";
  const glows = [
    { x: width * 0.28, y: height * 0.28, r: width * 0.4, hue: 268 },
    { x: width * 0.78, y: height * 0.34, r: width * 0.36, hue: 214 },
  ];
  for (let i = 0; i < glows.length; i += 1) {
    const g = glows[i];
    const wob = Math.sin(elapsed * 0.5 + i * 1.7) * width * 0.02;
    const grad = ctx.createRadialGradient(g.x + wob, g.y, 0, g.x + wob, g.y, g.r);
    grad.addColorStop(0, `hsla(${g.hue} 90% 66% / 0.42)`);
    grad.addColorStop(0.6, `hsla(${g.hue} 90% 58% / 0.14)`);
    grad.addColorStop(1, "hsla(0 0% 0% / 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.globalCompositeOperation = "source-over";

  // Floating motes.
  ctx.save();
  for (let i = 0; i < 18; i += 1) {
    const seed = (i * 97) % 360;
    const dx = ((i * 137) % 100) / 100;
    const baseY = ((i * 53) % 100) / 100;
    const y = (baseY + elapsed * 0.02 * (0.4 + (i % 5) / 5)) % 1;
    const x = dx + Math.sin(elapsed * 0.4 + seed) * 0.01;
    const r = 1.2 + (i % 3) * 0.8;
    ctx.beginPath();
    ctx.fillStyle = `hsla(${200 + (seed % 70)} 90% 78% / ${0.25 + (i % 4) * 0.12})`;
    ctx.arc(x * width, (1 - y) * height, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawShadow(ctx: CanvasRenderingContext2D, width: number, height: number, bob: number) {
  const cx = width / 2;
  const groundY = height * 0.82;
  const rx = width * 0.24;
  const ry = height * 0.035;
  const grad = ctx.createRadialGradient(cx, groundY, 0, cx, groundY, rx);
  grad.addColorStop(0, `rgba(10,6,30,${0.5 - bob * 0.02})`);
  grad.addColorStop(0.7, "rgba(10,6,30,0.22)");
  grad.addColorStop(1, "rgba(10,6,30,0)");
  ctx.save();
  ctx.translate(cx, groundY);
  ctx.scale(1, ry / rx);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** One articulated leg: hip -> knee -> foot, bending during the swing phase. */
function drawLeg(ctx: CanvasRenderingContext2D, leg: LegSpec, phase: number) {
  const swing = Math.sin(phase + leg.phase);
  const hipAngle = 0.42 * swing;
  const lift = Math.max(0, swing);
  const kneeBend = lift * 0.85;

  const upperLen = 38;
  const lowerLen = 34;

  const kneeX = leg.hipX + Math.sin(hipAngle) * upperLen;
  const kneeY = leg.hipY + Math.cos(hipAngle) * upperLen;
  const lowerAngle = hipAngle - kneeBend;
  const footX = kneeX + Math.sin(lowerAngle) * lowerLen;
  const footY = kneeY + Math.cos(lowerAngle) * lowerLen;

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = leg.color;
  ctx.lineWidth = leg.width;

  ctx.beginPath();
  ctx.moveTo(leg.hipX, leg.hipY);
  ctx.lineTo(kneeX, kneeY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(kneeX, kneeY);
  ctx.lineTo(footX, footY);
  ctx.stroke();

  // foot / toenails hint
  ctx.fillStyle = leg.color;
  ctx.beginPath();
  ctx.ellipse(footX, footY + 2, leg.width * 0.62, leg.width * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return { footX, footY };
}

function drawTrunk(ctx: CanvasRenderingContext2D, phase: number) {
  const sway = Math.sin(phase + 0.6) * 0.7;
  const P0 = { x: 128, y: -104 };
  const P1 = { x: 170 + sway * 10, y: -56 + Math.sin(phase * 1.0) * 4 };
  const P2 = { x: 150 + sway * 16, y: 6 + Math.cos(phase) * 6 };

  const steps = 16;
  let prev = P0;
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const mt = 1 - t;
    const x = mt * mt * P0.x + 2 * mt * t * P1.x + t * t * P2.x;
    const y = mt * mt * P0.y + 2 * mt * t * P1.y + t * t * P2.y;
    const w = 22 - 15 * t;
    ctx.beginPath();
    ctx.lineCap = "round";
    ctx.strokeStyle = "#6d7aa8";
    ctx.lineWidth = w;
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    // rim highlight on lower/right edge
    ctx.beginPath();
    ctx.strokeStyle = "rgba(200,215,255,0.28)";
    ctx.lineWidth = Math.max(1, w * 0.22);
    ctx.moveTo(prev.x + w * 0.28, prev.y);
    ctx.lineTo(x + w * 0.28, y);
    ctx.stroke();
    prev = { x, y };
  }
}

function drawEar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  flip: number,
  flap: number,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(flip * (0.18 + flap));
  ctx.scale(flip, 1);
  const grad = ctx.createLinearGradient(0, -50, 0, 40);
  grad.addColorStop(0, "#8f9dc9");
  grad.addColorStop(1, "#5a689a");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 42, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(190,205,245,0.32)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 2, 20, 30, -0.12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawElephant(ctx: CanvasRenderingContext2D, u: number, phase: number) {
  // Work in design units, scaled by u. Ground sits at design y = 0.
  ctx.save();
  ctx.scale(u, u);

  const bob = Math.abs(Math.sin(phase)) * 6;
  const bodyY = -100 - bob;

  // Legs: far pair (behind body) then near pair (in front of body).
  const farLegs: LegSpec[] = [
    { hipX: -46, hipY: -64, phase: Math.PI, color: "#3f4a72", width: 20, z: "back" },
    { hipX: 48, hipY: -64, phase: Math.PI, color: "#3f4a72", width: 20, z: "back" },
  ];
  const nearLegs: LegSpec[] = [
    { hipX: -28, hipY: -60, phase: 0, color: "#5b6a99", width: 22, z: "front" },
    { hipX: 32, hipY: -60, phase: 0, color: "#5b6a99", width: 22, z: "front" },
  ];

  for (const leg of farLegs) drawLeg(ctx, leg, phase);

  // Tail (behind body)
  const tailSway = Math.sin(phase * 1.1 + 1.2) * 0.28;
  ctx.save();
  ctx.strokeStyle = "#4a5680";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-92, bodyY + 12);
  ctx.quadraticCurveTo(-112 + tailSway * 30, bodyY + 42, -108 + tailSway * 46, bodyY + 74);
  ctx.stroke();
  ctx.fillStyle = "#8f9dc9";
  ctx.beginPath();
  ctx.ellipse(-108 + tailSway * 46, bodyY + 80, 7, 11, tailSway, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Body
  const bodyGrad = ctx.createLinearGradient(0, bodyY - 70, 0, bodyY + 70);
  bodyGrad.addColorStop(0, "#93a1cd");
  bodyGrad.addColorStop(0.55, "#6d7aa8");
  bodyGrad.addColorStop(1, "#4a5680");
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0, bodyY, 96, 66, 0, 0, Math.PI * 2);
  ctx.fill();
  // belly highlight
  ctx.fillStyle = "rgba(200,215,255,0.14)";
  ctx.beginPath();
  ctx.ellipse(-6, bodyY + 26, 64, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  // rim light
  ctx.strokeStyle = "rgba(190,215,255,0.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, bodyY, 96, 66, 0, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();

  // Head group (nods with body + a gentle secondary nod).
  const nod = Math.sin(phase * 2) * 0.05;
  const headX = 96;
  const headY = bodyY + 6;
  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(nod);
  ctx.translate(-headX, -headY);

  // Ears behind head
  const flap = Math.sin(phase * 1.6 + 0.5) * 0.14;
  drawEar(ctx, 80, bodyY - 34, -1, flap);
  drawEar(ctx, 150, bodyY - 30, 1, flap);

  // Head
  const headGrad = ctx.createLinearGradient(95, bodyY - 60, 130, bodyY + 40);
  headGrad.addColorStop(0, "#9aa8d4");
  headGrad.addColorStop(1, "#5f6d9c");
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(112, bodyY - 6, 46, 52, 0, 0, Math.PI * 2);
  ctx.fill();

  // trunk (draws from front of head down)
  drawTrunk(ctx, phase);

  // tusks
  ctx.fillStyle = "#f3ecd0";
  ctx.beginPath();
  ctx.moveTo(140, bodyY + 6);
  ctx.quadraticCurveTo(150, bodyY + 22, 146, bodyY + 34);
  ctx.quadraticCurveTo(142, bodyY + 22, 134, bodyY + 10);
  ctx.closePath();
  ctx.fill();

  // eye
  const blink = Math.sin(phase * 3.1) > 0.985 ? 0.15 : 1;
  ctx.save();
  ctx.translate(126, bodyY - 20);
  ctx.scale(1, blink);
  ctx.fillStyle = "#f7f9ff";
  ctx.beginPath();
  ctx.ellipse(0, 0, 9, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#241a45";
  ctx.beginPath();
  ctx.ellipse(2, 1, 5.5, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(-0.5, -2, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // brow
  ctx.strokeStyle = "rgba(40,30,70,0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(116, bodyY - 36);
  ctx.quadraticCurveTo(126, bodyY - 40, 136, bodyY - 34);
  ctx.stroke();

  ctx.restore(); // head group

  // Near legs drawn on top of body for depth.
  for (const leg of nearLegs) drawLeg(ctx, leg, phase);

  ctx.restore();
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  elapsed: number,
  duration: number,
) {
  const phase = (elapsed / Math.max(0.001, duration)) * Math.PI * 2 * STRIDES;
  ctx.clearRect(0, 0, width, height);
  drawBackground(ctx, width, height, elapsed);

  const u = designUnits(width, height);
  const bob = Math.abs(Math.sin(phase)) * 6;

  ctx.save();
  // Anchor the elephant so its feet sit on the ground line.
  ctx.translate(width / 2, height * 0.82);
  drawShadow(ctx, width, height, bob);
  // Re-centre because drawShadow expects absolute coords; draw ring/glow here.
  ctx.restore();

  ctx.save();
  ctx.translate(width / 2, height * 0.82);
  // lift whole character slightly so feet sit just above the shadow
  ctx.translate(0, -2 * u);
  drawElephant(ctx, u, phase);
  ctx.restore();

  // Foreground vignette + subtle light sweep for cinematic finish.
  const sweepX = ((elapsed / Math.max(0.001, duration)) * 1.6 - 0.3) * width;
  ctx.save();
  ctx.globalCompositeOperation = "overlay";
  const light = ctx.createLinearGradient(sweepX - width * 0.4, 0, sweepX + width * 0.4, height);
  light.addColorStop(0, "rgba(255,255,255,0)");
  light.addColorStop(0.5, "rgba(255,255,255,0.08)");
  light.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  const vig = ctx.createRadialGradient(
    width / 2,
    height * 0.5,
    Math.min(width, height) * 0.3,
    width / 2,
    height * 0.5,
    Math.max(width, height) * 0.75,
  );
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(4,2,14,0.55)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  // fade in/out
  const fade = Math.min(1, elapsed / 0.5, (duration - elapsed) / 0.5);
  if (fade < 1) {
    ctx.fillStyle = `rgba(4,2,14,${Math.max(0, 1 - Math.max(0, fade))})`;
    ctx.fillRect(0, 0, width, height);
  }
}

export async function renderVectorIllustration(
  input: VectorIllustrationInput,
): Promise<Blob | null> {
  if (!canRenderProcedurally()) {
    throw new Error(
      "This browser cannot record canvas video. Try Chrome on Android or desktop.",
    );
  }
  const mimeType = pickMimeType();
  if (!mimeType) throw new Error("No supported video encoder found in this browser.");

  const duration = Math.min(15, Math.max(3, Math.round(input.duration || 10)));
  const aspect = input.aspect === "9:16" ? "9:16" : "16:9";
  const width = aspect === "9:16" ? 540 : 960;
  const height = aspect === "9:16" ? 960 : 540;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create a drawing surface.");

  const drawFrameAt = (elapsed: number) => drawFrame(ctx, width, height, elapsed, duration);
  drawFrameAt(0);

  const stream = canvas.captureStream(30);
  const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 3_000_000 });
  const chunks: BlobPart[] = [];

  return new Promise<Blob | null>((resolve, reject) => {
    let settled = false;
    const finish = (value: Blob | null) => {
      if (settled) return;
      settled = true;
      stream.getTracks().forEach((track) => track.stop());
      resolve(value);
    };

    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) chunks.push(event.data);
    };
    recorder.onerror = () => {
      if (settled) return;
      settled = true;
      stream.getTracks().forEach((track) => track.stop());
      reject(new Error("The video encoder stopped unexpectedly."));
    };
    recorder.onstop = () => {
      if (input.signal?.aborted) {
        finish(null);
        return;
      }
      const type = mimeType.split(";")[0] || "video/webm";
      const raw = new Blob(chunks, { type });
      if (type === "video/webm") {
        applyWebmDuration(raw, duration * 1000)
          .then((fixed) => finish(fixed))
          .catch(() => finish(raw));
      } else {
        finish(raw);
      }
    };

    if (input.signal?.aborted) {
      finish(null);
      return;
    }

    const start = performance.now();
    let frame = 0;
    const tick = () => {
      if (input.signal?.aborted) {
        if (recorder.state !== "inactive") recorder.stop();
        else finish(null);
        return;
      }
      const elapsed = (performance.now() - start) / 1000;
      if (elapsed >= duration) {
        drawFrameAt(duration);
        input.onProgress?.(100);
        if (recorder.state !== "inactive") recorder.stop();
        return;
      }
      drawFrameAt(elapsed);
      input.onProgress?.(Math.min(99, Math.round((elapsed / duration) * 100)));
      frame = requestAnimationFrame(tick);
    };

    recorder.start(250);
    frame = requestAnimationFrame(tick);

    input.signal?.addEventListener("abort", () => {
      cancelAnimationFrame(frame);
      if (recorder.state !== "inactive") recorder.stop();
    });
  });
}
