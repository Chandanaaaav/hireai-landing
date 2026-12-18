/**
 * Quad helpers for drawing flat HTML onto perspective quads (e.g. the laptop lid in the hero photo).
 * Quads are 8 numbers: TL, TR, BR, BL as x,y pairs.
 */

/** Square→quad projective map (Heckbert). Returns coefficients for (u,v) in the unit square. */
function unitToQuad(q: number[]) {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1 || 1e-9;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const k = (dx1 * dy3 - dx3 * dy1) / den;
  return {
    a: x1 - x0 + g * x1,
    b: x3 - x0 + k * x3,
    c: x0,
    d: y1 - y0 + g * y1,
    e: y3 - y0 + k * y3,
    f: y0,
    g,
    k,
  };
}

/** CSS matrix3d that maps a w×h box (transform-origin 0 0) onto the quad */
export function quadCSSMatrix(w: number, h: number, q: number[]) {
  const { a, b, c, d, e, f, g, k } = unitToQuad(q);
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${k / h},0,0,1,0,${c},${f},0,1)`;
}

/** Point at unit coordinates (u,v) inside the quad */
export function quadPoint(q: number[], u: number, v: number): [number, number] {
  const { a, b, c, d, e, f, g, k } = unitToQuad(q);
  const wgt = g * u + k * v + 1;
  return [(a * u + b * v + c) / wgt, (d * u + e * v + f) / wgt];
}

/** Signed area (shoelace); its sign flips when the quad is seen from the other side */
export function quadArea(q: number[]) {
  let s = 0;
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    s += q[2 * i] * q[2 * j + 1] - q[2 * j] * q[2 * i + 1];
  }
  return s / 2;
}
