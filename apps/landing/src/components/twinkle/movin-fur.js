/**
 * movin-fur.js: the Fur characters' runtime from movin.design (https://movin.design/characters/).
 * Fingerprint 7848ffe9. One file, no dependencies, WebGL2.
 *
 * createFur(element, look, options) lays a canvas over the element and runs the character: a coat
 * drawn strand by strand that parts under the pointer, eyes that blink and follow, sixteen moods,
 * a mouth that opens, talks (say, listen) and holds a shape. The element keeps whatever it held
 * (a still picture, say) until the first frame is drawn, and for good where WebGL2 is missing.
 */
// the fur shader (GLSL ES 3.0)
var FUR_SHADER = `#version 300 es
// movin.design fur: a body as a distance field, a coat marched through the shell above it.
precision highp float;
// Whole numbers at full width too: a fragment shader's ints and uints default to mediump, which
// phone GPUs honour (16 bits), and the strand hash below falls apart into smooth swirls there.
precision highp int;
uniform vec2 uRes;
uniform float uTime;
uniform int uShape, uMouth;
uniform vec3 uRoot, uMid, uTip, uFrame;
uniform vec2 uLook, uLag;
uniform float uFast, uHop, uSquash;
uniform vec3 uEye;   // the face: left lid, right lid (0 open, 1 shut), how wide the eyes are held
uniform vec4 uFace;  // the slant of the lids (-1 angry, 1 sad), how far they cut in, the head's roll, the mouth's skew
uniform float uSmile; // 1 a smile, 0 flat, -1 a frown
uniform float uOpen, uO; // the mouth: how far open (a closed smile at 0), and how far rounded into an o
uniform vec4 uTrail[6]; // the pointer's recent path: xy where, zw the stroke it left
uniform vec3 uPoint;    // the pointer now: xy where, z how firmly it presses
out vec4 outColor;

// ---- hashing (written from scratch) ----
uvec3 pcg3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
// cells are shifted positive first: a negative int turned into a uint is not the same on every GPU
vec3 hash3(ivec3 c) { return vec3(pcg3(uvec3(c + 4096))) * (1.0 / 4294967295.0); }

// ---- the body ----
const float FUR = 0.15;        // coat length
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
mat3 gRot;
vec2 gMoff = vec2(0.0); float gMsc = 1.0; // the mouth's place and size on this body
void setPose() {
  mat3 look = rotX(uLook.y * 0.3) * rotY(-uLook.x * 0.42);
  mat3 tilt = uShape == 1 ? rotZ(-0.18) * rotY(0.22) : uShape == 2 ? rotZ(0.12) : uShape == 3 ? rotZ(0.1) * rotY(-0.16) : uShape == 4 ? rotX(0.2) * rotY(-0.24)
    : uShape == 5 ? rotZ(0.1) * rotY(0.18) : uShape == 6 ? rotY(-0.15) : uShape == 7 ? rotY(0.2) * rotX(0.08) : uShape == 8 ? rotZ(-0.14) * rotY(-0.2) : mat3(1.0);
  gRot = tilt * look * rotZ(uFace.z);
  if (uShape == 8) { gMoff = vec2(0.0, 0.25); gMsc = 0.8; }
  else if (uShape == 5) { gMoff = vec2(0.0, 0.015); gMsc = 0.55; }
  else if (uShape == 7) { gMoff = vec2(0.0, -0.16); gMsc = 0.7; }
  else if (uShape == 1) { gMoff = vec2(-0.03, -0.12); gMsc = 0.75; }
  else if (uShape == 3) { gMoff = vec2(0.0, -0.09); gMsc = 0.55; }
  else if (uShape == 4) { gMoff = vec2(0.0, -0.14); gMsc = 0.8; }
  else if (uShape == 6) { gMoff = vec2(0.05, -0.21); gMsc = 0.6; }
}
vec3 toLocal(vec3 p) {
  float br = 0.014 * sin(uTime * 1.7) - uSquash;
  p.y -= 0.03 * sin(uTime * 0.85) + uHop;
  p = gRot * p;
  p.y /= 1.0 + br; p.xz /= 1.0 - br * 0.5;
  return p;
}
// hard accessories, in the body's own frame. m: 1 = black glass, 2 = glossy plastic
vec3 gLens = vec3(0.0);
float gDz = 0.0;
float mouth2(vec2 xy) { // the mouth's opening, drawn flat: a smiling slit that opens to a half moon, or rounds to an o
  float o = clamp(uOpen, 0.07, 1.2);
  vec2 c = xy - vec2(0.0, -0.2 + 0.03 * (1.0 - o)); c.y -= (1.0 - 0.75 * min(o, 1.0)) * 3.2 * uSmile * c.x * c.x + uFace.w * 0.3 * c.x;
  float ry = 0.14 * o;
  float half_ = max(max((length(c / vec2(0.135, ry)) - 1.0) * min(0.135, ry), abs(c.x) - 0.135), c.y) - 0.03 * mix(0.25, 1.0, min(o, 1.0));
  vec2 c2 = xy - vec2(0.0, -0.25);
  float round_ = (length(c2 / vec2(0.07, 0.082)) - 1.0) * 0.07 - 0.042;
  return mix(half_, round_, uO);
}
bool nearMouth(vec3 p) { vec2 q = (p.xy - gMoff) / gMsc - vec2(0.0, -0.22); return p.z > 0.0 && abs(q.x) < 0.32 && abs(q.y) < 0.3; }
float zTip(vec3 p) { // roughly where the coat's surface is in front of the mouth
  if (uShape == 8) { float yc = p.y - clamp(p.y, -0.34, 0.34); return sqrt(max(0.0, 0.504 - p.x * p.x - yc * yc)); }
  if (uShape == 5 || uShape == 3) return 0.57;
  if (uShape == 4) return 0.91;
  if (uShape == 1) { vec2 o = p.xy - vec2(-0.03, -0.27); return 0.634 + 0.5 * o.y - o.y * o.y; }
  if (uShape == 6) { vec2 o = p.xy - vec2(0.05, -0.33); return 0.61 - o.x * o.x - 2.2 * o.y * o.y; }
  if (uShape == 7) return 0.63;
  return sqrt(max(0.0, 0.83 - p.x * p.x - (p.y + 0.28) * (p.y + 0.28)));
}
float mouthD(vec3 p) { return mouth2((p.xy - gMoff) / gMsc) * gMsc; }
float gSide = 1.0; // which side of the face the point being measured is on
float lidNow() { return clamp(gSide < 0.0 ? uEye.x : uEye.y, 0.0, 1.0); }
// a mood lowers a slanted lid over the eye: inner corner down reads as angry, outer corner down as sad
float lidCut(vec3 e, float r, float outer) { return e.y - (r * (1.0 - uFace.y * 1.3) - uFace.x * 0.7 * e.x * outer); }
float blinkBead(vec3 e, float r, float open) { // a bead that flattens shut (e is mirrored: +x is the outer side)
  r *= 1.0 + uEye.z * 0.14;
  vec3 rr = vec3(r, r * max(0.12, open * (1.0 - lidNow())), r); float k1 = length(e / rr);
  float d = max(k1 * (k1 - 1.0) / max(length(e / (rr * rr)), 1e-4), length(e) - r);
  return uFace.y > 0.01 ? max(d, lidCut(e, r, 1.0)) : d;
}
float bead(vec3 e, float r) { return length(e) - r; }
float googly(vec3 e, float r, vec2 gaze, inout int m) { // a white ball with a black pupil set into its front
  r *= 1.0 + uEye.z * 0.1;
  float r0 = r, lid = max(0.14, 1.0 - lidNow()); vec3 e0 = e; e.y /= lid;
  float cut = uFace.y > 0.01 ? lidCut(e0, r0, uShape == 1 ? 0.0 : sign(gSide)) : -1e5;
  float w = length(e) - r;
  gaze += uLook * 1.1; gaze *= min(1.0, 1.0 / max(length(gaze), 1e-4)); // the pupil follows the pointer, kept inside the white
  float pu = length(e - vec3(gaze * r * 0.4, r * 0.64)) - r * 0.52;
  if (pu < w) { m = 1; return max(max(pu * lid, length(e0) - r0), cut); }
  m = 3; return max(max(w * lid, length(e0) - r0), cut);
}
// a five-pointed star: fold the plane into half of one point, then measure to that point's edge
float sdStar5(vec2 p, float r, float rf) {
  const float SEG = 1.2566371; // a fifth of a turn
  float a = abs(mod(atan(p.x, p.y) + SEG * 0.5, SEG) - SEG * 0.5);
  vec2 q = length(p) * vec2(sin(a), cos(a));
  vec2 tip = vec2(0.0, r), notch = r * rf * vec2(sin(SEG * 0.5), cos(SEG * 0.5));
  vec2 e = notch - tip, w = q - tip;
  float d = length(w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0));
  return e.x * w.y - e.y * w.x < 0.0 ? -d : d;
}
// an equilateral triangle of half-side r about its centre: mirror it, then measure to its two edges
float sdTri(vec2 p, float r) {
  const float K = 1.7320508;
  p.x = abs(p.x);
  vec2 top = vec2(0.0, 2.0 * r / K), right = vec2(r, -r / K);
  vec2 e = right - top, w = p - top;
  float d1 = length(w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0));
  float d2 = length(vec2(p.x - min(p.x, r), p.y + r / K));
  float d = min(d1, d2);
  return (p.y > -r / K && e.x * w.y - e.y * w.x < 0.0) ? -d : d;
}
float slab(float d2, float z, float depth, float round_) { vec2 w = vec2(d2, abs(z) - depth); return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - round_; }
float sdAcc0(vec3 p, out int m) {
  m = 1; gSide = p.x;
  if (uShape == 1) return googly(p - vec3(0.02, 0.1, 0.63), 0.2, vec2(0.25, 0.1), m);
  if (uShape == 3) return blinkBead(vec3(abs(p.x), p.yz) - vec3(0.22, 0.04, 0.53), 0.125, 1.0);
  if (uShape == 5) {
    float e = blinkBead(vec3(abs(p.x), p.yz) - vec3(0.14, 0.08, 0.52), 0.082, 1.0);
    vec3 c = vec3(abs(p.x), p.yz) - vec3(0.33, -0.09, 0.545); c.z *= 2.0;
    float ch = (length(c) - 0.08) * 0.5;
    if (ch < e) { m = 2; return ch; }
    return e;
  }
  if (uShape == 6) {
    vec3 g = p - vec3(0.05, 0.02, 0.76);
    vec2 w = abs(g.xy) - vec2(0.3, 0.0);
    float r2 = length(max(w, 0.0)) + min(max(w.x, w.y), 0.0) - 0.13;
    float lens = max(r2 + 0.01, abs(g.z) - 0.012);
    float frame = length(vec2(r2, g.z)) - 0.034;
    gLens = vec3(0.05, 0.02, 1.1);
    if (frame < lens) { m = 2; return frame; }
    m = 4; return lens;
  }
  if (uShape == 7) {
    return blinkBead(vec3(abs(p.x), p.yz) - vec3(0.2, -0.1, 0.575), 0.105, 1.0);
  }
  if (uShape == 8) {
    int ma, mb;
    float a = googly(p - vec3(-0.2, 0.3, 0.6), 0.135, vec2(0.5, -0.15), ma);
    float b = googly(p - vec3(0.2, 0.3, 0.6), 0.135, vec2(0.5, -0.15), mb);
    if (a < b) { m = ma; return a; }
    m = mb; return b;
  }
  if (uShape == 2) return blinkBead(vec3(abs(p.x), p.yz) - vec3(0.275, -0.02, 0.775), 0.125, 1.0);
  if (uShape == 4) {
    vec3 g = vec3(abs(p.x) - 0.275, p.y - 0.07, p.z - 1.0);
    vec2 w = abs(g.xy) - vec2(0.125, 0.085);
    float r2 = length(max(w, 0.0)) + min(max(w.x, w.y), 0.0) - 0.075;
    float lens = max(r2 + 0.01, abs(g.z) - 0.012);
    float frame = length(vec2(r2, g.z)) - 0.036;
    vec3 b = p - vec3(clamp(p.x, -0.09, 0.09), 0.11 + 0.9 * p.x * p.x * -1.0 + 0.0, 1.0);
    frame = smin(frame, length(b) - 0.028, 0.03);
    gLens = vec3(sign(p.x) * 0.275, 0.07, 2.2);
    if (frame < lens) { m = 2; return frame; }
    m = 4; return lens;
  }
  return 1e5;
}
float sdAcc(vec3 p, out int m) {
  float d = sdAcc0(p, m);
  if (uMouth >= 2 && nearMouth(p)) { // tongue and teeth, down in the hollow that sdBody cuts
    vec3 q = vec3((p.xy - gMoff) / gMsc, (p.z - zTip(p) + 0.11 * (1.0 - gMsc)) / gMsc);
    float d2 = mouth2(q.xy) + 0.012;
    vec3 tg = vec3(q.x, q.y + 0.305, q.z + 0.2);
    float mo = max((length(tg / vec3(0.095, 0.055, 0.09)) - 1.0) * 0.055, d2); int mk = 6;
    if (uShape == 2 || uShape == 8 || uShape == 4) {
      vec3 tb = abs(vec3(q.x, q.y + 0.186, q.z + 0.15)) - vec3(0.066, 0.024, 0.018);
      float te = length(max(tb, 0.0)) + min(max(tb.x, max(tb.y, tb.z)), 0.0) - 0.012;
      te += uO * 0.2 + smoothstep(0.7, 0.25, uOpen) * 0.08; // the teeth tuck away as the mouth closes
      if (te < mo) { mo = te; mk = 3; }
    }
    mo *= gMsc;
    if (mo < d) { m = mk; return mo; }
  }
  return d;
}
// a white studio: a big softbox up left, a strip light on the right, the floor below
vec3 studio(vec3 r) {
  vec3 c = mix(vec3(0.5), vec3(0.95), smoothstep(-0.3, 0.9, r.y));
  c = mix(c, uMid * 0.55 + 0.1, smoothstep(0.0, -0.6, r.y) * 0.75); // the fur below, bounced
  vec3 L = normalize(vec3(-0.55, 0.85, 0.75));
  vec3 u = normalize(cross(L, vec3(0.0, 1.0, 0.0))), v = cross(u, L);
  vec2 q = vec2(dot(r, u), dot(r, v)) / max(dot(r, L), 0.001);
  float box = smoothstep(0.42, 0.34, abs(q.x)) * smoothstep(0.3, 0.24, abs(q.y)) * step(0.0, dot(r, L));
  c += vec3(7.0) * box;
  vec3 L2 = normalize(vec3(0.9, 0.15, 0.4));
  vec3 u2 = normalize(cross(L2, vec3(0.0, 1.0, 0.0))), v2 = cross(u2, L2);
  vec2 q2 = vec2(dot(r, u2), dot(r, v2)) / max(dot(r, L2), 0.001);
  c += vec3(2.2) * smoothstep(0.1, 0.06, abs(q2.x)) * smoothstep(0.55, 0.45, abs(q2.y)) * step(0.0, dot(r, L2));
  return c;
}
float sdBody0(vec3 p) {
  if (uShape == 1) { // bean
    float d = smin(length(p - vec3(-0.5, -0.12, 0.0)) - 0.56, length(p - vec3(0.0, 0.22, 0.0)) - 0.56, 0.5);
    return smin(d, length(p - vec3(0.52, -0.16, 0.0)) - 0.5, 0.5);
  }
  if (uShape == 2) { // drop
    float d = smin(length(p - vec3(0.0, -0.28, 0.0)) - 0.8, length(p - vec3(0.0, 0.68, 0.0)) - 0.2, 0.75);
    return d;
  }
  if (uShape == 3) { // plus: two crossed bars, puffed
    vec2 a = abs(p.xy) - vec2(0.54, 0.12), b = abs(p.xy) - vec2(0.12, 0.54);
    float d2 = min(length(max(a, 0.0)) + min(max(a.x, a.y), 0.0), length(max(b, 0.0)) + min(max(b.x, b.y), 0.0));
    return slab(d2, p.z, 0.18, 0.28);
  }
  if (uShape == 4) { // pillow
    vec3 q = abs(p) - vec3(0.5);
    return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - 0.3;
  }
  if (uShape == 5) { return slab(sdStar5(p.xy, 0.74, 0.5), p.z, 0.16, 0.3); }
  if (uShape == 6) {
    float d = smin(length(p - vec3(-0.62, -0.2, 0.0)) - 0.4, length(p - vec3(-0.12, 0.2, 0.0)) - 0.56, 0.1);
    d = smin(d, length(p - vec3(0.5, -0.02, 0.0)) - 0.46, 0.1);
    d = smin(d, length(p - vec3(0.82, -0.3, 0.0)) - 0.3, 0.1);
    return smin(d, length(vec3(p.x - 0.05, (p.y + 0.34) * 1.5, p.z)) - 0.5, 0.14);
  }
  if (uShape == 7) { return slab(sdTri(p.xy - vec2(0.0, -0.12), 0.56), p.z, 0.2, 0.32); }
  if (uShape == 8) { p.y -= clamp(p.y, -0.34, 0.34); return length(p) - 0.6; }
  return length(p) - 1.0;
}
float sdBody(vec3 p) {
  vec3 pl = toLocal(p);
  float d = sdBody0(pl);
  if (uMouth >= 2 && nearMouth(pl)) { // the mouth is a hollow in the body, so the coat rolls over its edge
    float cav = max(mouthD(pl), zTip(pl) - 0.16 - 0.2 * gMsc - pl.z);
    float k = 0.08 * gMsc, hh = max(k - abs(d + cav), 0.0) / k;
    d = max(d, -cav) + hh * hh * k * 0.25;
  }
  return d;
}
vec3 nBody(vec3 p) {
  const vec2 e = vec2(1.0, -1.0) * 0.002;
  return normalize(e.xyy * sdBody(p + e.xyy) + e.yyx * sdBody(p + e.yyx) + e.yxy * sdBody(p + e.yxy) + e.xxx * sdBody(p + e.xxx));
}

// ---- one coat: strands on a jittered 3D grid read at the root point ----
// returns coverage; id = per-strand random
float coat(vec3 s, vec3 n, float h, float F, float r0, float lenMin, float pix, out vec3 id) {
  // the grid is turned off every axis, so no view looks straight down its rows
  vec3 g = mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6) * s * F;
  n = mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6) * n;
  ivec3 c = ivec3(floor(g));
  id = hash3(c);
  vec3 ctr = vec3(c) + 0.5 + (id - 0.5) * 0.62;
  vec3 v = g - ctr; v -= n * dot(v, n);
  float len = mix(lenMin, 1.0, id.z * id.z);
  if (h > len) return 0.0;
  float t = 1.0 - h / len;
  float rad = r0 * pow(t, 0.55);
  float w = max(pix * F, 0.04);
  float cov = smoothstep(rad + w, rad - w, length(v));
  return cov * min(1.0, rad / w * 1.2 + 0.25); // keep thin tips from over-thickening when filtered
}

vec3 ramp(float h, vec3 id) {
  vec3 root = uRoot, mid = uMid, tip = uTip;
  vec3 c = mix(root, mid, smoothstep(0.0, 0.55, h));
  c = mix(c, tip, smoothstep(0.45, 1.0, h));
  c *= 0.82 + 0.36 * id.y;                     // strand to strand
  c = mix(c, tip, (id.x - 0.5) * 0.14); // a little drift toward the tip colour
  return c;
}

void main() {
  setPose();
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec3 ro = vec3(0.0, 0.0, 6.0);
  vec3 rd = normalize(vec3(uv * 0.52, -1.0));
  float pixWorld = 0.52 / uRes.y * 5.0;

  // background: warm white, a soft floor shadow
  vec3 bg = vec3(0.985, 0.98, 0.985);
  // each body's own footprint; the shadow shrinks and fades as the body leaves the floor
  float fw = uShape == 1 ? 0.27 : uShape == 2 ? 0.19 : uShape == 3 ? 0.17 : uShape == 4 ? 0.24 : uShape == 5 ? 0.2 : uShape == 6 ? 0.3 : uShape == 7 ? 0.25 : uShape == 8 ? 0.15 : 0.2;
  float lift = clamp(uHop * 2.2, 0.0, 1.0);
  fw *= 1.0 - 0.35 * lift;
  vec2 sh = (uv - vec2(0.03 - uLook.x * 0.012, -0.41)) / vec2(fw, 0.014);
  float edge = smoothstep(0.5, 0.34, abs(uv.x)); // no shadow reaches the frame's edge
  bg *= 1.0 - 0.3 * (1.0 - 0.6 * lift) * exp(-dot(sh, sh)) * edge;
  vec2 sh2 = (uv - vec2(0.04, -0.41)) / vec2(min(fw * 1.7, 0.36), 0.035);
  bg *= 1.0 - 0.07 * exp(-dot(sh2, sh2)) * edge;

  // the hand on the coat: strands part round the pointer and stay combed along its path for a moment
  vec2 pet = vec2(0.0);
  for (int i = 0; i < 6; i++) { vec2 dl = uv - uTrail[i].xy; pet += uTrail[i].zw * exp(-dot(dl, dl) / 0.0144); }
  { vec2 dp = uv - uPoint.xy; float ld = length(dp);
    pet += dp / max(ld, 1e-4) * smoothstep(0.0, 0.035, ld) * exp(-ld * ld / 0.018) * uPoint.z * 1.5; }
  pet *= min(1.0, 1.7 / max(length(pet), 1e-4));

  vec3 L = normalize(vec3(-0.55, 0.85, 0.75));
  vec3 L2 = normalize(vec3(0.9, -0.1, 0.5));   // cool fill from the right

  // reach the outer shell
  float R = 1.62;
  float b = dot(ro, rd), cc = dot(ro, ro) - R * R, disc = b * b - cc;
  vec3 col = vec3(0.0); float alpha = 0.0;
  if (disc > 0.0) {
    float t = -b - sqrt(disc);
    float tEnd = -b + sqrt(disc);
    float dither = hash3(ivec3(gl_FragCoord.xy, 7)).x;
    float DS = mix(0.0045, 0.0075, uFast);
    t += DS * dither;
    // the hard parts first: where the view meets an accessory
    float tAcc = 1e9; int mAcc = 0;
    { float ta = t; int mm;
      for (int j = 0; j < 90; j++) {
        float da = sdAcc(toLocal(ro + rd * ta), mm);
        if (da < 0.0006) { tAcc = ta; mAcc = mm; break; }
        ta += da; if (ta > tEnd) break;
      } }
    for (int i = 0; i < 420; i++) {
      if (t > tEnd || alpha > 0.985) break;
      if (t >= tAcc) {
        vec3 pa = ro + rd * tAcc; int mm;
        const vec2 e = vec2(1.0, -1.0) * 0.0015;
        vec3 na = normalize(e.xyy * sdAcc(toLocal(pa + e.xyy), mm) + e.yyx * sdAcc(toLocal(pa + e.yyx), mm) + e.yxy * sdAcc(toLocal(pa + e.yxy), mm) + e.xxx * sdAcc(toLocal(pa + e.xxx), mm));
        if (mAcc == 4) { // a lens is gently domed, so the studio slides across it
          vec3 pl = toLocal(pa); int mm2; sdAcc(pl, mm2);
          vec3 nl = normalize(vec3((pl.xy - gLens.xy) * gLens.z, 1.0));
          na = normalize(nl * gRot);
        }
        vec3 rf = reflect(rd, na);
        float fr = pow(1.0 - max(dot(na, -rd), 0.0), 5.0);
        float sink = smoothstep(-0.02, 0.1, sdBody(pa) - FUR * 0.55); // darker where it sits down in the coat
        if (uMouth >= 2 && (mAcc == 6 || mAcc == 3)) sink = max(sink, 0.75); // tongue and teeth catch the light
        vec3 ca;
        if (mAcc == 1 || mAcc == 4) { // black glass: near black, the room only at its rim, the lamps as hard bright shapes
          vec3 env = studio(rf);
          ca = vec3(0.002, 0.002, 0.003) + min(env, vec3(1.0)) * (0.006 + 0.3 * fr) + max(env - 1.0, vec3(0.0)) * 0.34;
          vec3 hs = normalize(vec3(0.5, 0.35, 0.8)); // a second small catchlight, low on the other side
          if (mAcc == 1) ca += vec3(0.5) * smoothstep(0.992, 0.997, dot(rf, hs)); // eyes only, not lenses
        }
        else {
          vec3 alb = mAcc == 3 ? vec3(0.93) : mAcc == 6 ? vec3(1.0, 0.2, 0.3) : mAcc == 5 ? vec3(0.2, 0.03, 0.06) * mix(0.12, 1.0, smoothstep(-0.16, -0.02, gDz)) : uFrame;
          float wr = clamp(dot(na, L) * 0.5 + 0.5, 0.0, 1.0);
          ca = alb * (0.16 + 0.95 * wr * wr) + studio(rf) * (0.05 + 0.95 * fr) * (mAcc == 5 ? 0.06 : 0.55);
        }
        ca *= mix(0.45, 1.0, sink);
        col += (1.0 - alpha) * ca; alpha = 1.0; break;
      }
      vec3 p = ro + rd * t;
      float d = sdBody(p);
      vec3 pl = toLocal(p);
      if (d > FUR) { t += max(DS, (d - FUR) * 0.9); continue; }
      vec3 n = nBody(p);
      float inM = 0.0, nap = 0.0; // how far down inside the mouth this point is; how short the coat is cropped round it
      if (uMouth >= 2 && nearMouth(pl)) {
        float zs = zTip(pl), m2 = mouthD(pl);
        nap = smoothstep((0.03 + 0.06 * max(clamp(uOpen, 0.0, 1.0), uO)) * gMsc, 0.0, m2) * step(0.0, pl.z);
        inM = smoothstep(0.02 * gMsc, -0.03 * gMsc, m2) * smoothstep(0.12 * gMsc, 0.26 * gMsc, zs - pl.z) * step(0.0, pl.z);
      }
      if (d <= 0.0) { // skin
        float wrap = clamp(dot(n, L) * 0.5 + 0.5, 0.0, 1.0);
        col += (1.0 - alpha) * mix(uRoot * 0.6, vec3(0.05, 0.006, 0.02), inM) * (0.3 + 0.7 * wrap);
        alpha = 1.0; break;
      }
      float h = d / FUR / mix(1.0, 0.16, nap); // the coat thins to a short nap inside
      vec3 q = p - n * d;
      // the lie of the coat: a little gravity, then cowlicks
      vec3 down = vec3(0.0, -1.0, 0.0); down -= n * dot(down, n);
      vec3 w1 = q * 3.1 + vec3(1.3, 2.1, 0.7) + uTime * 0.25, w2 = q.yzx * 6.3 + vec3(0.4, 3.3, 5.1);
      vec3 sw = sin(w1.yzx) * cos(w1.zxy * 1.31) + 0.5 * sin(w2) * cos(w2.zxy * 0.77); sw -= n * dot(sw, n);
      vec3 k1 = q * 7.0 + 9.0, k2 = q * 17.0;
      float clump = 0.5 + 0.3 * sin(k1.x + sin(k1.y * 1.3)) * sin(k1.y + sin(k1.z * 1.1)) * sin(k1.z + sin(k1.x)) * 1.6 + 0.2 * sin(k2.x) * sin(k2.y + 1.0) * sin(k2.z + 2.0);
      clump = clamp(clump, 0.0, 1.0); // tufts: length varies in patches
      vec3 lag = vec3(uLag, 0.0); lag -= n * dot(lag, n);
      vec3 hand = vec3(pet, 0.0); hand -= n * dot(hand, n);
      vec3 lean = down * 0.16 + sw * 0.42 + lag + hand;
      float bend = h * h * FUR * 1.5;
      h /= mix(0.62, 1.0, clump);
      vec3 s = q - lean * bend;
      // fine crimp so strands are not ruler straight
      s += sin(q.zxy * 61.0 + h * 5.0) * 0.0016 * h;

      vec3 id, id2;
      float pix = pixWorld;
      float c1 = coat(s, n, h, 150.0, 0.31, 0.5, pix, id);
      float c2 = coat(s.zxy * 1.0 + 0.37, n.zxy, h * 1.4, 215.0, 0.35, 0.55, pix, id2); // undercoat, shorter
      float dens = max(c1, c2);
      if (dens > 0.001) {
        vec3 sid = c1 >= c2 ? id : id2;
        float hh = c1 >= c2 ? h : min(1.0, h * 1.4);
        vec3 T = normalize(n + lean * (2.0 * h * 1.5));
        float wrap = clamp(dot(n, L) * 0.5 + 0.5, 0.0, 1.0);
        float TL = dot(T, L);
        float kk = sqrt(max(0.0, 1.0 - TL * TL));
        vec3 H = normalize(L - rd);
        float TH = dot(T, H);
        float spec = pow(sqrt(max(0.0, 1.0 - TH * TH)), 34.0);
        float occ = mix(0.10, 1.0, smoothstep(0.0, 0.8, hh));
        { int mm; occ *= mix(0.45, 1.0, smoothstep(0.0, 0.11, sdAcc(pl, mm))); } // contact shade round an accessory
        float key = pow(wrap, 3.0) * mix(0.6, 1.0, kk);
        float fill = pow(clamp(dot(n, L2) * 0.5 + 0.5, 0.0, 1.0), 2.0) * 0.22;
        float rim = pow(1.0 - abs(dot(n, rd)), 2.6);
        vec3 base = mix(ramp(hh, sid), vec3(0.14, 0.015, 0.045), inM); occ *= mix(1.0, 0.45, inM);
        vec3 c = base * (0.05 + 1.9 * key + fill) * occ;
        c += base * vec3(1.0, 0.85, 0.8) * pow(wrap, 9.0) * 0.5 * occ; // the lamp's warm pool
        c = mix(c, c * vec3(0.62, 0.58, 1.0), (1.0 - wrap) * 0.6); // shade leans blue violet
        c += mix(uTip, vec3(1.0), 0.5) * spec * 0.16 * wrap * h;
        c += mix(uTip, vec3(1.0), 0.25) * rim * 0.36 * h * (0.35 + 0.65 * wrap);
        float a = 1.0 - exp(-dens * DS * 150.0 * 3.0);
        col += (1.0 - alpha) * a * c;
        alpha += (1.0 - alpha) * a;
      }
      t += DS;
    }
  }
  // the page shows through: only the body and its floor shadow are drawn (premultiplied)
  float shade = clamp(1.0 - bg.r / 0.985, 0.0, 1.0);
  vec3 outc = col / max(alpha, 1e-4);
  outc = outc / (1.0 + 0.12 * outc);
  outc = pow(clamp(outc * 1.1, 0.0, 1.0), vec3(1.0 / 2.2));
  outColor = vec4(outc * alpha, alpha + (1.0 - alpha) * shade * 0.85);
}
`;
var fur_default = FUR_SHADER;

var EXPRESSIONS = {
  neutral: { brow: 0, browIn: 0, lid: 0.08, lower: 0, smile: 0.15, open: 0, tilt: 0, gazeX: 0, gazeY: 0 },
  happy: { brow: 0.35, browIn: 0, lid: 0, lower: 0.74, smile: 1, open: 0.35, tilt: -3, gazeX: 0, gazeY: 0, teeth: 0.9 },
  surprised: { brow: 1, browIn: 0.2, lid: -0.25, lower: 0, smile: 0, open: 0.7, round: 0.75, tilt: 0, gazeX: 0, gazeY: 0 },
  sad: { brow: -0.1, browIn: 0.9, lid: 0.32, lower: 0, smile: -0.75, open: 0, tilt: 4, gazeX: 0, gazeY: 0.5 },
  thinking: { brow: 0.25, browIn: -0.5, lid: 0.18, lower: 0.18, smile: -0.1, open: 0.05, round: 0.5, tilt: -6, gazeX: 0.7, gazeY: -0.75, browSkew: 0.7 },
  listening: { brow: 0.2, browIn: 0.15, lid: 0.02, lower: 0.2, smile: 0.3, open: 0, tilt: 5, gazeX: 0, gazeY: 0 },
  angry: { brow: -0.2, browIn: -1.1, lid: 0.16, lower: 0.22, smile: -0.45, open: 0, tilt: 2, gazeX: 0, gazeY: 0.15, press: 0.6 },
  calm: { brow: 0.1, browIn: 0, lid: 1, lower: 0, smile: 0.3, open: 0, tilt: -2, gazeX: 0, gazeY: 0 },
  sleepy: { brow: -0.2, browIn: 0.2, lid: 0.62, lower: 0.05, smile: 0, open: 0.08, round: 0.3, tilt: 6, gazeX: 0, gazeY: 0.4 },
  laughing: { brow: 0.45, browIn: 0, lid: 1, lidArc: 1, lower: 0.3, smile: 1, open: 0.85, teeth: 1, tilt: -5, gazeX: 0, gazeY: 0 },
  wink: { brow: 0.2, browIn: 0, browSkew: -0.4, lid: 0, lidSkew: 1, lidArc: 0.8, lower: 0.3, smile: 0.8, mouthSkew: 0.5, open: 0, tilt: -4, gazeX: 0, gazeY: 0 },
  shy: { brow: 0.15, browIn: 0.45, lid: 0.25, lower: 0.25, smile: 0.45, open: 0, blush: 1, tilt: 7, gazeX: -0.6, gazeY: 0.6 },
  confused: { brow: 0.15, browIn: -0.2, browSkew: 1, lid: 0.12, lower: 0, smile: -0.15, mouthSkew: -0.6, open: 0.05, tilt: 8, gazeX: 0.3, gazeY: -0.3 },
  scared: { brow: 0.9, browIn: 1, lid: -0.3, lower: 0, smile: -0.5, open: 0.45, round: 0.2, teeth: 0.8, tilt: -2, gazeX: 0, gazeY: 0 },
  smirk: { brow: 0.1, browIn: 0, browSkew: 0.6, lid: 0.2, lower: 0.15, smile: 0.4, mouthSkew: 1, open: 0, tilt: -3, gazeX: 0, gazeY: 0 },
  excited: { brow: 0.8, browIn: 0.1, lid: -0.15, lower: 0.2, smile: 1, open: 0.7, teeth: 1, round: 0.1, tilt: -3, gazeX: 0, gazeY: 0 }
};
var VISEMES = {
  rest: { open: 0, round: 0, w: 1, teeth: 0, tongue: 0, lowerIn: 0 },
  A: { open: 1, round: 0.1, w: 1, teeth: 0.55, tongue: 0.45, lowerIn: 0 },
  E: { open: 0.45, round: 0, w: 1.15, teeth: 1, tongue: 0.2, lowerIn: 0 },
  I: { open: 0.28, round: 0, w: 1.08, teeth: 1, tongue: 0, lowerIn: 0 },
  O: { open: 0.72, round: 0.85, w: 0.72, teeth: 0.15, tongue: 0.2, lowerIn: 0 },
  U: { open: 0.3, round: 1, w: 0.5, teeth: 0, tongue: 0, lowerIn: 0 },
  MBP: { open: 0, round: 0.05, w: 0.92, teeth: 0, tongue: 0, lowerIn: 0, press: 1 },
  FV: { open: 0.32, round: 0, w: 1, teeth: 1, tongue: 0, lowerIn: 0.75 },
  L: { open: 0.55, round: 0.1, w: 0.98, teeth: 0.7, tongue: 1, lowerIn: 0 },
  S: { open: 0.24, round: 0, w: 1.06, teeth: 1, tongue: 0, lowerIn: 0 }
};
var DIGRAPHS = [
  ["th", "L"],
  ["sh", "U"],
  ["ch", "U"],
  ["oo", "U"],
  ["ou", "O"],
  ["ow", "O"],
  ["ee", "I"],
  ["ea", "I"],
  ["ai", "E"],
  ["ay", "E"],
  ["oi", "O"],
  ["oy", "O"],
  ["wh", "U"],
  ["ph", "FV"],
  ["qu", "U"],
  ["ck", "S"],
  ["ng", "S"]
];
var LETTER = {
  a: "A",
  e: "E",
  i: "I",
  o: "O",
  u: "U",
  y: "I",
  b: "MBP",
  m: "MBP",
  p: "MBP",
  f: "FV",
  v: "FV",
  l: "L",
  w: "U",
  r: "U",
  q: "U",
  c: "S",
  d: "S",
  g: "S",
  h: "A",
  j: "U",
  k: "S",
  n: "S",
  s: "S",
  t: "S",
  x: "S",
  z: "S"
};
var VOWEL = /* @__PURE__ */ new Set(["A", "E", "I", "O", "U"]);
function wordVisemes(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  const out = [];
  for (let i = 0; i < w.length; ) {
    const two = w.slice(i, i + 2);
    const d = DIGRAPHS.find(([k]) => k === two);
    const v = d ? d[1] : LETTER[w[i]];
    i += d ? 2 : 1;
    if (!v) continue;
    if (v === "E" && i === w.length && out.length > 1) continue;
    if (out.length && out[out.length - 1].v === v) {
      out[out.length - 1].weight += 0.5;
      continue;
    }
    out.push({ v, weight: VOWEL.has(v) ? 1.6 : 1 });
  }
  return out;
}
function textToVisemes(text, { wpm = 165 } = {}) {
  const msPerWord = 6e4 / wpm;
  const timeline = [];
  let t = 0;
  for (const token of text.split(/(\s+|[,.!?;:])/).filter((s) => s && s.trim())) {
    if (/^[,;:]$/.test(token)) {
      timeline.push({ t, v: "rest" });
      t += 220;
      continue;
    }
    if (/^[.!?]$/.test(token)) {
      timeline.push({ t, v: "rest" });
      t += 380;
      continue;
    }
    const vs = wordVisemes(token);
    const total = vs.reduce((a, x) => a + x.weight, 0) || 1;
    const dur = msPerWord * Math.max(0.6, Math.min(2, token.length / 5));
    for (const x of vs) {
      timeline.push({ t, v: x.v });
      t += dur * x.weight / total;
    }
    timeline.push({ t, v: "rest" });
    t += 40;
  }
  timeline.push({ t, v: "rest" });
  return { timeline, duration: t };
}

var SHAPES = VISEMES;
var MOODS = EXPRESSIONS;
var MOOD_KEYS = ["lid", "lidSkew", "smile", "open", "round", "tilt", "gazeX", "gazeY", "browIn", "mouthSkew"];
var VERT = "#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}";
var lin = (hex) => [0, 2, 4].map((i) => Math.pow(parseInt(hex.slice(i, i + 2), 16) / 255, 2.2));
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var serial = 0;
var NAMES = ["uRes", "uTime", "uShape", "uMouth", "uRoot", "uMid", "uTip", "uFrame", "uLook", "uLag", "uEye", "uFace", "uSmile", "uFast", "uHop", "uSquash", "uOpen", "uO", "uTrail[0]", "uPoint"];
function program(gl) {
  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fur_default));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  return Object.fromEntries(NAMES.map((n) => [n, gl.getUniformLocation(prog, n)]));
}
function lookUniforms(gl, u, look, mouth) {
  gl.uniform1i(u.uShape, look.shape);
  gl.uniform3fv(u.uRoot, lin(look.ramp[0]));
  gl.uniform3fv(u.uMid, lin(look.ramp[1]));
  gl.uniform3fv(u.uTip, lin(look.ramp[2]));
  gl.uniform3fv(u.uFrame, lin(look.trim ?? "ffffff"));
  gl.uniform1i(u.uMouth, mouth ? 2 : 0);
}
function faceUniforms(gl, u, mood, blink, look, talking) {
  const lid = clamp((mood.lid - 0.08) / 0.92, 0, 1) * 0.88, sm = mood.smile * (talking ? 0.3 : 1);
  gl.uniform2f(u.uLook, clamp(look[0] + mood.gazeX * 0.45, -1.2, 1.2), clamp(look[1] - mood.gazeY * 0.45, -1.2, 1.2));
  gl.uniform3f(u.uEye, Math.max(lid, blink), Math.max(clamp(lid + (mood.lidSkew ?? 0), 0, 1), blink), Math.max(0, -mood.lid) * 2);
  gl.uniform4f(u.uFace, clamp(mood.browIn, -1, 1), Math.min(0.6, Math.abs(mood.browIn) * 0.5), -mood.tilt * Math.PI / 180 * 1.3, mood.mouthSkew ?? 0);
  gl.uniform1f(u.uSmile, sm >= 0 ? Math.min(1, 0.85 + sm) : 0.85 + sm * 2.2);
}
var moodOf = (name = "neutral") => ({ ...MOODS[name] ?? MOODS.neutral });
async function renderFurStill(look, size = 1024, { expression = "neutral", mouth = true } = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  const u = gl && program(gl);
  if (!gl || !u) throw new Error("WebGL2 is not available");
  const mood = moodOf(expression);
  gl.viewport(0, 0, size, size);
  gl.uniform2f(u.uRes, size, size);
  gl.uniform1f(u.uFast, 0);
  gl.uniform1f(u.uTime, 1);
  lookUniforms(gl, u, look, mouth);
  faceUniforms(gl, u, mood, 0, [0, 0], false);
  gl.uniform1f(u.uOpen, 0.1 + mood.open * 0.9);
  gl.uniform1f(u.uO, mood.round ?? 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  try {
    return await new Promise((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(new Error("PNG failed")), "image/png"));
  } finally {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
function createFur(host, look, opts = {}) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0;touch-action:pan-y";
  const ctx = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!ctx) return null;
  const gl = ctx;
  const prepared = program(gl);
  if (!prepared) return null;
  const u = prepared;
  if (getComputedStyle(host).position === "static") host.style.position = "relative";
  host.appendChild(canvas);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const idx = serial++;
  let cur = { ...look };
  let follow = opts.follow ?? true;
  let mouthOn = opts.mouth ?? true;
  let dead = false, shown = false, dirty = true, raf = 0, tick = 0, last = 0;
  const applyLook = () => {
    lookUniforms(gl, u, cur, mouthOn);
    dirty = true;
  };
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const px = Math.round(clamp(host.clientWidth * dpr, 64, 720));
    if (canvas.width !== px) {
      canvas.width = canvas.height = px;
      gl.viewport(0, 0, px, px);
      gl.uniform2f(u.uRes, px, px);
      dirty = true;
    }
  };
  gl.uniform1f(u.uFast, 1);
  applyLook();
  size();
  const ro = new ResizeObserver(size);
  ro.observe(host);
  const s = {
    look: [0, 0],
    vel: [0, 0],
    lag: [0, 0],
    lagV: [0, 0],
    target: [0, 0],
    hop: 0,
    hopV: 0,
    blink: 0,
    nextBlink: 1.2 + idx % 5 * 0.7,
    blinkT: -1,
    trail: new Float32Array(24),
    ti: 0,
    pt: [0, 0],
    pv: [0, 0],
    over: false,
    press: 0,
    lastT: 0,
    lastDrop: 0,
    open: 0.1,
    openV: 0,
    oh: 0,
    ohT: 0,
    nextYawn: 4 + idx % 3,
    sleepT: 0
  };
  let speaking = null;
  let amp = null;
  let held = null;
  let moodName = MOODS[opts.expression ?? ""] ? opts.expression : "neutral";
  const mood = moodOf(moodName), moodTo = moodOf(moodName);
  let audioStop = null;
  const play = (timeline, duration) => {
    speaking?.resolve();
    return new Promise((resolve) => {
      speaking = { start: performance.now(), timeline: timeline.length ? timeline : [{ t: 0, v: "rest" }], i: 0, duration, resolve };
      kick();
    });
  };
  const talkShape = (now) => {
    if (amp) return amp;
    if (held) return SHAPES[held];
    const sp = speaking;
    if (!sp) return null;
    const at = now - sp.start;
    if (at >= sp.duration) {
      speaking = null;
      sp.resolve();
      return null;
    }
    while (sp.i + 1 < sp.timeline.length && sp.timeline[sp.i + 1].t <= at) sp.i++;
    return SHAPES[sp.timeline[sp.i].v] ?? SHAPES.rest;
  };
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const cx = e.clientX - (r.left + r.width / 2), cy = -(e.clientY - (r.top + r.height / 2));
    s.target = follow ? [clamp(cx / (r.width * 0.9), -1, 1), clamp(cy / (r.height * 0.9), -1, 1)] : [0, 0];
    const ux = cx / r.height, uy = cy / r.height, now = performance.now();
    const was = s.over;
    s.over = Math.abs(ux) < 0.56 && Math.abs(uy) < 0.56;
    if (s.over) {
      const dt = Math.max(8e-3, (now - s.lastT) / 1e3);
      if (was && dt < 0.2) {
        s.pv[0] += ((ux - s.pt[0]) / dt - s.pv[0]) * 0.5;
        s.pv[1] += ((uy - s.pt[1]) / dt - s.pv[1]) * 0.5;
      } else s.pv = [0, 0];
      if (now - s.lastDrop > 40) {
        let sx = s.pv[0] * 0.75, sy = s.pv[1] * 0.75;
        const m = Math.hypot(sx, sy);
        if (m > 1.3) {
          sx *= 1.3 / m;
          sy *= 1.3 / m;
        }
        s.trail.set([ux, uy, sx, sy], s.ti * 4);
        s.ti = (s.ti + 1) % 6;
        s.lastDrop = now;
      }
    }
    s.pt = [ux, uy];
    s.lastT = now;
    if (still) {
      dirty = true;
      kick();
    }
  };
  const onLeave = () => {
    s.target = [0, 0];
    s.over = false;
  };
  const onDown = () => {
    if (opts.hop && s.hop === 0 && s.hopV === 0) s.hopV = 3.4;
    s.ohT = 0.6;
  };
  addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  host.addEventListener("pointerdown", onDown);
  function frame(ms) {
    raf = 0;
    if (dead) return;
    const t = ms / 1e3, dt = Math.min(0.05, t - last || 0.016);
    last = t;
    tick++;
    if (!still) {
      for (let i = 0; i < 2; i++) {
        s.vel[i] += ((s.target[i] - s.look[i]) * 70 - s.vel[i] * 13) * dt;
        s.look[i] += s.vel[i] * dt;
        const want = -s.vel[i] * 0.22 + (i === 1 ? -s.hopV * 0.12 : 0);
        s.lagV[i] += ((want - s.lag[i]) * 120 - s.lagV[i] * 9) * dt;
        s.lag[i] += s.lagV[i] * dt;
      }
      s.hopV -= 14 * dt;
      s.hop += s.hopV * dt;
      if (s.hop < 0) {
        s.hop = 0;
        s.hopV = s.hopV < -1.2 ? -s.hopV * 0.32 : 0;
      }
      if (s.blinkT < 0 && t > s.nextBlink) s.blinkT = 0;
      if (s.blinkT >= 0) {
        s.blinkT += dt;
        const k = s.blinkT / 0.16;
        s.blink = k < 1 ? Math.sin(k * Math.PI) : 0;
        if (k >= 1) {
          s.blinkT = -1;
          s.nextBlink = t + 2.2 + Math.random() * 3;
        }
      }
      const fade = Math.exp(-dt * 2.6);
      for (let i = 0; i < 6; i++) {
        s.trail[i * 4 + 2] *= fade;
        s.trail[i * 4 + 3] *= fade;
      }
      s.press += ((s.over ? 1 : 0) - s.press) * Math.min(1, dt * 9);
      if (cur.yawn && mouthOn && !s.over && t > s.nextYawn) {
        s.ohT = 1.7;
        s.sleepT = 1.7;
        s.nextYawn = t + 6 + Math.random() * 5;
      }
      s.sleepT -= dt;
      if (s.sleepT > 0) s.blink = Math.max(s.blink, Math.min(1, (1.7 - s.sleepT) * 4, s.sleepT * 4) * 0.9);
      s.ohT -= dt;
      const ease = Math.min(1, dt * 9);
      for (const k of MOOD_KEYS) mood[k] = (mood[k] ?? 0) + ((moodTo[k] ?? 0) - (mood[k] ?? 0)) * ease;
      const plain = moodName === "neutral";
      const talk = mouthOn ? talkShape(ms) : null;
      const wantOpen = talk ? 0.07 + talk.open * 0.95 : s.sleepT > 0 ? 1.15 : s.ohT > 0 || s.over && plain ? 1 : 0.1 + mood.open * 0.9;
      const stiff = talk ? 420 : 150, damp = talk ? 30 : 11;
      s.openV += ((wantOpen - s.open) * stiff - s.openV * damp) * dt;
      s.open += s.openV * dt;
      s.oh += ((talk ? talk.round : s.ohT > 0 ? 1 : mood.round ?? 0) - s.oh) * Math.min(1, dt * (talk ? 22 : s.sleepT > 0 ? 5 : 14));
    } else {
      for (const k of MOOD_KEYS) mood[k] = moodTo[k] ?? 0;
      const talk = mouthOn ? talkShape(ms) : null;
      const open = talk ? 0.07 + talk.open * 0.95 : 0.1 + mood.open * 0.9, round = talk ? talk.round : mood.round ?? 0;
      if (open !== s.open || round !== s.oh) {
        s.open = open;
        s.oh = round;
        dirty = true;
      }
    }
    const talking = !!(speaking || amp || held) || MOOD_KEYS.some((k) => Math.abs((mood[k] ?? 0) - (moodTo[k] ?? 0)) > 4e-3);
    const resting = !talking && !s.over && s.hop === 0 && s.sleepT <= 0 && !dirty;
    if (still ? dirty : !(resting && (tick + idx) % 2)) {
      const squash = s.hop === 0 ? 0 : -Math.min(0.05, Math.abs(s.hopV) * 0.014);
      gl.uniform1f(u.uTime, still ? 1 : t);
      faceUniforms(gl, u, mood, s.blink, s.look, !!(speaking || amp || held));
      gl.uniform2f(u.uLag, clamp(s.lag[0], -0.9, 0.9), clamp(s.lag[1], -0.9, 0.9));
      gl.uniform1f(u.uHop, s.hop * 0.45);
      gl.uniform1f(u.uSquash, squash);
      gl.uniform4fv(u["uTrail[0]"], s.trail);
      gl.uniform3f(u.uPoint, s.pt[0], s.pt[1], s.press);
      gl.uniform1f(u.uOpen, clamp(s.open, 0.05, 1.2));
      gl.uniform1f(u.uO, s.oh);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      dirty = false;
      if (!shown) {
        shown = true;
        canvas.style.opacity = "1";
        host.dataset.furLive = "";
        opts.onReady?.();
      }
    }
    if (!still || talking) kick();
  }
  function kick() {
    if (!raf && !dead && !document.hidden) raf = requestAnimationFrame(frame);
  }
  const onVis = () => kick();
  document.addEventListener("visibilitychange", onVis);
  kick();
  return {
    setLook(next) {
      cur = { ...cur, ...next };
      applyLook();
      kick();
    },
    follow(on) {
      follow = on;
      if (!on) s.target = [0, 0];
    },
    mouth(on) {
      mouthOn = on;
      applyLook();
      kick();
    },
    setExpression(name) {
      if (!MOODS[name]) return;
      moodName = name;
      for (const k of MOOD_KEYS) moodTo[k] = MOODS[name][k] ?? 0;
      dirty = true;
      kick();
    },
    viseme(name) {
      held = name && SHAPES[name] ? name : null;
      dirty = true;
      kick();
    },
    say(text, { voice = false } = {}) {
      const synth = typeof speechSynthesis !== "undefined" ? speechSynthesis : null;
      const whole = () => {
        const { timeline, duration } = textToVisemes(text);
        return play(timeline, duration);
      };
      if (!voice || !synth) return whole();
      return new Promise((resolve) => {
        synth.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        let gotBoundary = false;
        utter.onboundary = (ev) => {
          if (ev.name && ev.name !== "word") return;
          gotBoundary = true;
          const word = text.slice(ev.charIndex).match(/^[\w'’]+/)?.[0] ?? "";
          const { timeline, duration } = textToVisemes(word, { wpm: 190 });
          void play(timeline, duration);
        };
        utter.onstart = () => {
          setTimeout(() => {
            if (!gotBoundary) void whole();
          }, 250);
        };
        utter.onend = utter.onerror = () => {
          speaking?.resolve();
          speaking = null;
          resolve();
        };
        synth.speak(utter);
      });
    },
    stop() {
      if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
      speaking?.resolve();
      speaking = null;
    },
    async listen(source) {
      audioStop?.();
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx2 = new Ctx();
      const node = ctx2.createMediaStreamSource(source);
      const an = ctx2.createAnalyser();
      an.fftSize = 1024;
      an.smoothingTimeConstant = 0.5;
      node.connect(an);
      const td = new Float32Array(an.fftSize), fd = new Uint8Array(an.frequencyBinCount);
      let on = true, floor = 0.01;
      const read = () => {
        if (!on) return;
        an.getFloatTimeDomainData(td);
        an.getByteFrequencyData(fd);
        let sum = 0;
        for (const x of td) sum += x * x;
        const rms = Math.sqrt(sum / td.length);
        floor = Math.min(floor * 1.002 + 2e-5, Math.max(4e-3, rms));
        const level = clamp((rms - floor * 1.4) * 9, 0, 1);
        let num = 0, den = 0;
        for (let i = 2; i < 120; i++) {
          num += i * fd[i];
          den += fd[i];
        }
        amp = level > 0.03 ? { open: level, round: clamp((28 - (den ? num / den : 0)) / 18, 0, 1) * 0.8 } : { open: 0, round: 0 };
        requestAnimationFrame(read);
      };
      amp = { open: 0, round: 0 };
      read();
      kick();
      audioStop = () => {
        on = false;
        amp = null;
        node.disconnect();
        void ctx2.close();
      };
    },
    stopListening() {
      audioStop?.();
      audioStop = null;
    },
    destroy() {
      dead = true;
      audioStop?.();
      if (speaking && typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
      speaking?.resolve();
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onVis);
      delete host.dataset.furLive;
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
export {
  createFur,
  renderFurStill
};
