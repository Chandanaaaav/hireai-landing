/**
 * 2D-canvas painters for the 3D lanyard badge (Badge3D.tsx).
 * Everything is drawn locally — no network beyond same-origin /public assets.
 */

export const NAVY = "#272B69";
export const NAVY_DEEP = "#1B1E4D";
export const ORANGE = "#F49426";
export const GREEN = "#7DCA86";
export const CREAM = "#FBF8E9";
export const INK = "#1A1C1E";
export const MUTED = "#6B6E75";

const FONT = '"Mona Sans", system-ui, -apple-system, "Segoe UI", sans-serif';

/** Card texture size — 0.63 : 1 like a real CR80 card. */
export const FRONT_W = 1024;
export const FRONT_H = 1625;

/** Slot punch, in texture pixels (kept in sync with the 3D hole in Badge3D). */
export const SLOT = { cx: FRONT_W / 2, cy: 84, w: 236, h: 46 };

export interface CardFrontData {
  name: string;
  role: string;
  location: string;
  skills: string;
  shortlisted: boolean;
  idNumber: string;
  portrait: HTMLImageElement | null;
  shield: HTMLImageElement | null;
}

export function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function waitForFonts() {
  if (typeof document === "undefined" || !document.fonts) return;
  try {
    await Promise.all([
      document.fonts.load(`900 80px ${FONT}`),
      document.fonts.load(`700 40px ${FONT}`),
      document.fonts.load(`500 40px ${FONT}`),
    ]);
    await document.fonts.ready;
  } catch {
    /* fall back to system font */
  }
}

function setFont(ctx: CanvasRenderingContext2D, weight: number, size: number, spacing = 0) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.letterSpacing = `${spacing}px`;
}

function pill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
}

/** Deterministic pseudo random for barcode / pattern. */
function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const ir = img.naturalWidth / img.naturalHeight;
  const r = w / h;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  let sx = 0;
  let sy = 0;
  if (ir > r) {
    sw = sh * r;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = sw / r;
    sy = 0; // object-top
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawSlot(ctx: CanvasRenderingContext2D, dark: boolean) {
  const { cx, cy, w, h } = SLOT;
  ctx.save();
  // embossed ring around the punched slot
  ctx.beginPath();
  ctx.roundRect(cx - w / 2 - 10, cy - h / 2 - 10, w + 20, h + 20, (h + 20) / 2);
  ctx.fillStyle = dark ? "rgba(255,255,255,0.06)" : "rgba(39,43,105,0.07)";
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = dark ? "#0E1030" : "#C9CEDA";
  ctx.fill();
  ctx.restore();
}

export function drawCardFront(ctx: CanvasRenderingContext2D, d: CardFrontData) {
  const W = FRONT_W;
  const H = FRONT_H;
  ctx.clearRect(0, 0, W, H);

  // Base: pearly white PVC
  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, "#FFFFFF");
  base.addColorStop(0.55, "#F7F8FB");
  base.addColorStop(1, "#ECEFF5");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  // Faint guilloche security print
  ctx.save();
  ctx.strokeStyle = "rgba(39,43,105,0.045)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const y = 380 + i * 46 + Math.sin(x / 70 + i * 0.6) * 22 + Math.sin(x / 23 + i) * 4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Header band
  const head = ctx.createLinearGradient(0, 0, 0, 360);
  head.addColorStop(0, "#EEF0F9");
  head.addColorStop(1, "#E3E6F3");
  ctx.fillStyle = head;
  ctx.fillRect(0, 0, W, 350);
  ctx.fillStyle = ORANGE;
  ctx.fillRect(0, 350, W, 8);
  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 358, W, 3);

  drawSlot(ctx, false);

  // Shield logo — small, top-left corner
  if (d.shield) ctx.drawImage(d.shield, 64, 46, 76, 76);

  // Wordmark
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.fillStyle = NAVY;
  setFont(ctx, 900, 104, 2);
  ctx.fillText("HIREAI", 64, 250);
  setFont(ctx, 700, 30, 7);
  ctx.fillStyle = "#444748";
  ctx.fillText("CANDIDATE PROFILE", 68, 302);

  // SAMPLE PROFILE pill
  setFont(ctx, 800, 26, 3);
  const sp = "SAMPLE PROFILE";
  const spw = ctx.measureText(sp).width + 52;
  pill(ctx, W - 64 - spw, 196, spw, 58);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "rgba(39,43,105,0.25)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = NAVY;
  ctx.textAlign = "center";
  ctx.fillText(sp, W - 64 - spw / 2 + 1.5, 235);

  // Photo
  const pw = 420;
  const ph = 470;
  const px = (W - pw) / 2;
  const py = 420;
  ctx.save();
  ctx.shadowColor = "rgba(20,22,60,0.25)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 44);
  ctx.fillStyle = "#232527";
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 44);
  ctx.clip();
  if (d.portrait) drawCover(ctx, d.portrait, px, py, pw, ph);
  ctx.restore();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 44);
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 6;
  ctx.stroke();

  // Name block
  ctx.textAlign = "center";
  ctx.fillStyle = INK;
  setFont(ctx, 800, 86, -1);
  ctx.fillText(d.name, W / 2, 1000);
  ctx.fillStyle = NAVY;
  setFont(ctx, 700, 50, 0.5);
  ctx.fillText(d.role, W / 2, 1068);
  ctx.fillStyle = "#55585F";
  setFont(ctx, 600, 40, 0.5);
  const loc = d.location;
  const lw = ctx.measureText(loc).width;
  ctx.fillText(loc, W / 2 + 16, 1124);
  // map pin
  const pinX = W / 2 - lw / 2 - 14;
  ctx.beginPath();
  ctx.arc(pinX, 1100, 12, Math.PI, 0);
  ctx.lineTo(pinX, 1128);
  ctx.closePath();
  ctx.fillStyle = ORANGE;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(pinX, 1100, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  // Rows
  ctx.fillStyle = "#DCE0E8";
  ctx.fillRect(64, 1168, W - 128, 3);

  ctx.textAlign = "left";
  ctx.fillStyle = "#767982";
  setFont(ctx, 800, 30, 5);
  ctx.fillText("SKILLS", 64, 1236);
  ctx.fillText("STATUS", 64, 1326);

  ctx.textAlign = "right";
  ctx.fillStyle = INK;
  setFont(ctx, 650, 40, 0);
  ctx.fillText(d.skills, W - 64, 1238);

  // Status pill
  if (d.shortlisted) {
    setFont(ctx, 850, 30, 3);
    const t = "SHORTLISTED";
    const tw = ctx.measureText(t).width;
    const w = tw + 112;
    const x = W - 64 - w;
    pill(ctx, x, 1282, w, 64);
    ctx.fillStyle = GREEN;
    ctx.fill();
    // check badge
    ctx.beginPath();
    ctx.arc(x + 40, 1314, 17, 0, Math.PI * 2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 32, 1315);
    ctx.lineTo(x + 38.5, 1321.5);
    ctx.lineTo(x + 49, 1307);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.fillText(t, x + 72, 1325);
  } else {
    setFont(ctx, 700, 32, 0);
    const t = "Interview Scheduled";
    const tw = ctx.measureText(t).width;
    const w = tw + 92;
    const x = W - 64 - w;
    pill(ctx, x, 1282, w, 64);
    ctx.fillStyle = CREAM;
    ctx.fill();
    ctx.strokeStyle = "rgba(244,148,38,0.6)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 36, 1314, 9, 0, Math.PI * 2);
    ctx.fillStyle = ORANGE;
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.fillText(t, x + 60, 1325);
  }

  // (holographic foil strip sits on top of y≈1378–1414 as a separate 3D mesh)

  // Barcode + ID
  const rnd = mulberry(142);
  let bx = 64;
  const by = 1450;
  ctx.fillStyle = INK;
  while (bx < 600) {
    const bw = 2 + Math.floor(rnd() * 4) * 2;
    ctx.fillRect(bx, by, bw, 84);
    bx += bw + 3 + Math.floor(rnd() * 3) * 3;
  }
  ctx.textAlign = "left";
  setFont(ctx, 700, 30, 6);
  ctx.fillStyle = "#444748";
  ctx.fillText(d.idNumber, 64, 1574);

  ctx.textAlign = "right";
  setFont(ctx, 800, 24, 4);
  ctx.fillStyle = NAVY;
  ctx.fillText("ROOMAN", W - 64, 1486);
  setFont(ctx, 500, 24, 1);
  ctx.fillStyle = MUTED;
  ctx.fillText("hiresolution.ai", W - 64, 1522);
  ctx.fillText("Valid · 2026–27", W - 64, 1556);

  // Bottom edge band
  ctx.fillStyle = NAVY;
  ctx.fillRect(0, H - 22, W, 22);
  ctx.fillStyle = ORANGE;
  ctx.fillRect(0, H - 28, W, 6);
}

export function drawCardBack(ctx: CanvasRenderingContext2D, logo: HTMLImageElement | null) {
  const W = FRONT_W;
  const H = FRONT_H;
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#2D3278");
  g.addColorStop(0.6, NAVY);
  g.addColorStop(1, NAVY_DEEP);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Fine diagonal weave
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.035)";
  ctx.lineWidth = 2;
  for (let i = -H; i < W; i += 18) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + H, H);
    ctx.stroke();
  }
  ctx.restore();

  drawSlot(ctx, true);

  if (logo) {
    const lw = 620;
    const lh = (lw * logo.naturalHeight) / Math.max(1, logo.naturalWidth) || lw * 0.27;
    ctx.drawImage(logo, (W - lw) / 2, 640 - lh / 2, lw, lh);
  } else {
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    setFont(ctx, 900, 120, 6);
    ctx.fillText("ROOMAN", W / 2, 680);
  }

  ctx.fillStyle = ORANGE;
  ctx.fillRect(W / 2 - 60, 800, 120, 6);

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(251,248,233,0.92)";
  setFont(ctx, 700, 34, 6);
  ctx.fillText("HIREAI · CANDIDATE PASS", W / 2, 900);

  ctx.fillStyle = "rgba(251,248,233,0.6)";
  setFont(ctx, 500, 30, 1);
  ctx.fillText("Property of Rooman Technologies · hiresolution.ai", W / 2, 1460);
  ctx.fillText("If found, please return to any Rooman centre.", W / 2, 1506);

  // Magnetic-style stripe
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillRect(0, 1080, W, 150);
}

/** Repeating lanyard strap tile: navy weave with orange edge stripes (no printed text). */
export function drawStrap(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, w, h);
  // woven texture
  ctx.fillStyle = "rgba(255,255,255,0.035)";
  for (let x = 0; x < w; x += 6) ctx.fillRect(x, 0, 2, h);
  ctx.fillStyle = "rgba(0,0,0,0.12)";
  for (let y = 0; y < h; y += 5) ctx.fillRect(0, y, w, 1.5);
  // edge shading + stripes
  const eh = Math.round(h * 0.07);
  ctx.fillStyle = NAVY_DEEP;
  ctx.fillRect(0, 0, w, eh);
  ctx.fillRect(0, h - eh, w, eh);
  ctx.fillStyle = ORANGE;
  ctx.fillRect(0, eh, w, Math.max(3, h * 0.05));
  ctx.fillRect(0, h - eh - Math.max(3, h * 0.05), w, Math.max(3, h * 0.05));
  // plain strap: no printed name
}

/** Rainbow holo foil map — the iridescent material adds the angle-dependent shift. */
export function drawFoil(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  const stops = ["#ffd6f5", "#c9f1ff", "#d8ffd9", "#fff6c4", "#ffd0d6", "#d9d2ff", "#c9f1ff"];
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 2;
  for (let x = -h; x < w; x += 9) {
    ctx.beginPath();
    ctx.moveTo(x, h);
    ctx.lineTo(x + h, 0);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(39,43,105,0.28)";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  setFont(ctx, 800, Math.round(h * 0.5), Math.round(h * 0.2));
  for (let x = 10; x < w; x += h * 5.2) ctx.fillText("HIREAI ✦", x, h / 2 + 1);
}
