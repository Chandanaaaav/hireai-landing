"use client";

import * as THREE from "three";
import {
  DEMO_LABEL,
  demoCandidates,
  demoEvaluation,
  demoInterview,
  demoRole,
  galleryPeople,
  type PanelKind,
} from "@/data/journey";

const W = 768;
const H = 512;

const C = {
  paper: "#FBF8E9",
  card: "#F4F6FA",
  ink: "#1A1C1E",
  body: "#444748",
  muted: "#8A8B8C",
  line: "#E4E4E4",
  orange: "#F49426",
  navy: "#272B69",
  green: "#7DCA86",
  greenSoft: "#E6F5EA",
  salmon: "#EB9288",
  yellow: "#F9D460",
  red: "#CF3E2A",
  dark: "#1B1D21",
  darkCard: "#24272D",
};

const FONT = `"Mona Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;

const cache = new Map<string, THREE.CanvasTexture>();
const imagePool = new Map<string, HTMLImageElement>();
const imageWaiters = new Map<string, Set<() => void>>();

function getImage(src: string, onLoad?: () => void): HTMLImageElement | null {
  if (typeof window === "undefined") return null;
  let img = imagePool.get(src);
  if (img) {
    if (img.complete && img.naturalWidth > 0) return img;
    if (onLoad) {
      let set = imageWaiters.get(src);
      if (!set) {
        set = new Set();
        imageWaiters.set(src, set);
      }
      set.add(onLoad);
    }
    return null;
  }
  img = new Image();
  img.crossOrigin = "anonymous";
  const waiters = new Set<() => void>();
  if (onLoad) waiters.add(onLoad);
  imageWaiters.set(src, waiters);
  img.onload = () => {
    const cbs = imageWaiters.get(src);
    if (cbs) {
      cbs.forEach((fn) => fn());
    }
  };
  img.src = src;
  imagePool.set(src, img);
  return null;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  focusY = 0.25,
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const scale = Math.max(dw / iw, dh / ih);
  const sw = dw / scale;
  const sh = dh / scale;
  const sx = (iw - sw) * 0.5;
  const sy = Math.max(0, Math.min(ih - sh, (ih - sh) * focusY));
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function fillRR(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  color: string,
) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

function text(
  ctx: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  size: number,
  weight = 600,
  color = C.ink,
  align: CanvasTextAlign = "left",
) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(str, x, y);
}

function wrap(
  ctx: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  maxW: number,
  size: number,
  lh: number,
  weight = 500,
  color = C.body,
  maxLines = 4,
): number {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = "left";
  const words = str.split(" ");
  let line = "";
  let cy = y;
  let lines = 0;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, cy);
      lines++;
      if (lines >= maxLines) return lines;
      cy += lh;
      line = word;
    } else {
      line = test;
    }
  }
  if (line && lines < maxLines) {
    ctx.fillText(line, x, cy);
    lines++;
  }
  return lines;
}

function pill(
  ctx: CanvasRenderingContext2D,
  label: string,
  x: number,
  y: number,
  bg: string,
  fg: string,
  size = 15,
): number {
  ctx.font = `700 ${size}px ${FONT}`;
  const w = ctx.measureText(label).width + 26;
  fillRR(ctx, x, y, w, size + 16, (size + 16) / 2, bg);
  ctx.fillStyle = fg;
  ctx.textAlign = "left";
  ctx.fillText(label, x + 13, y + size + 3);
  return w;
}

function bar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  pct: number,
  color: string,
  h = 12,
) {
  fillRR(ctx, x, y, w, h, h / 2, C.line);
  fillRR(ctx, x, y, Math.max(h, w * pct), h, h / 2, color);
}

function photoAvatar(
  ctx: CanvasRenderingContext2D,
  src: string,
  x: number,
  y: number,
  r: number,
  ringColor: string,
  redraw: () => void,
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = "#2A2D33";
  ctx.fill();
  ctx.clip();
  const img = getImage(src, redraw);
  if (img) {
    drawCoverImage(ctx, img, x - r, y - r, r * 2, r * 2, 0.22);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = ringColor;
  ctx.stroke();
}

function waveform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  seed: number,
  count = 42,
) {
  ctx.fillStyle = color;
  const bw = (w / count) * 0.56;
  const step = w / count;
  for (let i = 0; i < count; i++) {
    const v = 0.22 + 0.72 * Math.abs(Math.sin(i * 0.58 + seed) * Math.cos(i * 0.27));
    const bh = Math.max(5, h * v);
    rr(ctx, x + i * step, y + (h - bh) / 2, bw, bh, bw / 2);
    ctx.fill();
  }
}

function chrome(ctx: CanvasRenderingContext2D, title: string, dark = false) {
  fillRR(ctx, 0, 0, W, H, 30, dark ? C.dark : C.paper);
  fillRR(ctx, 0, 0, W, 62, 0, dark ? "#141619" : "#F3EFE0");
  ctx.fillStyle = dark ? "#2C3038" : C.line;
  ctx.fillRect(0, 62, W, 1);
  text(ctx, title, 34, 39, 17, 700, dark ? C.paper : C.muted);
  text(ctx, "HireAI", W - 34, 39, 16, 800, C.orange, "right");
}

function findPerson(id: string) {
  return (
    galleryPeople.find((p) => p.id === id) ??
    demoCandidates.find((c) => c.id === id) ??
    galleryPeople[0]
  );
}

function findCand(id: string) {
  return demoCandidates.find((c) => c.id === id) ?? demoCandidates[0];
}

/**
 * Gallery card drawers. Every human panel renders real candidate photography
 * (zero grey placeholder heads or initials-only badges).
 */
const drawers: Record<PanelKind, (ctx: CanvasRenderingContext2D, id: string, redraw: () => void) => void> = {
  profile(ctx, id, redraw) {
    const p = findPerson(id);
    fillRR(ctx, 0, 0, W, H, 30, C.dark);
    ctx.save();
    rr(ctx, 18, 18, W - 36, H - 104, 24);
    ctx.clip();
    const img = getImage(p.avatarSrc, redraw);
    if (img) {
      drawCoverImage(ctx, img, 18, 18, W - 36, H - 104, 0.24);
    } else {
      ctx.fillStyle = "#252930";
      ctx.fillRect(18, 18, W - 36, H - 104);
    }
    const grad = ctx.createLinearGradient(0, H * 0.45, 0, H - 86);
    grad.addColorStop(0, "rgba(20, 22, 26, 0)");
    grad.addColorStop(1, "rgba(20, 22, 26, 0.88)");
    ctx.fillStyle = grad;
    ctx.fillRect(18, H * 0.42, W - 36, H * 0.45);
    ctx.restore();

    fillRR(ctx, 36, 36, 178, 34, 17, "rgba(20,22,26,0.68)");
    text(ctx, "RECORDED INTERVIEW", 52, 58, 12, 700, C.orange);
    text(ctx, p.name, 34, H - 46, 26, 800, C.paper);
    text(ctx, `${p.role} · ${p.location}`, 34, H - 20, 16, 500, "#D0D2D4");
    pill(ctx, "Reviewed", W - 134, H - 62, "#24272D", C.green, 14);
  },

  interview(ctx, id, redraw) {
    const p = findPerson(id);
    const cand = findCand(id);
    fillRR(ctx, 0, 0, W, H, 30, C.paper);
    ctx.save();
    rr(ctx, 18, 18, W - 36, 326, 24);
    ctx.clip();
    const img = getImage(p.avatarSrc, redraw);
    if (img) {
      drawCoverImage(ctx, img, 18, 18, W - 36, 326, 0.24);
    } else {
      ctx.fillStyle = C.dark;
      ctx.fillRect(18, 18, W - 36, 326);
    }
    const bottomGrad = ctx.createLinearGradient(0, 220, 0, 344);
    bottomGrad.addColorStop(0, "rgba(18, 20, 24, 0)");
    bottomGrad.addColorStop(1, "rgba(18, 20, 24, 0.85)");
    ctx.fillStyle = bottomGrad;
    ctx.fillRect(18, 220, W - 36, 124);
    ctx.restore();

    fillRR(ctx, 34, 34, 118, 32, 16, "rgba(18,20,24,0.68)");
    ctx.beginPath();
    ctx.arc(52, 50, 6, 0, Math.PI * 2);
    ctx.fillStyle = C.red;
    ctx.fill();
    text(ctx, `REC ${demoInterview.duration}`, 66, 55, 14, 700, C.paper);
    fillRR(ctx, W - 210, 34, 174, 32, 16, "rgba(18,20,24,0.68)");
    text(ctx, p.name, W - 123, 55, 14, 700, C.paper, "center");
    waveform(ctx, 42, 294, 240, 32, C.orange, 2, 30);

    text(ctx, `QUESTION 1 OF 3 · ${cand.experience.toUpperCase()}`, 34, 384, 14, 700, C.orange);
    wrap(ctx, `“${demoInterview.question}”`, 34, 420, W - 68, 23, 30, 700, C.ink, 2);
  },

  resume(ctx, id, redraw) {
    const p = findPerson(id);
    chrome(ctx, "Candidate profile · Resume");
    photoAvatar(ctx, p.avatarSrc, 76, 116, 36, C.orange, redraw);
    text(ctx, p.name, 130, 110, 26, 800);
    text(ctx, `${p.role} · ${p.location}`, 130, 138, 16, 500, C.body);

    text(ctx, "ROLE FIT SIGNALS", 34, 198, 13, 700, C.muted);
    for (let i = 0; i < 3; i++) fillRR(ctx, 34, 214 + i * 28, 350 - i * 48, 12, 6, C.line);
    text(ctx, "RECENT WORK", 34, 330, 13, 700, C.muted);
    for (let i = 0; i < 2; i++) fillRR(ctx, 34, 346 + i * 28, 300 - i * 60, 12, 6, C.line);

    fillRR(ctx, 438, 100, 294, 364, 24, C.card);
    text(ctx, "SKILLS TO VERIFY", 464, 142, 14, 700, C.orange);
    demoRole.skills.forEach((s, i) => {
      fillRR(ctx, 464, 166 + i * 68, 242, 52, 16, "#FFFFFF");
      text(ctx, `✓  ${s}`, 484, 198 + i * 68, 17, 700, C.ink);
    });
  },

  question(ctx) {
    chrome(ctx, `${demoRole.title} · skills & questions`);
    text(ctx, "SKILLS INCLUDED", 34, 104, 13, 700, C.muted);
    let sx = 34;
    for (const s of demoRole.skills) sx += pill(ctx, s, sx, 118, C.card, C.navy, 15) + 10;

    demoRole.questions.forEach((q, i) => {
      const y = 178 + i * 102;
      fillRR(ctx, 34, y, W - 68, 86, 20, i === 0 ? "#FFF4E3" : C.card);
      if (i === 0) {
        rr(ctx, 34, y, W - 68, 86, 20);
        ctx.strokeStyle = C.orange;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      text(ctx, `0${i + 1}`, 56, y + 40, 20, 800, C.orange);
      wrap(ctx, q, 104, y + 36, W - 160, 19, 26, 700, C.ink, 2);
    });
  },

  waveform(ctx) {
    chrome(ctx, "Audio & webcam check");
    fillRR(ctx, 34, 96, W - 68, 146, 24, C.card);
    ctx.beginPath();
    ctx.arc(108, 169, 44, 0, Math.PI * 2);
    ctx.fillStyle = C.orange;
    ctx.fill();
    fillRR(ctx, 98, 142, 20, 40, 10, C.ink);
    text(ctx, "Webcam and microphone ready", 174, 158, 24, 800);
    text(ctx, "Clear audio detected · Single browser session", 174, 190, 16, 500, C.body);
    waveform(ctx, 34, 286, W - 68, 154, C.orange, 3, 56);
  },

  assessment(ctx) {
    chrome(ctx, "SQL & Business Analysis check");
    const opts = [
      "Check for missing or delayed order records",
      "Segment revenue change by region & channel",
      "Compare year-on-year seasonal order trend",
    ];
    opts.forEach((o, i) => {
      const y = 104 + i * 76;
      const sel = i === 0;
      fillRR(ctx, 34, y, W - 68, 58, 20, sel ? "#FFF4E3" : C.card);
      text(ctx, sel ? "●" : "○", 56, y + 36, 20, 800, sel ? C.orange : C.muted);
      text(ctx, o, 90, y + 36, 18, 600, C.ink);
    });
    text(ctx, "QUESTION PROGRESS · 1 OF 3", 34, 380, 13, 700, C.muted);
    bar(ctx, 34, 398, W - 68, 0.38, C.navy, 14);
  },

  transcript(ctx, id, redraw) {
    const p = findPerson(id);
    chrome(ctx, `Synced transcript · ${p.name}`);
    photoAvatar(ctx, p.avatarSrc, 70, 114, 26, C.orange, redraw);
    text(ctx, p.name, 110, 112, 22, 800);
    text(ctx, `“${demoInterview.question}”`, 110, 138, 16, 500, C.body);

    let y = 186;
    demoInterview.transcript.forEach((line, i) => {
      if (i < 2) fillRR(ctx, 30, y - 26, W - 60, 68, 14, i === 0 ? "#FFF4E3" : C.card);
      text(ctx, demoInterview.timestamps[i] ?? "0:12", 46, y + 4, 15, 700, C.orange);
      const n = wrap(ctx, line, 114, y + 4, W - 166, 19, 25, 600, C.ink, 2);
      y += Math.max(2, n) * 28 + 26;
    });

    text(ctx, demoInterview.monitoringNote, 34, H - 30, 14, 500, C.muted);
  },

  evaluation(ctx, id, redraw) {
    const c = findCand(id);
    const p = findPerson(id);
    chrome(ctx, `Evidence summary · ${p.name}`);
    photoAvatar(ctx, p.avatarSrc, 74, 118, 30, C.orange, redraw);
    text(ctx, p.name, 120, 114, 24, 800);
    text(ctx, `${demoRole.title} · ${c.experience}`, 120, 140, 16, 500, C.body);

    fillRR(ctx, 34, 174, W - 68, 92, 20, "#FFF4E3");
    text(ctx, "OBSERVED FROM TRANSCRIPT", 54, 204, 13, 800, C.orange);
    wrap(ctx, `“${demoEvaluation.observation}”`, 54, 232, W - 108, 18, 25, 600, C.ink, 2);

    demoEvaluation.observations.forEach((obs, i) => {
      const y = 286 + i * 74;
      fillRR(ctx, 34, y, W - 68, 60, 16, C.card);
      text(ctx, obs.label, 54, y + 26, 17, 700, C.navy);
      text(ctx, `Supported by: “${obs.phrase}”`, 54, y + 48, 14, 500, C.body);
    });

    fillRR(ctx, 34, H - 62, W - 68, 42, 21, C.ink);
    text(ctx, `Follow-up: “${demoEvaluation.followUp}”`, 54, H - 36, 15, 600, C.paper);
  },

  comparison(ctx, _id, redraw) {
    chrome(ctx, `Side-by-side comparison · ${demoRole.title}`);
    const pair = [demoCandidates[0], demoCandidates[1]];
    pair.forEach((c, idx) => {
      const x = 34 + idx * 358;
      fillRR(ctx, x, 92, 342, 386, 24, C.card);
      ctx.save();
      rr(ctx, x + 16, 108, 310, 168, 18);
      ctx.clip();
      const img = getImage(c.avatarSrc, redraw);
      if (img) drawCoverImage(ctx, img, x + 16, 108, 310, 168, 0.22);
      ctx.restore();
      text(ctx, c.name, x + 22, 308, 22, 800, C.ink);
      text(ctx, idx === 0 ? "Prioritises data quality & segment slice" : "Compares year-on-year order baseline", x + 22, 334, 14, 700, C.orange);
      wrap(ctx, `“${c.sampleAnswer}”`, x + 22, 366, 298, 16, 22, 500, C.body, 4);
    });
  },

  dashboard(ctx, _id, redraw) {
    chrome(ctx, `Recruiter workspace · ${demoRole.title}`);
    demoCandidates.forEach((c, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 34 + col * 358;
      const y = 96 + row * 190;
      fillRR(ctx, x, y, 342, 168, 22, C.card);
      photoAvatar(ctx, c.avatarSrc, x + 52, y + 60, 30, c.colour, redraw);
      text(ctx, c.name, x + 96, y + 54, 21, 800, C.ink);
      text(ctx, c.experience, x + 96, y + 80, 15, 500, C.body);
      pill(ctx, c.status, x + 24, y + 112, i === 0 ? "#FFF4E3" : "#FFFFFF", C.navy, 14);
    });
  },

  shortlist(ctx, id, redraw) {
    const c = findCand(id);
    chrome(ctx, `Shortlist decision · ${demoRole.title}`);
    photoAvatar(ctx, c.avatarSrc, 94, 156, 50, C.orange, redraw);
    text(ctx, c.name, 166, 146, 32, 800);
    text(ctx, `${demoRole.title} · ${c.experience} · ${c.location}`, 166, 178, 18, 500, C.body);
    fillRR(ctx, 34, 232, W - 68, 110, 24, "#FFF4E3");
    text(ctx, "SAME PROMPT COMPARISON COMPLETE", 58, 266, 14, 800, C.orange);
    wrap(ctx, `“${c.sampleAnswer}”`, 58, 298, W - 116, 19, 26, 600, C.ink, 2);
    fillRR(ctx, 34, 372, 260, 56, 28, C.orange);
    text(ctx, "Shortlist Ananya", 164, 407, 19, 800, C.ink, "center");
    text(ctx, "Final decision chosen by recruiter", 322, 407, 16, 600, C.muted);
  },

  analytics(ctx, _id, redraw) {
    chrome(ctx, `${demoRole.title} · invited pipeline`);
    const stats = [
      ["4", "Links sent"],
      ["3", "Recorded answers"],
      ["1", "Sample open"],
    ];
    stats.forEach(([v, l], i) => {
      const x = 34 + i * 240;
      fillRR(ctx, x, 96, 220, 110, 22, C.card);
      text(ctx, v, x + 24, 150, 42, 800, C.orange);
      text(ctx, l.toUpperCase(), x + 24, 184, 13, 700, C.muted);
    });
    demoCandidates.forEach((c, i) => {
      const x = 34 + i * 180;
      fillRR(ctx, x, 242, 164, 224, 22, C.card);
      photoAvatar(ctx, c.avatarSrc, x + 82, 314, 40, c.colour, redraw);
      text(ctx, c.name.split(" ")[0], x + 82, 386, 19, 800, C.ink, "center");
      text(ctx, c.status, x + 82, 414, 13, 600, C.body, "center");
    });
  },

  invite(ctx, id, redraw) {
    const c = findCand(id);
    chrome(ctx, "Candidate invitation link");
    photoAvatar(ctx, c.avatarSrc, 84, 134, 34, C.orange, redraw);
    text(ctx, `Hi ${c.name.split(" ")[0]},`, 136, 128, 28, 800);
    text(ctx, `Role: ${demoRole.title} · 3 questions`, 136, 158, 17, 600, C.body);
    wrap(
      ctx,
      "Record your answers in any modern browser within your invitation window.",
      34,
      206,
      W - 68,
      20,
      28,
      500,
      C.body,
      2,
    );
    fillRR(ctx, 34, 284, W - 68, 56, 28, C.card);
    text(ctx, "Unique personal interview link · ready", 60, 319, 18, 700, C.navy);
    fillRR(ctx, 34, 366, 244, 58, 29, C.orange);
    text(ctx, "Open interview", 156, 402, 20, 800, C.ink, "center");
  },
};

export function getPanelTexture(key: string): THREE.CanvasTexture {
  const existing = cache.get(key);
  if (existing) return existing;

  const [rawKind, id = "ananya"] = key.split(":");
  const kind = (rawKind in drawers ? rawKind : "profile") as PanelKind;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const render = () => {
    ctx.clearRect(0, 0, W, H);
    drawers[kind](ctx, id, () => {
      render();
      tex.needsUpdate = true;
    });
    tex.needsUpdate = true;
  };

  render();
  cache.set(key, tex);
  return tex;
}

export interface HeroTextureState {
  chapter: number; // 0..5
  wipeProgress: number; // 0..1 for Chapter 06 narrow vertical wipe
  speakPhase: number; // 0..1 mouth blend for Ananya speaking
  blinkAmount: number; // 0..1 subtle natural blink
  breatheOffset: number; // -1..1 gentle chest/head breath
  showQuestionModal: boolean; // Chapter 02 sample question preview
  invitesSent: boolean; // Chapter 03 invitation simulation
  ananyaOpened: boolean; // Chapter 03 Ananya opened her link
  activeObsId: string | null; // Chapter 05 observation highlight
  shortlisted: boolean; // Chapter 06 manual shortlist
  isPlaying: boolean; // Chapter 04 transcript/speech playback
  activeTranscriptIdx: number; // 0..2
}

/**
 * Dedicated live CanvasTexture for the Hero / Foreground Focus Panel across Chapters 01–06.
 * Renders warm cinematic interview video frames with live facial motion, Chapter 02 role builder,
 * Chapter 03 invitation branches, Chapter 05 evidence underlines/highlights, and Chapter 06
 * reference-style narrow vertical wipe revealing side-by-side response comparison.
 */
export function createHeroFocusTexture() {
  const FW = 960;
  const FH = 620;
  const canvas = document.createElement("canvas");
  canvas.width = FW;
  canvas.height = FH;
  const ctx = canvas.getContext("2d")!;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  // Offscreen buffers for smooth Ch 06 vertical wipe comparison
  const compCanvasA = document.createElement("canvas");
  compCanvasA.width = FW;
  compCanvasA.height = FH;
  const ctxA = compCanvasA.getContext("2d")!;

  const compCanvasB = document.createElement("canvas");
  compCanvasB.width = FW;
  compCanvasB.height = FH;
  const ctxB = compCanvasB.getContext("2d")!;

  const drawPortraitFrame = (
    targetCtx: CanvasRenderingContext2D,
    w: number,
    h: number,
    state: HeroTextureState,
    subtitleText?: string,
    badgeLabel?: string,
  ) => {
    fillRR(targetCtx, 0, 0, w, h, 26, "#16181C");
    const idleImg = getImage("/people/ananya-interview.jpg");
    const speakImg = getImage("/people/ananya-speaking.jpg");

    targetCtx.save();
    rr(targetCtx, 12, 12, w - 24, h - 24, 20);
    targetCtx.clip();

    const breathScale = 1 + state.breatheOffset * 0.008;
    const dw = (w - 24) * breathScale;
    const dh = (h - 24) * breathScale;
    const dx = 12 - (dw - (w - 24)) * 0.5;
    const dy = 12 - (dh - (h - 24)) * 0.5 + state.breatheOffset * 1.4;

    if (idleImg) {
      drawCoverImage(targetCtx, idleImg, dx, dy, dw, dh, 0.22);
    }
    if (speakImg && state.speakPhase > 0.02) {
      targetCtx.save();
      targetCtx.globalAlpha = Math.min(1, state.speakPhase);
      drawCoverImage(targetCtx, speakImg, dx, dy, dw, dh, 0.22);
      targetCtx.restore();
    }

    // Subtle natural blink darkening near eye band (non-intrusive micro-blink)
    if (state.blinkAmount > 0.05) {
      targetCtx.save();
      targetCtx.globalAlpha = state.blinkAmount * 0.14;
      targetCtx.fillStyle = "#1E1612";
      targetCtx.fillRect(w * 0.4, h * 0.27, w * 0.2, h * 0.06);
      targetCtx.restore();
    }

    // Warm editorial gradient at bottom so text is always crisp
    const grad = targetCtx.createLinearGradient(0, h * 0.48, 0, h - 12);
    grad.addColorStop(0, "rgba(18, 20, 24, 0)");
    grad.addColorStop(0.55, "rgba(18, 20, 24, 0.72)");
    grad.addColorStop(1, "rgba(16, 18, 22, 0.94)");
    targetCtx.fillStyle = grad;
    targetCtx.fillRect(12, h * 0.48, w - 24, h * 0.52);

    // Warm amber studio rim glow left edge (matches 01.jpg light direction)
    const rim = targetCtx.createLinearGradient(12, 0, 140, 0);
    rim.addColorStop(0, "rgba(244, 148, 38, 0.16)");
    rim.addColorStop(1, "rgba(244, 148, 38, 0)");
    targetCtx.fillStyle = rim;
    targetCtx.fillRect(12, 12, 128, h - 24);
    targetCtx.restore();

    // Minimal clean metadata header
    fillRR(targetCtx, 30, 30, 210, 34, 17, "rgba(22, 24, 28, 0.74)");
    text(targetCtx, badgeLabel ?? `${DEMO_LABEL} · ${demoRole.title}`, 48, 52, 13, 700, C.orange);

    if (state.chapter === 3 && state.isPlaying) {
      fillRR(targetCtx, w - 168, 30, 138, 34, 17, "rgba(22, 24, 28, 0.78)");
      targetCtx.beginPath();
      targetCtx.arc(w - 146, 47, 5, 0, Math.PI * 2);
      targetCtx.fillStyle = C.red;
      targetCtx.fill();
      text(targetCtx, "Speaking", w - 130, 52, 13, 700, C.paper);
    }

    text(targetCtx, "Ananya Rao", 36, h - 102, 28, 800, C.paper);
    wrap(
      targetCtx,
      subtitleText ?? `“${demoInterview.question}”`,
      36,
      h - 68,
      w - 72,
      19,
      26,
      600,
      "#F3EDE0",
      2,
    );
  };

  const drawSideBySide = (targetCtx: CanvasRenderingContext2D, state: HeroTextureState) => {
    fillRR(targetCtx, 0, 0, FW, FH, 26, C.paper);
    text(targetCtx, `COMPARE CANDIDATES · ${demoRole.title.toUpperCase()}`, 34, 44, 14, 800, C.orange);
    text(targetCtx, `Question: “${demoInterview.question}”`, 34, 72, 18, 700, C.ink);

    const ananya = demoCandidates[0];
    const karthik = demoCandidates[1];
    const cards = [
      {
        cand: ananya,
        cue: "Prioritises missing orders, then region & channel slice",
        shortlisted: state.shortlisted,
      },
      {
        cand: karthik,
        cue: "Compares order volume & average value year-on-year",
        shortlisted: false,
      },
    ];

    cards.forEach((item, idx) => {
      const cx = 30 + idx * 458;
      const cy = 96;
      const cw = 440;
      const ch = 492;
      fillRR(targetCtx, cx, cy, cw, ch, 22, C.card);
      if (item.shortlisted) {
        rr(targetCtx, cx, cy, cw, ch, 22);
        targetCtx.strokeStyle = C.orange;
        targetCtx.lineWidth = 3;
        targetCtx.stroke();
      }

      targetCtx.save();
      rr(targetCtx, cx + 16, cy + 16, cw - 32, 230, 16);
      targetCtx.clip();
      const img = getImage(item.cand.avatarSrc);
      if (img) drawCoverImage(targetCtx, img, cx + 16, cy + 16, cw - 32, 230, 0.22);
      else {
        targetCtx.fillStyle = "#2A2D33";
        targetCtx.fillRect(cx + 16, cy + 16, cw - 32, 230);
      }
      targetCtx.restore();

      text(targetCtx, item.cand.name, cx + 22, cy + 282, 24, 800, C.ink);
      text(targetCtx, item.cand.experience, cx + 22, cy + 308, 14, 600, C.muted);
      if (item.shortlisted) {
        pill(targetCtx, "Shortlisted", cx + cw - 134, cy + 260, C.green, C.ink, 14);
      }

      fillRR(targetCtx, cx + 18, cy + 324, cw - 36, 108, 16, "#FFFFFF");
      wrap(targetCtx, `“${item.cand.sampleAnswer}”`, cx + 32, cy + 354, cw - 64, 16, 22, 600, C.ink, 4);
      text(targetCtx, item.cue, cx + 22, cy + 462, 13, 700, C.navy);
    });
  };

  let lastSignature = "";

  const draw = (state: HeroTextureState) => {
    const sig = JSON.stringify(state);
    if (sig === lastSignature) return;
    lastSignature = sig;

    ctx.clearRect(0, 0, FW, FH);

    if (state.chapter === 0) {
      drawPortraitFrame(ctx, FW, FH, state, `“${demoInterview.question}”`);
    } else if (state.chapter === 1) {
      // Chapter 02: Data Analyst job brief -> Skills -> 3 questions
      fillRR(ctx, 0, 0, FW, FH, 26, C.paper);
      fillRR(ctx, 0, 0, FW, 70, 0, "#F3EFE0");
      text(ctx, "02 · CREATE THE ROLE", 34, 42, 14, 800, C.orange);
      text(ctx, `${demoRole.title} · ${demoRole.location}`, FW - 34, 42, 15, 700, C.navy, "right");

      text(ctx, "ASSESSED SKILLS", 34, 110, 13, 700, C.muted);
      let px = 34;
      for (const s of demoRole.skills) {
        px += pill(ctx, s, px, 124, "#FFF4E3", C.navy, 16) + 12;
      }

      text(ctx, "GENERATED INTERVIEW QUESTIONS", 34, 200, 13, 700, C.muted);
      demoRole.questions.forEach((q, i) => {
        const y = 218 + i * 116;
        const active = i === 0;
        fillRR(ctx, 34, y, FW - 68, 98, 20, active ? "#FFF4E3" : C.card);
        if (active) {
          rr(ctx, 34, y, FW - 68, 98, 20);
          ctx.strokeStyle = C.orange;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        text(ctx, `Q0${i + 1}`, 58, y + 42, 18, 800, C.orange);
        wrap(ctx, q, 116, y + 40, FW - 180, 21, 28, 700, C.ink, 2);
        if (active) {
          text(ctx, "Selected for Ananya’s sample interview", 116, y + 80, 14, 600, C.navy);
        }
      });
    } else if (state.chapter === 2) {
      // Chapter 03: Invitations branching into 4 candidates
      fillRR(ctx, 0, 0, FW, FH, 26, C.paper);
      fillRR(ctx, 0, 0, FW, 70, 0, "#F3EFE0");
      text(ctx, "03 · INVITE CANDIDATES", 34, 42, 14, 800, C.orange);
      const statusLabel = state.ananyaOpened
        ? "Ananya opened her link"
        : state.invitesSent
          ? "4 invitations sent"
          : "4 unique links queued";
      text(ctx, statusLabel, FW - 34, 42, 16, 800, C.navy, "right");

      text(ctx, `Question set: ${demoRole.title} (3 questions)`, 34, 112, 20, 700, C.ink);

      demoCandidates.forEach((cand, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const cx = 34 + col * 452;
        const cy = 148 + row * 214;
        const cw = 436;
        const ch = 192;
        const isAnanya = cand.id === "ananya";
        fillRR(ctx, cx, cy, cw, ch, 22, isAnanya && state.ananyaOpened ? "#FFF4E3" : C.card);
        if (isAnanya && state.ananyaOpened) {
          rr(ctx, cx, cy, cw, ch, 22);
          ctx.strokeStyle = C.orange;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        photoAvatar(ctx, cand.avatarSrc, cx + 56, cy + 72, 34, cand.colour, () => {
          lastSignature = "";
        });
        text(ctx, cand.name, cx + 106, cy + 68, 22, 800, C.ink);
        text(ctx, `${cand.location} · ${cand.experience}`, cx + 106, cy + 94, 15, 500, C.body);

        const candState = !state.invitesSent
          ? "Ready to send"
          : isAnanya && state.ananyaOpened
            ? "Opened link · Recording ready"
            : "Invitation link sent";
        pill(
          ctx,
          candState,
          cx + 22,
          cy + 132,
          isAnanya && state.ananyaOpened ? C.green : "#FFFFFF",
          C.ink,
          14,
        );
      });
    } else if (state.chapter === 3) {
      // Chapter 04: Eye-level interview + answer transcript + monitoring note
      drawPortraitFrame(ctx, FW, 376, state, undefined, `04 · HEAR THE ANSWER · ${demoRole.title}`);
      fillRR(ctx, 0, 388, FW, FH - 388, 24, C.paper);
      text(ctx, `“${demoInterview.question}”`, 34, 424, 18, 700, C.orange);
      wrap(
        ctx,
        `Ananya: “${demoInterview.answerFull}”`,
        34,
        462,
        FW - 68,
        22,
        30,
        700,
        C.ink,
        2,
      );
      fillRR(ctx, 34, 540, FW - 68, 48, 14, C.card);
      text(ctx, demoInterview.monitoringNote, 52, 570, 14, 600, C.navy);
    } else if (state.chapter === 4) {
      // Chapter 05: Review the evidence (underlines & highlights beside portrait)
      fillRR(ctx, 0, 0, FW, FH, 26, C.paper);
      ctx.save();
      rr(ctx, 24, 24, 340, 290, 20);
      ctx.clip();
      const img = getImage("/people/ananya-interview.jpg");
      if (img) drawCoverImage(ctx, img, 24, 24, 340, 290, 0.22);
      ctx.restore();

      text(ctx, "05 · EVIDENCE REVIEW", 390, 52, 14, 800, C.orange);
      text(ctx, "Ananya Rao · Sample interview", 390, 84, 26, 800, C.ink);
      text(ctx, `Prompt: “${demoInterview.question}”`, 390, 114, 16, 600, C.body);

      // Transcript box with explicit underline on "missing orders" & highlight on "region and channel"
      fillRR(ctx, 390, 136, FW - 418, 178, 20, "#FFFDF7");
      ctx.font = `600 18px ${FONT}`;
      ctx.fillStyle = C.ink;
      ctx.fillText("“I’d check for ", 412, 174);
      const xMissing = 412 + ctx.measureText("“I’d check for ").width;
      ctx.fillStyle = C.navy;
      ctx.fillText("missing orders", xMissing, 174);
      const wMissing = ctx.measureText("missing orders").width;
      ctx.fillStyle = C.orange;
      ctx.fillRect(xMissing, 180, wMissing, 3.5);
      ctx.fillStyle = C.ink;
      ctx.fillText(" first.", xMissing + wMissing, 174);

      ctx.fillText("Then I’d compare sales by ", 412, 224);
      const xReg = 412;
      const wReg = ctx.measureText("region and channel").width;
      fillRR(ctx, xReg - 4, 236, wReg + 8, 28, 6, "#FFE3BF");
      ctx.fillStyle = C.ink;
      ctx.fillText("region and channel", xReg, 256);
      ctx.fillText(" against last month.”", xReg + wReg + 6, 256);

      // Observations cards
      demoEvaluation.observations.forEach((obs, i) => {
        const ox = 24 + i * 462;
        const active = state.activeObsId === obs.id;
        fillRR(ctx, ox, 336, 444, 164, 20, active ? "#FFF4E3" : C.card);
        if (active) {
          rr(ctx, ox, 336, 444, 164, 20);
          ctx.strokeStyle = C.orange;
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        pill(
          ctx,
          obs.kind === "underline" ? `Underline: “${obs.phrase}”` : `Highlight: “${obs.phrase}”`,
          ox + 20,
          354,
          "#FFFFFF",
          C.orange,
          13,
        );
        text(ctx, obs.label, ox + 20, 418, 22, 800, C.ink);
        wrap(ctx, obs.detail, ox + 20, 448, 404, 15, 21, 500, C.body, 2);
      });

      // Single suggested follow-up
      fillRR(ctx, 24, 520, FW - 48, 74, 18, C.dark);
      text(ctx, "SUGGESTED FOLLOW-UP", 46, 550, 12, 800, C.orange);
      text(ctx, `“${demoEvaluation.followUp}”`, 46, 578, 19, 700, C.paper);
    } else {
      // Chapter 06: Reference-style narrow vertical wipe revealing side-by-side comparison
      drawPortraitFrame(ctxA, FW, FH, state, `“${demoInterview.answerFull}”`, "Ananya Rao · Candidate 1");
      drawSideBySide(ctxB, state);

      const p = THREE.MathUtils.clamp(state.wipeProgress, 0, 1);
      if (p <= 0.01) {
        ctx.drawImage(compCanvasA, 0, 0);
      } else if (p >= 0.99) {
        ctx.drawImage(compCanvasB, 0, 0);
      } else {
        // Draw base A, then reveal B through 16 narrow vertical louver bars (matches frames/06.jpg!)
        ctx.drawImage(compCanvasA, 0, 0);
        const bars = 16;
        const barW = FW / bars;
        for (let i = 0; i < bars; i++) {
          const stagger = (i / bars) * 0.45;
          const local = THREE.MathUtils.clamp((p - stagger) / 0.55, 0, 1);
          if (local > 0) {
            const wReveal = barW * local;
            const bx = i * barW;
            ctx.drawImage(compCanvasB, bx, 0, wReveal, FH, bx, 0, wReveal, FH);
            // Crisp vertical highlight line along louver edge
            ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
            ctx.fillRect(bx + wReveal - 1.5, 0, 1.5, FH);
          }
        }
      }
    }

    tex.needsUpdate = true;
  };

  // Preload critical images so canvas updates automatically as soon as decoded
  const triggerRedraw = () => {
    lastSignature = "";
  };
  getImage("/people/ananya-interview.jpg", triggerRedraw);
  getImage("/people/ananya-speaking.jpg", triggerRedraw);
  getImage("/people/karthik-interview.jpg", triggerRedraw);
  getImage("/people/meera.jpg", triggerRedraw);
  getImage("/people/rahul.jpg", triggerRedraw);

  return { texture: tex, draw };
}
