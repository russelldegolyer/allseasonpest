import * as nr from "three";
import * as yt from "three";
import { EffectComposer as ei } from "three/addons/postprocessing/EffectComposer.js";
import { Pass as oi, FullScreenQuad as kn } from "three/addons/postprocessing/Pass.js";
import { UnrealBloomPass as si } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass as gr } from "three/addons/postprocessing/ShaderPass.js";
import { FXAAShader as ni } from "three/addons/shaders/FXAAShader.js";
function xt(s) {
  let t = s >>> 0;
  return function () {
    (t |= 0), (t = (t + 1831565813) | 0);
    let e = Math.imul(t ^ (t >>> 15), 1 | t);
    return (e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e), ((e ^ (e >>> 14)) >>> 0) / 4294967296;
  };
}
function Fs(s, t, e) {
  let n = (s * 374761393 + t * 668265263 + e * 2147483647) | 0;
  return (n = Math.imul(n ^ (n >>> 13), 1274126177)), ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
function ti(s, t, e, n) {
  let o = (s * 374761393 + t * 668265263 + e * 2246822519 + n * 3266489917) | 0;
  return (o = Math.imul(o ^ (o >>> 13), 1274126177)), ((o ^ (o >>> 16)) >>> 0) / 4294967296;
}
var ms = (s) => s * s * s * (s * (s * 6 - 15) + 10),
  je = (s, t, e) => s + (t - s) * e;
function re(s, t, e = 256, n = 1) {
  let o = Math.floor(s),
    r = Math.floor(t),
    a = s - o,
    i = t - r,
    h = e,
    l = ((o % h) + h) % h,
    c = ((r % h) + h) % h,
    u = (l + 1) % h,
    d = (c + 1) % h,
    p = ms(a),
    f = ms(i);
  return je(je(Fs(l, c, n), Fs(u, c, n), p), je(Fs(l, d, n), Fs(u, d, n), p), f);
}
function Ye(s, t, { octaves: e = 5, period: n = 8, seed: o = 1, gain: r = 0.5, lac: a = 2 } = {}) {
  let i = 0.5,
    h = 0,
    l = 0,
    c = 1;
  for (let u = 0; u < e; u++) (h += i * re(s * c, t * c, n * c, o + u * 17)), (l += i), (i *= r), (c *= a);
  return h / l;
}
function cr(s, t, e, n = 7) {
  let o = Math.floor(s),
    r = Math.floor(t),
    a = Math.floor(e),
    i = s - o,
    h = t - r,
    l = e - a,
    c = ms(i),
    u = ms(h),
    d = ms(l),
    p = (m, b, S) => ti(o + m, r + b, a + S, n);
  return (
    je(
      je(je(p(0, 0, 0), p(1, 0, 0), c), je(p(0, 1, 0), p(1, 1, 0), c), u),
      je(je(p(0, 0, 1), p(1, 0, 1), c), je(p(0, 1, 1), p(1, 1, 1), c), u),
      d,
    ) *
      2 -
    1
  );
}
function ao(s, t, e, n = 3, o = 7) {
  let r = 0.5,
    a = 0,
    i = 0,
    h = 1;
  for (let l = 0; l < n; l++) (a += r * cr(s * h, t * h, e * h, o + l * 31)), (i += r), (r *= 0.5), (h *= 2.03);
  return a / i;
}
function Ht(s, t = 3) {
  return cr(s, t * 1.37, t * 0.71, t);
}
var ze = (s, t = 0, e = 1) => Math.min(e, Math.max(t, s)),
  Rt = (s, t, e) => {
    let n = ze((e - s) / (t - s));
    return n * n * (3 - 2 * n);
  };
var Te = (s, t, e, n) => je(s, t, 1 - Math.exp(-e * n));
import * as ie from "three";
var Hn = 4;
function lr(s) {
  Hn = s;
}
function Mn(s, t, e, n = [1, 1]) {
  let o = new ie.DataTexture(s, t, t, ie.RGBAFormat);
  return (
    (o.wrapS = o.wrapT = ie.RepeatWrapping),
    o.repeat.set(n[0], n[1]),
    (o.generateMipmaps = !0),
    (o.minFilter = ie.LinearMipmapLinearFilter),
    (o.magFilter = ie.LinearFilter),
    (o.anisotropy = Hn),
    e && (o.colorSpace = ie.SRGBColorSpace),
    (o.needsUpdate = !0),
    o
  );
}
function io(s, { heightFn: t, colorFn: e, roughFn: n, normalStrength: o = 2, repeat: r = [1, 1] }) {
  let a = s * s,
    i = new Float32Array(a);
  for (let u = 0; u < s; u++) for (let d = 0; d < s; d++) i[u * s + d] = t(d / s, u / s);
  let h = new Uint8Array(a * 4),
    l = new Uint8Array(a * 4),
    c = new Uint8Array(a * 4);
  for (let u = 0; u < s; u++)
    for (let d = 0; d < s; d++) {
      let p = u * s + d,
        f = d / s,
        m = u / s,
        b = i[p],
        S = e(f, m, b);
      (h[p * 4] = ze(S[0]) * 255), (h[p * 4 + 1] = ze(S[1]) * 255), (h[p * 4 + 2] = ze(S[2]) * 255), (h[p * 4 + 3] = 255);
      let M = n ? n(f, m, b) : 0.8;
      (l[p * 4] = l[p * 4 + 1] = l[p * 4 + 2] = ze(M) * 255), (l[p * 4 + 3] = 255);
      let g = i[u * s + ((d - 1 + s) % s)],
        T = i[u * s + ((d + 1) % s)],
        R = i[((u - 1 + s) % s) * s + d],
        v = i[((u + 1) % s) * s + d],
        E = ((g - T) * o * s) / 256,
        w = ((v - R) * o * s) / 256,
        k = 1,
        A = Math.hypot(E, w, k);
      (E /= A),
        (w /= A),
        (k /= A),
        (c[p * 4] = (E * 0.5 + 0.5) * 255),
        (c[p * 4 + 1] = (w * 0.5 + 0.5) * 255),
        (c[p * 4 + 2] = (k * 0.5 + 0.5) * 255),
        (c[p * 4 + 3] = 255);
    }
  return { map: Mn(h, s, !0, r), roughnessMap: Mn(l, s, !1, r), normalMap: Mn(c, s, !1, r) };
}
var Rn = new Map();
function Xe(s, t) {
  return Rn.has(s) || Rn.set(s, t()), Rn.get(s);
}
function Es(s = 512, t = 3, e = [0.42, 0.4, 0.38]) {
  return Xe(`concrete2${s}${t}`, () =>
    io(s, {
      heightFn: (n, o) => {
        let r = Ye(n * 3, o * 3, { octaves: 5, period: 3, seed: t }),
          a = re(n * 3, o * 260, 3, t + 7),
          i = re(n * 220, o * 220, 220, t + 9),
          h = re(n * 40, o * 40, 40, t + 4),
          l = h > 0.93 ? (h - 0.93) * 5 : 0;
        return r * 0.25 + a * 0.1 + i * 0.12 - l * 0.35;
      },
      colorFn: (n, o, r) => {
        let a = Ye(n * 2, o * 2, { octaves: 4, period: 2, seed: t + 2 }),
          i = Ye(n * 5, o * 5, { octaves: 3, period: 5, seed: t + 5 }),
          h = re(n * 300, o * 300, 300, t + 11),
          l = 0.8 + (a - 0.5) * 0.1 + (r - 0.3) * 0.18 - Math.max(0, i - 0.68) * 0.35;
        return h > 0.82 ? (l *= 0.88) : h < 0.12 && (l *= 1.06), [e[0] * l, e[1] * l, e[2] * l];
      },
      roughFn: (n, o, r) => 0.8 + (1 - r) * 0.12,
      normalStrength: 2.2,
    }),
  );
}
function hr(s = 512, t = 5, e = [0.3, 0.22, 0.16]) {
  return Xe(`wood${s}${t}`, () =>
    io(s, {
      heightFn: (n, o) => {
        let r = Ye(n * 2, o * 8, { octaves: 3, period: 2, seed: t }) * 6,
          a = Math.sin((o * 40 + r) * Math.PI),
          i = re(n * 8, o * 240, 8, t + 3);
        return 0.5 + a * 0.18 + i * 0.25;
      },
      colorFn: (n, o, r) => {
        let a = 0.55 + r * 0.6;
        return [e[0] * a, e[1] * a, e[2] * a];
      },
      roughFn: (n, o, r) => 0.7 + (1 - r) * 0.2,
      normalStrength: 1.8,
    }),
  );
}
function Sn(s = 512, t = 8, e = [0.78, 0.76, 0.72], n = 6) {
  return Xe(`siding${s}${t}${n}`, () =>
    io(s, {
      heightFn: (o, r) => {
        let a = (r * n) % 1,
          i = a < 0.06 ? (a / 0.06) * 0.3 : 0.3 + (a - 0.06) * 0.7,
          h = re(o * 6, r * 220, 6, t) * 0.05;
        return i + h;
      },
      colorFn: (o, r, a) => {
        let h = (r * n) % 1 < 0.05 ? 0.45 : 1,
          c = (0.82 - Ye(o * 4, r * 4, { octaves: 3, period: 4, seed: t + 1 }) * 0.25) * h;
        return [e[0] * c, e[1] * c, e[2] * c];
      },
      roughFn: () => 0.62,
      normalStrength: 5,
    }),
  );
}
function dr(s = 512, t = 11) {
  let e = xt(t),
    n = Array.from({ length: 256 }, () => 0.62 + e() * 0.5),
    o = Array.from({ length: 64 }, () => e()),
    r = Array.from({ length: 256 }, () => 0.7 + e() * 0.6),
    a = 10,
    i = 8,
    h = (l, c) => {
      let u = Math.floor(c * a),
        d = l * i + o[u & 63] * i,
        p = Math.floor(d),
        f = d - p,
        m = r[(u * 31 + p) & 255];
      return { r: u, c: p, f: f / Math.min(1, m), b: (c * a) % 1 };
    };
  return Xe(`shingles2${s}${t}`, () =>
    io(s, {
      heightFn: (l, c) => {
        let u = h(l, c),
          d = u.f < 0.025 || u.f > 0.995 ? 0.25 : 1,
          p = re(l * 260, c * 260, 260, t) * 0.22;
        return u.b * 0.7 * d + p;
      },
      colorFn: (l, c, u) => {
        let d = h(l, c),
          p = n[(d.r * 13 + d.c * 7) & 255],
          f = d.b < 0.14 ? 0.55 + d.b * 3 : 1,
          m = 0.82 + re(l * 420, c * 420, 420, t + 3) * 0.36,
          b = p * f * m * (0.62 + u * 0.45);
        return [0.205 * b, 0.195 * b, 0.19 * b];
      },
      roughFn: () => 0.92,
      normalStrength: 4,
    }),
  );
}
function ur(s = 256, t = 17) {
  return Xe(`paper2${s}${t}`, () =>
    io(s, {
      heightFn: (e, n) => Ye(e * 4, n * 30, { octaves: 4, period: 4, seed: t }),
      colorFn: (e, n, o) => {
        let r = Ye(e * 2, n * 12, { octaves: 3, period: 2, seed: t + 5 }),
          a = r > 0.55 ? [0.64, 0.61, 0.55] : r > 0.42 ? [0.5, 0.46, 0.41] : [0.37, 0.34, 0.3],
          i = 0.8 + o * 0.4;
        return [a[0] * i, a[1] * i, a[2] * i];
      },
      roughFn: () => 0.95,
      normalStrength: 2,
    }),
  );
}
function pr(s = 256, t = 19) {
  return Xe(`hair${s}${t}`, () =>
    io(s, {
      heightFn: (e, n) => re(e * 120, n * 12, 120, t) * 0.7 + re(e * 240, n * 40, 240, t + 1) * 0.3,
      colorFn: (e, n, o) => [0.75 + o * 0.25, 0.75 + o * 0.25, 0.75 + o * 0.25],
      roughFn: (e, n, o) => 0.45 + o * 0.4,
      normalStrength: 1.6,
    }),
  );
}
function Ls({ size: s = 512, tint: t = "rgba(70,40,25,0.55)", vein: e = "rgba(30,18,12,0.95)", seed: n = 23, cells: o = 7 } = {}) {
  return Xe(`wing${s}${n}${t}`, () => {
    let r = document.createElement("canvas");
    (r.width = s), (r.height = s / 2);
    let a = r.getContext("2d"),
      i = r.width,
      h = r.height,
      l = xt(n),
      c = a.createLinearGradient(0, 0, 0, h);
    c.addColorStop(0, t),
      c.addColorStop(1, t.replace(/[\d.]+\)$/, "0.25)")),
      (a.fillStyle = c),
      a.fillRect(0, 0, i, h),
      (a.strokeStyle = e),
      (a.lineCap = "round"),
      (a.lineWidth = 5),
      a.beginPath(),
      a.moveTo(0, 4),
      a.lineTo(i, 6),
      a.stroke();
    let u = [];
    for (let p = 0; p < 5; p++) {
      let f = 10 + (p * (h - 20)) / 5,
        m = [];
      (a.lineWidth = 2.6 - p * 0.35), a.beginPath(), a.moveTo(0, h * 0.15 + p * 2);
      for (let b = 0; b <= i; b += i / 8) {
        let S = h * 0.12 + f * (0.4 + 0.6 * (b / i)) + (l() - 0.5) * 6;
        m.push([b, S]), a.lineTo(b, S);
      }
      a.stroke(), u.push(m);
    }
    a.lineWidth = 1.5;
    for (let p = 0; p < u.length - 1; p++)
      for (let f = 0; f < o; f++) {
        let m = 1 + Math.floor(l() * 7),
          b = u[p][m],
          S = u[p + 1][Math.min(8, m + (l() > 0.5 ? 1 : 0))];
        a.beginPath(), a.moveTo(b[0], b[1]), a.lineTo(S[0], S[1]), a.stroke();
      }
    (a.fillStyle = e), a.beginPath(), a.ellipse(i * 0.7, 9, i * 0.05, 5, 0, 0, Math.PI * 2), a.fill();
    let d = new ie.CanvasTexture(r);
    return (d.colorSpace = ie.SRGBColorSpace), (d.anisotropy = Hn), d;
  });
}
function fr(s = 64) {
  return Xe(`dot${s}`, () => {
    let t = document.createElement("canvas");
    t.width = t.height = s;
    let e = t.getContext("2d"),
      n = e.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    n.addColorStop(0, "rgba(255,255,255,1)"),
      n.addColorStop(0.35, "rgba(255,255,255,0.55)"),
      n.addColorStop(1, "rgba(255,255,255,0)"),
      (e.fillStyle = n),
      e.fillRect(0, 0, s, s);
    let o = new ie.CanvasTexture(t);
    return (o.colorSpace = ie.SRGBColorSpace), o;
  });
}
function mr(s = 512, t = 31) {
  return Xe(`lawn2${s}${t}`, () =>
    io(s, {
      heightFn: (e, n) =>
        re(e * 260, n * 260, 260, t) * 0.55 +
        re(e * 90, n * 90, 90, t + 5) * 0.25 +
        Ye(e * 6, n * 6, { octaves: 3, period: 6, seed: t + 1 }) * 0.2,
      colorFn: (e, n, o) => {
        let r = Ye(e * 3, n * 3, { octaves: 4, period: 3, seed: t + 2 }),
          a = Math.max(0, r - 0.6) * 1.1,
          i = 0.74 + o * 0.32;
        return [(0.085 + a * 0.07) * i, (0.155 + a * 0.02) * i, (0.06 + a * 0.015) * i];
      },
      roughFn: () => 0.95,
      normalStrength: 1.6,
    }),
  );
}
function Er(s = 512, t = 37) {
  return Xe(`bark${s}${t}`, () =>
    io(s, {
      heightFn: (e, n) =>
        Math.abs(Math.sin((e * 18 + Ye(e * 4, n * 2, { octaves: 3, period: 4, seed: t }) * 3) * Math.PI)) * 0.7 +
        re(e * 90, n * 30, 90, t + 1) * 0.3,
      colorFn: (e, n, o) => {
        let r = 0.35 + o * 0.6;
        return [0.27 * r, 0.2 * r, 0.15 * r];
      },
      roughFn: () => 0.95,
      normalStrength: 5,
    }),
  );
}
function wr(s = 512, t = 41) {
  let e = xt(t);
  return Xe(`mulch${s}${t}`, () =>
    io(s, {
      heightFn: (n, o) => {
        let r = re(n * 60, o * 14, 60, t),
          a = re(n * 14, o * 60, 14, t + 3);
        return Math.max(r, a) * 0.8 + re(n * 200, o * 200, 200, t + 5) * 0.2;
      },
      colorFn: (n, o, r) => {
        let a = 0.25 + r * 0.7;
        return [0.24 * a, 0.14 * a, 0.09 * a];
      },
      roughFn: () => 0.9,
      normalStrength: 5,
    }),
  );
}
yt.ShaderChunk.opaque_fragment.includes("hdrGuard") ||
  (yt.ShaderChunk.opaque_fragment += `
/* hdrGuard */ gl_FragColor.rgb = min(max(gl_FragColor.rgb, vec3(0.0)), vec3(512.0));`);
var ri = {
    uniforms: {
      tColor: { value: null },
      tDepth: { value: null },
      tAO: { value: null },
      aoOn: { value: 0 },
      near: { value: 0.1 },
      far: { value: 1e3 },
      focus: { value: 5 },
      range: { value: 2 },
      maxBlur: { value: 6 },
      resolution: { value: new yt.Vector2(1, 1) },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader: `
    precision highp float;
    uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tAO; uniform float aoOn;
    uniform float near, far, focus, range, maxBlur; uniform vec2 resolution;
    float aoAt(vec2 uv){ if (aoOn < 0.5) return 1.; vec2 t = 2. / resolution; float s = 0.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) s += texture2D(tAO, uv + vec2(float(x), float(y)) * t).x; return s / 9.; }
    varying vec2 vUv;
    float viewZ(float d){ float z = d*2.-1.; return (2.*near*far)/(far+near - z*(far-near)); }
    float coc(vec2 uv){ float z = viewZ(texture2D(tDepth, uv).x); float c = clamp((abs(z-focus) - range*0.25)/range, 0., 1.); return c >= 0. ? c : 0.; }
    // no NaN or overflow ever leaves this pass (comparisons with NaN are false)
    vec4 clean(vec4 c){ c.rgb = min(c.rgb, vec3(512.)); return vec4(c.r >= 0. ? c.r : 0., c.g >= 0. ? c.g : 0., c.b >= 0. ? c.b : 0., 1.); }
    void main(){
      float c0 = coc(vUv);
      vec4 base = clean(texture2D(tColor, vUv));
      float ao = aoAt(vUv); ao = ao >= 0. && ao <= 1. ? ao : 1.;
      if (c0 < 0.02 || maxBlur < 0.5) { gl_FragColor = vec4(base.rgb * ao, base.a); return; }
      vec4 sum = base; float wsum = 1.;
      float r = c0 * maxBlur;
      const float GA = 2.39996323;
      // the spiral is turned by a different amount at every pixel, so a wide blur resolves into
      // fine grain instead of ghost copies of every edge
      float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float rot = jit * 6.2831853;
      for (int i = 1; i < TAPS; i++) {
        float fi = float(i);
        float rr = sqrt((fi - 0.5 + (jit - 0.5) * 0.6) / float(TAPS - 1)) * r;
        vec2 o = vec2(cos(fi*GA + rot), sin(fi*GA + rot)) * rr / resolution;
        float cs = coc(vUv + o);
        float w = smoothstep(0., 1., cs * maxBlur - rr + 1.);
        vec4 s = clean(texture2D(tColor, vUv + o));
        float lum = dot(s.rgb, vec3(.299,.587,.114));
        w *= 1. + smoothstep(1.4, 5., lum) * 2.;
        sum += s * w; wsum += w;
      }
      vec4 o = clean(sum / wsum); gl_FragColor = vec4(o.rgb * ao, 1.);
    }`,
  },
  ai = {
    uniforms: {
      tDepth: { value: null },
      projInv: { value: new yt.Matrix4() },
      proj: { value: new yt.Matrix4() },
      radius: { value: 20 },
      strength: { value: 0.9 },
      resolution: { value: new yt.Vector2(1, 1) },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader: `
    precision highp float;
    uniform sampler2D tDepth; uniform mat4 projInv, proj; uniform float radius, strength; uniform vec2 resolution;
    varying vec2 vUv;
    vec3 P(vec2 uv){ float d = texture2D(tDepth, uv).x; vec4 p = projInv * vec4(uv * 2. - 1., d * 2. - 1., 1.); return p.xyz / p.w; }
    void main(){
      float d0 = texture2D(tDepth, vUv).x;
      if (d0 >= 0.9999) { gl_FragColor = vec4(1.); return; }
      vec3 p = P(vUv);
      vec2 px = 1. / resolution;
      vec3 r1 = P(vUv + vec2(px.x, 0.)) - p, l1 = p - P(vUv - vec2(px.x, 0.));
      vec3 u1 = P(vUv + vec2(0., px.y)) - p, d1 = p - P(vUv - vec2(0., px.y));
      vec3 dx = abs(r1.z) < abs(l1.z) ? r1 : l1, dy = abs(u1.z) < abs(d1.z) ? u1 : d1;
      vec3 cr = cross(dx, dy); float cl = length(cr);
      if (!(cl > 1e-12)) { gl_FragColor = vec4(1.); return; }
      vec3 n = cr / cl;
      // screen-space radius of the world radius at this depth
      vec4 e = proj * vec4(p + vec3(radius, 0., 0.), 1.); vec4 c = proj * vec4(p, 1.);
      float rs = abs(e.x / e.w - c.x / c.w) * 0.5;
      if (rs * resolution.x < 1.5) { gl_FragColor = vec4(1.); return; }
      float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float occ = 0.;
      for (int i = 0; i < 12; i++) {
        float fi = float(i) + noise;
        float ang = fi * 2.39996323 + noise * 6.2831853;
        float rr = sqrt((fi + 0.5) / 12.) * rs;
        vec2 o = vec2(cos(ang), sin(ang)) * rr * vec2(1., resolution.x / resolution.y);
        vec3 v = P(vUv + o) - p;
        float dist = length(v);
        occ += max(0., dot(n, v) / (dist + 1e-4) - 0.12) * (1. - smoothstep(radius * 0.6, radius * 1.4, dist));
      }
      float ao = clamp(1. - strength * occ / 12. * 1.6, 0., 1.);
      gl_FragColor = vec4(vec3(ao >= 0. && ao <= 1. ? ao : 1.), 1.);
    }`,
  },
  ii = {
    uniforms: { tDepth: { value: null }, tColor: { value: null }, sunUV: { value: new yt.Vector2(0.5, 0.5) }, aspect: { value: 1 } },
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader: `
    precision highp float;
    uniform sampler2D tDepth, tColor; uniform vec2 sunUV; uniform float aspect; varying vec2 vUv;
    void main(){
      vec2 toSun = sunUV - vUv;
      float dist = length(toSun * vec2(aspect, 1.));
      vec2 st = toSun / 24. * 0.92;
      float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float sum = 0., w = 1., ws = 0.;
      for (int i = 0; i < 24; i++) {
        vec2 q = vUv + st * (float(i) + j);
        float inside = step(0., q.x) * step(q.x, 1.) * step(0., q.y) * step(q.y, 1.);
        float sky = step(0.99999, texture2D(tDepth, q).x) * inside;
        float lum = dot(texture2D(tColor, q).rgb, vec3(0.3, 0.59, 0.11));
        sum += sky * min(lum, 3.) * w; ws += w; w *= 0.955;
      }
      float s = sum / ws * exp(-dist * 1.4);
      gl_FragColor = vec4(vec3(s >= 0. && s < 100. ? s : 0.), 1.);
    }`,
  },
  ci = {
    uniforms: {
      tDiffuse: { value: null },
      tShafts: { value: null },
      shaftOn: { value: 0 },
      shaftCol: { value: new yt.Color(1, 0.8, 0.5) },
      time: { value: 0 },
      vignette: { value: 0.6 },
      grain: { value: 0.018 },
      ca: { value: 25e-5 },
      aspect: { value: 1 },
      fade: { value: 1 },
      exposure: { value: 1 },
      warm: { value: 0 },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `
    precision highp float;
    uniform sampler2D tDiffuse, tShafts; uniform float shaftOn; uniform vec3 shaftCol;
    uniform float time, vignette, grain, ca, aspect, fade, exposure, warm; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + fract(time)*7.13) * 43758.5453); }
    vec3 neutral(vec3 c){
      const float S = 0.76, D = 0.15;
      float x = min(c.r, min(c.g, c.b));
      c -= x < 0.08 ? x - 6.25 * x * x : 0.04;
      float peak = max(c.r, max(c.g, c.b));
      if (peak < S) return c;
      float d = 1. - S, np = 1. - d * d / (peak + d - S);
      c *= np / peak;
      return mix(c, vec3(np), 1. - 1. / (D * (peak - np) + 1.));
    }
    vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - 0.055, step(vec3(0.0031308), c)); }
    void main(){
      vec2 d = vUv - .5;
      float r2 = dot(d*vec2(aspect,1.), d*vec2(aspect,1.));
      vec2 off = d * ca * (1. + r2*3.);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - off).b;
      if (shaftOn > 0.001) col += texture2D(tShafts, vUv).r * shaftCol * shaftOn;
      col = max(col, 0.);
      col *= mix(.3, 1., smoothstep(1.3, .2, r2 * vignette * 1.5));
      col = clamp(neutral(col * exposure), 0., 1.);
      // grade: shadows toward teal and highlights toward amber at golden hour, cooler at blue hour
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 lo = mix(vec3(0.93, 0.98, 1.09), vec3(0.94, 1.0, 1.06), warm);
      vec3 hi = mix(vec3(1.0, 0.99, 0.98), vec3(1.07, 1.0, 0.89), warm);
      col *= mix(lo, hi, smoothstep(0.04, 0.55, l));
      col = srgb(clamp(col, 0., 1.));
      // a gentle filmic S-curve and a little more colour
      col = mix(col, col * col * (3. - 2. * col), 0.16);
      float y = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(y), col, 1.05 + 0.07 * warm);
      col += (h(vUv * 913.) - .5) * grain * (0.35 + 0.65 * (1. - y));
      // per-channel triangular dither of about one 8-bit step, so smooth skies never band
      col += (vec3(h(vUv * 517.3), h(vUv * 731.9 + 3.1), h(vUv * 619.7 + 7.7)) + vec3(h(vUv * 377.1 + 1.3), h(vUv * 823.3 + 5.9), h(vUv * 451.9 + 2.2)) - 1.) / 255.;
      gl_FragColor = vec4(clamp(col, 0., 1.) * fade, 1.);
    }`,
  },
  zn = class extends oi {
    constructor(t) {
      super(),
        (this.engine = t),
        (this.dofQuad = new kn(new yt.ShaderMaterial({ ...ri, defines: { TAPS: t.quality?.mobile ? 16 : 28 } }))),
        (this.aoQuad = new kn(new yt.ShaderMaterial(ai))),
        (this.shaftQuad = new kn(new yt.ShaderMaterial(ii))),
        (this.needsSwap = !0);
    }
    render(t, e) {
      let n = this.engine,
        o = n.mainTarget;
      t.setRenderTarget(o), t.clear(), t.render(n.scene, n.camera);
      let r = n.quality.ao && n.ao.enabled;
      if (r) {
        let h = Math.max(1, o.width >> 1),
          l = Math.max(1, o.height >> 1);
        this.aoTarget
          ? (this.aoTarget.width !== h || this.aoTarget.height !== l) && this.aoTarget.setSize(h, l)
          : (this.aoTarget = new yt.WebGLRenderTarget(h, l, { type: yt.UnsignedByteType, depthBuffer: !1 }));
        let c = this.aoQuad.material.uniforms;
        (c.tDepth.value = o.depthTexture),
          c.projInv.value.copy(n.camera.projectionMatrixInverse),
          c.proj.value.copy(n.camera.projectionMatrix),
          (c.radius.value = n.ao.radius),
          (c.strength.value = n.ao.strength),
          c.resolution.value.set(h, l),
          t.setRenderTarget(this.aoTarget),
          this.aoQuad.render(t);
      }
      let a = n.shafts;
      if (n.quality.shafts && a.strength > 0.01) {
        let h = Math.max(1, o.width >> 2),
          l = Math.max(1, o.height >> 2);
        this.shaftTarget
          ? (this.shaftTarget.width !== h || this.shaftTarget.height !== l) && this.shaftTarget.setSize(h, l)
          : (this.shaftTarget = new yt.WebGLRenderTarget(h, l, { type: yt.HalfFloatType, depthBuffer: !1 }));
        let c = this.shaftQuad.material.uniforms;
        (c.tDepth.value = o.depthTexture),
          (c.tColor.value = o.texture),
          c.sunUV.value.set(a.x, a.y),
          (c.aspect.value = o.width / o.height),
          t.setRenderTarget(this.shaftTarget),
          this.shaftQuad.render(t),
          (n.shaftTexture = this.shaftTarget.texture);
      } else n.shaftTexture = null;
      t.setRenderTarget(this.renderToScreen ? null : e);
      let i = this.dofQuad.material.uniforms;
      (i.tColor.value = o.texture),
        (i.tDepth.value = o.depthTexture),
        (i.tAO.value = r ? this.aoTarget.texture : null),
        (i.aoOn.value = r ? 1 : 0),
        (i.near.value = n.camera.near),
        (i.far.value = n.camera.far),
        (i.focus.value = n.dof.focus),
        (i.range.value = n.dof.range),
        (i.maxBlur.value = n.dof.enabled && n.quality.dof ? n.dof.maxBlur * n.pixelRatio : 0),
        i.resolution.value.set(o.width, o.height),
        this.dofQuad.render(t);
    }
  };
function xr({ budgetMs: s = 250 } = {}) {
  let t = document.createElement("canvas");
  t.width = t.height = 512;
  let e = t.getContext("webgl2", { antialias: !1, powerPreference: "high-performance", preserveDrawingBuffer: !1 });
  if (!e) return { ms: 1 / 0, renderer: "" };
  let n = (b, S) => {
      let M = e.createShader(b);
      return e.shaderSource(M, S), e.compileShader(M), M;
    },
    o = e.createProgram();
  if (
    (e.attachShader(
      o,
      n(
        e.VERTEX_SHADER,
        `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`,
      ),
    ),
    e.attachShader(
      o,
      n(
        e.FRAGMENT_SHADER,
        `#version 300 es
    precision highp float; uniform float t; out vec4 o;
    void main(){
      vec2 u = gl_FragCoord.xy / 512.; vec3 a = vec3(u, t);
      for (int i = 0; i < 160; i++) { a = sin(a.yzx * 1.7 + a * 0.9 + float(i) * 0.013) * 0.97 + cos(a.zxy * 2.3) * 0.21; }
      o = vec4(a * 0.5 + 0.5, 1.);
    }`,
      ),
    ),
    e.linkProgram(o),
    !e.getProgramParameter(o, e.LINK_STATUS))
  )
    return { ms: 1 / 0, renderer: "" };
  e.useProgram(o);
  let r = e.createBuffer();
  e.bindBuffer(e.ARRAY_BUFFER, r), e.bufferData(e.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), e.STATIC_DRAW);
  let a = e.getAttribLocation(o, "p");
  e.enableVertexAttribArray(a), e.vertexAttribPointer(a, 2, e.FLOAT, !1, 0, 0);
  let i = e.getUniformLocation(o, "t"),
    h = new Uint8Array(4),
    l = (b) => {
      e.uniform1f(i, b * 0.37), e.drawArrays(e.TRIANGLES, 0, 3), e.readPixels(0, 0, 1, 1, e.RGBA, e.UNSIGNED_BYTE, h);
    },
    c = performance.now();
  l(0), l(1);
  let u = performance.now() - c,
    d = 0;
  if (((c = performance.now()), u < s)) for (; d < 12 && performance.now() - c < s; ) l(2 + d++);
  let p = d ? (performance.now() - c) / d : 1 / 0,
    f = e.getExtension("WEBGL_debug_renderer_info"),
    m = f ? e.getParameter(f.UNMASKED_RENDERER_WEBGL) : e.getParameter(e.RENDERER);
  return e.getExtension("WEBGL_lose_context")?.loseContext(), { ms: p, renderer: String(m || "") };
}
function Cn({ tier: s = null, gpu: t = null } = {}) {
  let e = window.innerWidth,
    n =
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)) ||
      e < 760,
    o = navigator.deviceMemory || (n ? 6 : 8),
    r = s;
  if (!r) {
    let i = t ? t.ms : 1 / 0,
      h = t && /Apple/i.test(t.renderer);
    (r = i <= (h ? 12 : 8) ? "high" : i <= (h ? 24 : 18) ? "mid" : "low"), o <= 3 && r === "high" && (r = "mid");
  }
  let a = {
    desktop: {
      high: { maxDpr: 2, samples: 4, bloom: !0, dof: !0, ao: !0, shafts: !0, density: 1, texSize: 1024, shadowSize: 2048 },
      mid: { maxDpr: 1.5, samples: 4, bloom: !0, dof: !0, ao: !0, shafts: !0, density: 0.8, texSize: 1024, shadowSize: 2048 },
      low: { maxDpr: 1.25, samples: 2, bloom: !0, dof: !1, ao: !1, shafts: !0, density: 0.6, texSize: 1024, shadowSize: 1024 },
    },
    mobile: {
      high: { maxDpr: 2, samples: 4, bloom: !0, dof: !0, ao: !0, shafts: !0, density: 0.85, texSize: 1024, shadowSize: 2048 },
      mid: { maxDpr: 1.5, samples: 2, bloom: !0, dof: !0, ao: !1, shafts: !0, density: 0.6, texSize: 1024, shadowSize: 2048 },
      low: { maxDpr: 1, samples: 0, bloom: !1, dof: !1, ao: !1, shafts: !1, density: 0.4, texSize: 512, shadowSize: 1024 },
    },
  }[n ? "mobile" : "desktop"][r];
  return {
    mobile: n,
    tier: r,
    mem: o,
    gpu: t,
    low: r === "low",
    light: n && r !== "high",
    minDpr: 0.6,
    shadows: !0,
    fxaa: a.samples === 0,
    ...a,
  };
}
var Bs = class {
  constructor(t, { quality: e = Cn() } = {}) {
    (this.canvas = t),
      (this.quality = e),
      (this.renderer = new yt.WebGLRenderer({ canvas: t, antialias: !1, powerPreference: "high-performance", alpha: !1, stencil: !1 }));
    let n = this.renderer;
    (n.toneMapping = yt.NeutralToneMapping),
      (this.exposureScale = 0.88),
      (n.toneMappingExposure = 1),
      (n.outputColorSpace = yt.SRGBColorSpace),
      (n.shadowMap.enabled = e.shadows),
      (n.shadowMap.type = yt.PCFSoftShadowMap),
      (n.info.autoReset = !1),
      (this.lostHooks = []),
      t.addEventListener("webglcontextlost", (o) => {
        o.preventDefault(), (this.lost = !0), this.stop();
        for (let r of this.lostHooks) r();
      }),
      document.addEventListener("visibilitychange", () => {
        document.hidden ? this.stop() : this.started && !this.lost && this.start();
      }),
      (this.degradeLevel = 0),
      (this.degradeHooks = []),
      lr(Math.min(8, n.capabilities.getMaxAnisotropy())),
      (this.pixelRatio = Math.min(window.devicePixelRatio || 1, e.maxDpr)),
      (this.scene = new yt.Scene()),
      (this.camera = new yt.PerspectiveCamera(32, 1, 0.3, 6e4)),
      (this.dof = { enabled: !0, focus: 10, range: 2, maxBlur: 6 }),
      (this.ao = { enabled: !0, radius: 20, strength: 0.9 }),
      (this.shafts = { x: 0.5, y: 0.5, strength: 0, color: new yt.Color(1, 0.8, 0.5) }),
      (this.grade = { warm: 0 }),
      (this.shaftTexture = null),
      (this.time = 0),
      (this.frameHooks = []),
      (this.adaptive = !0),
      (this.paused = !1),
      (this._ft = []),
      (this._lastAdapt = 0),
      (this.stats = { frames: 0, cpuMs: [], dt: [] }),
      (this.composer = new ei(n)),
      (this.scenePass = new zn(this)),
      this.composer.addPass(this.scenePass),
      e.bloom && ((this.bloom = new si(new yt.Vector2(256, 256), 0.28, 0.5, 0.9)), this.composer.addPass(this.bloom)),
      (this.finalPass = new gr(ci)),
      this.composer.addPass(this.finalPass),
      e.fxaa && ((this.fxaa = new gr(ni)), this.composer.addPass(this.fxaa)),
      this.resize(),
      window.addEventListener("resize", () => this.resize());
  }
  resize() {
    if (this.raf) {
      this._resizePending = !0;
      return;
    }
    this._applyResize();
  }
  _applyResize() {
    (this._resizePending = !1),
      (this.width = window.innerWidth),
      (this.height = window.innerHeight),
      this.renderer.setPixelRatio(this.pixelRatio),
      this.renderer.setSize(this.width, this.height, !1),
      this.composer.setPixelRatio(this.pixelRatio),
      this.composer.setSize(this.width, this.height),
      this.bloom && this.bloom.setSize(this.width * this.pixelRatio * 0.5, this.height * this.pixelRatio * 0.5),
      (this.finalPass.uniforms.aspect.value = this.width / this.height),
      this.fxaa &&
        this.fxaa.material.uniforms.resolution.value.set(1 / (this.width * this.pixelRatio), 1 / (this.height * this.pixelRatio));
    let t = Math.max(1, Math.floor(this.width * this.pixelRatio)),
      e = Math.max(1, Math.floor(this.height * this.pixelRatio));
    this.mainTarget
      ? ((this.mainTarget.depthTexture.image.width = t), (this.mainTarget.depthTexture.image.height = e), this.mainTarget.setSize(t, e))
      : (this.mainTarget = new yt.WebGLRenderTarget(t, e, {
          type: yt.HalfFloatType,
          samples: this.quality.samples,
          depthTexture: new yt.DepthTexture(t, e),
        })),
      (this.camera.aspect = this.width / this.height),
      this.camera.updateProjectionMatrix();
    for (let n of this.resizeHooks || []) n(this.width, this.height);
  }
  onResize(t) {
    (this.resizeHooks || (this.resizeHooks = [])).push(t);
  }
  onFrame(t) {
    this.frameHooks.push(t);
  }
  setPixelRatio(t) {
    (t = ze(t, this.quality.minDpr, this.quality.maxDpr)),
      !(Math.abs(t - this.pixelRatio) < 0.05) && ((this.pixelRatio = t), this.resize());
  }
  stop() {
    this.raf && cancelAnimationFrame(this.raf), (this.raf = null);
  }
  summary() {
    let t = this.stats,
      e = (h) => [...h].sort((l, c) => l - c),
      n = (h, l) => (h.length ? h[Math.min(h.length - 1, Math.floor(h.length * l))] : 0),
      o = e(t.dt),
      r = e(t.cpuMs),
      a = this.renderer.info,
      i = t.dt.reduce((h, l) => h + l, 0);
    return {
      frames: t.frames,
      sampled: o.length,
      fpsMean: i ? t.dt.length / i : 0,
      frameMs: { p50: n(o, 0.5) * 1e3, p95: n(o, 0.95) * 1e3, p99: n(o, 0.99) * 1e3, max: (o[o.length - 1] || 0) * 1e3 },
      cpuMs: { p50: n(r, 0.5), p95: n(r, 0.95), p99: n(r, 0.99), max: r[r.length - 1] || 0 },
      longFrames: t.dt.filter((h) => h > 1 / 30).length,
      drawCalls: a.render.calls,
      triangles: a.render.triangles,
      programs: a.programs ? a.programs.length : 0,
      textures: a.memory.textures,
      geometries: a.memory.geometries,
      pixelRatio: this.pixelRatio,
      width: this.width,
      height: this.height,
      tier: this.quality.tier,
      device: this.quality.mobile ? "phone/tablet" : "desktop",
      gpuTestMs: this.quality.gpu ? +this.quality.gpu.ms.toFixed(2) : null,
      gpu: this.quality.gpu?.renderer,
      degradeLevel: this.degradeLevel,
    };
  }
  onLost(t) {
    this.lostHooks.push(t);
  }
  onDegrade(t) {
    this.degradeHooks.push(t);
  }
  start() {
    if (this.raf || this.lost) return;
    this.started = !0;
    let t = performance.now(),
      e = (n) => {
        this.raf = requestAnimationFrame(e);
        let o = Math.min((n - t) / 1e3, 0.1);
        (t = n), this.frame(o);
      };
    this.raf = requestAnimationFrame(e);
  }
  frame(t) {
    let e = performance.now();
    this._resizePending && this._applyResize(), (this.time += t);
    for (let a of this.frameHooks) a(t, this.time);
    if (this.paused || this.renderEnabled === !1) {
      this.stats.cpuMs.push(performance.now() - e),
        this.stats.dt.push(t),
        this.stats.cpuMs.length > 600 && (this.stats.cpuMs.shift(), this.stats.dt.shift());
      return;
    }
    let n = this.finalPass.uniforms;
    (n.time.value = this.time),
      (n.exposure.value = this.renderer.toneMappingExposure),
      (n.warm.value = this.grade.warm),
      (n.shaftOn.value = this.shaftTexture ? this.shafts.strength : 0),
      (n.tShafts.value = this.shaftTexture),
      n.shaftCol.value.copy(this.shafts.color),
      this.renderer.info.reset(),
      this.composer.render(t);
    let o = performance.now() - e,
      r = this.stats;
    r.frames++, r.cpuMs.push(o), r.dt.push(t), r.cpuMs.length > 600 && (r.cpuMs.shift(), r.dt.shift()), this.adapt(t);
  }
  degrade() {
    this.degradeLevel++,
      this.degradeLevel === 1 && ((this._fxWas = { dof: this.dof.enabled, ao: this.ao.enabled }), (this.dof.enabled = !1), (this.ao.enabled = !1)),
      this.degradeLevel === 2 && this.bloom && ((this._bloomWas = this.bloom.enabled), (this.bloom.enabled = !1));
    for (let t of this.degradeHooks) t(this.degradeLevel);
  }
  /* Give back the last effect that was switched off (levels 1 and 2 only; level 3 thins the scene and stays). */
  restore() {
    if (this.degradeLevel === 2) this.bloom && (this.bloom.enabled = this._bloomWas ?? !0), this.degradeLevel--;
    else if (this.degradeLevel === 1) (this.dof.enabled = this._fxWas?.dof ?? !0), (this.ao.enabled = this._fxWas?.ao ?? !0), this.degradeLevel--;
    else return !1;
    return !0;
  }
  adapt(t) {
    if (!this.adaptive || this.time < (this.adaptiveDelay || 0)) return;
    let e = this._ft;
    if (this.adaptHold) {
      (e.length = 0), (this._holdUntil = this.time + 1);
      return;
    }
    if (this.time < (this._holdUntil || 0)) return;
    e.push(t);
    let n = this.quality.mobile;
    if (e.length < (n ? 50 : 90)) return;
    let o = [...e].sort((i, h) => i - h),
      r = o[Math.floor(o.length * 0.9)];
    if (((e.length = 0), this.time - this._lastAdapt < (n ? 1.2 : 2.5))) return;
    let a = Math.min(window.devicePixelRatio || 1, this.quality.maxDpr);
    if (n) {
      /* Phones. Three rules:
         1. A cut (lower resolution, or an effect off) is kept only if it made frames faster. If it
            did not, the device is being held to its pace by something else (a 30 fps limit in Low
            Power Mode, or a busy moment), so the cut is undone and that pace is accepted for a while.
         2. When frames are comfortably fast, quality comes back: resolution first, then the effects.
         3. A resolution that proved too heavy is avoided for a short while, not for the whole visit. */
      let i = this.time < (this._capUntil ?? 0) ? Math.min(a, this._cap) : a,
        c = this._cut;
      if (((this._cut = null), c && r > c.before * 0.88)) {
        c.res ? this.setPixelRatio(c.res) : this.restore(),
          (this._pace = r),
          (this._paceN = Math.min(8, (this._paceN || 0.5) * 2)),
          (this._paceUntil = this.time + 20 * this._paceN),
          (this._capUntil = 0),
          (this._lastAdapt = this.time);
        return;
      }
      c && (this._paceN = 0);
      let h = r > 1 / 45 && !(this.time < (this._paceUntil ?? 0) && r < this._pace * 1.25);
      h && this.pixelRatio > this.quality.minDpr + 0.05
        ? ((this._cut = { before: r, res: this.pixelRatio }),
          (this._cap = this.pixelRatio * 0.92),
          (this._capUntil = this.time + 15),
          this.setPixelRatio(this.pixelRatio * (r > 1 / 36 ? 0.75 : 0.85)),
          (this._lastAdapt = this.time),
          (this._noUpUntil = this.time + 4))
        : h && r > 1 / 30 && this.degradeLevel < 2
          ? ((this._cut = { before: r }), this.degrade(), (this._lastAdapt = this.time), (this._noUpUntil = this.time + 4))
          : r < 1 / 55 &&
            this.time > (this._noUpUntil ?? 0) &&
            (this.pixelRatio < i - 0.05
              ? (this.setPixelRatio(Math.min(i, this.pixelRatio * 1.15)), (this._lastAdapt = this.time))
              : this.pixelRatio >= a - 0.05 && this.restore() && ((this._lastAdapt = this.time), (this._noUpUntil = this.time + 4)));
      return;
    }
    r > 1 / 45 && this.pixelRatio > this.quality.minDpr + 0.05
      ? (this.setPixelRatio(this.pixelRatio * (n && r > 1 / 36 ? 0.75 : 0.85)),
        (this._lastAdapt = this.time),
        (this._noUpUntil = this.time + 30),
        (this._ups = (this._ups ?? 2) - 1))
      : r > 1 / 30 && this.degradeLevel < 3
        ? (this.degrade(), (this._lastAdapt = this.time), (this._noUpUntil = this.time + 30))
        : r < 1 / 57 &&
          this.pixelRatio < a &&
          this.time > (this._noUpUntil ?? 0) &&
          (this._ups ?? 2) > 0 &&
          (this.setPixelRatio(Math.min(a, this.pixelRatio * 1.1)), (this._lastAdapt = this.time));
  }
};
import * as Q from "three";
var X = { x0: -600, x1: 600, z0: -400, z1: 400, floor: 45, wallTop: 320, overhang: 50, pitch: 0.42 };
X.ridge = X.wallTop + ((X.z1 - X.z0) / 2) * X.pitch;
X.eaveY = X.wallTop - X.overhang * X.pitch;
X.soffit = X.eaveY - 16;
var jt = { anchor: [-628, 4, -305], slab: { x0: -715, x1: -600, z0: -400, z1: 360, top: 4 } },
  _n = [
    [X.x1 - 14, X.z0],
    [X.x0 + 14, X.z1],
    [X.x1 - 14, X.z1],
  ],
  ce = { pos: [-540, X.soffit, -428] },
  Qe = { pos: [-220, 0.5, -938] },
  Ce = [
    [58, 0.15, -800],
    [66, 0.15, -778],
    [76, 0.15, -752],
    [88, 0.15, -726],
    [98, 0.15, -698],
    [103, 0.15, -676],
    [104.4, 0.15, -662.5],
  ],
  ut = { bucket: [-110, 0, -1090], bucketR: 15, bucketH: 37, fenceZ: -1900, grass: { cx: -150, cz: -980, w: 520, d: 520 } },
  Gt = { x0: -150, x1: 450, z0: -660, z1: -400, top: 4 },
  vr = { x: 300 },
  Me = { x: 160 },
  be = [
    [0.33, [-522, 244, -455]],
    [0.335, [-508, 230, -442]],
    [0.36, [-472, 204, -548]],
    [0.39, [-370, 104, -722]],
    [0.418, [-266, 38, -862]],
    [0.44, [-226, 17, -932]],
    [0.458, [-215.5, 2.2, -945]],
    [0.484, [-198, 17, -966]],
    [0.52, [-114, 50, -1094]],
    [0.53, [-109, 37.5, -1082]],
    [0.536, [-108.3, 33.4, -1075.8]],
    [0.6, [-108.3, 33.4, -1075.8]],
  ],
  li = 0.536,
  yr = (s, t) =>
    s === 0 || s >= be.length - 1 || be[s][0] >= li ? 0 : (be[s + 1][1][t] - be[s - 1][1][t]) / (be[s + 1][0] - be[s - 1][0]);
function vo(s, t = [0, 0, 0]) {
  if (s <= be[0][0]) return (t[0] = be[0][1][0]), (t[1] = be[0][1][1]), (t[2] = be[0][1][2]), t;
  for (let e = 0; e < be.length - 1; e++) {
    let [n, o] = be[e],
      [r, a] = be[e + 1];
    if (s <= r || e === be.length - 2) {
      let i = r - n,
        h = Math.min(1, Math.max(0, (s - n) / i)),
        l = h * h,
        c = l * h,
        u = 2 * c - 3 * l + 1,
        d = c - 2 * l + h,
        p = -2 * c + 3 * l,
        f = c - l;
      for (let m = 0; m < 3; m++) t[m] = u * o[m] + d * i * yr(e, m) + p * a[m] + f * i * yr(e + 1, m);
      return t;
    }
  }
  return t;
}
var Tr = [
    [-1700, -700, 1.3],
    [-1500, 900, 1.1],
    [2350, -1450, 1.85],
    [2700, 1500, 1.2],
    [-2700, -1750, 1.7],
    [2900, -1800, 1.4],
    [-3200, 400, 1.6],
    [3300, -200, 1.5],
    [400, 2800, 1.3],
    [-1900, 2600, 1.4],
  ],
  Yo = {
    myrtles: [[1600, 900, 0.85]],
    rockers: [
      [372, -478, 0.25],
      [430, -492, -0.12],
    ],
    mailbox: [1330, 2050],
  },
  $t = X,
  xo = $t.x1 + 36,
  yo = $t.z1 + $t.overhang,
  j0 = [
    ["woodpile", -712, -604, 0, 62, -399, -329],
    ..._n
      .map(([s, t]) => [s, Math.sign(t)])
      .flatMap(([s, t], e) => [
        [`downspout ${e + 1}`, s - 5, s + 5, 0, 250, t > 0 ? $t.z1 : $t.z1 * -1 - 10, t > 0 ? $t.z1 + 10 : $t.z0],
        [`gooseneck ${e + 1}`, s - 5, s + 5, 266, 292, t > 0 ? $t.z1 : -yo - 12, t > 0 ? yo + 12 : $t.z0],
      ]),
    ["back gutter", -xo, xo, 286, 302, -yo - 16, -yo + 2],
    ["front gutter", -xo, xo, 286, 302, yo - 2, yo + 16],
    ["back eave", -xo, xo, 280, 330, -yo - 2, $t.z0],
    ["front eave", -xo, xo, 280, 330, $t.z1, yo + 2],
    ...[
      [$t.x0, $t.z0],
      [$t.x1, $t.z0],
      [$t.x0, $t.z1],
      [$t.x1, $t.z1],
    ].map(([s, t], e) => [
      `corner board ${e + 1}`,
      s + Math.sign(s) * 3.5 - 6,
      s + Math.sign(s) * 3.5 + 6,
      0,
      285,
      t + Math.sign(t) * 3.5 - 6,
      t + Math.sign(t) * 3.5 + 6,
    ]),
    ["AC unit", $t.x1 + 50, $t.x1 + 130, 0, 80, -262, -178],
    ["front steps", Me.x - 92, Me.x + 92, 0, $t.floor - 14, $t.z1, $t.z1 + 156],
    ...Yo.rockers.map(([s, t], e) => [`rocking chair ${e + 1}`, s - 45, s + 45, 0, 125, t - 50, t + 50]),
    ...Yo.myrtles.map(([s, t, e], n) => [`crepe myrtle ${n + 1}`, s - 230 * e, s + 230 * e, 0, 470 * e, t - 230 * e, t + 230 * e]),
    [
      "bucket",
      ut.bucket[0] - ut.bucketR - 1,
      ut.bucket[0] + ut.bucketR + 1,
      0,
      ut.bucketH + 0.7,
      ut.bucket[2] - ut.bucketR - 1,
      ut.bucket[2] + ut.bucketR + 1,
    ],
  ];
import * as co from "three";
var hi =
    "varying vec2 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",
  di = `
  uniform vec2 c, hs; uniform float rad, fall, k;
  varying vec2 vW;
  void main() {
    vec2 q = abs(vW - c) - hs + rad;
    float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - rad;   // < 0 inside the footprint
    float a = d < 0. ? 1. : exp(-d / fall) * (1. - smoothstep(fall * 2.5, fall * 3.2, d));
    gl_FragColor = vec4(0., 0., 0., a * k);
  }`;
function _o({ center: s, half: t, radius: e = 2, falloff: n = 30, strength: o = 0.5, y: r = 0.2, area: a = null }) {
  let i = n * 3.2,
    [h, l, c, u] = a || [s[0] - t[0] - i, s[0] + t[0] + i, s[1] - t[1] - i, s[1] + t[1] + i],
    d = new co.PlaneGeometry(l - h, u - c);
  d.rotateX(-Math.PI / 2);
  let p = new co.ShaderMaterial({
      vertexShader: hi,
      fragmentShader: di,
      transparent: !0,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      uniforms: {
        c: { value: new co.Vector2(...s) },
        hs: { value: new co.Vector2(...t) },
        rad: { value: e },
        fall: { value: n },
        k: { value: o },
      },
    }),
    f = new co.Mesh(d, p);
  return f.position.set((h + l) / 2, r, (c + u) / 2), (f.renderOrder = 1), f;
}
import * as Ut from "three";
var Vn = "/demo/textures/",
  An = {
    siding: { size: [240, 120] },
    roof: { size: [323, 323] },
    concrete: { size: [150, 150] },
    bark: { size: [60, 60] },
    lawn: { size: [110, 110] },
    mulch: { size: [80, 80] },
    fence: { size: [117, 117] },
  },
  Is = null;
async function ui(s) {
  try {
    let t = await (await fetch(s)).json(),
      e = atob(t.rgbe),
      n = t.w,
      o = t.h,
      r = new Uint16Array(n * o * 4);
    for (let i = 0; i < o; i++) {
      let h = i * n * 4,
        l = (o - 1 - i) * n * 4;
      for (let c = 0; c < n; c++) {
        let u = h + c * 4,
          d = e.charCodeAt(u + 3),
          p = l + c * 4,
          f = d ? Math.pow(2, d - 136) : 0;
        (r[p] = Ut.DataUtils.toHalfFloat(e.charCodeAt(u) * f)),
          (r[p + 1] = Ut.DataUtils.toHalfFloat(e.charCodeAt(u + 1) * f)),
          (r[p + 2] = Ut.DataUtils.toHalfFloat(e.charCodeAt(u + 2) * f)),
          (r[p + 3] = Ut.DataUtils.toHalfFloat(1));
      }
    }
    let a = new Ut.DataTexture(r, n, o, Ut.RGBAFormat, Ut.HalfFloatType);
    return (
      (a.mapping = Ut.EquirectangularReflectionMapping),
      (a.colorSpace = Ut.LinearSRGBColorSpace),
      (a.magFilter = a.minFilter = Ut.LinearFilter),
      (a.generateMipmaps = !1),
      (a.needsUpdate = !0),
      a
    );
  } catch {
    return null;
  }
}
var Mr = () => Is,
  Ze = (s) => (Is && Is[s]) || null;
function br(s, t, e, n) {
  return new Promise((o) => {
    s.load(
      t,
      (r) => {
        (r.wrapS = r.wrapT = Ut.RepeatWrapping), (r.colorSpace = e ? Ut.SRGBColorSpace : Ut.NoColorSpace), (r.anisotropy = n), o(r);
      },
      void 0,
      () => o(null),
    );
  });
}
async function Rr({ onProgress: s = () => {}, aniso: t = 8, timeout: e = 15e3 } = {}) {
  let n = new Ut.TextureLoader(),
    o = [],
    r = {},
    a = 0,
    i = () => s(++a / h);
  for (let l of Object.keys(An)) {
    r[l] = { size: An[l].size };
    for (let [c, u, d] of [
      ["map", `${l}_c.webp`, !0],
      ["normalMap", `${l}_n.webp`, !1],
      ["orm", `${l}_orm.webp`, !1],
    ])
      o.push(
        br(n, Vn + u, d, t).then((p) => {
          (r[l][c] = p), i();
        }),
      );
  }
  o.push(
    br(n, Vn + "leaf_clusters.webp", !0, 4).then((l) => {
      (r.leaves = l), i();
    }),
  ),
    o.push(
      ui(Vn + "dusk_env.json").then((l) => {
        (r.sky = l), i();
      }),
    );
  let h = o.length;
  await Promise.race([Promise.all(o), new Promise((l) => setTimeout(l, e))]);
  for (let l of Object.keys(An)) {
    let c = r[l];
    (c.map && c.normalMap && c.orm) || delete r[l];
  }
  return (Is = r), r;
}
function Re(s, { w: t = null, h: e = null, perUnit: n = null } = {}) {
  let o = n ? n / s.size[0] : t / s.size[0],
    r = n ? n / s.size[1] : e / s.size[1],
    a = (h) => {
      let l = h.clone();
      return (l.needsUpdate = !0), l.repeat.set(o, r), l;
    },
    i = a(s.orm);
  return { map: a(s.map), normalMap: a(s.normalMap), roughnessMap: i, aoMap: i, aoMapIntensity: 1, roughness: 1 };
}
function Ns(s, t, { scale: e = 8, strength: n = 0.6 } = {}) {
  let o = s.onBeforeCompile;
  s.onBeforeCompile = (a, i) => {
    o?.call(s, a, i),
      (a.uniforms.detailNormal = { value: t }),
      (a.fragmentShader = a.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
uniform sampler2D detailNormal;`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          Ut.ShaderChunk.normal_fragment_maps.replace(
            "mapN.xy *= normalScale;",
            `mapN.xy *= normalScale;
         vec3 dN = texture2D(detailNormal, vNormalMapUv * ${e.toFixed(2)}).xyz * 2. - 1.;
         mapN = normalize(vec3(mapN.xy + dN.xy * ${n.toFixed(2)}, mapN.z));`,
          ),
        ));
  };
  let r = s.customProgramCacheKey?.() || "";
  return (s.customProgramCacheKey = () => `${r}|detail${e}${n}`), s;
}
function Pn(s, { splash: t = [45, 100], dust: e = [0.36, 0.3, 0.23], amount: n = 0.38, streaks: o = 0.1, damp: r = 0 } = {}) {
  let a = s.onBeforeCompile;
  s.onBeforeCompile = (h, l) => {
    a?.call(s, h, l),
      (h.vertexShader = h.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
varying vec3 vWthr;`,
        )
        .replace(
          "#include <worldpos_vertex>",
          `#include <worldpos_vertex>
vWthr = (modelMatrix * vec4(transformed, 1.)).xyz;`,
        )),
      (h.fragmentShader = h.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
        varying vec3 vWthr;
        float wH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float wN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
          return mix(mix(wH(i), wH(i + vec2(1, 0)), f.x), mix(wH(i + vec2(0, 1)), wH(i + vec2(1, 1)), f.x), f.y); }`,
        )
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
        {
          float a = vWthr.x + vWthr.z;                                   // along the wall
          float n = wN(vec2(a / 23., vWthr.y / 9.)) * 0.6 + wN(vec2(a / 5.5, vWthr.y / 3.)) * 0.4;
          float sp = (1. - smoothstep(${t[0].toFixed(1)}, ${t[1].toFixed(1)} + n * 25., vWthr.y)) * (0.45 + 0.55 * n);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${e.map((c) => c.toFixed(3)).join(",")}) * (0.7 + 0.5 * n), sp * ${n.toFixed(3)});
          float st = smoothstep(0.62, 0.92, wN(vec2(a / 7., vWthr.y / 260.))) * smoothstep(120., 300., vWthr.y);
          diffuseColor.rgb *= 1. - st * ${o.toFixed(3)};
          ${r ? `diffuseColor.rgb *= 1. - ${r.toFixed(3)} * (1. - smoothstep(0., 9. + n * 6., vWthr.y));` : ""}
        }`,
        ));
  };
  let i = s.customProgramCacheKey?.() || "";
  return (s.customProgramCacheKey = () => `${i}|wthr${t}${n}${r}`), s;
}
/* The lawn. Its texture coordinates are taken from the world position relative to the camera
   (snapped to whole tiles, so the picture doesn't move): a plane this big otherwise runs out of
   float precision in a macro shot and the texture breaks into combs and bands. On top of the
   photo: patchy macro variation, faint mowing stripes round the house, and, close to the lens,
   the same photo again at finer scales so the ground never magnifies into blur, shading to the
   thatch and soil that lie between the blades. */
var LwS = { value: new Ut.Vector2() };
function Lw(s, { period: t = 7, amount: e = 0.25, tile: n = 110 } = {}) {
  let o = s.onBeforeCompile;
  s.onBeforeCompile = (a, i) => {
    o?.call(s, a, i),
      (a.uniforms.lawnSnap = LwS),
      (a.vertexShader = a.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
uniform vec2 lawnSnap;
varying vec2 vLawnW;`,
        )
        .replace(
          "#include <uv_vertex>",
          `#include <uv_vertex>
        { vec2 lw = (modelMatrix * vec4(position, 1.)).xz;
          vLawnW = lw;
          vec2 rel = (lw - lawnSnap) / ${n.toFixed(1)};
          #ifdef USE_MAP
          vMapUv = rel;
          #endif
          #ifdef USE_NORMALMAP
          vNormalMapUv = rel;
          #endif
          #ifdef USE_ROUGHNESSMAP
          vRoughnessMapUv = rel;
          #endif
          #ifdef USE_AOMAP
          vAoMapUv = rel;
          #endif
        }`,
        )),
      (a.fragmentShader = a.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
        varying vec2 vLawnW;
        float mvH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float mvN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
          return mix(mix(mvH(i), mvH(i + vec2(1, 0)), f.x), mix(mvH(i + vec2(0, 1)), mvH(i + vec2(1, 1)), f.x), f.y); }`,
        )
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
        { vec2 q = vLawnW / ${(n * t).toFixed(1)};
          float v = mvN(q) * 0.6 + mvN(q * 2.7 + 13.1) * 0.3 + mvN(q * 7.3 + 5.7) * 0.1;
          diffuseColor.rgb *= 1. + (v - 0.5) * ${(e * 2).toFixed(3)};
          // drier, yellower patches here and there
          float dry = smoothstep(0.58, 0.8, mvN(q * 3.1 + 41.7) * 0.7 + mvN(q * 11.3 + 7.9) * 0.3);
          diffuseColor.rgb *= mix(vec3(1.), vec3(1.16, 1.04, 0.74), dry * 0.5);
          float dist = length(vViewPosition);
          // mowing stripes: alternate passes lean the blades opposite ways (the yard only, and
          // gone before they could shimmer in the distance)
          { float sx = vLawnW.x * 0.7071 + vLawnW.y * 0.7071 + (mvN(vLawnW / 600.) - 0.5) * 26.;
            float st = sin(sx * 3.14159265 / 53.);
            st = st / sqrt(st * st + 0.12);
            float yard = (1. - smoothstep(1700., 2500., length(vLawnW - vec2(0., -300.)))) * (1. - smoothstep(900., 5200., dist))
              * (1. - smoothstep(0.2, 0.6, fwidth(sx) / 53.));
            diffuseColor.rgb *= 1. + st * 0.055 * yard; }
          // the photo again, finer, where the lens is close
          vec3 mean = vec3(0.1261, 0.1609, 0.0347);
          float k1 = 1. - smoothstep(70., 420., dist), k2 = 1. - smoothstep(6., 70., dist);
          if (k1 > 0.001) {
            vec3 d1 = texture2D(map, vMapUv * 6.7 + vec2(0.37, 0.11)).rgb;
            diffuseColor.rgb *= mix(vec3(1.), clamp(d1 / mean, 0.35, 2.4), 0.8 * k1);
          }
          if (k2 > 0.001) {
            vec3 d2 = texture2D(map, vMapUv * 43. + vec2(0.71, 0.53)).rgb;
            float l2 = dot(d2, vec3(0.3, 0.6, 0.1)) / 0.1378;
            diffuseColor.rgb *= mix(1., clamp(l2, 0.3, 2.6), 0.85 * k2);
            // thatch and soil under the blades
            float soil = 1. - smoothstep(4., 38., dist);
            float lum = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
            diffuseColor.rgb = mix(diffuseColor.rgb, lum * vec3(1.5, 1.08, 0.66), 0.7 * soil) * (1. - 0.25 * soil);
          }
        }`,
        )
        .replace(
          "#include <lights_fragment_end>",
          `#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        { // a lawn is standing blades, not a flat sheet: under a low sun they catch far more light
          // than the ground they stand on (so the turf matches the real blades growing out of it)
          float graze = 1. - clamp(dot(normal, directionalLights[0].direction), 0., 1.);
          float lawnFar = smoothstep(25., 160., length(vViewPosition));
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(0.95, 1.1, 0.8) * directionalLights[0].color * graze * 0.1 * lawnFar * ${s.userData.baked ? "bakeGlowVis" : "1."};
        }
        #endif`,
        ));
  };
  let r = s.customProgramCacheKey?.() || "";
  return (s.customProgramCacheKey = () => `${r}|lawn${t}${e}`), s;
}
/* Fine detail for surfaces the lens gets close to: the surface's own photo again at finer scales,
   as a ratio to its average colour, faded in with nearness. A texture made for a wall seen from
   across the yard otherwise magnifies into blur in a macro shot. */
function Fd(s, { mean: t, scale: e = 5.3, near: n = 40, far: o = 260, micro: r = 23, amount: a = 0.8 } = {}) {
  let i = s.onBeforeCompile;
  s.onBeforeCompile = (l, c) => {
    i?.call(s, l, c),
      (l.fragmentShader = l.fragmentShader.replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        { float fdD = length(vViewPosition);
          float fdK = 1. - smoothstep(${n.toFixed(1)}, ${o.toFixed(1)}, fdD);
          if (fdK > 0.001) {
            vec3 fd = texture2D(map, vMapUv * ${e.toFixed(2)} + vec2(0.37, 0.11)).rgb;
            diffuseColor.rgb *= mix(vec3(1.), clamp(fd / vec3(${t.map((u) => u.toFixed(4)).join(", ")}), 0.4, 2.2), ${a.toFixed(2)} * fdK);
            float fdM = 1. - smoothstep(6., 46., fdD);
            if (fdM > 0.001) {
              vec3 fm = texture2D(map, vMapUv * ${r.toFixed(2)} + vec2(0.71, 0.53)).rgb;
              diffuseColor.rgb *= mix(1., clamp(dot(fm, vec3(0.3, 0.6, 0.1)) / ${(0.3 * t[0] + 0.6 * t[1] + 0.1 * t[2]).toFixed(4)}, 0.45, 2.), 0.7 * fdM);
            }
          } }`,
      ));
  };
  let h = s.customProgramCacheKey?.() || "";
  return (s.customProgramCacheKey = () => `${h}|fine${e}${n}${o}`), s;
}
function ws(s, { period: t = 6, amount: e = 0.22 } = {}) {
  let n = s.onBeforeCompile;
  s.onBeforeCompile = (r, a) => {
    n?.call(s, r, a),
      (r.fragmentShader = r.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
        float mvH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float mvN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
          return mix(mix(mvH(i), mvH(i + vec2(1, 0)), f.x), mix(mvH(i + vec2(0, 1)), mvH(i + vec2(1, 1)), f.x), f.y); }`,
        )
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
        { vec2 q = vMapUv / ${t.toFixed(2)};
          float v = mvN(q) * 0.6 + mvN(q * 2.7 + 13.1) * 0.3 + mvN(q * 7.3 + 5.7) * 0.1;
          diffuseColor.rgb *= 1. + (v - 0.5) * ${(e * 2).toFixed(3)}; }`,
        ));
  };
  let o = s.customProgramCacheKey?.() || "";
  return (s.customProgramCacheKey = () => `${o}|macro${t}${e}`), s;
}
import * as ue from "three";
var Gn = { meta: "/demo/textures/bake.json", a: "/demo/textures/bake_a.webp", b: "/demo/textures/bake_b.webp" };
var lo = {
    bakeA: { value: null },
    bakeB: { value: null },
    bakeAtlas: { value: new ue.Vector2(1, 1) },
    bakeO: { value: [0, 1, 2, 3, 4].map(() => new ue.Vector4()) },
    bakeN: { value: [0, 1, 2, 3, 4].map(() => new ue.Vector4()) },
    bakeT: { value: [0, 1, 2, 3, 4].map(() => new ue.Vector4()) },
    bakeCount: { value: 0 },
    bakeOn: { value: 1 },
    bakeGlowOn: { value: 1 },
    bakeSpecK: { value: 0.6 },
  },
  kr = lo,
  Dn = null,
  zr = () => Dn;
function Hr(s) {
  return new Promise((t) => {
    new ue.TextureLoader().load(
      s,
      (e) => t(e),
      void 0,
      () => t(null),
    );
  });
}
async function Cr({ timeout: s = 15e3 } = {}) {
  try {
    let t = (async () => {
        let a = await (await fetch(Gn.meta)).json(),
          [i, h] = await Promise.all([Hr(Gn.a), Hr(Gn.b)]);
        if (!i || !h || !a?.volumes?.length) return null;
        for (let l of [i, h])
          (l.colorSpace = ue.NoColorSpace),
            (l.flipY = !1),
            (l.generateMipmaps = !1),
            (l.magFilter = l.minFilter = ue.LinearFilter),
            (l.wrapS = l.wrapT = ue.ClampToEdgeWrapping),
            (l.needsUpdate = !0);
        return { meta: a, a: i, b: h };
      })(),
      e = await Promise.race([t, new Promise((a) => setTimeout(() => a(null), s))]);
    if (!e) return null;
    let { meta: n, a: o, b: r } = e;
    return (
      (lo.bakeA.value = o),
      (lo.bakeB.value = r),
      lo.bakeAtlas.value.set(n.atlas[0], n.atlas[1]),
      n.volumes.slice(0, 5).forEach((a, i) => {
        lo.bakeO.value[i].set(a.origin[0], a.origin[1], a.origin[2], a.voxel),
          lo.bakeN.value[i].set(a.n[0], a.n[1], a.n[2], a.cols),
          lo.bakeT.value[i].set(a.at[0], a.at[1], a.fade, a.origin[1] <= 0 ? 1 : 0);
      }),
      (lo.bakeCount.value = Math.min(5, n.volumes.length)),
      (Dn = n),
      n
    );
  } catch {
    return null;
  }
}
var Sr = `
uniform sampler2D bakeA, bakeB;
uniform vec2 bakeAtlas;
uniform vec4 bakeO[5], bakeN[5], bakeT[5];
uniform int bakeCount;
uniform float bakeOn, bakeGlowOn, bakeSpecK, bakeStrength;
vec2 bakeUV(int i, float s, vec2 xz) {
  float cols = bakeN[i].w;
  vec2 tile = vec2(mod(s, cols), floor(s / cols));
  return (bakeT[i].xy + tile * bakeN[i].xz + xz + 0.5) / bakeAtlas;
}
// returns the visible sky (L1 direction xyz, average) and, in extra, (afterglow, ground-bounce openness)
vec4 bakeLookup(vec3 p, vec3 n, out vec2 extra) {
  vec4 acc = vec4(0.); vec2 x = vec2(0.); float rem = 1.;
  for (int i = 0; i < 5; i++) {
    if (i >= bakeCount || rem < 0.002) break;
    vec3 N = bakeN[i].xyz;
    float vox = bakeO[i].w;
    // lift the lookup off the surface by about a cell, so it reads the open air in front of it
    vec3 c = (p + n * vox * 0.9 - bakeO[i].xyz) / vox - 0.5;
    vec3 edge = min(c, N - 1. - c);
    // fade out toward the sides and the top, and the bottom unless the grid sits on the ground
    float e = min(min(edge.x, edge.z), bakeT[i].w > 0.5 ? N.y - 1. - c.y : edge.y);
    float w = clamp(e / bakeT[i].z, 0., 1.);
    if (w <= 0.) continue;
    c = clamp(c, vec3(0.), N - 1.);
    float s0 = floor(c.y), t = c.y - s0, s1 = min(s0 + 1., N.y - 1.);
    vec2 u0 = bakeUV(i, s0, c.xz), u1 = bakeUV(i, s1, c.xz);
    vec3 A = mix(texture2D(bakeA, u0).rgb, texture2D(bakeA, u1).rgb, t);
    vec3 B = mix(texture2D(bakeB, u0).rgb, texture2D(bakeB, u1).rgb, t);
    float k = rem * w;
    acc += vec4(A - 0.5, B.x * 0.5) * k; x += B.yz * k;
    rem *= 1. - w;
  }
  acc += vec4(0., 0.5, 0., 0.5) * rem; x += rem;   // outside every grid: open sky
  extra = x;
  return acc;
}
// fraction of the light a surface facing n would get from an open sky and open ground, given what it can see
float bakeVisible(vec4 bk, float ground, vec3 n) {
  return clamp(clamp(bk.w + dot(bk.xyz, n), 0., 1.) + ground * (0.5 - 0.5 * n.y), 0., 1.);
}
`,
  pi = `
// occluded directions aren't black: they see nearby surfaces that pass some light on, more so
// the lighter those surfaces are (Jimenez et al. 2016, multi-bounce fit). Uses this surface's
// brightness, not its colour, so warm concrete and brick don't tint their own corners orange.
vec3 bakeBounce(float v, vec3 al) {
  float l = dot(al, vec3(0.2126, 0.7152, 0.0722));
  float a = 2.0404 * l - 0.3324, b = -4.7951 * l + 0.6417, c = 2.7552 * l + 0.6903;
  return vec3(max(v, ((v * a + b) * v + c) * v));
}
`;
function fi(s, t, { vertex: e = !1 } = {}) {
  if (!s || !s.isMeshStandardMaterial || s.userData.baked) return s;
  s.userData.baked = !0;
  let n = s.onBeforeCompile,
    o = e
      ? `varying vec3 vBakeP;
varying vec4 vBakeK;
varying vec2 vBakeX;`
      : "varying vec3 vBakeP;";
  s.onBeforeCompile = (a, i) => {
    n?.call(s, a, i),
      Object.assign(a.uniforms, lo, { bakeStrength: t }),
      (a.vertexShader = a.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
${o}
${e ? Sr : ""}`,
        )
        .replace(
          "#include <project_vertex>",
          `#include <project_vertex>
        { vec4 bkp = vec4(transformed, 1.);
          #ifdef USE_BATCHING
          bkp = batchingMatrix * bkp;
          #endif
          #ifdef USE_INSTANCING
          bkp = instanceMatrix * bkp;
          #endif
          vBakeP = (modelMatrix * bkp).xyz;
          ${e ? "vBakeK = bakeLookup(vBakeP, normalize(inverseTransformDirection(transformedNormal, viewMatrix)), vBakeX);" : ""} }`,
        ));
    let h = ue.ShaderChunk.lights_fragment_begin.replace(
      "getDirectionalLightInfo( directionalLight, directLight );",
      `getDirectionalLightInfo( directionalLight, directLight );
#if UNROLLED_LOOP_INDEX == 0
 directLight.color *= bakeGlowVis;
#endif`,
    );
    a.fragmentShader = a.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
${o}
${Sr}
${pi}`,
      )
      .replace(
        "#include <lights_fragment_begin>",
        `
        float bakeVis = 1., bakeSpec = 1., bakeGlowVis = 1.;
        if (bakeOn > 0.5) {
          vec3 bkN = inverseTransformDirection(normal, viewMatrix);
          vec3 bkG = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
          ${e ? "vec2 bkX = vBakeX; vec4 bk = vBakeK;" : "vec2 bkX; vec4 bk = bakeLookup(vBakeP, bkG, bkX);"}
          vec3 bkR = reflect(normalize(vBakeP - cameraPosition), bkN);
          bakeVis = bakeVisible(bk, bkX.y, bkN);
          bakeSpec = mix(1., bakeVisible(bk, bkX.y, bkR), bakeStrength * bakeSpecK);
          bakeGlowVis = mix(1., bkX.x, bakeStrength * bakeGlowOn);
        }
        ${h}`,
      )
      .replace(
        "#include <aomap_fragment>",
        `#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= mix(vec3(1.), bakeBounce(bakeVis, clamp(material.diffuseColor, 0., 1.)), bakeStrength);
        reflectedLight.indirectSpecular *= bakeSpec;
        #ifdef USE_CLEARCOAT
        clearcoatSpecularIndirect *= bakeSpec;
        #endif
        #ifdef USE_SHEEN
        sheenSpecularIndirect *= mix(1., bakeVis, bakeStrength);
        #endif`,
      );
  };
  let r = s.customProgramCacheKey?.() || "";
  return (s.customProgramCacheKey = () => `${r}|baked${e ? "V" : ""}`), (s.needsUpdate = !0), s;
}
function Fn(s, t = { value: 1 }, { vertex: e = (n) => !1 } = {}) {
  if (!Dn) return 0;
  let n = 0;
  for (let o of s)
    o?.traverse((r) => {
      if (!(!r.isMesh || r.userData.noBake))
        for (let a of Array.isArray(r.material) ? r.material : [r.material])
          a?.isMeshStandardMaterial && !a.userData.baked && (fi(a, t, { vertex: e(r) }), n++);
    });
  return n;
}
var ho = (s, t = [0, 0, 0]) => {
    let e = vo(s);
    return [e[0] + t[0], e[1] + t[1], e[2] + t[2]];
  },
  _r = jt.anchor,
  Ln = ce.pos,
  uo = ut.bucket,
  mi = [Ln[0], Ln[1] - 4, Ln[2]],
  Fe = (s, t) => [s[0] + t[0], s[1] + t[1], s[2] + t[2]],
  Ei = (s, t, e) => [s[0] + (t[0] - s[0]) * e, s[1] + (t[1] - s[1]) * e, s[2] + (t[2] - s[2]) * e],
  Bn = (s, t, e = 0) => {
    let n = vo(s - 0.004),
      o = vo(s + 0.004),
      r = vo(s),
      a = [o[0] - n[0], o[1] - n[1], o[2] - n[2]],
      i = Math.hypot(...a) || 1;
    return [r[0] - (a[0] / i) * t, r[1] - (a[1] / i) * t + e, r[2] - (a[2] / i) * t];
  },
  Vr = (s, t, e, n) => {
    let o = vo(s),
      r = Math.cos((e * Math.PI) / 180),
      a = Math.sin((e * Math.PI) / 180),
      i = (n * Math.PI) / 180;
    return [o[0] - t * r * Math.sin(i), o[1] - t * a, o[2] + t * r * Math.cos(i)];
  },
  Xo = [
    { id: "recluse", label: "Recluse", start: 0.94, land: 0.08 },
    { id: "wasp", label: "Paper wasp", start: 0.19, land: 0.27 },
    { id: "yard", label: "Backyard", start: 0.385, land: 0.45 },
    { id: "foundation", label: "Foundation", start: 0.59, land: 0.645 },
    { id: "home", label: "The home", start: 0.74, land: 0.812 },
  ],
  Vo = [
    [0.08, "landing", "the opening: low on the slab with the brown recluse crawling in front of the logs"],
    [0.112, "spider", "eased back off the spider, the logs and the slab around it"],
    [0.14, "woodpile", "up off the slab to where the woodpile meets the siding: a cellar spider in the web between them"],
    [0.192, "eave", "up past the corner and along the back eave: the nest revealed, the funnel weaver in the corner"],
    [0.262, "nest", "into the paper wasp nest, from the house side"],
    [
      0.458,
      "ticks",
      "a mosquito leaves the eave; the camera lets it go out over the yard, picks it up low in the grass, and settles on a tick at the roots with the mosquito behind",
    ],
    [0.537, "bucket", "the mosquito flies on to the bucket and lands inside it: eggs and larvae"],
    [0.612, "anthill", "down behind the anthill: ants coming out of it, the trail setting off through the grass toward the patio"],
    [0.632, "ants", "over the lawn toward the lit back of the house, down the ant trail to where it climbs onto the patio"],
    [0.672, "found", "up the foundation with the ants as they climb into the gap under the siding"],
    [0.684, "ants2", "along the crack to the foundation, the ants going in"],
    [0.718, "recurring", "the back door"],
    [0.812, "home", "pulling back along the back of the house and round: the house, with its hotspots"],
    [0.873, "about", "the front of the house"],
    [0.923, "area", "the house from the side yard"],
  ];
function Fr(s = Vo) {
  let t = s.length,
    e = (n) => n - Math.floor(n);
  return s.map(([n], o) => {
    let r = s[(o - 1 + t) % t][0],
      a = s[(o + 1) % t][0],
      i = e(n - r),
      h = e(a - n);
    return [
      e(n - Math.min(i * 0.3, 0.014)),
      e(n - Math.min(i * 0.08, 0.004)),
      e(n + Math.min(h * 0.06, 0.003)),
      e(n + Math.min(h * 0.22, 0.011)),
    ];
  });
}
var Ao = {
    loopPx: 18e3,
    floor: 0.25,
    blur: 0.003,
    hold: 1.3,
    regions: [
      [0.985, 0.1, 0.35, 0.02],
      [0.1, 0.205, 0.6, 0.02],
      [0.936, 0.985, 0.4, 0.015],
    ],
    shotsPerSec: 3,
    slow: [
      [0.33, 0.41, 0.3],
      [0.936, 0.985, 2.2],
    ],
  },
  Lr = {
    maxTurn: 70,
    maxTravel: 4.5,
    minDur: 1.1,
    maxDur: 3.4,
    turnLimit: 100,
    /* Slower where the camera has the furthest to turn in the least room: the woodpile and the
       climb to the eave, the swing from the bucket down behind the anthill, and the short hops
       along the foundation to the back door. */
    scale: (s, t) =>
      Pr(s) && Pr(t)
        ? 1.35
        : Wd(s) && Wd(t)
          ? 1.45
          : Ev(s) && Ev(t)
            ? 1.15
            : Gr(s) && Gr(t)
              ? Ar.scale
              : Tk(s) && Tk(t)
                ? 1.5
                : Bk(s) && Bk(t)
                  ? 1.2
                : Dr(s) && Dr(t)
                  ? wi
                  : Fz(s) && Fz(t)
                    ? 1.25
                    : 1,
    weight: (s) => 1 + Ar.extra * gi(s, 0.25, 0.262, 0.358, 0.374) + 1.7 * gi(s, 0.418, 0.438, 0.4585, 0.459) + 6 * gi(s, 0.508, 0.515, 0.5372, 0.5376),
  },
  Ar = { extra: 1.2, scale: 1.62 };
function Pr(s) {
  return s >= 0.92 || s <= 0.081;
}
function Gr(s) {
  return s >= 0.261 && s <= 0.459;
}
function Wd(s) {
  return s >= 0.079 && s <= 0.193;
}
function Ev(s) {
  return s >= 0.191 && s <= 0.263;
}
function Bk(s) {
  return s >= 0.536 && s <= 0.613;
}
function Tk(s) {
  return s >= 0.457 && s <= 0.538;
}
function Fz(s) {
  return s >= 0.671 && s <= 0.719;
}
var wi = 2.2;
function Dr(s) {
  return s >= 0.611 && s <= 0.633;
}
function gi(s, t, e, n, o) {
  let r = (a, i, h) => {
    let l = Math.min(1, Math.max(0, (h - a) / (i - a)));
    return l * l * (3 - 2 * l);
  };
  return r(t, e, s) * (1 - r(n, o, s));
}
var po = [
  { p: 0, look: [-638, 20, -316], pos: [-760, 66, -35], fov: 28, exposure: 1.02, key: 0.85, aperture: 0.4, rim: 0.1, trace: 0 },
  { p: 0.04, look: [-630, 9, -308], pos: [-671, 28, -215], fov: 24, exposure: 1.03, key: 0.95, aperture: 0.1, rim: 0.12, trace: 0 },
  {
    p: 0.08,
    look: Fe(_r, [0, 1.4, -1]),
    pos: Fe(_r, [-8, 6, 17]),
    fov: 21,
    exposure: 1.05,
    key: 1,
    aperture: 0.08,
    rim: 0.12,
    trace: 0,
    tangent: { px: 0, py: 0, pz: 0, tx: 150, ty: 30, tz: -118.75, fov: 0, exposure: 0, tod: 0.15347 },
  },
  /* The woodpile, wider and calmer. From the macro on the recluse the camera pulls back and up to
     show the whole stack against the siding (the spider small on the slab in front of it); then
     it moves in on the corner where the stack meets the wall, wide enough to read the web and the
     cellar spider in it; then it backs away round the west side, the stack still in view, before
     rising to the eave. `pull` backs the camera off further on upright phones. */
  {
    p: 0.112,
    look: [-650, 30, -350],
    pos: [-768, 84, -160],
    fov: 30,
    exposure: 1.12,
    key: 1,
    aperture: 0.34,
    rim: 0.12,
    trace: 0,
    keyY: 1.4,
    pull: 1.3,
  },
  { p: 0.14, look: [-615, 42, -340], pos: [-664, 64, -246], fov: 22, exposure: 1.16, key: 1, aperture: 0.16, rim: 0.12, trace: 0 },
  { p: 0.153, look: [-613, 56, -360], pos: [-812, 104, -318], fov: 30, exposure: 1.12, key: 1, aperture: 0.4, rim: 0.12, trace: 0 },
  { p: 0.166, look: [-611, 118, -388], pos: [-905, 148, -505], fov: 32, exposure: 1.05, key: 0.95, aperture: 0.45, rim: 0.1, trace: 0 },
  {
    p: 0.192,
    look: [-605, 195, -405],
    pos: [-980, 195, -740],
    fov: 36,
    exposure: 1.03,
    key: 0.85,
    aperture: 0.6,
    rim: 0.08,
    trace: 0,
    tangent: { px: 0, py: 833.3333, pz: 0, tx: 903.8462, ty: 2632.134, tz: -872.8288, fov: 0, exposure: 0 },
  },
  { p: 0.228, look: [-560, 258, -432], pos: [-700, 205, -505], fov: 31, exposure: 1.03, key: 0.95, aperture: 0.3, rim: 0.12, trace: 0 },
  {
    p: 0.262,
    look: Fe(mi, [0, -2, -3]),
    pos: [-575, 236, -412],
    fov: 30,
    exposure: 1.04,
    key: 1,
    aperture: 0.18,
    rim: 0.12,
    trace: 0,
    tangent: { px: 509.434, py: 666.0479, tx: 56.6038, tz: 25.2912 },
  },
  {
    p: 0.315,
    look: [-538, 275, -436],
    pos: [-600, 238, -432],
    fov: 30,
    exposure: 1.05,
    key: 1,
    aperture: 0.15,
    rim: 0.12,
    trace: 0,
    tangent: { pz: -248.5914 },
  },
  { p: 0.335, look: ho(0.335), pos: Vr(0.335, 30, 3, 65), fov: 30, exposure: 0.86, key: 0.95, aperture: 0.14, rim: 0.24, trace: 0 },
  { p: 0.36, look: ho(0.36), pos: Vr(0.36, 16, -26, 43), fov: 30, exposure: 1.03, key: 0.95, aperture: 0.14, rim: 0.26, trace: 0 },
  {
    p: 0.39,
    look: ho(0.39),
    pos: Bn(0.39, 15, 5),
    fov: 30,
    exposure: 1.03,
    key: 0.95,
    aperture: 0.14,
    rim: 0.28,
    trace: 0,
    tangent: { px: 3541.5473, py: -2903.7315, pz: -5414.4243 },
  },
  { p: 0.418, look: ho(0.418), pos: Bn(0.418, 13, 3), fov: 30, exposure: 1.04, key: 0.97, aperture: 0.12, rim: 0.3, trace: 0 },
  { p: 0.44, look: ho(0.44), pos: Bn(0.44, 7.5, 1.6), fov: 30, exposure: 1.05, key: 1, aperture: 0.09, rim: 0.3, trace: 0 },
  {
    p: 0.458,
    look: [Qe.pos[0], 0.3, Qe.pos[2]],
    pos: [Qe.pos[0] - 2.35, 0.86, Qe.pos[2] + 2.95],
    fov: 32,
    exposure: 1.06,
    key: 1,
    aperture: 0.17,
    rim: 0.3,
    trace: 0,
    keyY: 1.4,
  },
  /* The camera gets round behind the bucket ahead of the mosquito, so it flies toward the lens
     and the bucket stop already looks back across the lawn at the house. From there the move to
     the anthill is a straight push in toward the house, with no swing round afterwards. */
  {
    p: 0.492,
    look: Ei(ho(0.492), Fe(uo, [0, 30, 0]), 0.3),
    pos: ho(0.492, [-34, 26, -16]),
    fov: 32,
    exposure: 1.05,
    key: 1,
    aperture: 0.12,
    rim: 0.22,
    trace: 0,
  },
  { p: 0.514, look: ho(0.514), pos: ho(0.514, [-6, 20, -66]), fov: 36, exposure: 1.05, key: 1, aperture: 0.2, rim: 0.16, trace: 0, pull: 1.2 },
  {
    p: 0.537,
    look: Fe(uo, [3, 43, 10]),
    pos: Fe(uo, [-10, 63, -47]),
    fov: 46,
    exposure: 1.06,
    key: 1,
    aperture: 0.5,
    rim: 0.14,
    trace: 0,
    pull: 1.25,
  },
  { p: 0.566, look: Fe(uo, [60, 30, 120]), pos: Fe(uo, [0, 78, -10]), fov: 36, exposure: 1.04, key: 0.9, aperture: 0.4, rim: 0.12, trace: 0 },
  { p: 0.59, look: [70, 8, -745], pos: [-60, 75, -950], fov: 32, exposure: 1.02, key: 0.85, aperture: 0.3, rim: 0.1, trace: 0 },
  {
    p: 0.612,
    look: [60, 1, -797],
    pos: [47, 20, -830],
    fov: 31,
    exposure: 1.03,
    key: 0.92,
    aperture: 0.2,
    rim: 0.12,
    trace: 0,
    tangent: { px: 0, py: 0, pz: 0, tx: 0, ty: 0, tz: 0 },
  },
  {
    p: 0.6187,
    look: [75.7, 1.5, -752.8],
    pos: [63.8, 18.7, -782.8],
    fov: 31,
    exposure: 1.04,
    key: 0.94,
    aperture: 0.21,
    rim: 0.11,
    trace: 0,
  },
  {
    p: 0.6253,
    look: [93.8, 2, -709.6],
    pos: [83.1, 17.3, -736.6],
    fov: 30.5,
    exposure: 1.045,
    key: 0.97,
    aperture: 0.23,
    rim: 0.1,
    trace: 0,
  },
  { p: 0.632, look: [103, 2.5, -664], pos: [93.3, 16, -687.8], fov: 30, exposure: 1.05, key: 1, aperture: 0.25, rim: 0.1, trace: 0 },
  { p: 0.658, look: [128, 5, -540], pos: [104, 42, -612], fov: 30, exposure: 1.22, key: 1, aperture: 0.3, rim: 0.1, trace: 0 },
  { p: 0.672, look: [172.5, 37, -401], pos: [143, 44, -498], fov: 30, exposure: 1.3, key: 1, aperture: 0.4, rim: 0.1, trace: 0, pull: 1.15 },
  {
    p: 0.684,
    look: [178, 44, -403],
    pos: [145, 85, -530],
    fov: 33,
    exposure: 1.2,
    key: 1,
    aperture: 0.4,
    rim: 0.1,
    trace: 0,
    tangent: { px: 1441.4922, py: 902.8202, pz: 0, tx: 2823.2137, ty: 1162.1067, tz: 0, amb: -1.85878, tod: 2.24897 },
  },
  { p: 0.701, look: [236, 60, -405], pos: [168, 92, -640], fov: 31, exposure: 1.02, key: 0.9, aperture: 0.3, rim: 0.1, trace: 0.05 },
  { p: 0.718, look: [280, 125, -405], pos: [70, 175, -1110], fov: 32, exposure: 1, key: 0.85, aperture: 0.3, rim: 0.08, trace: 0.1 },
  { p: 0.778, look: [80, 150, -150], pos: [1050, 430, -1450], fov: 34, exposure: 1, key: 0.5, aperture: 0.6, rim: 0.06, trace: 0.6, pull: 1.35 },
  { p: 0.832, look: [0, 165, 0], pos: [2050, 620, 900], fov: 34, exposure: 1, key: 0.5, aperture: 0.7, rim: 0.06, trace: 1, pull: 1.7 },
  { p: 0.88, look: [-80, 160, 0], pos: [480, 360, 2150], fov: 34, exposure: 1, key: 0.5, aperture: 0.7, rim: 0.06, trace: 1, pull: 1.7 },
  {
    p: 0.922,
    look: [-430, 105, 120],
    pos: [-1560, 250, 1280],
    fov: 34,
    exposure: 1,
    key: 0.55,
    aperture: 0.6,
    rim: 0.06,
    trace: 0.8,
    pull: 1.28,
    tangent: { py: -3890.599, pz: -61472.906, tx: -12165.23, ty: -3303.058 },
  },
  { p: 0.938, look: [-590, 58, -205], pos: [-1229, 185, 791], fov: 32, exposure: 1, key: 0.7, aperture: 0.35, rim: 0.08, trace: 0.3 },
  { p: 0.966, look: [-646, 30, -325], pos: [-923, 120, 274], fov: 31, exposure: 1.01, key: 0.8, aperture: 0.38, rim: 0.1, trace: 0.1 },
];
for (let s of po) s.shift ?? (s.shift = s.p >= 0.76 && s.p <= 0.93 ? 1.5 : 1);
for (let s of po) s.aperture *= s.aperture >= 0.2 ? 1.6 : 1.25;
for (let s of po) s.keyY ?? (s.keyY = s.p >= 0.205 && s.p <= 0.325 ? -0.55 : 0.85);
var xi = [
    [0.922, 1],
    [0.938, 1.05],
    [0.966, 1.1],
    [0, 1.12],
    [0.04, 1.2],
    [0.08, 1.3],
    [0.112, 1.25],
    [0.14, 1.2],
    [0.155, 1.15],
    [0.18, 1.1],
    [0.192, 1.1],
    [0.212, 1.65],
    [0.32, 1.65],
    [0.343, 1.35],
    [0.365, 1.05],
    [0.503, 1.05],
    [0.522, 1.3],
    [0.572, 1.1],
    [0.598, 1.12],
    [0.672, 1.15],
    [0.732, 1],
  ],
  yi = (s) => {
    let t = xi.map(([e, n]) => [e < 0.5 && s > 0.9 ? e + 1 : e > 0.9 && s < 0.5 ? e - 1 : e, n]).sort((e, n) => e[0] - n[0]);
    if (s <= t[0][0]) return t[0][1];
    for (let e = 0; e < t.length - 1; e++)
      if (s <= t[e + 1][0]) return t[e][1] + ((t[e + 1][1] - t[e][1]) * (s - t[e][0])) / (t[e + 1][0] - t[e][0]);
    return t[t.length - 1][1];
  };
for (let s of po) s.amb ?? (s.amb = +yi(s.p).toFixed(3));
for (let s of po) ((s.p >= 0.335 && s.p <= 0.484) || (s.p >= 0.588 && s.p <= 0.632)) && (s.exposure += 0.08);
var no = [
    [0, 0.15],
    [0.04, 0.03],
    [0.08, 0.012],
    [0.2, 0.03],
    [0.32, 0.08],
    [0.4, 0.2],
    [0.46, 0.3],
    [0.54, 0.42],
    [0.57, 0.46],
    [0.61, 0.52],
    [0.65, 0.58],
    [0.69, 0.66],
    [0.72, 0.74],
    [0.76, 0.84],
    [0.81, 0.96],
    [0.83, 1],
    [0.925, 1],
    [0.938, 0.75],
    [0.966, 0.4],
    [1, 0.15],
  ],
  vi = (s) => {
    for (let t = 0; t < no.length - 1; t++)
      if (s <= no[t + 1][0]) return no[t][1] + ((no[t + 1][1] - no[t][1]) * (s - no[t][0])) / (no[t + 1][0] - no[t][0]);
    return no[no.length - 1][1];
  };
for (let s of po) s.tod ?? (s.tod = +vi(s.p).toFixed(3));
for (let s of po) s.pull ?? (s.pull = 1);
var Br = ["exposure", "key", "aperture", "rim", "trace", "shift", "keyY", "amb", "pull", "tod"];
var tc = Math.PI * 2;
function Ti(s, t, e, n) {
  let o = s / e,
    r = t / n;
  if (o * r <= 0) return 0;
  let a = (o * n + r * e) / (e + n),
    i = 3 * Math.min(Math.abs(o), Math.abs(r));
  return Math.sign(a) * Math.min(Math.abs(a), i);
}
var In = class {
    constructor(t, e, n = 0, o = !0, r = null) {
      (this.xs = t), (this.ys = e), (this.wrap = n), (this.n = t.length), (this.m = new Float64Array(this.n));
      for (let a = 0; a < this.n; a++) {
        if (r && r[a] !== void 0) {
          this.m[a] = r[a];
          continue;
        }
        let [i, h] = this.at(a - 1),
          [l, c] = this.at(a),
          [u, d] = this.at(a + 1),
          p = l - i,
          f = u - l;
        this.m[a] = o ? Ti(c - h, d - c, p, f) : (((d - c) / f) * p + ((c - h) / p) * f) / (p + f);
      }
    }
    at(t) {
      let e = this.n,
        n = Math.floor(t / e),
        o = t - n * e;
      return [this.xs[o] + n, this.ys[o] + n * this.wrap];
    }
    sample(t) {
      t = t - Math.floor(t);
      let e = this.n - 1;
      for (let f = 0; f < this.n; f++)
        if (this.xs[f] > t) {
          e = f - 1;
          break;
        }
      let [n, o] = this.at(e),
        [r, a] = this.at(e + 1),
        i = this.m[((e % this.n) + this.n) % this.n],
        h = this.m[(e + 1) % this.n],
        l = t;
      e < 0 && (l = t);
      let c = r - n,
        u = (l - n) / c,
        d = u * u,
        p = d * u;
      return (2 * p - 3 * d + 1) * o + (p - 2 * d + u) * c * i + (-2 * p + 3 * d) * a + (p - d) * c * h;
    }
  },
  Us = class {
    constructor(t, e = []) {
      (t = [...t].sort((r, a) => r.p - a.p)), (this.keys = t);
      let n = t.map((r) => r.p),
        o = (r, a) => new In(n, t.map(r), 0, !0, t.some((i) => i.tangent?.[a] !== void 0) ? t.map((i) => i.tangent?.[a]) : null);
      (this.ch = {
        px: o((r) => r.pos[0], "px"),
        py: o((r) => r.pos[1], "py"),
        pz: o((r) => r.pos[2], "pz"),
        tx: o((r) => r.look[0], "tx"),
        ty: o((r) => r.look[1], "ty"),
        tz: o((r) => r.look[2], "tz"),
        fov: o((r) => r.fov ?? 35, "fov"),
      }),
        (this.params = {});
      for (let r of e) this.params[r] = o((a) => a[r] ?? 0, r);
    }
    sample(t, e = { pos: [0, 0, 0], look: [0, 0, 0], fov: 35, r: 1, params: {} }) {
      let n = this.ch;
      (e.look[0] = n.tx.sample(t)),
        (e.look[1] = n.ty.sample(t)),
        (e.look[2] = n.tz.sample(t)),
        (e.pos[0] = n.px.sample(t)),
        (e.pos[1] = n.py.sample(t)),
        (e.pos[2] = n.pz.sample(t)),
        (e.fov = n.fov.sample(t)),
        (e.r = Math.max(0.5, Math.hypot(e.look[0] - e.pos[0], e.look[1] - e.pos[1], e.look[2] - e.pos[2])));
      for (let o in this.params) e.params[o] = this.params[o].sample(t);
      return e;
    }
  };
function pe(s, t, e, n, o) {
  let r = (d) => d - Math.floor(d),
    a = (d) => r(d - t),
    i = a(e),
    h = a(n),
    l = a(o),
    c = a(s);
  if (c > l) return 0;
  let u = (d, p, f) => {
    let m = Math.min(1, Math.max(0, (f - d) / (p - d)));
    return m * m * (3 - 2 * m);
  };
  return c < i ? u(0, i, c) : c <= h ? 1 : 1 - u(h, l, c);
}
var qs = class {
  constructor(t, { samples: e = 4e3, floor: n = 0.45, blur: o = 0.012, holds: r = [], regions: a = [], plateaus: i = [] } = {}) {
    let h = e,
      l = { pos: [0, 0, 0], look: [0, 0, 0], fov: 35, r: 1, params: {} },
      c = new Float64Array(h * 3),
      u = new Float64Array(h * 3),
      d = new Float64Array(h);
    for (let g = 0; g < h; g++) {
      t.sample(g / h, l);
      for (let T = 0; T < 3; T++) (c[g * 3 + T] = l.pos[T]), (u[g * 3 + T] = l.look[T] - l.pos[T]);
      d[g] = l.r;
    }
    let p = new Float64Array(h);
    for (let g = 0; g < h; g++) {
      let T = (g + 1) % h,
        R = c[T * 3] - c[g * 3],
        v = c[T * 3 + 1] - c[g * 3 + 1],
        E = c[T * 3 + 2] - c[g * 3 + 2],
        w = Math.hypot(R, v, E) / Math.max(1, Math.min(d[g], d[T])),
        k = Math.hypot(u[g * 3], u[g * 3 + 1], u[g * 3 + 2]),
        A = Math.hypot(u[T * 3], u[T * 3 + 1], u[T * 3 + 2]),
        _ = (u[g * 3] * u[T * 3] + u[g * 3 + 1] * u[T * 3 + 1] + u[g * 3 + 2] * u[T * 3 + 2]) / (k * A);
      p[g] = w + Math.acos(Math.min(1, Math.max(-1, _))) * 2;
    }
    let f = (g) => {
        let T = Math.max(1, Math.round(o * h)),
          R = new Float64Array(h),
          v = 0;
        for (let E = -T; E <= T; E++) v += g[(E + h) % h];
        for (let E = 0; E < h; E++) (R[E] = v / (2 * T + 1)), (v += g[(E + T + 1) % h] - g[(E - T + h) % h]);
        return R;
      },
      m = f(f(p)),
      b = 0;
    for (let g = 0; g < h; g++) b += m[g];
    b /= h;
    for (let g = 0; g < h; g++) {
      let T = n;
      for (let [R, v, E] of r) {
        let w = g / h,
          k = (w - R + 1) % 1,
          A = (v - R + 1) % 1;
        k <= A && (T = Math.max(T, E));
      }
      m[g] = Math.max(m[g], 0) + T * b;
      for (let [R, v, E, w = 0.02] of a) {
        let k = g / h,
          A = (k - R + 1) % 1,
          _ = (v - R + 1) % 1;
        if (A > _) continue;
        let q = Math.min(1, A / w, (_ - A) / w),
          L = q * q * (3 - 2 * q),
          G = i.some(([O, U]) => {
            let N = (k - O + 1) % 1,
              j = (U - O + 1) % 1;
            return N <= j;
          })
            ? Math.sqrt(E)
            : E;
        m[g] *= 1 + (G - 1) * L;
      }
    }
    let S = f(m);
    (this.n = h), (this.U = new Float64Array(h + 1));
    for (let g = 0; g < h; g++) this.U[g + 1] = this.U[g] + S[g];
    let M = this.U[h];
    for (let g = 0; g <= h; g++) this.U[g] /= M;
    (this.density = S), (this.mean = b);
  }
  toScroll(t) {
    let e = Math.floor(t),
      n = (t - e) * this.n,
      o = Math.min(this.n - 1, Math.floor(n)),
      r = n - o;
    return e + this.U[o] + (this.U[o + 1] - this.U[o]) * r;
  }
  toFilm(t) {
    let e = Math.floor(t),
      n = t - e,
      o = this.U,
      r = 0,
      a = this.n;
    for (; a - r > 1; ) {
      let h = (r + a) >> 1;
      o[h] <= n ? (r = h) : (a = h);
    }
    let i = (n - o[r]) / Math.max(1e-12, o[r + 1] - o[r]);
    return e + (r + i) / this.n;
  }
};
function Ir(s, t, { shotsPerSec: e = 3, free: n = 0.3, n: o = 3e3, look: r = 0.004, slow: a = [] } = {}) {
  let i = { pos: [0, 0, 0], look: [0, 0, 0], params: {} },
    h = { pos: [0, 0, 0], look: [0, 0, 0], params: {} },
    l = (m) => m - Math.floor(m),
    c = (m) => {
      let b = [m.look[0] - m.pos[0], m.look[1] - m.pos[1], m.look[2] - m.pos[2]],
        S = Math.hypot(...b) || 1;
      return b.map((M) => M / S);
    },
    u = new Float64Array(o);
  for (let m = 0; m < o; m++) {
    s.sample(l(t.toFilm(m / o)), i);
    let b = i.r,
      S = [...i.pos],
      M = c(i);
    s.sample(l(t.toFilm((m + 1) / o)), h);
    let g = Math.hypot(h.pos[0] - S[0], h.pos[1] - S[1], h.pos[2] - S[2]) / Math.max(1, Math.min(b, h.r)),
      T = c(h),
      R = Math.min(1, Math.max(-1, M[0] * T[0] + M[1] * T[1] + M[2] * T[2]));
    u[m] = (g + Math.acos(R) * 2) * o;
  }
  let d = Math.max(1, Math.round(r * o)),
    p = new Float64Array(o);
  for (let m = 0; m < o; m++) {
    let b = 0;
    for (let g = -d; g <= d; g++) b = Math.max(b, u[(m + g + o) % o]);
    let S = e,
      M = l(t.toFilm(m / o));
    for (let [g, T, R] of a) {
      let v = l(M - g),
        E = l(T - g);
      v <= E && (S *= R);
    }
    p[m] = Math.min(n, S / Math.max(b, 1e-6));
  }
  let f = (m) => {
    let b = l(m) * o,
      S = Math.floor(b) % o,
      M = b - Math.floor(b);
    return p[S] + (p[(S + 1) % o] - p[S]) * M;
  };
  return (f.table = p), (f.rate = u), f;
}
function Nr(
  s,
  t,
  {
    maxTurn: e = 60,
    maxTravel: n = 1.6,
    minDur: o = 3,
    maxDur: r = 8,
    turnLimit: a = 1 / 0,
    scale: i = null,
    weight: h = null,
    n: l = 600,
  } = {},
) {
  let c = (f) => f - Math.floor(f),
    u = { pos: [0, 0, 0], look: [0, 0, 0], params: {} },
    d = { pos: [0, 0, 0], look: [0, 0, 0], params: {} },
    p = (f) => {
      let m = [f.look[0] - f.pos[0], f.look[1] - f.pos[1], f.look[2] - f.pos[2]],
        b = Math.hypot(...m) || 1;
      return m.map((S) => S / b);
    };
  return (f, m) => {
    let b = new Float64Array(l + 1),
      S = new Float64Array(l + 1);
    s.sample(c(t.toFilm(f)), u);
    let M = p(u),
      g = u.pos.slice(),
      T = u.look.slice(),
      R = u.r;
    for (let L = 1; L <= l; L++) {
      let z = c(t.toFilm(f + ((m - f) * L) / l));
      s.sample(z, d);
      let G = p(d),
        O = Math.acos(Math.min(1, M[0] * G[0] + M[1] * G[1] + M[2] * G[2])),
        U = Math.hypot(d.pos[0] - d.look[0] - g[0] + T[0], d.pos[1] - d.look[1] - g[1] + T[1], d.pos[2] - d.look[2] - g[2] + T[2]),
        N = Math.hypot(d.look[0] - T[0], d.look[1] - T[1], d.look[2] - T[2]),
        j = (U + 0.45 * N) / Math.max(1, Math.min(R, d.r));
      (S[L] = S[L - 1] + (O * 180) / Math.PI),
        (b[L] = b[L - 1] + ((O * 180) / Math.PI / e + j / n + 1e-5) * (h ? h(z) : 1)),
        (M = G),
        (g = d.pos.slice()),
        (T = d.look.slice()),
        (R = d.r);
    }
    let v = b[l],
      E = S[l],
      w = 0;
    for (let L = 1; L <= l; L++) {
      let z = b[L] - b[L - 1];
      z > 0 && (w = Math.max(w, (S[L] - S[L - 1]) / z));
    }
    let k = (w * v * 1.5) / a,
      A = new Float64Array(l + 1),
      _ = 0;
    for (let L = 0; L <= l; L++) {
      let z = (v * L) / l;
      for (; _ < l && b[_ + 1] < z; ) _++;
      let G = _ < l ? (z - b[_]) / Math.max(1e-12, b[_ + 1] - b[_]) : 0;
      A[L] = f + (m - f) * Math.min(1, (_ + G) / l);
    }
    return {
      dur: Math.max(Math.min(r, Math.max(o, 1.8 * v)), Math.min(r * 1.4, k)) * (i ? i(c(t.toFilm(f)), c(t.toFilm(m))) : 1),
      map: A,
      need: Math.max(o, 1.8 * v),
    };
  };
}
function Ur(s, t, e, { maxTurn: n = 120, limitScale: o = 0.55, minDur: r = 1.1, maxDur: a = 4.4, n: i = 120 } = {}) {
  let h = (d) => d - Math.floor(d),
    l = { pos: [0, 0, 0], look: [0, 0, 0], params: {} },
    c = { pos: [0, 0, 0], look: [0, 0, 0], params: {} },
    u = (d) => {
      let p = [d.look[0] - d.pos[0], d.look[1] - d.pos[1], d.look[2] - d.pos[2]],
        f = Math.hypot(...p) || 1;
      return p.map((m) => m / f);
    };
  return (d, p) => {
    if (d === p) return r;
    let f = 0,
      m = 0,
      b = (S) => S * S * (3 - 2 * S);
    for (let S = 0; S < i; S++) {
      let M = d + ((p - d) * (S + 0.5)) / i;
      (f += Math.abs(p - d) / i / e(M)),
        s.sample(h(t.toFilm(d + (p - d) * b(S / i))), l),
        s.sample(h(t.toFilm(d + (p - d) * b((S + 1) / i))), c);
      let g = u(l),
        T = u(c),
        R = (Math.acos(Math.min(1, g[0] * T[0] + g[1] * T[1] + g[2] * T[2])) * 180) / Math.PI;
      m = Math.max(m, R * i);
    }
    return Math.min(a, Math.max(r, f * 1.5 * o, m / n));
  };
}
import * as gt from "three";
var Ws = new gt.Vector3(0.47, 0, -0.88).normalize();
function Le(s, t, e, n) {
  return n < 0.45 ? s + (t - s) * (n / 0.45) : t + (e - t) * ((n - 0.45) / 0.55);
}
var Qo = (s, t, e, n, o) => o.setRGB(Le(s[0], t[0], e[0], n), Le(s[1], t[1], e[1], n), Le(s[2], t[2], e[2], n)),
  Nn = (s, t, e) => {
    let n = Math.min(1, Math.max(0, (e - s) / (t - s)));
    return n * n * (3 - 2 * n);
  };
function Os(s, t = new gt.Vector3()) {
  let e = gt.MathUtils.degToRad(Le(7, 0.4, -6, s));
  return t.set(Ws.x * Math.cos(e), Math.sin(e), Ws.z * Math.cos(e));
}
var fe = { sun: { x: Ws.x, y: 0.1, z: Ws.z }, sunCol: { x: 1, y: 0.8, z: 0.5 }, params: { x: 0, y: 0.0015, z: 6, w: 0 } };
gt.ShaderChunk.fog_pars_vertex = `
#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogRay;
#endif`;
gt.ShaderChunk.fog_vertex = `
#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;   // world-space offset from the camera
#endif`;
gt.ShaderChunk.fog_pars_fragment = `
#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	varying vec3 vFogRay;
	uniform vec3 hazeSun;
	uniform vec3 hazeSunCol;
	uniform vec4 hazeParams;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`;
gt.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
	float fogFactor;
	vec3 fogCol = fogColor;
	if ( hazeParams.w > 0.5 ) {
		float fogL = length( vFogRay );
		vec3 fogD = vFogRay / max( fogL, 1e-3 );
		// optical depth of exponential height fog along the ray from the camera to this point
		float fb = hazeParams.y, fdy = fogD.y * fogL * fb;
		float fogOD = hazeParams.x * exp( - max( cameraPosition.y, 0.0 ) * fb ) * fogL * ( abs( fdy ) > 1e-4 ? ( 1.0 - exp( - fdy ) ) / fdy : 1.0 - 0.5 * fdy );
		fogFactor = 1.0 - exp( - fogOD );
		fogCol = mix( fogColor, hazeSunCol, pow( max( dot( fogD, hazeSun ), 0.0 ), hazeParams.z ) );
	} else {
		#ifdef FOG_EXP2
			fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
		#else
			fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
		#endif
	}
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogCol, fogFactor );
#endif`;
for (let s of Object.keys(gt.ShaderLib)) {
  let t = gt.ShaderLib[s].uniforms;
  !t || !t.fogColor || ((t.hazeSun = { value: fe.sun }), (t.hazeSunCol = { value: fe.sunCol }), (t.hazeParams = { value: fe.params }));
}
function Un(s, t = {}) {
  let e = Math.min(1, Math.max(0, s));
  return (
    (t.tod = e),
    (t.sunDir = Os(e, t.sunDir || new gt.Vector3())),
    (t.sunCol = Qo([1, 0.74, 0.5], [1, 0.5, 0.25], [1, 0.627, 0.44], e, t.sunCol || new gt.Color())),
    (t.sunI = Le(4.6, 2.5, 1.3, e)),
    (t.hemiSky = Qo([0.66, 0.76, 1], [0.56, 0.6, 0.86], [0.659, 0.698, 0.824], e, t.hemiSky || new gt.Color())),
    (t.hemiGround = Qo([0.5, 0.4, 0.26], [0.38, 0.28, 0.2], [0.29, 0.227, 0.17], e, t.hemiGround || new gt.Color())),
    (t.hemiI = Le(1.05, 1.25, 1.7, e)),
    (t.envI = Le(0.62, 0.58, 0.85, e)),
    (t.fogCol = Qo([0.5, 0.56, 0.68], [0.36, 0.33, 0.44], [0.15, 0.14, 0.2], e, t.fogCol || new gt.Color())),
    (t.hazeSunCol = Qo([1.55, 1.05, 0.56], [1.35, 0.64, 0.3], [0.5, 0.3, 0.25], e, t.hazeSunCol || new gt.Color())),
    (t.hazeDensity = Le(13e-6, 15e-6, 11e-6, e)),
    (t.hazeFalloff = 1 / Le(650, 550, 450, e)),
    (t.hazeLobe = Le(9, 10, 5, e)),
    (t.exposure = Le(0.74, 0.86, 1, e)),
    (t.lights = Nn(0.42, 0.82, e)),
    (t.stars = Nn(0.7, 1, e) * 0.22),
    (t.keyCol = Qo([1, 0.9, 0.78], [1, 0.88, 0.78], [1, 0.94, 0.88], e, t.keyCol || new gt.Color())),
    (t.shafts = Nn(0.62, 0, e)),
    (t.gradeWarm = Le(1, 0.8, 0.25, e)),
    t
  );
}
var qr = `
  uniform vec3 sunDir; uniform float tod; uniform float time; uniform float stars;
  varying vec3 vDir;
  float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float a = 0.5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s; }
  vec3 tri3(vec3 a, vec3 b, vec3 c, float t){ return t < 0.45 ? mix(a, b, t / 0.45) : mix(b, c, (t - 0.45) / 0.55); }
  float CLOUD;   // cloud cover of the last sky() lookup (stars hide behind it)
  // sky radiance in direction d (linear, HDR). withSun: draw the sun's disc (the visible sky does;
  // the environment map doesn't, because the sun light itself makes the highlights)
  vec3 sky(vec3 d, float withSun){
    float t = clamp(tod, 0., 1.);
    float el = d.y;
    vec3 sh = normalize(vec3(sunDir.x, 0., sunDir.z));
    float s = max(dot(normalize(vec3(d.x, 0., d.z) + vec3(1e-5)), sh), 0.);   // toward the sun's bearing
    float mu = dot(d, sunDir);                                                  // toward the sun itself
    vec3 zen = tri3(vec3(0.15, 0.28, 0.6), vec3(0.085, 0.15, 0.36), vec3(0.035, 0.065, 0.17), t);
    vec3 mid = tri3(vec3(0.34, 0.48, 0.76), vec3(0.2, 0.26, 0.5), vec3(0.10, 0.14, 0.29), t);
    vec3 horA = tri3(vec3(0.82, 0.78, 0.76), vec3(0.62, 0.47, 0.6), vec3(0.40, 0.31, 0.38), t);   // horizon, away from the sun
    vec3 horS = tri3(vec3(1.9, 1.3, 0.72), vec3(2.3, 1.0, 0.4), vec3(0.95, 0.5, 0.3), t);          // horizon, toward it
    vec3 col = mix(mix(horA, horS, pow(s, 3.)), mid, smoothstep(0.0, 0.2, el));
    col = mix(col, zen, smoothstep(0.15, 0.8, el));
    // the afterglow: warm light low around the sun's bearing
    float glow = pow(s, 4.0) * exp(-max(el, 0.0) * mix(4.5, 7.0, t));
    float band = pow(s, 1.5) * exp(-max(el, 0.0) * 18.0);
    col += tri3(vec3(0.7, 0.45, 0.2), vec3(1.2, 0.48, 0.18), vec3(1.35, 0.62, 0.24), t) * glow
         + tri3(vec3(0.3, 0.18, 0.08), vec3(0.9, 0.34, 0.18), vec3(0.55, 0.2, 0.11), t) * band;
    // the sun: a halo of light scattered in the haze, and the disc while it's above the horizon
    float up = smoothstep(-0.03, 0.01, sunDir.y);
    float m = max(mu, 0.);
    col += tri3(vec3(1.5, 1.0, 0.5), vec3(1.8, 0.75, 0.28), vec3(0.4, 0.16, 0.08), t) * (pow(m, 24.) * 1.1 + pow(m, 6.) * 0.32 + pow(m, 600.) * 5. * up);
    col += tri3(vec3(70., 48., 26.), vec3(55., 22., 7.), vec3(0.), t) * smoothstep(0.99994, 0.99998, mu) * up * smoothstep(-0.006, 0.004, el) * withSun;
    // clouds: a broken layer of soft streaks, lit gold (then pink) on the side toward the sun,
    // with a bright edge where they cross in front of it
    CLOUD = 0.;
    if (el > 0.0) {
      vec2 uv = d.xz / (el + 0.06) * 0.55;
      uv.x *= 0.55;
      float n = fbm(uv * 1.6 + vec2(time * 0.004, 0.)) * 0.75 + fbm(uv * 5.2) * 0.25;
      float cover = smoothstep(0.52, 0.74, n) * smoothstep(0.015, 0.1, el) * (1. - smoothstep(0.35, 0.8, el));
      float lit = pow(s, 2.5) * (0.55 + 0.45 * smoothstep(0.6, 0.85, n));
      vec3 cc = tri3(vec3(0.62, 0.62, 0.7), vec3(0.32, 0.27, 0.38), vec3(0.16, 0.15, 0.22), t);
      cc += tri3(vec3(1.5, 1.05, 0.6), vec3(1.7, 0.62, 0.35), vec3(1.0, 0.5, 0.32), t) * lit * 1.1;
      cc += vec3(0.9, 0.35, 0.3) * pow(s, 1.2) * 0.18 * smoothstep(0.3, 0.8, t);
      cc += tri3(vec3(3.0, 2.1, 1.1), vec3(2.6, 1.1, 0.45), vec3(0.), t) * pow(m, 30.) * (1. - smoothstep(0.62, 0.86, n)) * up * 1.6;
      CLOUD = cover;
      col = mix(col, cc, cover * 0.88);
    }
    // below the horizon: the land (only reflections and the environment see it)
    col = mix(col, tri3(vec3(0.3, 0.27, 0.2), vec3(0.17, 0.13, 0.12), vec3(0.07, 0.065, 0.08), t), smoothstep(0.0, -0.06, el));
    return col;
  }
`;
function qn(s = 4e4) {
  let t = new gt.ShaderMaterial({
      uniforms: { sunDir: { value: Os(0) }, tod: { value: 0 }, time: { value: 0 }, stars: { value: 0 } },
      vertexShader:
        "varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }",
      fragmentShader:
        qr +
        `
      void main(){
        vec3 d = normalize(vDir);
        vec3 col = sky(d, 1.);
        // stars: hashed cells, twinkle slowly, fade near the glow and the horizon and behind cloud
        vec3 cell = floor(d * 380.0);
        float st = step(0.9975, h(cell)) * smoothstep(0.12, 0.5, d.y) * stars * (1. - CLOUD);
        col += vec3(0.8, 0.85, 1.0) * st * (0.4 + 0.6 * sin(time * 0.8 + h(cell + 3.1) * 40.0));
        // the moon, rising in the south-east as the evening goes: a waxing gibbous with faint maria,
        // pale by day and brightening into blue hour, with a soft halo in the haze
        {
          vec3 M = normalize(vec3(-0.78, 0.30, 0.55));
          float mc = dot(d, M), R = 0.0105;
          float rr = sqrt(max(0., 2. * (1. - mc))) / R;                  // 0 at the centre, 1 at the limb
          vec3 mx = normalize(cross(M, vec3(0., 1., 0.))), my = cross(mx, M);
          vec2 q = vec2(dot(d - M, mx), dot(d - M, my)) / R;
          float lit = smoothstep(-0.05, 0.05, q.x + 0.55 * sqrt(max(0., 1. - q.y * q.y)) - 0.25);   // the terminator
          float maria = 0.78 + 0.22 * vn(q * 2.6 + 4.) * vn(q * 5.1 + 1.);
          float disc = smoothstep(1.02, 0.96, rr) * lit * maria * (1. - 0.25 * rr * rr);
          float show = mix(0.18, 1., smoothstep(0.35, 0.9, tod)) * (1. - CLOUD * 0.8);
          col = mix(col, vec3(1.0, 0.97, 0.9) * mix(1.2, 3.2, smoothstep(0.4, 1., tod)), disc * show);
          col += vec3(0.5, 0.55, 0.7) * pow(max(mc, 0.), 2400.) * 0.25 * show * smoothstep(0.4, 1., tod);
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
      side: gt.BackSide,
      depthWrite: !1,
      fog: !1,
    }),
    e = new gt.Mesh(new gt.SphereGeometry(s, 48, 24), t);
  return (e.frustumCulled = !1), (e.renderOrder = -10), e;
}
var gs = class {
  constructor(t, e, n = 128) {
    (this.renderer = t),
      (this.scene = new gt.Scene()),
      (this.mat = new gt.ShaderMaterial({
        uniforms: { sunDir: e.sunDir, tod: e.tod, time: { value: 0 }, stars: { value: 0 } },
        vertexShader:
          "varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader: qr + "void main(){ gl_FragColor = vec4(sky(normalize(vDir), 0.), 1.0); }",
        side: gt.BackSide,
        depthWrite: !1,
      })),
      this.scene.add(new gt.Mesh(new gt.SphereGeometry(10, 48, 24), this.mat)),
      (this.cube = new gt.WebGLCubeRenderTarget(n, { type: gt.HalfFloatType, generateMipmaps: !1 })),
      (this.cubeCam = new gt.CubeCamera(0.1, 100, this.cube)),
      (this.pmrem = new gt.PMREMGenerator(t)),
      (this.target = null),
      (this.last = -1);
  }
  update(t, { force: e = !1, step: n = 0.012 } = {}) {
    return !e && this.target && Math.abs(t - this.last) < n
      ? this.target.texture
      : ((this.last = t),
        this.cubeCam.update(this.renderer, this.scene),
        (this.target = this.pmrem.fromCubemap(this.cube.texture, this.target)),
        this.target.texture);
  }
};
import * as Wr from "three";
var nc = Os(0.08);
function Or() {
  return new Wr.Color(0.15, 0.14, 0.2);
}
import * as Et from "three";
var xs = {
    keyDir: { value: new Et.Vector3(0, 1, 0) },
    keyColor: { value: new Et.Color(1, 0.94, 0.86) },
    glowDir: { value: new Et.Vector3(-0.28, 0.2, -1).normalize() },
    glowColor: { value: new Et.Color(1, 0.6, 0.42) },
    ambient: { value: new Et.Color(0.1, 0.105, 0.13) },
    viewH: { value: 900 },
  },
  bi = `
  attribute vec3 aT; attribute float aSide; attribute float aRad; attribute float aVar;
  uniform float viewH;
  varying vec3 vT; varying vec3 vW; varying float vSide; varying float vFade; varying float vVar;
  void main(){
    vec4 wp = modelMatrix * vec4(position, 1.);
    vec3 T = normalize(mat3(modelMatrix) * aT);
    vec3 V = normalize(cameraPosition - wp.xyz);
    vec3 S = cross(T, V); float sl = length(S);
    S = sl > 1e-5 ? S / sl : normalize(cross(T, vec3(0., 1., 0.01)));
    float depth = max(0.05, -(viewMatrix * wp).z);
    float px = 2. * depth / (projectionMatrix[1][1] * viewH);    // world size of one pixel here
    float w = max(aRad, 0.55 * px);
    vFade = aRad / w;
    wp.xyz += S * aSide * w;
    vT = T; vW = wp.xyz; vSide = aSide; vVar = aVar;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,
  Mi = `
  uniform vec3 keyDir, keyColor, glowDir, glowColor, ambient; uniform float opacity, glint;
  varying vec3 vT; varying vec3 vW; varying float vSide; varying float vFade; varying float vVar;
  float kk(vec3 T, vec3 H){ float d = dot(T, H); return sqrt(max(0., 1. - d * d)); }
  void main(){
    vec3 T = normalize(vT), V = normalize(cameraPosition - vW);
    // a tight glint (only a short stretch of each thread lines up with the light) on a faint sheen
    float hk = kk(T, normalize(keyDir + V)), hg = kk(T, normalize(glowDir + V));
    float spec = pow(hk, 900.) * 2.6 + pow(hk, 60.) * 0.14 + pow(hg, 500.) * 1.2;
    float diff = kk(T, keyDir) * 0.07;
    vec3 col = ambient * 0.9 + keyColor * (diff + spec * glint) * vVar + glowColor * (0.03 + spec * 0.2 * glint) * vVar;
    // soft across the ribbon, so a 1-pixel thread is a smooth line, not a stair-stepped bar
    float across = 1. - smoothstep(0.35, 1., abs(vSide));
    // a glinting thread scatters light well beyond its width, so it shows even when it's far thinner
    // than a pixel; a thread facing away from the light all but disappears, as real silk does
    float a = opacity * across * clamp(vFade * (0.17 + 1.7 * spec * glint), 0., 0.85);
    if (a < 0.003) discard;
    gl_FragColor = vec4(col, a);
  }`;
function Ri({ opacity: s = 0.6, glint: t = 1 } = {}) {
  return new Et.ShaderMaterial({
    uniforms: { ...xs, opacity: { value: s }, glint: { value: t } },
    vertexShader: bi,
    fragmentShader: Mi,
    transparent: !0,
    depthWrite: !1,
    side: Et.DoubleSide,
  });
}
function ys(s, t = {}) {
  let e = 0,
    n = 0;
  for (let m of s) (e += m.pts.length * 2), (n += (m.pts.length - 1) * 6);
  let o = new Float32Array(e * 3),
    r = new Float32Array(e * 3),
    a = new Float32Array(e),
    i = new Float32Array(e),
    h = new Float32Array(e),
    l = new Uint32Array(n),
    c = 0,
    u = 0,
    d = new Et.Vector3();
  for (let m of s) {
    let b = m.pts.length,
      S = c;
    for (let M = 0; M < b; M++) {
      let g = m.pts[Math.max(0, M - 1)],
        T = m.pts[Math.min(b - 1, M + 1)];
      d.subVectors(T, g).normalize();
      for (let R of [-1, 1])
        o.set([m.pts[M].x, m.pts[M].y, m.pts[M].z], c * 3),
          r.set([d.x, d.y, d.z], c * 3),
          (a[c] = R),
          (i[c] = m.r * (M === 0 || M === b - 1 ? 0.6 : 1)),
          (h[c] = m.v ?? 1),
          c++;
      if (M < b - 1) {
        let R = S + M * 2;
        l.set([R, R + 1, R + 2, R + 1, R + 3, R + 2], u), (u += 6);
      }
    }
  }
  let p = new Et.BufferGeometry();
  p.setAttribute("position", new Et.BufferAttribute(o, 3)),
    p.setAttribute("aT", new Et.BufferAttribute(r, 3)),
    p.setAttribute("aSide", new Et.BufferAttribute(a, 1)),
    p.setAttribute("aRad", new Et.BufferAttribute(i, 1)),
    p.setAttribute("aVar", new Et.BufferAttribute(h, 1)),
    p.setIndex(new Et.BufferAttribute(l, 1)),
    p.computeBoundingSphere();
  let f = new Et.Mesh(p, Ri(t));
  if (((f.renderOrder = 3), (f.frustumCulled = !0), (f.userData.noOcclude = !0), t.dew !== 0)) {
    let m = 1 + s.length * 7919,
      b = () => (m = (m * 16807) % 2147483647) / 2147483647,
      S = [];
    for (let M of s)
      for (let g = 1; g < M.pts.length - 1; g++) b() < (t.dew ?? 0.03) && S.push([M.pts[g], Math.max(0.025, M.r * (1.4 + b() * 2.2))]);
    if (S.length) {
      let M = Math.min(S.length, 60),
        g = new Et.InstancedMesh(Hi, Si, M),
        T = new Et.Matrix4();
      for (let R = 0; R < M; R++) {
        let [v, E] = S[R];
        T.makeScale(E, E * 0.92, E).setPosition(v.x, v.y - E * 0.5, v.z), g.setMatrixAt(R, T);
      }
      (g.userData.noOcclude = !0), (g.userData.noBake = !0), g.computeBoundingSphere(), f.add(g);
    }
  }
  return f;
}
var Hi = new Et.IcosahedronGeometry(1, 0),
  Si = new Et.MeshStandardMaterial({ color: 14673642, roughness: 0.04, metalness: 0, envMapIntensity: 2.2, emissive: 1711394 });
function Ko(s, t, e, n = 14) {
  let o = [],
    r = s.distanceTo(t);
  for (let a = 0; a <= n; a++) {
    let i = a / n,
      h = s.clone().lerp(t, i);
    (h.y -= r * e * 4 * i * (1 - i)), o.push(h);
  }
  return o;
}
function $r(s, t, e, { count: n = 160, seed: o = 1, r = 0.006, droop: a = 0.25 } = {}) {
  let i = xt(o),
    h = [],
    l = new Et.Vector3().crossVectors(t, e).normalize(),
    c = (u, d) => {
      let p = (1 - u * u) * (1 - d * d) * a * Math.min(t.length(), e.length());
      return s
        .clone()
        .addScaledVector(t, u)
        .addScaledVector(e, d)
        .addScaledVector(l, -p)
        .add(new Et.Vector3(0, -p * 0.5, 0));
    };
  for (let u = 0; u < n; u++) {
    let d = () => (i() + i() + i()) / 1.5 - 1,
      p = d(),
      f = d(),
      m = i() * Math.PI,
      b = 0.15 + i() * 0.6,
      S = Math.max(-1, Math.min(1, p + Math.cos(m) * b)),
      M = Math.max(-1, Math.min(1, f + Math.sin(m) * b)),
      g = [],
      T = (i() - 0.5) * 0.5;
    for (let R = 0; R <= 10; R++) {
      let v = R / 10,
        E = Math.sin(v * Math.PI) * T;
      g.push(c(p + (S - p) * v - Math.sin(m) * E, f + (M - f) * v + Math.cos(m) * E));
    }
    h.push({ pts: g, r: r * (0.4 + i() * 0.8), v: 0.45 + i() * 0.55 });
  }
  return h;
}
var Zo = null;
function ki() {
  if (Zo) return Zo;
  let s = 512,
    t = document.createElement("canvas");
  t.width = t.height = s;
  let e = t.getContext("2d"),
    n = xt(77);
  e.lineCap = "round";
  for (let o = 0; o < 2600; o++) {
    let r = s / 2 + (n() - 0.5) * s * 0.8 * Math.sqrt(n()),
      a = s / 2 + (n() - 0.5) * s * 0.8 * Math.sqrt(n()),
      i = 20 + n() * 90,
      h = n() * Math.PI * 2,
      l = (n() - 0.5) * 40,
      c = Math.max(0, 1 - Math.hypot(r - s / 2, a - s / 2) / (s * 0.45));
    (e.strokeStyle = `rgba(225,228,236,${(0.02 + n() * 0.07) * c})`),
      (e.lineWidth = 0.4 + n() * 0.6),
      e.beginPath(),
      e.moveTo(r - (Math.cos(h) * i) / 2, a - (Math.sin(h) * i) / 2),
      e.quadraticCurveTo(r + l, a - l, r + (Math.cos(h) * i) / 2, a + (Math.sin(h) * i) / 2),
      e.stroke();
  }
  return (Zo = new Et.CanvasTexture(t)), (Zo.colorSpace = Et.SRGBColorSpace), (Zo.anisotropy = 4), Zo;
}
function jr(s, t, e, { opacity: n = 0.32, droop: o = 0.25 } = {}) {
  let r = new Et.PlaneGeometry(2, 2, 8, 8),
    a = r.attributes.position,
    i = new Et.Vector3().crossVectors(t, e).normalize(),
    h = new Et.Vector3();
  for (let c = 0; c < a.count; c++) {
    let u = (a.getX(c) / 2) * 2,
      d = (a.getY(c) / 2) * 2,
      p = (1 - u * u) * (1 - d * d) * o * Math.min(t.length(), e.length());
    h.copy(s).addScaledVector(t, u).addScaledVector(e, d).addScaledVector(i, -p), (h.y -= p * 0.5), a.setXYZ(c, h.x, h.y, h.z);
  }
  r.computeVertexNormals();
  let l = new Et.Mesh(
    r,
    new Et.MeshStandardMaterial({
      map: ki(),
      transparent: !0,
      opacity: n,
      depthWrite: !1,
      side: Et.DoubleSide,
      roughness: 0.8,
      color: 13224914,
      emissive: 789776,
    }),
  );
  return (l.renderOrder = 2), (l.userData.noOcclude = !0), l;
}
import * as y from "three";
import * as _e from "three";
var zi = `
  varying vec3 vP; varying vec3 vCam;
  void main() {
    vP = position;
    vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,
  Ci = `
  uniform vec3 room;      // half width, depth, x offset of the room centre from the window centre
  uniform vec2 yr;        // floor and ceiling height relative to the window centre
  uniform vec2 win;       // half size of the opening
  uniform float lit;      // 1 = lamp on, 0 = dark room
  uniform vec3 lamp;      // lamp position in room space
  uniform vec3 wallCol, floorCol, sofaCol, artCol;
  uniform float curtain;  // curtain width as a fraction of the half opening
  uniform float dusk;     // light coming in from outside
  varying vec3 vP; varying vec3 vCam;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  // ray / axis-aligned box, returns entry t (or 1e9) and the entry normal
  float box(vec3 ro, vec3 rd, vec3 lo, vec3 hi, out vec3 n) {
    vec3 inv = 1. / rd;
    vec3 t0 = (lo - ro) * inv, t1 = (hi - ro) * inv;
    vec3 tn = min(t0, t1), tf = max(t0, t1);
    float a = max(max(tn.x, tn.y), tn.z), b = min(min(tf.x, tf.y), tf.z);
    if (b < max(a, 0.) ) return 1e9;
    n = a == tn.x ? vec3(-sign(rd.x), 0., 0.) : a == tn.y ? vec3(0., -sign(rd.y), 0.) : vec3(0., 0., -sign(rd.z));
    return a;
  }

  void main() {
    vec3 ro = vP; ro.x -= room.z;
    vec3 rd = normalize(vP - vCam);
    rd.z = min(rd.z, -1e-3);
    if (abs(rd.x) < 1e-4) rd.x = 1e-4;
    if (abs(rd.y) < 1e-4) rd.y = 1e-4;
    float hw = room.x, D = room.y;

    float tx = ((rd.x > 0. ? hw : -hw) - ro.x) / rd.x;
    float ty = ((rd.y > 0. ? yr.y : yr.x) - ro.y) / rd.y;
    float tz = (-D - ro.z) / rd.z;
    float t = min(min(tx, ty), tz);
    vec3 h = ro + rd * t;
    vec3 n, base;
    int surf;
    if (t == tz) { n = vec3(0., 0., 1.); base = wallCol; surf = 0; }
    else if (t == tx) { n = vec3(-sign(rd.x), 0., 0.); base = wallCol * 0.93; surf = 1; }
    else if (rd.y < 0.) {
      n = vec3(0., 1., 0.); surf = 2;
      vec2 b = vec2(floor(h.x / 13.), floor((h.z + hash(vec2(floor(h.x / 13.), 3.)) * 90.) / 120.));
      base = floorCol * (0.82 + 0.3 * hash(b));
    } else { n = vec3(0., -1., 0.); base = vec3(0.86, 0.84, 0.8); surf = 3; }

    // skirting board along the walls
    if (surf < 2 && h.y < yr.x + 11.) base = vec3(0.88, 0.86, 0.82);
    // a framed picture on the back wall
    if (surf == 0) {
      vec2 q = vec2(h.x - hw * 0.2, h.y - (yr.x + 150.));
      if (abs(q.x) < 34. && abs(q.y) < 24.) base = (abs(q.x) < 29. && abs(q.y) < 19.) ? artCol : vec3(0.08, 0.06, 0.05);
    }

    // sofa against the back wall: seat block and a back cushion
    vec3 sn;
    float ts = box(ro, rd, vec3(-95., yr.x, -D), vec3(85., yr.x + 44., -D + 88.), sn);
    vec3 sn2;
    float ts2 = box(ro, rd, vec3(-95., yr.x, -D), vec3(85., yr.x + 82., -D + 26.), sn2);
    if (ts2 < ts) { ts = ts2; sn = sn2; }
    if (ts < t) { t = ts; h = ro + rd * t; n = sn; base = sofaCol * (0.9 + 0.1 * sin(h.x * 0.25)); surf = 4; }

    // lighting: a warm lamp in the room, a little cool dusk light through the window
    vec3 L = lamp - h; float dl = length(L); L /= dl;
    float diff = max(dot(n, L), 0.) * 0.7 + 0.3;
    float fall = 1. / (1. + dl * dl * 0.000035);
    // soft darkening into the room's corners
    float dX = hw - abs(h.x), dF = h.y - yr.x, dC = yr.y - h.y, dZ = D + h.z;
    if (surf == 1) dX = 1e3; if (surf == 2) dF = 1e3; if (surf == 3) dC = 1e3; if (surf == 0) dZ = 1e3;
    float ao = surf == 4 ? 0.8 : mix(0.5, 1., smoothstep(0., 50., min(min(dX, dF), min(dC, dZ))));
    vec3 warm = vec3(1., 0.64, 0.36);
    vec3 col = base * ao * (lit * warm * 2.3 * diff * fall + dusk * vec3(0.10, 0.11, 0.16) * (0.5 + 0.5 * smoothstep(-D, 0., h.z)));

    // the lamp shade, seen directly
    float s = dot(lamp - ro, rd);
    if (s > 0. && s < t) {
      float dp = length(ro + rd * s - lamp);
      col = mix(col, warm * (0.6 + 2.6 * lit), smoothstep(13., 10., dp));
    }

    // curtains just inside the glass, lit from behind
    float tc = (-5. - ro.z) / rd.z;
    vec3 c = ro + rd * tc;
    float cx = abs(c.x + room.z) - win.x * (1. - curtain);
    if (curtain > 0. && cx > 0. && abs(c.y) < win.y + 20.) {
      float fold = 0.72 + 0.28 * sin(c.x * 0.9 + sin(c.y * 0.05) * 0.6);
      vec3 cc = vec3(0.86, 0.8, 0.7) * fold * (lit * warm * 1.25 + dusk * vec3(0.12, 0.12, 0.15));
      col = mix(col, cc, 0.93);
    }
    gl_FragColor = vec4(col, 1.);
  }`,
  Yr = [
    { wall: [0.78, 0.7, 0.6], floor: [0.42, 0.27, 0.16], sofa: [0.25, 0.3, 0.34], art: [0.3, 0.42, 0.45] },
    { wall: [0.72, 0.73, 0.68], floor: [0.5, 0.36, 0.22], sofa: [0.42, 0.3, 0.22], art: [0.6, 0.4, 0.25] },
    { wall: [0.8, 0.74, 0.66], floor: [0.36, 0.24, 0.15], sofa: [0.32, 0.26, 0.3], art: [0.25, 0.35, 0.28] },
  ];
function Xr({ w: s, h: t, sill: e, lit: n, seed: o = 1 }) {
  let r = Yr[o % Yr.length],
    a = (u) => {
      let d = Math.sin(o * 91.7 + u * 13.1) * 43758.5453;
      return d - Math.floor(d);
    },
    i = -(e + t / 2),
    h = 244 - e - t / 2,
    l = 170 + a(1) * 70,
    c = (a(2) - 0.5) * 90;
  return new _e.ShaderMaterial({
    vertexShader: zi,
    fragmentShader: Ci,
    uniforms: {
      room: { value: new _e.Vector3(l, 360 + a(3) * 120, c) },
      yr: { value: new _e.Vector2(i, h) },
      win: { value: new _e.Vector2(s / 2, t / 2) },
      lit: { value: n ? 1 : 0.06 },
      lamp: { value: new _e.Vector3((a(4) > 0.5 ? 1 : -1) * (l - 45), i + 135, -(220 + a(5) * 100)) },
      wallCol: { value: new _e.Color(...r.wall) },
      floorCol: { value: new _e.Color(...r.floor) },
      sofaCol: { value: new _e.Color(...r.sofa) },
      artCol: { value: new _e.Color(...r.art) },
      curtain: { value: 0.22 + a(6) * 0.14 },
      dusk: { value: 1 },
    },
  });
}
var C = X,
  le = C.x1 - C.x0,
  Zt = C.z1 - C.z0,
  mc = C.wallTop - C.floor;
function Po(s, t, e) {
  let n = {};
  for (let [o, r] of Object.entries(s)) {
    let a = r.clone();
    (a.needsUpdate = !0), a.repeat.set(t, e), (n[o] = a);
  }
  return n;
}
var Qr = {
    uniforms: {
      reveal: { value: 0 },
      time: { value: 0 },
      color: { value: new y.Color(0.85, 0.05, 0.07) },
      intensity: { value: 1.1 },
      hover: { value: 0 },
      fade: { value: 1 },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `
    uniform float reveal, time, intensity, hover, fade; uniform vec3 color; varying vec2 vUv;
    void main(){
      float along = vUv.x;
      float on = smoothstep(reveal, reveal - 0.05, along);
      float head = smoothstep(0.04, 0., abs(along - reveal)) * step(0.001, reveal) * (1. - step(0.999, reveal));
      float pulse = smoothstep(0.94, 1., fract(along * 5. - time * 0.25)) * 0.5;
      float a = (on * (0.6 + pulse) + head * 1.2) * fade;
      gl_FragColor = vec4(color * intensity * (1. + hover * 1.2), a);
    }`,
  },
  Zr = {
    uniforms: { reveal: { value: 0 }, time: { value: 0 }, color: { value: new y.Color(0.75, 0.04, 0.06) } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `
    uniform float reveal, time; uniform vec3 color; varying vec2 vUv;
    void main(){
      float fade = (1. - vUv.y) * (1. - vUv.y);
      float a = fade * 0.13 * reveal;
      gl_FragColor = vec4(color, a);
    }`,
  };
function vs(s, t) {
  let e = new y.CatmullRomCurve3(s, !1, "catmullrom", 0),
    n = Math.max(16, Math.floor(e.getLength() / 8)),
    o = new y.TubeGeometry(e, n, t, 5, !1),
    r = new y.ShaderMaterial({
      ...Qr,
      uniforms: y.UniformsUtils.clone(Qr.uniforms),
      transparent: !0,
      depthWrite: !1,
      blending: y.AdditiveBlending,
    }),
    a = new y.Mesh(o, r);
  return (a.renderOrder = 5), a;
}
function $s(s, t, e, n, o, r) {
  return [
    [-e / 2, -n / 2],
    [e / 2, -n / 2],
    [e / 2, n / 2],
    [-e / 2, n / 2],
    [-e / 2, -n / 2 + 0.01],
  ].map(([i, h]) => (o === "z" ? new y.Vector3(s + i, t + h, r) : new y.Vector3(r, t + h, s + i)));
}
function _i(s, t, e, n, o = null) {
  let r = [...new Set([-s, s, ...n.flatMap((d) => [d[0], d[2]])])].sort((d, p) => d - p),
    a = [...new Set([t, e, ...n.flatMap((d) => [d[1], d[3]])])].sort((d, p) => d - p),
    i = [],
    h = [],
    l = (d, p) => (i.push(d, p, 0), i.length / 3 - 1);
  for (let d = 0; d < a.length - 1; d++)
    for (let p = 0; p < r.length - 1; p++) {
      let f = (r[p] + r[p + 1]) / 2,
        m = (a[d] + a[d + 1]) / 2;
      if (n.some((T) => f > T[0] && f < T[2] && m > T[1] && m < T[3])) continue;
      let b = l(r[p], a[d]),
        S = l(r[p + 1], a[d]),
        M = l(r[p + 1], a[d + 1]),
        g = l(r[p], a[d + 1]);
      h.push(b, S, M, b, M, g);
    }
  if (o !== null) {
    let d = r.map((f) => l(f, e)),
      p = l(0, o);
    for (let f = 0; f < d.length - 1; f++) h.push(d[f], d[f + 1], p);
  }
  let c = new y.BufferGeometry();
  c.setAttribute("position", new y.Float32BufferAttribute(i, 3));
  let u = [];
  for (let d = 0; d < i.length; d += 3) u.push(i[d] / 90, (i[d + 1] - t) / 90);
  return c.setAttribute("uv", new y.Float32BufferAttribute(u, 2)), c.setIndex(h), c.computeVertexNormals(), c;
}
function Kr(s) {
  let t = new y.Group();
  t.name = "house";
  let e = s.texSize,
    n = Es(e, 17, [0.5, 0.49, 0.47]),
    o = { found: Ze("concrete"), siding: Ze("siding"), roof: Ze("roof"), concrete: Ze("concrete") },
    r = (W) =>
      Pn(
        o.found
          ? Fd(
              Ns(
                new y.MeshStandardMaterial({
                  ...Re({ ...o.found, size: [110, 110] }, { w: W, h: C.floor }),
                  color: 13223357,
                  normalScale: new y.Vector2(0.8, 0.8),
                }),
                n.normalMap,
                { scale: 110 / 12, strength: 0.45 },
              ),
              { mean: [0.1469, 0.1271, 0.0992], scale: 6.1 },
            )
          : new y.MeshStandardMaterial({ ...Po(n, W / 36, C.floor / 36), roughness: 0.95, normalScale: new y.Vector2(0.45, 0.45) }),
        { splash: [0, 14], dust: [0.3, 0.26, 0.21], amount: 0.15, streaks: 0, damp: 0.18 },
      ),
    a = Sn(e, 41, [0.2, 0.205, 0.215], 6),
    i = new y.MeshStandardMaterial({ color: 14276303, roughness: 0.55 }),
    h = Sn(512, 53, [0.85, 0.84, 0.8], 24),
    l = dr(e, 11),
    c = new y.MeshStandardMaterial({ color: 3879467, roughness: 0.42, metalness: 0.3 });
  for (let [W, Y, J, dt] of [
    [le, 0, C.z1, 0],
    [le, 0, C.z0, Math.PI],
    [Zt, C.x1, 0, Math.PI / 2],
    [Zt, C.x0, 0, -Math.PI / 2],
  ]) {
    let ct = new y.Mesh(new y.PlaneGeometry(W, C.floor), r(W));
    ct.position.set(Y, C.floor / 2, J), (ct.rotation.y = dt), (ct.receiveShadow = !0), t.add(ct);
  }
  let u = new y.Mesh(new y.BoxGeometry(le, 2, Zt), r(le));
  (u.position.y = C.floor - 1), t.add(u);
  let d = [
      [-420, "front", !0, 3],
      [-200, "front", !0, 5],
      [400, "front", !1, 11, 150, 132],
      [-330, "back", !0, 7],
      [30, "back", !1, 13],
      [160, "left", !1, 17],
      [-120, "right", !0, 9],
    ],
    p = 92,
    f = 2.2,
    m = 1.5,
    b = C.floor + m,
    S = C.soffit - b,
    M = b + S / 2,
    g = (W) => C.ridge - Math.abs(W) * C.pitch,
    T = Pn(
      o.siding
        ? new y.MeshStandardMaterial({ ...Re(o.siding, { perUnit: 90 }), color: 3816513, normalScale: new y.Vector2(1.1, 1.1) })
        : new y.MeshStandardMaterial({ ...Po(a, 1, 1), roughness: 0.62, normalScale: new y.Vector2(1.2, 1.2) }),
      { splash: [C.floor, C.floor + 45], dust: [0.2, 0.17, 0.13], amount: 0.42, streaks: 0.12 },
    ),
    R = {
      front: { len: le + 2 * f, x: 0, z: C.z1 + f, ry: 0, local: (W) => W, gable: !1 },
      back: { len: le + 2 * f, x: 0, z: C.z0 - f, ry: Math.PI, local: (W) => -W, gable: !1 },
      left: { len: Zt + 2 * f, x: C.x0 - f, z: 0, ry: -Math.PI / 2, local: (W) => W, gable: !0 },
      right: { len: Zt + 2 * f, x: C.x1 + f, z: 0, ry: Math.PI / 2, local: (W) => -W, gable: !0 },
    };
  for (let [W, Y] of Object.entries(R)) {
    let J = Y.len / 2,
      dt = d
        .filter((se) => se[1] === W)
        .map(([se, , , , oe = 100, Xt = 132]) => {
          let ae = Y.local(se),
            He = C.floor + p;
          return [ae - oe / 2, He, ae + oe / 2, He + Xt];
        }),
      ct = _i(J, b, g(Zt / 2 + f), dt, Y.gable ? C.ridge : null),
      tt = new y.Mesh(ct, T);
    tt.position.set(Y.x, 0, Y.z), (tt.rotation.y = Y.ry), (tt.castShadow = tt.receiveShadow = !0), t.add(tt);
    let wt = Y.x,
      vt = Y.z,
      Pt = Y.ry,
      Dt = Y.len,
      qt = new y.Mesh(new y.BoxGeometry(Dt, 1.2, f), new y.MeshStandardMaterial({ color: 1710877, roughness: 0.7 }));
    qt.position.set(0, C.floor + m + 0.6, -f / 2 - 0.2),
      qt.applyMatrix4(new y.Matrix4().makeRotationY(Pt)),
      qt.position.add(new y.Vector3(wt, 0, vt)),
      t.add(qt);
    let te = new y.Mesh(new y.PlaneGeometry(Dt, m + 3.2), new y.MeshBasicMaterial({ color: 131586 }));
    te.position.set(0, C.floor + m / 2 - 1.5, -f + 0.25),
      te.applyMatrix4(new y.Matrix4().makeRotationY(Pt)),
      te.position.add(new y.Vector3(wt, 0, vt)),
      t.add(te);
  }
  for (let [W, Y] of [
    [C.x0, C.z0],
    [C.x1, C.z0],
    [C.x0, C.z1],
    [C.x1, C.z1],
  ]) {
    let J = new y.Mesh(new y.BoxGeometry(11, S, 11), i);
    J.position.set(W + Math.sign(W) * 3.5, M, Y + Math.sign(Y) * 3.5), (J.castShadow = !0), t.add(J);
  }
  for (let W of [1, -1]) {
    let Y = new y.Mesh(new y.BoxGeometry(4, 50, 40), i);
    Y.position.set(W * (le / 2 + 3), C.wallTop + 70, 0), t.add(Y);
    let J = new y.Mesh(new y.PlaneGeometry(32, 42), new y.MeshStandardMaterial({ color: 1118481, roughness: 0.8 }));
    J.position.set(W * (le / 2 + 5.1), C.wallTop + 70, 0), (J.rotation.y = (W * Math.PI) / 2), t.add(J);
  }
  {
    let Y = Zt / 2 - 8,
      J = new y.Shape();
    J.moveTo(-Y, 1), J.lineTo(Y, 1), J.lineTo(Y, g(Y) - 8), J.lineTo(0, C.ridge - 8), J.lineTo(-Y, g(Y) - 8), J.closePath();
    let dt = new y.ExtrudeGeometry(J, { depth: le - 16, bevelEnabled: !1 });
    dt.rotateY(Math.PI / 2), dt.translate(C.x0 + 8, 0, 0);
    let ct = new y.MeshBasicMaterial({ color: 328708 });
    (ct.userData.blocker = !0), t.add(new y.Mesh(dt, ct));
  }
  let v = 35,
    E = C.x0 - v,
    w = C.x1 + v,
    k = Math.hypot(Zt / 2 + C.overhang, C.ridge - C.eaveY),
    A = o.roof
      ? ws(new y.MeshStandardMaterial({ ...Re(o.roof, { perUnit: 140 }), color: 9342608, side: y.DoubleSide }), {
          period: 2.5,
          amount: 0.12,
        })
      : new y.MeshStandardMaterial({ ...Po(l, 1, 1), roughness: 0.92, side: y.DoubleSide });
  for (let W of [1, -1]) {
    let Y = W * (Zt / 2 + C.overhang),
      J = new y.BufferGeometry();
    J.setAttribute("position", new y.Float32BufferAttribute([E, C.eaveY, Y, w, C.eaveY, Y, w, C.ridge, 0, E, C.ridge, 0], 3));
    let dt = (w - E) / 140,
      ct = k / 140;
    J.setAttribute("uv", new y.Float32BufferAttribute([0, 0, dt, 0, dt, ct, 0, ct], 2)),
      J.setIndex(W > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]),
      J.computeVertexNormals();
    let tt = new y.Mesh(J, A);
    (tt.castShadow = tt.receiveShadow = !0), t.add(tt);
    let wt = new y.Mesh(new y.BoxGeometry(w - E, 20, 3), i);
    wt.position.set(0, C.eaveY - 8, Y), (wt.castShadow = !0), t.add(wt);
    let vt = new y.Mesh(
      new y.PlaneGeometry(w - E + 3, C.overhang),
      new y.MeshStandardMaterial({ ...Po(h, (w - E) / 90, C.overhang / 90), roughness: 0.75, side: y.DoubleSide }),
    );
    (vt.rotation.x = Math.PI / 2), vt.position.set(0, C.soffit, W * (Zt / 2 + C.overhang / 2)), (vt.receiveShadow = !0), t.add(vt);
    let Pt = new y.Mesh(new y.PlaneGeometry(w - E - 40, 6), new y.MeshStandardMaterial({ color: 2894633, roughness: 0.8 }));
    (Pt.rotation.x = Math.PI / 2), Pt.position.set(0, C.soffit - 0.2, W * (Zt / 2 + C.overhang * 0.62)), t.add(Pt);
    let Dt = new y.Mesh(new y.BoxGeometry(le + 6, 14, 2.5), i);
    Dt.position.set(0, C.soffit - 7, W * (Zt / 2 + f + 1)), t.add(Dt);
    let qt = new y.Mesh(new y.CylinderGeometry(7, 7, w - E, 14, 1, !0, 0, Math.PI), c);
    (qt.rotation.z = Math.PI / 2), (qt.rotation.x = Math.PI), qt.position.set(0, C.eaveY - 2, Y + W * 7.5), t.add(qt);
    let te = new y.Mesh(new y.BoxGeometry(w - E, 1.2, 15), c);
    te.position.set(0, C.eaveY - 9, Y + W * 7.5), t.add(te);
  }
  for (let W of [1, -1])
    for (let Y of [1, -1]) {
      let J = new y.Vector3(W * (le / 2 + v), C.eaveY - 8, Y * (Zt / 2 + C.overhang)),
        dt = new y.Vector3(W * (le / 2 + v), C.ridge - 8, 0),
        ct = J.distanceTo(dt),
        tt = new y.Mesh(new y.BoxGeometry(3, 20, ct), i);
      tt.position.copy(J).lerp(dt, 0.5), tt.lookAt(dt), t.add(tt);
    }
  for (let W of [1, -1])
    for (let Y of [1, -1]) {
      let J = Zt / 2 + f,
        dt = new y.Vector3(W * (le / 2 + f), C.ridge - J * C.pitch, Y * J),
        ct = new y.Vector3(W * (le / 2 + f), C.ridge, 0),
        tt = new y.Mesh(new y.BoxGeometry(7, 14, dt.distanceTo(ct) + 6), i);
      tt.position.copy(dt).lerp(ct, 0.5), tt.lookAt(ct), tt.translateY(-7.3), t.add(tt);
    }
  {
    let W = new y.MeshStandardMaterial({ ...Po(h, 1, 1), roughness: 0.75, side: y.DoubleSide });
    for (let Y of [1, -1])
      for (let J of [1, -1]) {
        let dt = Y * (le / 2 + f),
          ct = Y * (le / 2 + v - 1.5),
          tt = J * (Zt / 2 + C.overhang),
          wt = (Dt) => C.ridge - Math.abs(Dt) * C.pitch - 1.2,
          vt = new y.BufferGeometry();
        vt.setAttribute("position", new y.Float32BufferAttribute([dt, wt(tt), tt, ct, wt(tt), tt, ct, wt(0), 0, dt, wt(0), 0], 3));
        let Pt = Math.hypot(Zt / 2 + C.overhang, (Zt / 2 + C.overhang) * C.pitch);
        vt.setAttribute("uv", new y.Float32BufferAttribute([0, 0, (ct - dt) / 90, 0, (ct - dt) / 90, Pt / 90, 0, Pt / 90], 2)),
          vt.setIndex([0, 1, 2, 0, 2, 3]),
          vt.computeVertexNormals(),
          t.add(new y.Mesh(vt, W));
      }
  }
  let _ = new y.MeshStandardMaterial({ color: 14276303, roughness: 0.55, side: y.DoubleSide });
  for (let W of [1, -1])
    for (let Y of [1, -1]) {
      let J = W * (le / 2 + v),
        dt = Y * (Zt / 2),
        ct = Y * (Zt / 2 + C.overhang + 1.5),
        tt = new y.BufferGeometry();
      tt.setAttribute(
        "position",
        new y.Float32BufferAttribute(
          [J, C.soffit - 0.5, dt, J, C.soffit - 0.5, ct, J, C.eaveY, ct, J, C.ridge - Math.abs(dt) * C.pitch, dt],
          3,
        ),
      ),
        tt.setIndex([0, 1, 2, 0, 2, 3]),
        tt.computeVertexNormals(),
        t.add(new y.Mesh(tt, _));
    }
  let q = new y.Mesh(
    new y.BoxGeometry(w - E, 6, 30),
    o.roof
      ? new y.MeshStandardMaterial({ ...Re(o.roof, { w: w - E, h: 30 }), color: 8026748 })
      : new y.MeshStandardMaterial({ ...Po(l, (w - E) / 140, 0.2), roughness: 0.92 }),
  );
  q.position.set(0, C.ridge + 2, 0), t.add(q);
  let L = { w: 7, d: 5, top: 246, outletY: 272 };
  for (let [W, Y] of _n) {
    let J = Math.sign(Y),
      dt = Y + J * (f + L.d / 2 + 0.6),
      ct = J * (Zt / 2 + C.overhang + 7.5),
      tt = L.top - 12,
      wt = new y.Mesh(new y.BoxGeometry(L.w, tt, L.d), c);
    wt.position.set(W, 12 + tt / 2, dt), (wt.castShadow = !0), t.add(wt);
    for (let oe of [-1.9, 1.9]) {
      let Xt = new y.Mesh(new y.BoxGeometry(0.45, tt, 0.35), c);
      Xt.position.set(W + oe, 12 + tt / 2, dt + J * (L.d / 2 + 0.1)), t.add(Xt);
    }
    for (let oe of [55, 135, 215]) {
      let Xt = new y.Mesh(new y.BoxGeometry(L.w + 0.8, 1.8, L.d + 0.8), c);
      Xt.position.set(W, oe, dt), t.add(Xt);
      for (let ae of [-1, 1]) {
        let He = new y.Mesh(new y.BoxGeometry(2.4, 1.8, 0.5), c);
        He.position.set(W + ae * (L.w / 2 + 1.4), oe, Y + J * (f + 0.3)), t.add(He);
      }
    }
    let vt = new y.Vector3(W, L.top - 2, dt),
      Pt = new y.Vector3(W, L.outletY, ct),
      Dt = new y.Mesh(new y.BoxGeometry(L.w, L.d, vt.distanceTo(Pt) + L.d), c);
    Dt.position.copy(vt).lerp(Pt, 0.5), Dt.lookAt(Pt), (Dt.castShadow = !0), t.add(Dt);
    let qt = new y.Mesh(new y.BoxGeometry(L.w, C.eaveY - 9 - L.outletY + 2, L.d), c);
    qt.position.set(W, (L.outletY + C.eaveY - 9) / 2, ct), t.add(qt);
    let te = new y.Mesh(new y.BoxGeometry(7, 5, 34), c);
    te.position.set(W, 8, Y + J * 22), t.add(te);
    let se = new y.Mesh(new y.BoxGeometry(26, 4.4, 50), new y.MeshStandardMaterial({ color: 7170661, roughness: 0.9 }));
    se.position.set(W, 2.2, Y + J * 45), t.add(se);
  }
  let z = [],
    G = new y.MeshStandardMaterial({ color: 1776670, roughness: 0.5 }),
    O = new y.MeshPhysicalMaterial({
      color: 0,
      transparent: !0,
      opacity: 0.2,
      roughness: 0.04,
      clearcoat: 1,
      envMapIntensity: 1.1,
      depthWrite: !1,
    }),
    U = new y.MeshPhysicalMaterial({
      color: 329482,
      transparent: !0,
      opacity: 0.55,
      roughness: 0.04,
      clearcoat: 1,
      envMapIntensity: 1.5,
      depthWrite: !1,
    }),
    N = (W, Y, J, dt, ct, tt = 100, wt = 132) => {
      let vt = new y.Group(),
        Pt = C.floor + p + wt / 2,
        Dt = new y.Mesh(new y.PlaneGeometry(tt, wt), Xr({ w: tt, h: wt, sill: p, lit: dt, seed: ct }));
      (Dt.position.z = -1.7), vt.add(Dt);
      let qt = new y.Mesh(new y.PlaneGeometry(tt - 10, wt - 10), dt ? O : U);
      (qt.position.z = -1.3), (qt.renderOrder = 2), vt.add(qt);
      for (let [He, to, fs, $o] of [
        [tt + 16, 9, 0, wt / 2 + 4.5],
        [tt + 16, 9, 0, -wt / 2 - 4.5],
        [9, wt + 18, tt / 2 + 4.5, 0],
        [9, wt + 18, -tt / 2 - 4.5, 0],
      ]) {
        let eo = new y.Mesh(new y.BoxGeometry(He, to, 3.5), i);
        eo.position.set(fs, $o, 1), (eo.castShadow = !0), vt.add(eo);
      }
      for (let [He, to, fs, $o] of [
        [tt, 6, 0, wt / 2 - 3],
        [tt, 6, 0, -wt / 2 + 3],
        [6, wt, tt / 2 - 3, 0],
        [6, wt, -tt / 2 + 3, 0],
        [tt, 4, 0, 0],
      ]) {
        let eo = new y.Mesh(new y.BoxGeometry(He, to, 2.5), G);
        eo.position.set(fs, $o, -0.5), vt.add(eo);
      }
      for (let He of [-tt / 6, tt / 6]) {
        let to = new y.Mesh(new y.BoxGeometry(1.6, wt - 12, 1.2), G);
        to.position.set(He, 0, -0.8), vt.add(to);
      }
      let te = new y.Mesh(new y.BoxGeometry(tt + 26, 4, 9), i);
      te.position.set(0, -wt / 2 - 10, 3.5), (te.castShadow = !0), vt.add(te);
      let se = f + 0.5;
      J === "front" && vt.position.set(W, Pt, C.z1 + se),
        J === "back" && (vt.position.set(W, Pt, C.z0 - se), (vt.rotation.y = Math.PI)),
        J === "left" && (vt.position.set(C.x0 - se, Pt, Y), (vt.rotation.y = -Math.PI / 2)),
        J === "right" && (vt.position.set(C.x1 + se, Pt, Y), (vt.rotation.y = Math.PI / 2)),
        t.add(vt);
      let oe = tt + 30,
        Xt = wt + 32,
        ae = se + 6;
      return (
        J === "front" && z.push($s(W, Pt, oe, Xt, "z", C.z1 + ae)),
        J === "back" && z.push($s(W, Pt, oe, Xt, "z", C.z0 - ae)),
        J === "left" && z.push($s(Y, Pt, oe, Xt, "x", C.x0 - ae)),
        J === "right" && z.push($s(Y, Pt, oe, Xt, "x", C.x1 + ae)),
        vt
      );
    };
  for (let [W, Y, J, dt, ct, tt] of d) {
    let wt = Y === "left" || Y === "right";
    N(wt ? 0 : W, wt ? W : 0, Y, J, dt, ct, tt);
  }
  let j = (W, Y, J) => {
      let dt = new y.Group(),
        ct = 92,
        tt = 205,
        wt = new y.Mesh(new y.BoxGeometry(ct, tt, 5), new y.MeshStandardMaterial({ color: J, roughness: 0.45 }));
      (wt.position.y = tt / 2), dt.add(wt);
      {
        /* A real door: two raised panels below (a groove round each, the field proud of it), a
           six-pane window above with the lit room behind it, a kick plate, a deadbolt and an
           aluminium threshold. */
        let dk = new y.MeshStandardMaterial({ color: new y.Color(J).multiplyScalar(0.55), roughness: 0.55 }),
          fld = new y.MeshStandardMaterial({ color: new y.Color(J).multiplyScalar(1.12), roughness: 0.42 }),
          bar = new y.MeshStandardMaterial({ color: J, roughness: 0.45 }),
          brass = new y.MeshStandardMaterial({ color: 11901798, metalness: 0.85, roughness: 0.36 }),
          glass = new y.MeshStandardMaterial({ color: 1708040, roughness: 0.12, metalness: 0.1, emissive: new y.Color(1, 0.7, 0.42), emissiveIntensity: 0.55 }),
          add = (g, m, x, yy, z) => {
            let o = new y.Mesh(g, m);
            return o.position.set(x, yy, z), dt.add(o), o;
          };
        for (let oe of [-21, 21])
          add(new y.BoxGeometry(31, 78, 0.6), dk, oe, 58, 2.5), add(new y.BoxGeometry(25, 72, 1.6), fld, oe, 58, 2.7), add(new y.BoxGeometry(19, 66, 2.2), bar, oe, 58, 2.7);
        add(new y.BoxGeometry(66, 76, 0.8), dk, 0, 152, 2.5), add(new y.BoxGeometry(60, 70, 0.5), glass, 0, 152, 2.9);
        for (let oe of [-10, 10]) add(new y.BoxGeometry(1.8, 70, 1.6), bar, oe, 152, 3);
        add(new y.BoxGeometry(60, 1.8, 1.6), bar, 0, 152, 3);
        add(new y.BoxGeometry(78, 13, 0.5), brass, 0, 11, 2.8);
        add(new y.CylinderGeometry(3.6, 3.6, 0.8, 16).rotateX(Math.PI / 2), brass, ct / 2 - 12, 98, 2.9);
        add(new y.CylinderGeometry(2.6, 2.6, 1.6, 16).rotateX(Math.PI / 2), brass, ct / 2 - 12, 116, 3.2);
        add(new y.BoxGeometry(ct + 12, 2.4, 10), new y.MeshStandardMaterial({ color: 9211020, metalness: 0.7, roughness: 0.45 }), 0, 1.2, 3.5);
      }
      for (let [te, se, oe, Xt] of [
        [ct + 22, 11, 0, tt + 5.5],
        [11, tt + 11, ct / 2 + 5.5, tt / 2],
        [11, tt + 11, -ct / 2 - 5.5, tt / 2],
      ]) {
        let ae = new y.Mesh(new y.BoxGeometry(te, se, 4), i);
        ae.position.set(oe, Xt, 1.5), (ae.castShadow = !0), dt.add(ae);
      }
      let vt = new y.Mesh(new y.SphereGeometry(3, 12, 8), new y.MeshStandardMaterial({ color: 12162907, metalness: 0.9, roughness: 0.3 }));
      vt.position.set(ct / 2 - 12, 98, 5), dt.add(vt);
      let Pt = new y.Mesh(
        new y.BoxGeometry(14, 26, 12),
        new y.MeshStandardMaterial({ color: 789516, emissive: new y.Color(1, 0.72, 0.45), emissiveIntensity: 2.2 }),
      );
      Pt.position.set(ct / 2 + 32, tt - 10, 6),
        dt.add(Pt),
        dt.position.set(W, C.floor, Y === "front" ? C.z1 + f + 0.5 : C.z0 - f - 0.5),
        Y === "back" && (dt.rotation.y = Math.PI),
        t.add(dt);
      let Dt = Y === "front" ? C.z1 + 10 : C.z0 - 10;
      return (
        z.push([
          new y.Vector3(W - ct / 2 - 14, C.floor - 2, Dt),
          new y.Vector3(W - ct / 2 - 14, C.floor + tt + 14, Dt),
          new y.Vector3(W + ct / 2 + 14, C.floor + tt + 14, Dt),
          new y.Vector3(W + ct / 2 + 14, C.floor - 2, Dt),
        ]),
        new y.Vector3(Y === "front" ? W + ct / 2 + 32 : W - ct / 2 - 32, C.floor + tt - 10, Y === "front" ? C.z1 + 30 : C.z0 - 30)
      );
    },
    P = j(Me.x, "front", 4853010),
    V = j(vr.x, "back", 2763566),
    Z = Es(512, 25, [0.46, 0.45, 0.43]),
    st = o.concrete
      ? new y.MeshStandardMaterial({ ...Re(o.concrete, { w: 180, h: 120 }), color: 15262940 })
      : new y.MeshStandardMaterial({ ...Po(Z, 2, 1.2), roughness: 0.92 }),
    at = new y.Mesh(new y.BoxGeometry(180, C.floor - 15, 120), st);
  at.position.set(Me.x, (C.floor - 15) / 2, C.z1 + 60), (at.castShadow = at.receiveShadow = !0), t.add(at);
  let Tt = new y.Mesh(new y.BoxGeometry(180, (C.floor - 15) / 2, 35), st);
  Tt.position.set(Me.x, (C.floor - 15) / 4, C.z1 + 137), (Tt.receiveShadow = !0), t.add(Tt);
  for (let [W, Y, J] of [
    [C.floor - 4.5, 34, 19],
    [(C.floor - 4) * 0.5, 34, 53],
  ]) {
    let dt = new y.Mesh(new y.BoxGeometry(128, W - Gt.top, Y), st);
    dt.position.set(vr.x, Gt.top + (W - Gt.top) / 2, C.z0 - J), (dt.castShadow = dt.receiveShadow = !0), t.add(dt);
  }
  let Ct = -220,
    ht = new y.Group(),
    At = new y.Mesh(new y.BoxGeometry(76, 72, 76), new y.MeshStandardMaterial({ color: 9211794, roughness: 0.45, metalness: 0.35 }));
  (At.position.y = 40), ht.add(At);
  let Yt = new y.Mesh(new y.CylinderGeometry(30, 30, 2, 24), new y.MeshStandardMaterial({ color: 1710618, roughness: 0.6 }));
  (Yt.position.y = 77), ht.add(Yt);
  let Ge = new y.Mesh(new y.BoxGeometry(90, 5, 90), st);
  (Ge.position.y = 2.5),
    ht.add(Ge),
    ht.position.set(C.x1 + 90, 0, Ct),
    ht.traverse((W) => {
      W.isMesh && ((W.castShadow = !0), (W.receiveShadow = !0));
    }),
    t.add(ht);
  let we = new y.MeshStandardMaterial({ color: 1381653, roughness: 0.7 }),
    De = new y.Mesh(
      new y.TubeGeometry(
        new y.CatmullRomCurve3([
          new y.Vector3(C.x1 + 50, 30, Ct + 20),
          new y.Vector3(C.x1 + 20, 32, Ct + 20),
          new y.Vector3(C.x1 + 6, 70, Ct + 20),
          new y.Vector3(C.x1 + 3, 78, Ct + 20),
        ]),
        30,
        1.6,
        6,
      ),
      we,
    );
  t.add(De);
  let ge = new y.Mesh(
    new y.CylinderGeometry(1.5, 1.5, 8, 8),
    new y.MeshStandardMaterial({ color: 9071162, metalness: 0.8, roughness: 0.35 }),
  );
  (ge.rotation.z = Math.PI / 2), ge.position.set(C.x1 + 6, 60, 120), t.add(ge);
  let Nt = 7,
    wo = 1.2,
    Tn = [
      new y.Vector3(C.x0 - Nt, wo, C.z1 + Nt),
      new y.Vector3(C.x1 + Nt, wo, C.z1 + Nt),
      new y.Vector3(C.x1 + Nt, wo, C.z0 - Nt),
      new y.Vector3(C.x0 - Nt, wo, C.z0 - Nt),
      new y.Vector3(C.x0 - Nt, wo, C.z1 + Nt - 0.1),
    ],
    Uo = (W) => [
      new y.Vector3(E + 10, C.soffit - 1, W * (Zt / 2 + C.overhang - 6)),
      new y.Vector3(w - 10, C.soffit - 1, W * (Zt / 2 + C.overhang - 6)),
    ],
    bn = [
      new y.Vector3(C.x1 + 8, 64, Ct + 10),
      new y.Vector3(C.x1 + 8, 92, Ct + 10),
      new y.Vector3(C.x1 + 8, 92, Ct + 30),
      new y.Vector3(C.x1 + 8, 64, Ct + 30),
      new y.Vector3(C.x1 + 8, 64, Ct + 10.1),
    ],
    ps = {
      foundation: [vs(Tn, 1.8)],
      openings: z.map((W) => vs(W, 0.9)),
      eaves: [vs(Uo(1), 1.1), vs(Uo(-1), 1.1)],
      utility: [vs(bn, 1.4)],
    };
  for (let W of Object.values(ps)) for (let Y of W) t.add(Y);
  let qo = [
      [C.x0 - Nt, C.z1 + Nt],
      [C.x1 + Nt, C.z1 + Nt],
      [C.x1 + Nt, C.z0 - Nt],
      [C.x0 - Nt, C.z0 - Nt],
    ],
    Je = 90,
    Wo = [
      [C.x0 - Nt - Je, C.z1 + Nt + Je],
      [C.x1 + Nt + Je, C.z1 + Nt + Je],
      [C.x1 + Nt + Je, C.z0 - Nt - Je],
      [C.x0 - Nt - Je, C.z0 - Nt - Je],
    ],
    zo = [],
    Ps = [],
    Gs = [];
  for (let W = 0; W < 4; W++) {
    let Y = (W + 1) % 4,
      J = zo.length / 3;
    for (let [dt, ct] of [
      [qo[W], 0],
      [qo[Y], 0],
      [Wo[Y], 1],
      [Wo[W], 1],
    ])
      zo.push(dt[0], 5.5, dt[1]), Ps.push(0, ct);
    Gs.push(J, J + 2, J + 1, J, J + 3, J + 2);
  }
  let Oo = new y.BufferGeometry();
  Oo.setAttribute("position", new y.Float32BufferAttribute(zo, 3)),
    Oo.setAttribute("uv", new y.Float32BufferAttribute(Ps, 2)),
    Oo.setIndex(Gs);
  let We = new y.Mesh(
    Oo,
    new y.ShaderMaterial({
      ...Zr,
      uniforms: y.UniformsUtils.clone(Zr.uniforms),
      transparent: !0,
      depthWrite: !1,
      blending: y.AdditiveBlending,
      side: y.DoubleSide,
    }),
  );
  (We.renderOrder = 4), t.add(We);
  let go = [
    { id: "foundation", pos: new y.Vector3(C.x1 + 8, 6, C.z1 + 8), normal: new y.Vector3(1, 0, 1).normalize(), group: "foundation" },
    { id: "door", pos: new y.Vector3(Me.x, C.floor + 215, C.z1 + 12), normal: new y.Vector3(0, 0, 1), group: "openings" },
    { id: "window", pos: new y.Vector3(-200, C.floor + 92 + 132 + 20, C.z1 + 10), normal: new y.Vector3(0, 0, 1), group: "openings" },
    {
      id: "eaves",
      pos: new y.Vector3(-420, C.soffit - 2, C.z1 + C.overhang - 6),
      normal: new y.Vector3(0, -0.3, 1).normalize(),
      group: "eaves",
    },
    { id: "utility", pos: new y.Vector3(C.x1 + 10, 92, Ct + 20), normal: new y.Vector3(1, 0, 0), group: "utility" },
  ];
  return { group: t, traces: ps, band: We, hotspots: go, lights: { front: P, back: V } };
}
import * as x from "three";
import * as H from "three";
var Vi = { edgeZ: -2290, farZ: -5e4, x0: -8e4, x1: 8e4, water: -9 };
function Ai() {
  let e = document.createElement("canvas");
  (e.width = 512), (e.height = 128);
  let n = e.getContext("2d"),
    o = xt(5);
  n.lineCap = "round";
  for (let a = 0; a < 230; a++) {
    let i = o() * 512,
      h = 128 * (0.45 + o() * 0.52),
      l = (o() - 0.5) * 60,
      c = 0.55 + o() * 0.45;
    (n.strokeStyle = `rgb(${Math.round(60 * c + o() * 25)},${Math.round(150 * c)},${Math.round(40 * c)})`),
      (n.lineWidth = 1.2 + o() * 1.8),
      n.beginPath(),
      n.moveTo(i, 128),
      n.quadraticCurveTo(i + l * 0.3, 128 - h * 0.6, i + l, 128 - h),
      n.stroke();
  }
  let r = new H.CanvasTexture(e);
  return (r.colorSpace = H.SRGBColorSpace), (r.wrapS = H.RepeatWrapping), (r.anisotropy = 4), r;
}
function Pi() {
  let t = document.createElement("canvas");
  (t.width = 64), (t.height = 4);
  let e = t.getContext("2d"),
    n = e.createImageData(64, 4);
  for (let r = 0; r < 64; r++) {
    let a = Math.cos((r / 64) * Math.PI * 2 * 4) * 0.6;
    for (let i = 0; i < 4; i++) {
      let h = (i * 64 + r) * 4;
      (n.data[h] = 128 + a * 127), (n.data[h + 1] = 128), (n.data[h + 2] = 255), (n.data[h + 3] = 255);
    }
  }
  e.putImageData(n, 0, 0);
  let o = new H.CanvasTexture(t);
  return (o.wrapS = o.wrapT = H.RepeatWrapping), o;
}
function js() {
  let t = document.createElement("canvas");
  t.width = t.height = 256;
  let e = t.getContext("2d"),
    n = xt(9);
  (e.fillStyle = "#8a8276"), e.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 2600; r++) {
    let a = 90 + n() * 110,
      i = 0.8 + n() * 2.6;
    (e.fillStyle = `rgb(${a + 12},${a + 6},${a - 6})`),
      e.beginPath(),
      e.ellipse(n() * 256, n() * 256, i, i * (0.6 + n() * 0.4), n() * 3, 0, Math.PI * 2),
      e.fill();
  }
  for (let r = 0; r < 900; r++) (e.fillStyle = `rgba(30,26,20,${0.2 + n() * 0.3})`), e.fillRect(n() * 256, n() * 256, 1.5, 1.5);
  let o = new H.CanvasTexture(t);
  return (o.colorSpace = H.SRGBColorSpace), (o.wrapS = o.wrapT = H.RepeatWrapping), (o.anisotropy = 4), o;
}
var Jr = [
    [-4200, 260, 4e3, 0.4],
    [-9e3, 520, 6500, 2.1],
    [-16e3, 900, 9e3, 4],
    [-26e3, 1300, 13e3, 1.2],
    [-4e4, 1800, 17e3, 2.7],
  ],
  Wn = (s, t) => s[0] + s[1] * Math.sin(t / s[2] + s[3]);
function Gi(s) {
  let t = new H.MeshStandardMaterial({ color: 16777215, roughness: 0.06, metalness: 0 });
  return (
    (t.onBeforeCompile = (e) => {
      (e.uniforms.time = s),
        (e.vertexShader = e.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vFW;`,
          )
          .replace(
            "#include <worldpos_vertex>",
            `#include <worldpos_vertex>
vFW = (modelMatrix * vec4(transformed, 1.)).xyz;`,
          )),
        (e.fragmentShader = e.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
        varying vec3 vFW; uniform float time;
        float fh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(fh(i), fh(i + vec2(1, 0)), f.x), mix(fh(i + vec2(0, 1)), fh(i + vec2(1, 1)), f.x), f.y); }
        float CANOPY;`,
          )
          .replace(
            "#include <color_fragment>",
            `#include <color_fragment>
        {
          // rows of rice run north-south (across the view from the yard), 30 cm apart; the band of
          // plants on each row widens with distance as the leaves hide the water between them
          vec3 V = normalize(cameraPosition - vFW);
          float rowU = vFW.z / 60.;
          float fw = fwidth(rowU);
          float cover = 0.3 + 0.45 * pow(1. - abs(V.y), 16.);
          float row = smoothstep(cover + fw, cover - fw, abs(fract(rowU) - 0.5) * 2.);
          row = mix(row, cover, smoothstep(0.15, 0.6, fw));
          float patchy = fn(vFW.xz / 900.) * 0.6 + fn(vFW.xz / 230.) * 0.4;
          CANOPY = clamp(row * (0.8 + 0.3 * patchy), 0., 1.);
          vec3 water = vec3(0.03, 0.028, 0.022);
          vec3 leaf = mix(vec3(0.16, 0.34, 0.07), vec3(0.3, 0.42, 0.1), patchy);
          diffuseColor.rgb = mix(water, leaf, CANOPY);
        }`,
          )
          .replace(
            "#include <roughnessmap_fragment>",
            `#include <roughnessmap_fragment>
        roughnessFactor = mix(0.05, 0.8, CANOPY);`,
          )
          .replace(
            "#include <normal_fragment_maps>",
            `#include <normal_fragment_maps>
        {
          // wind ripples on the open water (none where the plants are)
          vec2 p = vFW.xz;
          float e = 6.;
          float h0 = fn(p / 70. + vec2(time * 0.05, time * 0.03)) + 0.5 * fn(p / 23. - vec2(time * 0.08, 0.));
          float hx = fn((p + vec2(e, 0.)) / 70. + vec2(time * 0.05, time * 0.03)) + 0.5 * fn((p + vec2(e, 0.)) / 23. - vec2(time * 0.08, 0.));
          float hz = fn((p + vec2(0., e)) / 70. + vec2(time * 0.05, time * 0.03)) + 0.5 * fn((p + vec2(0., e)) / 23. - vec2(time * 0.08, 0.));
          vec3 nW = normalize(vec3(-(hx - h0) * 0.12, 1., -(hz - h0) * 0.12));
          nW = normalize(mix(nW, vec3(0., 1., 0.), CANOPY));
          normal = normalize((viewMatrix * vec4(nW, 0.)).xyz);
        }`,
          )
          .replace(
            "#include <emissivemap_fragment>",
            `#include <emissivemap_fragment>
        {
          // the young leaves glow where the low sun shines through them
          vec3 V = normalize(cameraPosition - vFW);
          totalEmissiveRadiance += diffuseColor.rgb * hazeSunCol * CANOPY * pow(max(dot(-V, hazeSun), 0.), 5.) * 0.35;
        }`,
          ));
    }),
    (t.customProgramCacheKey = () => "ricefield"),
    t
  );
}
function Di(s) {
  let t = new H.MeshStandardMaterial({ alphaTest: 0.45, side: H.DoubleSide, roughness: 0.8, ...s });
  return (
    (t.onBeforeCompile = (e) => {
      (e.vertexShader = e.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
varying vec3 vLW;`,
        )
        .replace(
          "#include <worldpos_vertex>",
          `#include <worldpos_vertex>
        { vec4 lp = vec4(transformed, 1.);
          #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
          #endif
          vLW = (modelMatrix * lp).xyz; }`,
        )),
        (e.fragmentShader = e.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vLW;`,
          )
          .replace(
            "#include <emissivemap_fragment>",
            `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * hazeSunCol * pow(max(dot(normalize(vLW - cameraPosition), hazeSun), 0.), 4.) * 0.55;`,
          ));
    }),
    (t.customProgramCacheKey = () => "leafy" + (s.map ? "M" : "")),
    t
  );
}
function ta(s) {
  let t = new H.Group();
  t.name = "delta";
  let e = xt(404),
    n = { value: 0 },
    o = Vi,
    r = new H.Matrix4(),
    a = new H.Quaternion(),
    i = new H.Euler(),
    h = new H.Vector3(),
    l = new H.Vector3(),
    c = js();
  c.repeat.set(16e4 / 220, 260 / 220);
  let u = new H.Mesh(new H.PlaneGeometry(16e4, 260, 64, 1), new H.MeshStandardMaterial({ map: c, roughness: 0.95 }));
  (u.rotation.x = -Math.PI / 2), u.position.set(0, 0.6, -2090), (u.receiveShadow = !0), t.add(u);
  let d = new H.Mesh(new H.PlaneGeometry(16e4, 90, 64, 1), new H.MeshStandardMaterial({ color: 3885602, roughness: 1 }));
  (d.rotation.x = -Math.PI / 2 + Math.atan2(-o.water, 70)), d.position.set(0, o.water / 2, -2255), t.add(d);
  let p = new H.Mesh(new H.PlaneGeometry(o.x1 - o.x0, o.edgeZ - o.farZ, 64, 20), Gi(n));
  (p.rotation.x = -Math.PI / 2), p.position.set((o.x0 + o.x1) / 2, o.water, (o.edgeZ + o.farZ) / 2), t.add(p);
  let f = Di({ map: Ai(), color: 12109722 }),
    m = new H.PlaneGeometry(400, 62);
  m.translate(0, 31, 0);
  let b = [];
  for (let v = o.edgeZ - 25; v > o.edgeZ - 1500; v -= 60)
    for (let E = -9e3; E < 9e3; E += 400)
      Math.abs(E - 3540) < 380 ||
        e() < 0.04 ||
        e() < Math.max(0, (Math.abs(E - 600) - 5e3) / 4e3) ||
        e() < Math.max(0, (o.edgeZ - 1100 - v) / 400) ||
        b.push([E + (e() - 0.5) * 80, v + (e() - 0.5) * 6, 0.8 + e() * 0.35, (e() - 0.5) * 0.06]);
  let S = Math.max(0.5, s.density),
    M = new H.InstancedMesh(m, f, b.length),
    g = 0;
  for (let [v, E, w, k] of b)
    e() > S ||
      Math.abs(E - Wn(Jr[0], v)) < 90 ||
      (i.set(0, k, 0), a.setFromEuler(i), M.setMatrixAt(g++, r.compose(h.set(v, o.water, E), a, l.set(1, w, 1))));
  (M.count = g), t.add(M);
  {
    let v = [
        [-170, -3],
        [-75, 30],
        [0, 44],
        [75, 30],
        [170, -3],
      ],
      E = [],
      w = [],
      k = [],
      A = 520;
    for (let q of Jr) {
      let L = E.length / 3;
      for (let z = 0; z <= A; z++) {
        let G = o.x0 + (o.x1 - o.x0) * (z / A),
          O = Wn(q, G),
          N = -((Wn(q, G + 10) - O) / 10),
          j = 1,
          P = Math.hypot(N, j);
        for (let [V, Z] of v) {
          E.push(G + (N / P) * V, o.water + Z, O + (j / P) * V);
          let st = 0.75 + e() * 0.25;
          k.push(0.2 * st, 0.3 * st, 0.1 * st);
        }
        if (z < A)
          for (let V = 0; V < v.length - 1; V++) {
            let Z = L + z * v.length + V,
              st = Z + v.length;
            w.push(Z, st, Z + 1, Z + 1, st, st + 1);
          }
      }
    }
    let _ = new H.BufferGeometry();
    _.setAttribute("position", new H.Float32BufferAttribute(E, 3)),
      _.setAttribute("color", new H.Float32BufferAttribute(k, 3)),
      _.setIndex(w),
      _.computeVertexNormals(),
      t.add(new H.Mesh(_, new H.MeshStandardMaterial({ vertexColors: !0, roughness: 0.95, side: H.DoubleSide })));
  }
  {
    let v = new H.MeshStandardMaterial({ color: 5062449, roughness: 0.9 }),
      E = new H.MeshStandardMaterial({ color: 10466472, roughness: 0.3 }),
      w = 3800,
      k = [];
    for (let j = -2600; j > -48e3; j -= 4600) k.push(j + (e() - 0.5) * 300);
    let A = new H.CylinderGeometry(10, 14, 900, 8);
    A.translate(0, 450, 0);
    let _ = new H.BoxGeometry(220, 12, 14);
    _.translate(0, 840, 0);
    let q = new H.CylinderGeometry(3, 4, 16, 6),
      L = new H.InstancedMesh(A, v, k.length),
      z = new H.InstancedMesh(_, v, k.length),
      G = new H.InstancedMesh(q, E, k.length * 3);
    k.forEach((j, P) => {
      i.set((e() - 0.5) * 0.03, 0, (e() - 0.5) * 0.03),
        a.setFromEuler(i),
        L.setMatrixAt(P, r.compose(h.set(w, 0, j), a, l.set(1, 1, 1))),
        z.setMatrixAt(P, r.compose(h.set(w, 0, j), a, l.set(1, 1, 1)));
      for (let V = 0; V < 3; V++) G.setMatrixAt(P * 3 + V, r.compose(h.set(w - 90 + V * 90, 854, j), new H.Quaternion(), l.set(1, 1, 1)));
    }),
      t.add(L, z, G);
    let O = new H.LineBasicMaterial({ color: 1381135 });
    for (let j = 0; j < 3; j++) {
      let P = [];
      for (let V = 0; V < k.length - 1; V++) {
        let Z = k[V],
          st = k[V + 1];
        for (let at = 0; at <= 12; at++) {
          let Tt = at / 12;
          P.push(new H.Vector3(w - 90 + j * 90, 862 - Math.sin(Tt * Math.PI) * 60, Z + (st - Z) * Tt));
        }
      }
      t.add(new H.Line(new H.BufferGeometry().setFromPoints(P), O));
    }
    let U = js();
    U.repeat.set(300 / 220, 46e3 / 220);
    let N = new H.Mesh(new H.BoxGeometry(300, 60, 46e3), new H.MeshStandardMaterial({ map: U, roughness: 0.95 }));
    N.position.set(w - 260, 8, -25240), t.add(N);
  }
  let T = new H.Group();
  {
    let v = new H.MeshStandardMaterial({ color: 16052972, roughness: 0.6 }),
      E = new H.MeshStandardMaterial({ color: 1709586, roughness: 0.6 }),
      w = new H.MeshStandardMaterial({ color: 14264618, roughness: 0.5 }),
      k = (A) => {
        let _ = new H.Group(),
          q = new H.Mesh(new H.SphereGeometry(1, 12, 8), v);
        q.scale.set(9, 11, 22), q.position.set(0, 62, 0), (q.rotation.x = -0.35), _.add(q);
        let L = new H.Mesh(
          new H.TubeGeometry(
            new H.CatmullRomCurve3([
              new H.Vector3(0, 66, 14),
              new H.Vector3(0, 84, 22),
              new H.Vector3(0, 92, 14),
              new H.Vector3(0, 104, 22),
            ]),
            12,
            2.6,
            6,
          ),
          v,
        );
        _.add(L);
        let z = new H.Mesh(new H.SphereGeometry(4, 10, 8), v);
        z.position.set(0, 106, 24), _.add(z);
        let G = new H.Mesh(new H.ConeGeometry(1.3, 14, 6), w);
        (G.rotation.x = Math.PI / 2 + 0.15), G.position.set(0, 105, 34), _.add(G);
        for (let O of [-3, 3]) {
          let U = new H.Mesh(new H.CylinderGeometry(0.9, 0.9, 60, 5), E);
          U.position.set(O, 30, -2), _.add(U);
        }
        return _.scale.setScalar(A), _;
      };
    for (let [A, _, q, L] of [
      [300, -3080, 2.4, 1],
      [820, -3260, -0.6, 0.95],
      [-650, -3400, 1.2, 1.05],
      [1900, -4300, 0.4, 1],
    ]) {
      let z = k(L);
      z.position.set(A, o.water, _), (z.rotation.y = q), (z.userData.ry = q), T.add(z);
    }
  }
  t.add(T);
  {
    let v = new H.MeshStandardMaterial({ color: 1845782, roughness: 1, side: H.DoubleSide }),
      E = (k, A, _, q, L) => {
        let z = xt(L),
          G = [];
        for (let Z = 0; Z < k; Z += 450 + z() * 700) G.push([Z, 380 + z() * 700, _ + q * (0.45 + z() * 0.55)]);
        let O = 110,
          U = Math.ceil(k / O) + 1,
          N = [],
          j = [],
          P = 0;
        for (let Z = 0; Z < U; Z++) {
          let st = Z * O;
          for (; P < G.length - 1 && G[P + 1][0] - G[P + 1][1] * 2 < st - 2e3; ) P++;
          let at = _ * 0.8;
          for (let ht = Math.max(0, P - 3); ht < Math.min(G.length, P + 8); ht++) {
            let [At, Yt, Ge] = G[ht],
              we = (st - At) / Yt;
            Math.abs(we) < 1 && (at = Math.max(at, Ge * Math.sqrt(1 - we * we)));
          }
          let [Tt, Ct] = A(st);
          if ((N.push(Tt, -60, Ct, Tt, at, Ct), Z < U - 1)) {
            let ht = Z * 2;
            j.push(ht, ht + 2, ht + 1, ht + 1, ht + 2, ht + 3);
          }
        }
        let V = new H.BufferGeometry();
        return V.setAttribute("position", new H.Float32BufferAttribute(N, 3)), V.setIndex(j), V.computeVertexNormals(), new H.Mesh(V, v);
      },
      w = 32e4;
    t.add(E(w, (k) => [k - w / 2, o.farZ - 600], 900, 1300, 61)),
      t.add(E(w, (k) => [k - w / 2, o.farZ - 2600], 1200, 1200, 62)),
      t.add(E(4e4, (k) => [26500, -9e3 - k], 800, 1e3, 63));
  }
  {
    let v = new H.MeshStandardMaterial({
      color: 13224388,
      metalness: 0.75,
      roughness: 0.38,
      normalMap: Pi(),
      normalScale: new H.Vector2(0.6, 0.6),
    });
    v.normalMap.repeat.set(24, 1);
    let E = new H.MeshStandardMaterial({ color: 12105906, metalness: 0.7, roughness: 0.42 }),
      w = new H.Group();
    for (let [_, q, L, z] of [
      [0, 0, 460, 980],
      [1060, 120, 460, 980],
      [2120, 40, 460, 980],
      [520, 1050, 320, 720],
      [1580, 1060, 320, 720],
    ]) {
      let G = new H.Mesh(new H.CylinderGeometry(L, L, z, 28, 1, !0), v);
      G.position.set(_, z / 2, q), w.add(G);
      let O = new H.Mesh(new H.ConeGeometry(L * 1.02, L * 0.55, 28), E);
      O.position.set(_, z + L * 0.275, q), w.add(O);
    }
    let k = new H.Mesh(new H.BoxGeometry(160, 3600, 160), E);
    k.position.set(1060, 1800, 620), w.add(k);
    let A = new H.Mesh(new H.BoxGeometry(300, 260, 260), E);
    A.position.set(1060, 3650, 620), w.add(A);
    for (let [_, q] of [
      [0, 0],
      [2120, 40],
      [520, 1050],
      [1580, 1060],
    ]) {
      let L = new H.Vector3(1060, 3500, 620),
        z = new H.Vector3(_, 1150, q),
        G = new H.Mesh(new H.CylinderGeometry(14, 14, L.distanceTo(z), 6), E);
      G.position.copy(L).lerp(z, 0.5), G.lookAt(z), G.rotateX(Math.PI / 2), w.add(G);
    }
    w.position.set(-21e3, 0, -36e3), (w.rotation.y = 0.3), w.scale.setScalar(1.15), t.add(w);
  }
  {
    let v = new H.MeshStandardMaterial({ color: 12897488, roughness: 0.5, metalness: 0.2 }),
      E = new H.Group(),
      w = 4200;
    for (let _ = 0; _ < 4; _++) {
      let q = (_ / 4) * Math.PI * 2 + Math.PI / 4,
        L = new H.Mesh(new H.CylinderGeometry(22, 30, w, 6), v);
      L.position.set(Math.cos(q) * 320, w / 2, Math.sin(q) * 320), L.rotation.set(Math.sin(q) * 0.06, 0, -Math.cos(q) * 0.06), E.add(L);
    }
    let k = new H.Mesh(new H.SphereGeometry(560, 24, 16), v);
    (k.scale.y = 0.72), (k.position.y = w + 330), E.add(k);
    let A = new H.Mesh(new H.ConeGeometry(260, 160, 16), v);
    (A.position.y = w + 780), E.add(A), E.position.set(32e3, 0, -82e3), t.add(E);
  }
  let R = new H.Group();
  {
    let v = new H.MeshStandardMaterial({ color: 15250716, roughness: 0.45, metalness: 0.1 }),
      E = new H.MeshStandardMaterial({ color: 2236962, roughness: 0.5 }),
      w = new H.Mesh(new H.CylinderGeometry(55, 30, 900, 10), v);
    (w.rotation.z = Math.PI / 2), R.add(w);
    let k = new H.Mesh(new H.BoxGeometry(260, 14, 1600), v);
    k.position.set(120, -20, 0), R.add(k);
    let A = new H.Mesh(new H.BoxGeometry(140, 10, 520), v);
    A.position.set(-400, 10, 0), R.add(A);
    let _ = new H.Mesh(new H.BoxGeometry(150, 190, 10), v);
    _.position.set(-410, 100, 0), R.add(_);
    let q = new H.Mesh(new H.SphereGeometry(55, 10, 8), E);
    q.scale.set(1.4, 0.9, 0.8), q.position.set(40, 60, 0), R.add(q);
    let L = new H.Mesh(
      new H.CircleGeometry(130, 16),
      new H.MeshBasicMaterial({ color: 3355443, transparent: !0, opacity: 0.25, side: H.DoubleSide, depthWrite: !1 }),
    );
    (L.rotation.y = Math.PI / 2), (L.position.x = 460), R.add(L);
  }
  (R.visible = !1), t.add(R);
  for (let v of [t])
    v.traverse((E) => {
      E.isMesh && (E.userData.noOcclude = !0);
    });
  for (let v of [T, R])
    v.traverse((E) => {
      E.isMesh && (E.userData.dynamic = !0);
    });
  return {
    group: t,
    time: n,
    update(v, E) {
      n.value = E;
      let w = (v - 0.33) / 0.15;
      if (((R.visible = w > 0 && w < 1), R.visible)) {
        let k = 6e4 - w * 12e4;
        R.position.set(k, 1700 - Math.sin(w * Math.PI) * 900, -12e3 - Math.sin(w * Math.PI) * 2500),
          R.rotation.set(0, Math.PI, 0.18 * Math.sin(w * Math.PI * 2));
      }
      for (let k of T.children) k.rotation.y = k.userData.ry + Math.sin(E * 0.3 + k.position.x) * 0.15;
    },
  };
}
function Fi(s, t, e, n, o) {
  let r = new H.MeshStandardMaterial({ color: 10782570, roughness: 0.5 }),
    a = new H.MeshStandardMaterial({ color: 2901538, roughness: 0.85 }),
    i = new H.MeshStandardMaterial({ color: 16777215, roughness: 0.75 }),
    h = (T, R, v) => new H.Vector3(t + T * n, R * n, e + v * n);
  for (let T = 0; T < 8; T++) {
    let R = (T / 8) * Math.PI * 2 + o() * 0.5,
      v = 6 + o() * 8,
      E = 22 + o() * 14,
      w = 60 + o() * 30,
      k = 95 + o() * 50,
      A = (o() - 0.5) * 0.5,
      _ = (z, G, O = 0) => h(Math.cos(R + O) * z, G, Math.sin(R + O) * z),
      q = new H.CatmullRomCurve3([_(v, 0), _(E, 110 + o() * 30, A * 0.3), _(w, 230 + o() * 30, A * 0.6)]),
      L = new H.Mesh(new H.TubeGeometry(q, 10, (4.5 + o() * 2) * n, 7), r);
    (L.castShadow = !0), s.add(L);
    for (let z of [-0.35, 0.3]) {
      let G = new H.CatmullRomCurve3([_(w, 225, A * 0.6), _((w + k) / 2, 300 + o() * 30, A + z * 0.5), _(k, 360 + o() * 50, A + z)]),
        O = new H.Mesh(new H.TubeGeometry(G, 8, (2.6 + o() * 1.2) * n, 6), r);
      (O.castShadow = !0), s.add(O);
    }
  }
  let l = new H.IcosahedronGeometry(1, 1);
  {
    let T = l.attributes.position,
      R = new H.Vector3();
    for (let v = 0; v < T.count; v++)
      R.fromBufferAttribute(T, v), R.multiplyScalar(1 + ao(R.x * 3, R.y * 3, R.z * 3, 3, 8) * 0.35), T.setXYZ(v, R.x, R.y, R.z);
    l.computeVertexNormals();
  }
  let c = new H.Matrix4(),
    u = new H.Quaternion(),
    d = new H.Euler(),
    p = new H.Vector3(),
    f = 64,
    m = 90,
    b = new H.InstancedMesh(l, a, f),
    S = new H.InstancedMesh(l, i, m),
    M = { y: 350, rx: 175, ry: 85 };
  for (let T = 0; T < f; T++) {
    p.set(o() - 0.5, o() * 0.9 - 0.25, o() - 0.5).normalize();
    let R = 0.55 + o() * 0.45,
      v = (40 + o() * 32) * n;
    b.setMatrixAt(
      T,
      c.compose(
        h(p.x * M.rx * R, M.y + p.y * M.ry * R, p.z * M.rx * R),
        u.setFromEuler(d.set(o(), o() * 6, o())),
        new H.Vector3(v, v * 0.7, v),
      ),
    );
  }
  let g = new H.Color();
  for (let T = 0; T < m; T++) {
    p.set(o() - 0.5, 0.35 + o() * 0.65, o() - 0.5).normalize();
    let R = (11 + o() * 9) * n;
    S.setMatrixAt(
      T,
      c.compose(
        h(p.x * M.rx * 0.95, M.y + 15 + p.y * M.ry * 1.05, p.z * M.rx * 0.95),
        u.setFromEuler(d.set((o() - 0.5) * 0.4, o() * 6, (o() - 0.5) * 0.4)),
        new H.Vector3(R, R * 1.7, R),
      ),
    ),
      S.setColorAt(T, g.setRGB(0.78 + o() * 0.12, 0.2 + o() * 0.1, 0.36 + o() * 0.1));
  }
  (b.castShadow = S.castShadow = !0), s.add(b, S);
}
function Li(s, t, e, n, o, r) {
  let a = new H.Group(),
    i = (h, l, c, u, d, p, f = 0) => {
      let m = new H.Mesh(new H.BoxGeometry(h, l, c), r);
      m.position.set(u, d, p), (m.rotation.x = f), (m.castShadow = !0), a.add(m);
    };
  for (let h of [-24, 24]) {
    let l = [];
    for (let u = 0; u <= 12; u++) {
      let d = u / 12 - 0.5;
      l.push(new H.Vector3(h, 3 + d * d * 34, d * 86));
    }
    let c = new H.Mesh(new H.TubeGeometry(new H.CatmullRomCurve3(l), 12, 2.2, 5), r);
    (c.castShadow = !0), a.add(c);
    for (let u of [-18, 18]) i(4, 40, 4, h, 22, u);
    i(5, 3, 46, h, 66, 2), i(4, 24, 4, h, 54, 20);
  }
  i(52, 4, 44, 0, 42, 0);
  for (let h = 0; h < 5; h++) i(6, 64, 2.4, -20 + h * 10, 78, -24, -0.2);
  i(54, 6, 4, 0, 110, -30, -0.2), a.position.set(t, o, e), (a.rotation.y = n), s.add(a);
}
function Bi(s, t, e) {
  let n = new H.Mesh(new H.BoxGeometry(10, 110, 10), new H.MeshStandardMaterial({ color: 5916210, roughness: 0.9 }));
  n.position.set(t, 55, e), (n.castShadow = !0), s.add(n);
  let o = new H.Mesh(
    new H.CylinderGeometry(11, 11, 50, 16, 1, !1, Math.PI / 2, Math.PI),
    new H.MeshStandardMaterial({ color: 3093046, metalness: 0.6, roughness: 0.45, side: H.DoubleSide }),
  );
  (o.rotation.x = Math.PI / 2), o.position.set(t, 112, e), (o.castShadow = !0), s.add(o);
  let r = new H.Mesh(new H.BoxGeometry(22, 4, 50), new H.MeshStandardMaterial({ color: 3093046, metalness: 0.6, roughness: 0.45 }));
  r.position.set(t, 112, e), s.add(r);
  let a = new H.Mesh(new H.BoxGeometry(1, 12, 6), new H.MeshStandardMaterial({ color: 11739168, roughness: 0.6 }));
  a.position.set(t - 12, 124, e - 10), s.add(a);
}
function ea(s, t) {
  let e = xt(88);
  for (let [o, r, a] of Yo.myrtles) Fi(s, o, r, a, e);
  let n = new H.MeshStandardMaterial({ color: 7031342, roughness: 0.7 });
  for (let [o, r, a] of Yo.rockers) Li(s, o, r, Math.PI + a, t, n);
  Bi(s, ...Yo.mailbox);
}
import "three/addons/utils/BufferGeometryUtils.js";
import * as St from "three";
var To = class {
  constructor({
    count: t = 400,
    box: e = [10, 4, 10],
    center: n = [0, 1.5, 0],
    color: o = 16770764,
    size: r = 0.035,
    opacity: a = 0.55,
    seed: i = 1,
    drift: h = 0.08,
  } = {}) {
    let l = xt(i),
      c = new Float32Array(t * 3),
      u = new Float32Array(t);
    for (let f = 0; f < t; f++)
      (c[f * 3] = n[0] + (l() - 0.5) * e[0]),
        (c[f * 3 + 1] = n[1] + (l() - 0.5) * e[1]),
        (c[f * 3 + 2] = n[2] + (l() - 0.5) * e[2]),
        (u[f] = l() * 100);
    let d = new St.BufferGeometry();
    d.setAttribute("position", new St.BufferAttribute(c, 3)),
      d.setAttribute("phase", new St.BufferAttribute(u, 1)),
      (this.uniforms = {
        time: { value: 0 },
        map: { value: fr() },
        color: { value: new St.Color(o) },
        size: { value: r },
        opacity: { value: a },
        drift: { value: h },
        box: { value: new St.Vector3(...e) },
        center: { value: new St.Vector3(...n) },
        pixelRatio: { value: 1 },
      });
    let p = new St.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: !0,
      depthWrite: !1,
      blending: St.AdditiveBlending,
      vertexShader: `
        uniform float time, size, drift, pixelRatio; uniform vec3 box, center; attribute float phase; varying float vA;
        void main(){
          vec3 p = position;
          p.x += sin(time*0.13 + phase) * drift * 3.;
          p.z += cos(time*0.11 + phase*1.3) * drift * 3.;
          p.y = center.y + mod(position.y - center.y + time * drift * 0.4 + box.y*0.5, box.y) - box.y*0.5;
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          float ps = size * 600. * pixelRatio / max(-mv.z, 0.01);
          gl_PointSize = min(ps, 64. * pixelRatio);
          vA = 0.4 + 0.6 * abs(sin(time*0.7 + phase*3.));
          // a mote drifting right past the lens would be a huge soft blob: fade it out instead
          vA *= 1. - smoothstep(22. * pixelRatio, 56. * pixelRatio, ps);
        }`,
      fragmentShader: `
        uniform sampler2D map; uniform vec3 color; uniform float opacity; varying float vA;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(color * t.rgb, t.a * opacity * vA); }`,
    });
    (this.points = new St.Points(d, p)), (this.points.frustumCulled = !1);
  }
  update(t, e = 1) {
    (this.uniforms.time.value = t), (this.uniforms.pixelRatio.value = e);
  }
};
function oa(s, { seed: t = 2, radius: e = 0.0045, sag: n = 0.25 } = {}) {
  let o = new St.Group(),
    r = xt(t),
    a = s.map(([i, h]) => ({
      pts: Ko(new St.Vector3(...i), new St.Vector3(...h), n * 0.25 * (0.6 + r() * 0.6), 24),
      r: 0.0012,
      v: 0.8 + r() * 0.2,
    }));
  return a.length && o.add(ys(a, { opacity: 0.85, glint: 1.2 })), o;
}
import * as Ot from "three";
import { mergeGeometries as zc } from "three/addons/utils/BufferGeometryUtils.js";
function sa({ wall: s, logEndZ: t, slabY: e, x1: n, zFront: o, seed: r = 31 }) {
  let a = new Ot.Group(),
    i = xt(r),
    h = () => [s - 0.05, e + 0.5 + Math.pow(i(), 1.4) * 38, t + i() * (o - t) * 0.8],
    l = () => [s - 3 - i() * (s - n), e + 1 + Math.pow(i(), 1.2) * 46, t + 0.15],
    c = () => [s - 0.5 - Math.pow(i(), 1.5) * (s - n) * 0.9, e + 0.04, t + 1 + Math.pow(i(), 1.3) * (o - t)],
    u = [h, l, c],
    d = [];
  for (let f = 0; f < 160; f++) {
    let m = Math.floor(i() * 3),
      b = Math.floor(i() * 3);
    b === m && (b = (m + 1 + Math.floor(i() * 2)) % 3);
    let S = new Ot.Vector3(...u[m]()),
      M = new Ot.Vector3(...u[b]());
    S.distanceTo(M) > 28 || d.push({ pts: Ko(S, M, 0.03 + i() * 0.07), r: 7e-4 + i() * 6e-4, v: 0.6 + i() * 0.4 });
  }
  for (let f = 0; f < 8; f++) {
    let m = new Ot.Vector3(...l()),
      b = new Ot.Vector3(...c());
    m.distanceTo(b) > 30 || d.push({ pts: Ko(m, b, 0.01), r: 0.0016, v: 1 });
  }
  return (
    [
      { p: [s - 7, e + 6, t + 4], s: [16, 12], r: [-1.1, 0.35, 0.1] },
      { p: [s - 2.5, e + 9, t + 7], s: [12, 16], r: [0, Math.PI / 2 + 0.15, 0.1] },
      { p: [s - 11, e + 14, t + 1.5], s: [18, 14], r: [-0.25, 0.1, 0.3] },
      { p: [s - 5, e + 2.2, t + 11], s: [14, 10], r: [-1.45, 0.4, 0] },
    ].forEach((f, m) => {
      d.push(...na(f, r + m, 0.9)), a.add(ra(f, 0.45));
    }),
    a.add(ys(d, { opacity: 1, glint: 1 })),
    a
  );
}
function fo({
  sets: s,
  count: t = 60,
  maxLen: e = 40,
  radius: n = 0.02,
  sheets: o = [],
  seed: r = 7,
  opacity: a = 0.45,
  sag: i = [0.03, 0.07],
}) {
  let h = new Ot.Group(),
    l = xt(r),
    c = [],
    u = 0,
    d = 0,
    p = Math.round(t * 1.8);
  for (; d < p && u++ < p * 20; ) {
    let f = Math.floor(l() * s.length),
      m = Math.floor(l() * s.length);
    m === f && (m = (f + 1) % s.length);
    let b = new Ot.Vector3(...s[f](l)),
      S = new Ot.Vector3(...s[m](l)),
      M = b.distanceTo(S);
    if (M > e || M < 2) continue;
    let g = l() < 0.12;
    c.push({ pts: Ko(b, S, (i[0] + l() * i[1]) * (g ? 0.4 : 1)), r: g ? 0.0018 : 6e-4 + l() * 7e-4, v: g ? 1 : 0.55 + l() * 0.45 }), d++;
  }
  return (
    o.forEach((f, m) => {
      c.push(...na(f, r * 31 + m, 0.6)), h.add(ra(f, 0.3 + a * 0.2));
    }),
    c.length && h.add(ys(c, { opacity: 1, glint: 1 })),
    h
  );
}
function na(s, t, e = 1) {
  let n = new Ot.Quaternion().setFromEuler(new Ot.Euler(...s.r)),
    o = new Ot.Vector3(s.s[0] / 2, 0, 0).applyQuaternion(n),
    r = new Ot.Vector3(0, s.s[1] / 2, 0).applyQuaternion(n),
    a = Math.round(Math.min(320, Math.max(40, s.s[0] * s.s[1] * 0.9)) * e);
  return $r(new Ot.Vector3(...s.p), o, r, { count: a, seed: t, r: 8e-4 });
}
function ra(s, t) {
  let e = new Ot.Quaternion().setFromEuler(new Ot.Euler(...s.r));
  return jr(
    new Ot.Vector3(...s.p),
    new Ot.Vector3(s.s[0] / 2, 0, 0).applyQuaternion(e),
    new Ot.Vector3(0, s.s[1] / 2, 0).applyQuaternion(e),
    { opacity: t },
  );
}
import * as ft from "three";
import { mergeGeometries as Ii } from "three/addons/utils/BufferGeometryUtils.js";
var Ni = {
  cellar: {
    ceph: [0.2, 0.12, 0.22],
    abd: [0.17, 0.15, 0.48],
    legLen: [4.3, 3.2, 2.6, 3.4],
    legR: 0.05,
    knee: 0.75,
    body: 9205344,
    bodyDark: 4864814,
    leg: 7232586,
    band: 4864814,
    bands: !1,
  },
  funnel: {
    ceph: [0.32, 0.2, 0.4],
    abd: [0.34, 0.27, 0.5],
    legLen: [2.6, 2.3, 2.2, 2.8],
    legR: 0.085,
    knee: 0.55,
    body: 8018494,
    bodyDark: 4008476,
    leg: 9070150,
    band: 3811354,
    bands: !0,
  },
};
function Ys(s, t) {
  let e = s.attributes.position,
    n = new Float32Array(e.count * 3),
    o = new ft.Color();
  for (let r = 0; r < e.count; r++) t(o, e.getX(r), e.getY(r), e.getZ(r), r), n.set([o.r, o.g, o.b], r * 3);
  return s.setAttribute("color", new ft.BufferAttribute(n, 3)), s.deleteAttribute("uv"), s;
}
function On(s = "cellar", { seed: t = 5, scale: e = 1, rig: n = !1 } = {}) {
  let o = Ni[s],
    r = xt(t),
    a = [],
    i = [],
    h = [],
    l = (g) => i.push({ g, fn: () => [0, 0, 1, 0] }),
    c = (g) => new ft.Color(g),
    u = new ft.SphereGeometry(1, 14, 10);
  u.scale(...o.ceph),
    u.translate(0, o.ceph[1] * 0.6, o.ceph[2] * 0.55),
    a.push(
      Ys(u, (g, T, R, v) => g.copy(c(o.body)).lerp(c(o.bodyDark), Math.max(0, Math.min(1, 0.6 - R * 2 + (Math.abs(T) < 0.04 ? 0.5 : 0))))),
    ),
    l(u);
  let d = new ft.SphereGeometry(1, 16, 12);
  d.scale(...o.abd),
    d.translate(0, o.abd[1] * 0.85, -o.abd[2] * 0.95),
    a.push(
      Ys(d, (g, T, R, v) => {
        let E = Math.abs(Math.sin((v + Math.abs(T) * 1.6) * 14)) > 0.7 && R > o.abd[1] * 0.9 ? 1 : 0;
        g.copy(c(o.body)).lerp(c(o.bodyDark), 0.25 + E * 0.5 + (r() - 0.5) * 0.15);
      }),
    ),
    l(d);
  let p = [32, 68, 112, 150].map((g) => (g * Math.PI) / 180);
  for (let g of [-1, 1])
    for (let T = 0; T < 4; T++) {
      let R = p[T] + (r() - 0.5) * 0.12,
        v = o.legLen[T] * (0.95 + r() * 0.1),
        E = new ft.Vector3(g * Math.sin(R), 0, Math.cos(R)),
        w = new ft.Vector3(g * o.ceph[0] * 0.8 * Math.sin(R), o.ceph[1] * 0.5, o.ceph[2] * 0.55 + o.ceph[2] * 0.7 * Math.cos(R)),
        k = v * 0.3,
        A = v * 0.32,
        _ = v * 0.3,
        q = v * 0.08,
        L = w
          .clone()
          .addScaledVector(E, k * 0.55)
          .add(new ft.Vector3(0, k * o.knee, 0)),
        z = L.clone()
          .addScaledVector(E, A * 0.85)
          .add(new ft.Vector3(0, -A * 0.35, 0)),
        G = z.clone().addScaledVector(E, _ * 0.9);
      G.y = 0.02;
      let O = G.clone().addScaledVector(E, q);
      O.y = 0;
      let U = new ft.CatmullRomCurve3([w, L, z, G, O], !1, "catmullrom", 0.2),
        N = 20,
        j = 4,
        P = new ft.TubeGeometry(U, N, o.legR * (T === 0 || T === 3 ? 1 : 0.92), j, !1),
        V = P.attributes.position,
        Z = j + 1;
      for (let ht = 0; ht <= N; ht++) {
        let At = ht / N,
          Yt = U.getPoint(At),
          Ge = 1 - At * 0.55;
        for (let we = 0; we < Z; we++) {
          let De = ht * Z + we,
            ge = new ft.Vector3().fromBufferAttribute(V, De).sub(Yt).multiplyScalar(Ge).add(Yt);
          V.setXYZ(De, ge.x, ge.y, ge.z);
        }
      }
      Ys(P, (ht, At, Yt, Ge, we) => {
        let De = Math.floor(we / Z) / N,
          ge = o.bands && (Math.abs(De - 0.3) < 0.05 || Math.abs(De - 0.62) < 0.05 || Math.abs(De - 0.88) < 0.04);
        ht.copy(c(ge ? o.band : o.leg)).lerp(c(o.bodyDark), De > 0.93 ? 0.6 : 0);
      }),
        a.push(P);
      let st = 0,
        at = 1 / 0,
        Tt = new ft.Vector3();
      for (let ht = 0; ht <= 100; ht++) {
        U.getPointAt(ht / 100, Tt);
        let At = Tt.distanceToSquared(L);
        At < at && ((at = At), (st = ht / 100));
      }
      let Ct = h.length;
      h.push({ hip: w.clone(), knee: L.clone(), dir: E.clone(), front: T === 0, rear: T === 3 }),
        i.push({
          g: P,
          fn: (ht) => {
            let At = Math.floor(ht / Z) / N,
              Yt = Math.min(1, Math.max(0, (At - (st - 0.06)) / 0.12)),
              Ge = Yt * Yt * (3 - 2 * Yt);
            return [1 + 2 * Ct, 2 + 2 * Ct, 1 - Ge, Ge];
          },
        });
    }
  for (let g of [-1, 1]) {
    let T = new ft.CapsuleGeometry(o.legR * 0.9, o.ceph[2] * 0.5, 3, 5);
    T.rotateX(Math.PI / 2 - 0.4),
      T.translate(g * o.ceph[0] * 0.35, o.ceph[1] * 0.4, o.ceph[2] * 1.3),
      a.push(Ys(T, (R) => R.copy(c(o.bodyDark)))),
      l(T);
  }
  if (n)
    for (let { g, fn: T } of i) {
      let R = g.attributes.position.count,
        v = new Uint16Array(R * 4),
        E = new Float32Array(R * 4);
      for (let w = 0; w < R; w++) {
        let [k, A, _, q] = T(w);
        (v[w * 4] = k), (v[w * 4 + 1] = A), (E[w * 4] = _), (E[w * 4 + 1] = q);
      }
      g.setAttribute("skinIndex", new ft.Uint16BufferAttribute(v, 4)), g.setAttribute("skinWeight", new ft.Float32BufferAttribute(E, 4));
    }
  let f = Ii(a);
  f.computeVertexNormals(), f.scale(e, e, e);
  let m = new ft.MeshStandardMaterial({ vertexColors: !0, roughness: 0.55, metalness: 0 });
  if (!n) {
    let g = new ft.Mesh(f, m);
    return (g.userData.noOcclude = !0), g;
  }
  let b = new ft.Bone(),
    S = [b];
  for (let g of h) {
    let T = new ft.Bone(),
      R = new ft.Bone();
    T.position.copy(g.hip).multiplyScalar(e),
      R.position.copy(g.knee).sub(g.hip).multiplyScalar(e),
      b.add(T),
      T.add(R),
      S.push(T, R),
      (g.lift = new ft.Vector3().crossVectors(g.dir, new ft.Vector3(0, 1, 0)).normalize());
  }
  let M = new ft.SkinnedMesh(f, m);
  return M.add(b), M.bind(new ft.Skeleton(S)), (M.userData.noOcclude = !0), (M.userData.dynamic = !0), (M.userData.legs = h), M;
}
var aa = new ft.Vector3(0, 1, 0),
  ia = new ft.Quaternion(),
  ca = new ft.Quaternion(),
  Xs = Math.PI / 180;
function la(s, t) {
  let e = s.userData.legs;
  if (!e) return;
  let n = s.userData.idle;
  if (!n) {
    let h = xt(911 + e.length);
    n = s.userData.idle = {
      rnd: h,
      last: t,
      next: t + 1.5 + h() * 3,
      body: 0,
      bodyFrom: 0,
      bodyTo: 0,
      bodyT0: 0,
      bodyDur: 0,
      leg: e.map(() => ({ swing: 0, from: 0, to: 0, lift: 0, amp: 0, t0: -1, dur: 0 })),
    };
  }
  let o = n.rnd;
  t - n.last > 1 && (n.next = Math.max(n.next, t + 0.8 + o() * 2.5)), (n.last = t);
  let r = (h, l) => {
    let c = n.leg[h],
      u = e[h].front;
    (c.from = c.swing),
      (c.to = Math.max(-4.5, Math.min(4.5, c.swing + (o() - 0.5) * (u ? 7 : 5)))),
      (c.amp = (u ? 7 : 4.5) + o() * (u ? 5 : 3)),
      (c.t0 = l),
      (c.dur = (u ? 0.55 : 0.45) + o() * 0.45);
  };
  if (t >= n.next) {
    let h = o(),
      l = e.length,
      c = o() < 0.5 ? 0 : l / 2,
      u = () => (o() < 0.45 ? c : c + 1 + Math.floor(o() * 3)) % l;
    if (h < 0.55) r(u(), t);
    else if (h < 0.8) {
      let d = u();
      r(d, t), r((d + l / 2) % l, t + 0.15 + o() * 0.3);
    } else {
      (n.bodyFrom = n.body),
        (n.bodyTo = Math.max(-1.4, Math.min(1.4, n.body + (o() - 0.5) * 1.6))),
        (n.bodyT0 = t),
        (n.bodyDur = 0.7 + o() * 0.4);
      let d = 2 + Math.floor(o() * 2);
      for (let p = 0; p < d; p++) r(Math.floor(o() * l), t + 0.1 + p * (0.2 + o() * 0.2));
    }
    n.next = t + 2.5 + o() * 4.5;
  }
  let a = (h) => h * h * (3 - 2 * h);
  if (n.bodyDur > 0) {
    let h = Math.min(1, Math.max(0, (t - n.bodyT0) / n.bodyDur));
    (n.body = n.bodyFrom + (n.bodyTo - n.bodyFrom) * a(h)), h >= 1 && (n.bodyDur = 0);
  }
  let i = s.skeleton.bones;
  i[0].quaternion.setFromAxisAngle(aa, n.body * Xs);
  for (let h = 0; h < e.length; h++) {
    let l = n.leg[h];
    if (l.t0 >= 0 && t >= l.t0) {
      let c = Math.min(1, (t - l.t0) / l.dur);
      (l.lift = Math.sin(Math.PI * c) * l.amp),
        (l.swing = l.from + (l.to - l.from) * a(Math.min(1, c * 1.15))),
        c >= 1 && ((l.t0 = -1), (l.lift = 0), (l.swing = l.to));
    }
    ia.setFromAxisAngle(aa, l.swing * Xs),
      ca.setFromAxisAngle(e[h].lift, l.lift * Xs),
      i[1 + 2 * h].quaternion.multiplyQuaternions(ia, ca),
      i[2 + 2 * h].quaternion.setFromAxisAngle(e[h].lift, -0.55 * l.lift * Xs);
  }
}
function $n(s, t, e, n) {
  let o = new ft.Vector3(...e).normalize(),
    r = new ft.Vector3(...n);
  r.addScaledVector(o, -r.dot(o)).normalize();
  let a = new ft.Vector3().crossVectors(o, r);
  return (
    (s.matrixAutoUpdate = !1),
    s.matrix.makeBasis(a, o, r).setPosition(new ft.Vector3(...t).addScaledVector(o, 0.15)),
    (s.matrixWorldNeedsUpdate = !0),
    s
  );
}
function Jo(s, t, e) {
  let n = {};
  for (let [o, r] of Object.entries(s)) {
    let a = r.clone();
    (a.needsUpdate = !0), a.repeat.set(t, e), (n[o] = a);
  }
  return n;
}
function Qs(s, t, e, n, o, r) {
  let a = new x.Mesh(new x.BoxGeometry(t - s, o + 2, n - e), r);
  return a.position.set((s + t) / 2, (o - 2) / 2, (e + n) / 2), (a.receiveShadow = !0), a;
}
var bo = [Ce[0][0] - 2.5, 0, Ce[0][2] - 7];
function ha(s, t, hw = 1.8) {
  for (let e = 0; e < Ce.length - 1; e++) {
    let [n, , o] = Ce[e],
      [r, , a] = Ce[e + 1],
      i = r - n,
      h = a - o,
      l = Math.max(0, Math.min(1, ((s - n) * i + (t - o) * h) / (i * i + h * h)));
    if (Math.hypot(s - n - i * l, t - o - h * l) < hw) return !0;
  }
  return Math.hypot(s - bo[0], t - bo[2]) < 12;
}
function jn({ cx: s, cz: t, w: e, d: n, count: o, seed: r = 3, height: a = [4, 10], avoid: i = null, segs: sg = 4 }) {
  let h = xt(r),
    l = new x.PlaneGeometry(1, 1, 1, sg);
  l.translate(0, 0.5, 0);
  let c = l.attributes.position;
  for (let v = 0; v < c.count; v++) {
    let E = c.getY(v);
    c.setX(v, c.getX(v) * (1 - E * 0.9)), c.setZ(v, E * E * 0.3);
  }
  l.computeVertexNormals();
  let u = new x.MeshStandardMaterial({ color: 16777215, roughness: 0.56, side: x.DoubleSide }),
    d = { time: { value: 0 } };
  (u.onBeforeCompile = (v) => {
    (v.uniforms.time = d.time),
      (v.vertexShader = v.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
uniform float time;
varying float vGH;
varying float vBX;
varying float vBH;`,
        )
        .replace(
          "#include <beginnormal_vertex>",
          `#include <beginnormal_vertex>
        // a blade is folded along its midrib, not flat: turn the normal out toward each edge
        objectNormal = normalize(objectNormal + vec3((uv.x - 0.5) * 1.5, 0., 0.));`,
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
        vGH = position.y; vBX = uv.x - 0.5;
        vec4 ip = instanceMatrix * vec4(0.,0.,0.,1.);
        // steady sway, plus gusts: soft fronts that roll across the lawn from the field
        float gust = pow(max(sin(ip.z * 0.0042 - ip.x * 0.0013 + time * 0.85), 0.), 5.) * (0.6 + 0.4 * sin(time * 0.31 + ip.x * 0.003));
        float w = sin(time*1.1 + ip.x*0.021 + ip.z*0.017) * 0.5 + sin(time*2.3 + ip.x*0.06) * 0.2 + gust * 1.4;
        transformed.z += w * position.y * position.y * 0.5;
        transformed.x += w * position.y * 0.12;
        // no two blades stand alike: each bows over by its own amount, the tall ones most
        vBH = fract(sin(dot(ip.xz, vec2(12.9898, 78.233))) * 43758.5453);
        float bow = (0.06 + 0.5 * vBH * vBH) * position.y * position.y;
        transformed.z += bow * length(instanceMatrix[1].xyz);
        transformed.y -= bow * 0.3;`,
        ));
    let E = u.userData.baked ? "bakeGlowVis" : "1.";
    v.fragmentShader = v.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying float vGH;
varying float vBX;
varying float vBH;`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        // dark down among the stems, lighter and a little dry toward the tip; a midrib and fine veins
        diffuseColor.rgb *= mix(0.34, 1., smoothstep(0., 0.7, vGH));
        diffuseColor.rgb *= (0.84 + 0.16 * smoothstep(0.03, 0.2, abs(vBX))) * (1. + 0.05 * sin(vBX * 44.));
        diffuseColor.rgb *= mix(vec3(1.), vec3(1.22, 1.1, 0.72), smoothstep(0.72, 1., vGH) * 0.4);
        // the odd blade gone to straw, and a paler underside
        diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)) * vec3(2.1, 1.7, 0.85), smoothstep(0.9, 0.97, fract(vBH * 7.31)) * 0.75);
        diffuseColor.rgb *= gl_FrontFacing ? 1. : 0.86;`,
      )
      .replace(
        "#include <lights_fragment_end>",
        `#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
        {
          float back = pow(max(dot(-geometryViewDir, directionalLights[0].direction), 0.), 4.);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.25, 0.55) * directionalLights[0].color * back * smoothstep(0.15, 0.9, vGH) * 0.75 * ${E};
        }
        #endif`,
      );
  }),
    (u.customProgramCacheKey = () => "grass4");
  let p = new x.InstancedMesh(l, u, o),
    f = new x.Matrix4(),
    m = new x.Quaternion(),
    b = new x.Euler(),
    S = new x.Vector3(),
    M = new x.Vector3(),
    g = new x.Color(),
    T = [];
  for (let v = 0; v < o / 40; v++) T.push([s + (h() - 0.5) * e, t + (h() - 0.5) * n]);
  let R = 0;
  for (let v = 0; v < o; v++) {
    if (h() < 0.7) {
      let q = T[Math.floor(h() * T.length)],
        L = h() * 6.283,
        z = Math.pow(h(), 0.7) * 5;
      M.set(q[0] + Math.cos(L) * z, 0, q[1] + Math.sin(L) * z);
    } else M.set(s + (h() - 0.5) * e, 0, t + (h() - 0.5) * n);
    if (Math.abs(M.x - s) > e / 2 || Math.abs(M.z - t) > n / 2 || (i && i(M.x, M.z))) continue;
    let E = Math.min(1 - Math.abs(M.x - s) / (e / 2), 1 - Math.abs(M.z - t) / (n / 2));
    if (E < 0.4 && h() > Math.pow(E / 0.4, 1.5)) continue;
    b.set((h() - 0.5) * 0.35, h() * Math.PI * 2, (h() - 0.5) * 0.35), m.setFromEuler(b);
    let w = ao(M.x / 140, 0.5, M.z / 140, 3, 21),
      k = (a[0] + h() * (a[1] - a[0])) * (0.55 + 0.45 * Math.min(1, E / 0.4)) * (1 + w * 0.25);
    S.set(0.35 + h() * 0.3, k, 1), p.setMatrixAt(R, f.compose(M, m, S));
    let A = h() < 0.08 + Math.max(0, -w) * 0.2 ? 1 : 0,
      _ = Math.max(0, ao(M.x / 60 + 9, 1.5, M.z / 60, 2, 5)) * 0.6;
    g.setRGB(
      0.06 + h() * 0.035 + A * 0.07 + _ * 0.035,
      0.11 + h() * 0.06 + A * 0.035 + w * 0.025 + _ * 0.02,
      0.036 + h() * 0.022 - _ * 0.01,
    ),
      p.setColorAt(R, g),
      R++;
  }
  return (p.count = R), (p.receiveShadow = !0), (p.userData.noOcclude = !0), p.computeBoundingSphere(), { mesh: p, uniforms: d };
}
function da({ cellR: s = 0.3, radius: t = 5.3, seed: e = 7 } = {}) {
  let n = xt(e),
    o = new x.Group(),
    r = ur(),
    a = [],
    i = Math.sqrt(3) * s,
    h = Math.ceil(t / i) + 1;
  for (let w = -h; w <= h; w++)
    for (let k = -h; k <= h; k++) {
      let A = i * (w + k / 2),
        _ = s * 1.5 * k,
        q = Math.hypot(A * 0.9, _ * 1.1);
      q > t * (0.9 + n() * 0.12) || a.push({ x: A, z: _, d: q });
    }
  let l = new x.CylinderGeometry(s * 0.97, s * 0.97, 1, 6, 1, !0);
  l.translate(0, -0.5, 0), l.rotateY(Math.PI / 6);
  let c = new x.MeshStandardMaterial({ color: 10524810, map: r.map, normalMap: r.normalMap, side: x.DoubleSide, roughness: 0.95 }),
    u = new x.InstancedMesh(l, c, a.length),
    d = new x.Matrix4(),
    p = new x.Color(),
    f = new x.Quaternion(),
    m = [],
    b = [];
  a.forEach((w, k) => {
    let A = 1.1 + (1 - w.d / t) * 1 + n() * 0.15;
    (w.depth = A),
      f.setFromEuler(new x.Euler((n() - 0.5) * 0.06, 0, (n() - 0.5) * 0.06)),
      u.setMatrixAt(k, d.compose(new x.Vector3(w.x, 0, w.z), f, new x.Vector3(1, A, 1))),
      p.setScalar(0.7 + n() * 0.45),
      u.setColorAt(k, p);
    let _ = n();
    w.d < t * 0.55 && _ < 0.2 ? m.push(w) : _ < 0.36 && b.push(w);
  }),
    (u.castShadow = !0),
    (u.receiveShadow = !0),
    o.add(u);
  let S = new x.RingGeometry(s * 0.7, s * 1.02, 6, 1);
  S.rotateX(Math.PI / 2);
  let M = new x.InstancedMesh(S, new x.MeshStandardMaterial({ color: 12432806, map: r.map, roughness: 0.9, side: x.DoubleSide }), a.length);
  a.forEach((w, k) => {
    p.setScalar(0.8 + n() * 0.35),
      M.setColorAt(k, p),
      M.setMatrixAt(k, d.compose(new x.Vector3(w.x, -w.depth - 0.01, w.z), new x.Quaternion(), new x.Vector3(1, 1, 1)));
  }),
    o.add(M);
  let g = new x.SphereGeometry(s * 0.86, 20, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    T = new x.InstancedMesh(g, new x.MeshStandardMaterial({ color: 12169113, roughness: 0.88 }), m.length);
  m.forEach((w, k) => T.setMatrixAt(k, d.compose(new x.Vector3(w.x, -w.depth, w.z), new x.Quaternion(), new x.Vector3(1, 0.5, 1)))),
    o.add(T);
  let R = new x.InstancedMesh(
    new x.SphereGeometry(s * 0.48, 18, 12),
    new x.MeshPhysicalMaterial({ color: 13221542, roughness: 0.4, clearcoat: 0.5 }),
    b.length,
  );
  b.forEach((w, k) => R.setMatrixAt(k, d.compose(new x.Vector3(w.x, -w.depth + 0.45, w.z), new x.Quaternion(), new x.Vector3(1, 0.8, 1)))),
    o.add(R);
  let v = new x.Mesh(new x.CylinderGeometry(t * 1.03, t * 0.95, 0.18, 32), c);
  (v.position.y = 0.06), (v.castShadow = !0), o.add(v);
  let E = new x.Mesh(new x.CylinderGeometry(0.12, 0.22, 1.6, 10), c);
  return E.position.set(-0.3, 0.9, 0.2), (E.castShadow = !0), o.add(E), o;
}
function ua(s) {
  let t = null,
    e = new x.Group();
  e.name = "grounds";
  let n = s.texSize,
    o = xt(21),
    r = -1962,
    a = 6e4 - r,
    i = 16e4,
    h = mr(512, 31),
    l = Ze("lawn"),
    c = l
      ? Lw(
          new x.MeshStandardMaterial({
            ...Re(l, { w: i, h: a }),
            color: 11454153,
            envMapIntensity: 0.35,
            normalScale: new x.Vector2(0.6, 0.6),
          }),
          { period: 7, amount: 0.3 },
        )
      : new x.MeshStandardMaterial({
          ...Jo(h, i / 300, a / 300),
          roughness: 0.97,
          envMapIntensity: 0.35,
          normalScale: new x.Vector2(0.4, 0.4),
        }),
    u = new x.Mesh(new x.PlaneGeometry(i, a, 64, 24), c);
  (u.rotation.x = -Math.PI / 2), (u.position.z = r + a / 2), (u.receiveShadow = !0), e.add(u);
  let d = Es(n, 7, [0.52, 0.5, 0.47]),
    p = Ze("concrete"),
    f = (D, F) =>
      p
        ? ws(new x.MeshStandardMaterial({ ...Re(p, { w: D, h: F }), color: 15526112 }), { period: 3, amount: 0.12 })
        : new x.MeshStandardMaterial({ ...Jo(d, D / 70, F / 70), roughness: 0.94, normalScale: new x.Vector2(0.6, 0.6) }),
    m = jt.slab,
    b = (D, F) =>
      p
        ? Fd(
            Ns(
              new x.MeshStandardMaterial({
                ...Re({ ...p, size: [90, 90] }, { w: D, h: F }),
                color: 15526112,
                normalScale: new x.Vector2(0.9, 0.9),
              }),
              d.normalMap,
              { scale: 5.5, strength: 0.3 },
            ),
            { mean: [0.1469, 0.1271, 0.0992] },
          )
        : new x.MeshStandardMaterial({ ...Jo(d, D / 36, F / 36), roughness: 0.94, normalScale: new x.Vector2(0.8, 0.8) });
  e.add(Qs(m.x0, m.x1, m.z0, m.z1, m.top, b(m.x1 - m.x0, m.z1 - m.z0))),
    e.add(Qs(Gt.x0, Gt.x1, Gt.z0, Gt.z1, Gt.top, b(Gt.x1 - Gt.x0, Gt.z1 - Gt.z0))),
    e.add(Qs(Me.x - 60, Me.x + 60, X.z1 + 150, X.z1 + 900, 3, f(120, 750)));
  {
    let D = js();
    D.repeat.set(550 / 180, 2e3 / 180),
      e.add(Qs(700, 1250, X.z1 - 300, X.z1 + 1700, 1.2, new x.MeshStandardMaterial({ map: D, roughness: 0.95, color: 14209736 })));
  }
  let S = new x.MeshStandardMaterial({ color: 1907481, roughness: 1 });
  for (let D = Gt.x0 + 150; D < Gt.x1; D += 150) {
    let F = new x.Mesh(new x.BoxGeometry(0.5, 0.2, Gt.z1 - Gt.z0), S);
    F.position.set(D, Gt.top + 0.01, (Gt.z0 + Gt.z1) / 2), e.add(F);
  }
  let M = wr(512, 41),
    g = Ze("mulch"),
    T = (D, F) =>
      g
        ? new x.MeshStandardMaterial({ ...Re(g, { w: D, h: F }) })
        : new x.MeshStandardMaterial({ ...Jo(M, D / 60, F / 60), roughness: 0.95 }),
    R = [
      [X.x0, Me.x - 110, X.z1, X.z1 + 110],
      [Me.x + 110, X.x1, X.z1, X.z1 + 110],
      [X.x0 + 80, Gt.x0 - 10, X.z0 - 100, X.z0],
    ];
  for (let [D, F, B, I] of R) {
    let ot = new x.Mesh(new x.BoxGeometry(F - D, 3, I - B), T(F - D, I - B));
    ot.position.set((D + F) / 2, 1.5, (B + I) / 2), (ot.receiveShadow = !0), e.add(ot);
    let pt = new x.Mesh(new x.BoxGeometry(F - D, 6, 3), new x.MeshStandardMaterial({ color: 2828326, roughness: 0.8 }));
    pt.position.set((D + F) / 2, 3, I > 0 ? I : B), e.add(pt);
  }
  let v = new x.IcosahedronGeometry(1, 3);
  {
    let D = v.attributes.position,
      F = new x.Vector3();
    for (let B = 0; B < D.count; B++)
      F.fromBufferAttribute(D, B), F.multiplyScalar(1 + ao(F.x * 3, F.y * 3, F.z * 3, 3, 5) * 0.35), D.setXYZ(B, F.x, F.y, F.z);
    v.computeVertexNormals();
  }
  let E = new x.MeshStandardMaterial({ color: 2044704, roughness: 0.85, flatShading: !0 }),
    w = [
      [-520, X.z1 + 55],
      [-310, X.z1 + 55],
      [-60, X.z1 + 60],
      [330, X.z1 + 58],
      [520, X.z1 + 55],
      [-420, X.z0 - 50],
      [-260, X.z0 - 52],
    ],
    k = new x.InstancedMesh(v, E, w.length * 3),
    A = 0,
    _ = new x.Matrix4(),
    q = new x.Quaternion();
  for (let [D, F] of w)
    for (let B = 0; B < 3; B++) {
      let I = 34 + o() * 16;
      _.compose(
        new x.Vector3(D + (o() - 0.5) * 40, I * 0.7, F + (o() - 0.5) * 20),
        q.setFromEuler(new x.Euler(0, o() * 6, 0)),
        new x.Vector3(I, I * 0.85, I),
      ),
        k.setMatrixAt(A++, _);
    }
  (k.castShadow = !0), (k.receiveShadow = !0), e.add(k);
  {
    /* Shrubs with leaves: each rounded mass becomes a dark core, and sprays of leaves stand off
       its surface, facing outward and turned at random, so the outline is foliage, not facets. */
    let lv = Mr()?.leaves;
    if (lv) {
      (E.flatShading = !1), E.color.set(1188628), (E.roughness = 0.95), (E.needsUpdate = !0);
      let rs = xt(211),
        per = 96,
        lm = new x.MeshStandardMaterial({ map: lv, alphaTest: 0.5, side: x.DoubleSide, roughness: 0.72, color: 9479282 }),
        cards = new x.InstancedMesh(new x.PlaneGeometry(1, 1), lm, k.count * per),
        m4 = new x.Matrix4(),
        bm = new x.Matrix4(),
        pv = new x.Vector3(),
        nv = new x.Vector3(),
        qv = new x.Quaternion(),
        q2 = new x.Quaternion(),
        sv = new x.Vector3(),
        cv = new x.Color(),
        zA = new x.Vector3(0, 0, 1),
        n = 0;
      for (let B = 0; B < k.count; B++) {
        k.getMatrixAt(B, bm);
        for (let I = 0; I < per; I++) {
          let cy = 1 - rs() * 1.5,
            ph = rs() * Math.PI * 2,
            sr = Math.sqrt(Math.max(0, 1 - cy * cy));
          nv.set(sr * Math.cos(ph), cy, sr * Math.sin(ph));
          let rad = 1 + ao(nv.x * 3, nv.y * 3, nv.z * 3, 3, 5) * 0.35;
          pv
            .copy(nv)
            .multiplyScalar(rad * (0.9 + rs() * 0.14))
            .applyMatrix4(bm),
            (nv.x += (rs() - 0.5) * 0.9),
            (nv.y += (rs() - 0.5) * 0.9 + 0.15),
            (nv.z += (rs() - 0.5) * 0.9),
            nv.transformDirection(bm),
            qv.setFromUnitVectors(zA, nv).multiply(q2.setFromAxisAngle(zA, rs() * Math.PI * 2));
          let sz = 22 + rs() * 15,
            br = 0.7 + rs() * 0.55;
          cards.setMatrixAt(n, m4.compose(pv, qv, sv.set(sz, sz, 1))),
            cards.setColorAt(n, cv.setRGB(br * (0.9 + rs() * 0.2), br, br * (0.82 + rs() * 0.25))),
            n++;
        }
        bm.decompose(pv, qv, sv), k.setMatrixAt(B, m4.compose(pv, qv, sv.multiplyScalar(0.9)));
      }
      (k.instanceMatrix.needsUpdate = !0), (cards.castShadow = !0), (cards.receiveShadow = !0), e.add(cards);
    }
  }
  let L = ut.fenceZ,
    z = hr(512, 15, [0.3, 0.22, 0.16]),
    G = Ze("fence"),
    O = G ? new x.MeshStandardMaterial({ ...Re(G, { w: 14, h: 182 }) }) : new x.MeshStandardMaterial({ ...Jo(z, 1, 2), roughness: 0.9 }),
    U = new x.Matrix4(),
    N = new x.MeshBasicMaterial({ color: new x.Color(1, 0.66, 0.36).multiplyScalar(6), fog: !1 }),
    j = new x.SphereGeometry(3.2, 10, 8),
    P = new x.LineBasicMaterial({ color: 328965 }),
    V = [
      [-900, L + 30],
      [-250, L + 60],
      [450, L + 30],
    ],
    Z = [];
  for (let [D, F] of V) {
    let B = new x.Mesh(new x.BoxGeometry(10, 300, 10), O);
    B.position.set(D, 150, F), (B.castShadow = !0), e.add(B);
  }
  for (let D = 0; D < V.length - 1; D++) {
    let F = new x.Vector3(V[D][0], 290, V[D][1]),
      B = new x.Vector3(V[D + 1][0], 290, V[D + 1][1]),
      I = [];
    for (let ot = 0; ot <= 22; ot++) {
      let pt = ot / 22,
        bt = F.clone().lerp(B, pt);
      (bt.y -= Math.sin(pt * Math.PI) * 45), I.push(bt), ot % 2 === 0 && ot > 0 && ot < 22 && Z.push(bt.clone().setY(bt.y - 6));
    }
    e.add(new x.Line(new x.BufferGeometry().setFromPoints(I), P));
  }
  let st = new x.InstancedMesh(j, N, Z.length);
  Z.forEach((D, F) => {
    U.makeTranslation(D.x, D.y, D.z), st.setMatrixAt(F, U);
  }),
    e.add(st);
  let at = Er(512, 37),
    Tt = Ze("bark"),
    Ct = Tt
      ? new x.MeshStandardMaterial({ ...Re(Tt, { w: 170, h: 730 }), color: 9340536 })
      : new x.MeshStandardMaterial({ ...Jo(at, 2, 4), roughness: 1 }),
    ht = Tt ? new x.MeshStandardMaterial({ ...Re(Tt, { w: 45, h: 66 }), color: 8747628 }) : Ct.clone();
  Ct.userData.distant = !0;
  let At = new x.IcosahedronGeometry(1, 2);
  {
    let D = At.attributes.position,
      F = new x.Vector3();
    for (let B = 0; B < D.count; B++)
      F.fromBufferAttribute(D, B), F.multiplyScalar(1 + ao(F.x * 2.5, F.y * 2.5, F.z * 2.5, 3, 9) * 0.45), D.setXYZ(B, F.x, F.y, F.z);
    At.computeVertexNormals();
  }
  let Yt = new x.MeshStandardMaterial({ color: 1384730, roughness: 0.9 });
  Yt.userData.distant = !0;
  let Ge = (() => {
      let F = document.createElement("canvas");
      F.width = F.height = 256;
      let B = F.getContext("2d"),
        I = xt(77);
      (B.strokeStyle = "rgba(40,32,22,0.9)"), (B.lineWidth = 2);
      for (let pt = 0; pt < 6; pt++)
        B.beginPath(),
          B.moveTo(256 / 2, 256 / 2),
          B.lineTo(256 / 2 + (I() - 0.5) * 256 * 0.9, 256 / 2 + (I() - 0.5) * 256 * 0.9),
          B.stroke();
      for (let pt = 0; pt < 190; pt++) {
        let bt = I() * Math.PI * 2,
          Mt = Math.sqrt(I()) * 256 * 0.42,
          Lt = 256 / 2 + Math.cos(bt) * Mt,
          Bt = 256 / 2 + Math.sin(bt) * Mt,
          de = 38 + I() * 40;
        (B.fillStyle = `rgb(${Math.round(de * 0.55)},${Math.round(de)},${Math.round(de * 0.5)})`),
          B.save(),
          B.translate(Lt, Bt),
          B.rotate(I() * Math.PI * 2),
          B.beginPath(),
          B.ellipse(0, 0, 9 + I() * 6, 4 + I() * 2.5, 0, 0, Math.PI * 2),
          B.fill(),
          B.restore();
      }
      let ot = new x.CanvasTexture(F);
      return (ot.colorSpace = x.SRGBColorSpace), (ot.anisotropy = 4), ot;
    })(),
    we = Mr()?.leaves,
    De = new x.MeshStandardMaterial({ map: we || Ge, alphaTest: 0.45, side: x.DoubleSide, roughness: 0.8, color: we ? 8227438 : 16777215 });
  De.userData.distant = !0;
  let ge = Tr,
    Nt = [
      [-1700, -700, 1.3],
      [-1500, 900, 1.1],
      [1800, -1e3, 1.5],
      [2100, 700, 1.2],
      [-2600, -2400, 1.7],
      [-600, -2500, 1.9],
      [900, -2600, 1.6],
      [2600, -2300, 1.4],
      [-3200, 400, 1.6],
      [3300, -200, 1.5],
      [400, 2800, 1.3],
      [-1900, 2600, 1.4],
    ],
    wo = 34,
    Tn = ge.length * wo,
    Uo = new x.InstancedMesh(At, Yt, Tn),
    bn = 0;
  for (let [D, F, B] of ge) {
    let I = 520 * B,
      ot = new x.Mesh(new x.CylinderGeometry(14 * B, 24 * B, I, 10), Ct);
    ot.position.set(D, I / 2, F), (ot.castShadow = !0), e.add(ot);
    for (let pt = 0; pt < wo; pt++) {
      let bt = o() * Math.PI * 2,
        Mt = Math.acos(2 * o() - 1),
        Lt = Math.cbrt(o()),
        Bt = Math.sin(Mt) * Math.cos(bt) * Lt,
        de = Math.cos(Mt) * Lt,
        xe = Math.sin(Mt) * Math.sin(bt) * Lt,
        lt = (55 + o() * 45) * B * (1.15 - Lt * 0.45) * 0.6;
      _.compose(
        new x.Vector3(D + Bt * 230 * B, I + 60 * B + de * 200 * B, F + xe * 230 * B),
        q.setFromEuler(new x.Euler(o(), o() * 6, o())),
        new x.Vector3(lt, lt * 0.75, lt),
      ),
        Uo.setMatrixAt(bn++, _);
    }
  }
  (Uo.castShadow = !0), e.add(Uo);
  let ps = 140,
    psx = 130,
    qo = new x.InstancedMesh(new x.PlaneGeometry(1, 1), De, ge.length * (ps + psx)),
    Je = 0;
  for (let [D, F, B] of ge) {
    let I = 520 * B;
    for (let ot = 0; ot < ps; ot++) {
      let pt = o() * Math.PI * 2,
        bt = Math.acos(2 * o() - 1),
        Mt = 0.5 + o() * 0.45,
        Lt = Math.sin(bt) * Math.cos(pt) * Mt,
        Bt = Math.cos(bt) * Mt,
        de = Math.sin(bt) * Math.sin(pt) * Mt,
        xe = (75 + o() * 40) * B * 0.88;
      _.compose(
        new x.Vector3(D + Lt * 225 * B, I + 60 * B + Bt * 205 * B, F + de * 225 * B),
        q.setFromEuler(new x.Euler(o() * 6, o() * 6, o() * 6)),
        new x.Vector3(xe, xe, xe),
      ),
        qo.setMatrixAt(Je++, _);
    }
  }
  {
    /* More, smaller sprays out at the edge of each crown, so the outline is leaves rather than
       the rounded masses inside; and every spray its own shade of green. */
    let rs = xt(301),
      cv = new x.Color();
    for (let [D, F, B] of ge) {
      let I = 520 * B;
      for (let ot = 0; ot < psx; ot++) {
        let pt = rs() * Math.PI * 2,
          bt = Math.acos(2 * rs() - 1),
          Mt = 0.82 + rs() * 0.3,
          xe = (48 + rs() * 34) * B;
        _.compose(
          new x.Vector3(
            D + Math.sin(bt) * Math.cos(pt) * Mt * 235 * B,
            I + 60 * B + Math.cos(bt) * Mt * 210 * B,
            F + Math.sin(bt) * Math.sin(pt) * Mt * 235 * B,
          ),
          q.setFromEuler(new x.Euler(rs() * 6, rs() * 6, rs() * 6)),
          new x.Vector3(xe, xe, xe),
        ),
          qo.setMatrixAt(Je++, _);
      }
    }
    for (let D = 0; D < Je; D++) {
      let F = 0.72 + rs() * 0.5;
      qo.setColorAt(D, cv.setRGB(F * (0.9 + rs() * 0.2), F, F * (0.8 + rs() * 0.3)));
    }
    qo.count = Je;
  }
  (qo.castShadow = !0), e.add(qo);
  let Wo = new x.MeshStandardMaterial({ color: 1381914, roughness: 0.9 }),
    zo = new x.MeshBasicMaterial({ color: new x.Color(1, 0.6, 0.32).multiplyScalar(1.4) });
  Wo.userData.distant = zo.userData.distant = !0;
  for (let [D, F, B] of [
    [-3600, -1200, 0.3],
    [3500, -1500, -0.2],
    [4200, 2200, -0.6],
  ]) {
    let I = new x.Group(),
      ot = new x.Mesh(new x.BoxGeometry(1300, 300, 900), Wo);
    (ot.position.y = 150), I.add(ot);
    let pt = new x.Mesh(new x.ConeGeometry(800, 220, 4), Wo);
    (pt.position.y = 410), (pt.rotation.y = Math.PI / 4), (pt.scale.z = 0.7), I.add(pt);
    for (let bt of [-350, 150]) {
      let Mt = new x.Mesh(new x.PlaneGeometry(110, 120), zo);
      Mt.position.set(bt, 170, 451), I.add(Mt);
    }
    I.position.set(D, 0, F), (I.rotation.y = B), e.add(I);
  }
  ea(e, Gt.top);
  let Ps = new x.CylinderGeometry(1, 1, 1, 22, 1),
    Gs = (() => {
      let F = document.createElement("canvas");
      F.width = F.height = 256;
      let B = F.getContext("2d"),
        I = xt(51),
        ot = B.createRadialGradient(256 / 2 + 6, 256 / 2 - 4, 4, 256 / 2, 256 / 2, 256 / 2);
      ot.addColorStop(0, "#96724a"),
        ot.addColorStop(0.55, "#a88258"),
        ot.addColorStop(0.86, "#8f6b44"),
        ot.addColorStop(0.92, "#4a3320"),
        ot.addColorStop(1, "#2a1c10"),
        (B.fillStyle = ot),
        B.fillRect(0, 0, 256, 256);
      for (let bt = 0; bt < 26; bt++) {
        let Mt = 6 + bt * 4.3 + I() * 2;
        (B.strokeStyle = `rgba(60,38,20,${0.18 + I() * 0.25})`),
          (B.lineWidth = 0.8 + I() * 1.4),
          B.beginPath(),
          B.ellipse(256 / 2 + 6 - bt * 0.25, 256 / 2 - 4 + bt * 0.15, Mt, Mt * (0.96 + I() * 0.06), I(), 0, Math.PI * 2),
          B.stroke();
      }
      for (let bt = 0; bt < 7; bt++) {
        let Mt = I() * Math.PI * 2,
          Lt = 30 + I() * 70;
        (B.strokeStyle = "rgba(25,15,8,0.8)"),
          (B.lineWidth = 1 + I() * 2),
          B.beginPath(),
          B.moveTo(256 / 2 + Math.cos(Mt) * (256 / 2 - 14), 256 / 2 + Math.sin(Mt) * (256 / 2 - 14)),
          B.lineTo(256 / 2 + Math.cos(Mt) * (256 / 2 - 14 - Lt), 256 / 2 + Math.sin(Mt) * (256 / 2 - 14 - Lt)),
          B.stroke();
      }
      (B.fillStyle = "rgba(120,115,105,0.18)"), B.fillRect(0, 0, 256, 256);
      let pt = new x.CanvasTexture(F);
      return (pt.colorSpace = x.SRGBColorSpace), (pt.anisotropy = 4), pt;
    })(),
    Oo = new x.MeshStandardMaterial({ map: Gs, roughness: 0.95 }),
    We = new x.InstancedMesh(Ps, ht, 26),
    go = 0,
    W = X.x0 - 4,
    Y = X.z0 + 4;
  for (let D = 0; D < 4; D++)
    for (let F = 0; F < 7 - D && !(go >= 26); F++) {
      let B = 6 + o() * 2.5,
        I = W - 9 - F * 15 - D * 7.5 + (o() - 0.5) * 2,
        ot = jt.slab.top + B + D * 13;
      _.compose(
        new x.Vector3(I, ot, Y + 33),
        q.setFromEuler(new x.Euler(Math.PI / 2 + (o() - 0.5) * 0.08, 0, (o() - 0.5) * 0.1)),
        new x.Vector3(B, 64 + o() * 6, B),
      ),
        We.setMatrixAt(go, _);
      let pt = new x.Color().setHSL(0.07 + (o() - 0.5) * 0.03, 0.06 + o() * 0.14, 0.45 + o() * 0.2);
      We.setColorAt(go++, pt.multiplyScalar(1.7));
    }
  (We.count = go), (We.castShadow = !0), (We.receiveShadow = !0), e.add(We);
  let J = new x.InstancedMesh(new x.CircleGeometry(1, 28), Oo, go),
    dt = new x.Quaternion().setFromEuler(new x.Euler(-Math.PI / 2, 0, 0));
  for (let D = 0; D < go; D++) {
    We.getMatrixAt(D, _);
    let F = new x.Vector3(),
      B = new x.Quaternion(),
      I = new x.Vector3();
    _.decompose(F, B, I);
    let ot = new x.Vector3(0, 1, 0).applyQuaternion(B),
      pt = new x.Quaternion().setFromAxisAngle(new x.Vector3(0, 0, 1), o() * Math.PI * 2);
    J.setMatrixAt(
      D,
      new x.Matrix4().compose(
        F.addScaledVector(ot, I.y / 2 + 0.15),
        B.clone().multiply(dt).multiply(pt),
        new x.Vector3(I.x * 1.002, I.x * 1.002, 1),
      ),
    ),
      J.setColorAt(D, new x.Color().setHSL(0.08 + (o() - 0.5) * 0.03, 0.08 + o() * 0.16, 0.6 + o() * 0.3).multiplyScalar(1.3));
  }
  e.add(J);
  let ct = jt.anchor,
    tt = [];
  for (let D = 0; D < 16; D++) {
    let F = [X.x0 - 3 - o() * 22, jt.slab.top + 3 + o() * 30, Y + 66 + o() * 3],
      B = [X.x0 - 2 - o() * 14, jt.slab.top + 0.05, Y + 70 + o() * 12];
    tt.push([F, B]);
  }
  for (let D = 0; D < 10; D++)
    tt.push([
      [X.x0 - 2.3, jt.slab.top + 2 + o() * 24, Y + 70 + o() * 14],
      [X.x0 - 6 - o() * 10, jt.slab.top + 0.05, Y + 66 + o() * 18],
    ]);
  e.add(oa(tt.slice(0, 8), { seed: 3, sag: 0.05, radius: 0.0035 })),
    e.add(sa({ wall: X.x0 - 2.2, logEndZ: Y + 65.2, slabY: jt.slab.top, x1: X.x0 - 34, zFront: Y + 92 }));
  {
    let D = X.x0 - 2.35,
      F = X.z0;
    e.add(
      fo({
        seed: 12,
        count: 45,
        maxLen: 30,
        radius: 0.04,
        sets: [(I) => [D, 58 + I() * 34, F + 6 + I() * 60], (I) => [D - 6 - I() * 40, 56 + I() * 6, F + 8 + I() * 58]],
        sheets: [
          { p: [D - 9, 66, F + 30], s: [26, 18], r: [-0.9, 1.2, 0.2] },
          { p: [D - 4, 72, F + 52], s: [18, 16], r: [0, Math.PI / 2, 0.15] },
          { p: [D - 22, 30, Y + 65.6], s: [14, 11], r: [0, 0, 0.3] },
          { p: [D - 47, 18, Y + 65.6], s: [16, 12], r: [0.05, 0, -0.4] },
          { p: [D - 36, 44, Y + 65.6], s: [12, 10], r: [0, 0.05, 0.9] },
          { p: [D - 63, 31, Y + 65.6], s: [13, 10], r: [0, 0, 0.1] },
        ],
      }),
    );
    let B = (I) => X.ridge - Math.abs(I) * X.pitch;
    e.add(
      fo({
        seed: 19,
        count: 60,
        maxLen: 45,
        radius: 0.09,
        opacity: 0.32,
        sets: [
          (I) => {
            let ot = F - 1 + I() * 55;
            return [D, 262 + I() * (B(ot) - 266), ot];
          },
          (I) => {
            let ot = F - 1 + I() * 55;
            return [D - 2 - I() * 30, B(ot) - 0.4, ot];
          },
          (I) => [D - 2 - I() * 30, X.soffit - 0.3, F - 2 - I() * 46],
        ],
        sheets: [
          { p: [D - 10, 300, F + 14], s: [44, 34], r: [0.3, Math.PI / 2 + 0.7, 0.4] },
          { p: [D - 15, 287, F - 10], s: [40, 28], r: [-1.2, 0.5, 0.2] },
          { p: [D - 6, 314, F + 36], s: [34, 26], r: [0.2, Math.PI / 2 + 0.4, -0.3] },
        ],
      }),
    );
  }
  {
    let D = X.x0 - 2.3,
      F = (B) => {
        let I = B();
        return [-607 - I * 30, 21 + I * 37 + B() * 2, -362 + B() * 30];
      };
    e.add(
      fo({
        seed: 71,
        count: 70,
        maxLen: 26,
        radius: 0.04,
        opacity: 0.5,
        sag: [0.04, 0.12],
        sets: [(B) => [D, 22 + B() * 46, -362 + B() * 30], F, (B) => [D - 1 - B() * 6, 62 + B() * 8, -360 + B() * 28]],
        sheets: [
          { p: [-610, 33, -350], s: [12, 22], r: [-Math.PI / 2 + 0.1, 0, 0.75] },
          { p: [-613, 43, -340], s: [10, 12], r: [-Math.PI / 2 + 0.2, 0, 0.6] },
        ],
      }),
    ),
      (t = $n(On("cellar", { seed: 7, scale: 1.6, rig: !0 }), [-611, 40.5, -338], [-0.4, 0.45, 0.8], [0.15, -1, 0.1])),
      e.add(t);
  }
  {
    let D = X.x0 + 6,
      F = X.z0 - 2.2,
      B = X.z0 - X.overhang - 7.5,
      I = X.soffit,
      ot = X.x0 + 2.5,
      pt = X.z0 - 9.5,
      bt = (lt, ye) => (ne) => lt + Math.pow(ne(), 1.1) * (ye - lt),
      Mt = (lt, ye, ne, oo, so = []) =>
        fo({
          seed: lt,
          count: Math.round(oo * 1.6),
          maxLen: 16,
          radius: 0.035,
          opacity: 0.6,
          sag: [0.06, 0.16],
          sets: [
            (Qt) => [ot + 0.05, bt(ye, ne)(Qt), pt + Qt() * (F - pt)],
            (Qt) => [ot + 1 + Math.pow(Qt(), 1.6) * 11, bt(ye, ne)(Qt), F - 0.05],
            (Qt) => [ot - Qt() * 2, bt(ye, ne)(Qt), pt - 0.05],
          ],
          sheets: so,
        }),
      Lt = (lt, ye, ne = 8) => ({ p: [ot + 3, lt, (F + pt) / 2], s: [ne, ye], r: [0, 2.36, -0.1] }),
      Bt = new x.Group();
    Bt.add(Mt(41, 62, 100, 50, [Lt(76, 16), Lt(92, 9, 6)])),
      Bt.add(Mt(43, 118, 140, 22, [Lt(128, 8, 6)])),
      Bt.add(Mt(44, 160, 184, 26, [Lt(170, 12)])),
      Bt.add(Mt(47, 206, 224, 20, [Lt(214, 9)])),
      Bt.add(Mt(51, 236, 262, 26, [Lt(248, 12)]));
    let de = (lt) => [ot + 1 + lt() * 14, 262 + lt() * 20, F - 1 - lt() * 14];
    Bt.add(
      fo({
        seed: 48,
        count: 46,
        maxLen: 30,
        radius: 0.06,
        opacity: 0.45,
        sets: [
          de,
          (lt) => [D - 4 + lt() * 28, I - 0.2, F - 1 - lt() * 40],
          (lt) => [D + lt() * 30, 252 + lt() * 30, F - 0.05],
          (lt) => [ot + 0.05, 250 + lt() * 32, pt + lt() * (F - pt)],
        ],
        sheets: [
          { p: [D + 4, 268, -414], s: [15, 11], r: [0.15, -2.41, 0.12] },
          { p: [D + 9, 274, -424], s: [12, 9], r: [-1.1, -2.6, 0.1] },
        ],
      }),
    ),
      Bt.add(
        fo({
          seed: 49,
          count: 9,
          maxLen: 70,
          radius: 0.07,
          opacity: 0.55,
          sets: [de, (lt) => [D - 40 + lt() * 80, I - 0.2, F - 2 - lt() * 44], (lt) => [D - 30 + lt() * 60, 225 + lt() * 50, F - 0.05]],
        }),
      );
    let xe = -(X.x1 + 36);
    Bt.add(
      fo({
        seed: 50,
        count: 40,
        maxLen: 34,
        radius: 0.06,
        opacity: 0.42,
        sets: [
          (lt) => [xe + lt() * 26, 289.5, B + (lt() - 0.5) * 8],
          (lt) => [X.x0 - 2.3 - lt() * 30, I - 0.2, F - 2 - lt() * 40],
          (lt) => [X.x0 - 2.3, 250 + lt() * 30, X.z0 + lt() * 28],
          (lt) => [X.x0 + lt() * 12, 250 + lt() * 30, F - 0.05],
        ],
        sheets: [{ p: [X.x0 - 8, 274, F - 9], s: [22, 16], r: [0.4, -2.36, 0.2] }],
      }),
    ),
      Bt.traverse((lt) => {
        lt.isMesh && (lt.userData.noOcclude = !0);
      }),
      e.add(Bt);
    {
      let lt = X.x0 - 9,
        ye = X.x0 - 2.2,
        ne = X.z0 + 2,
        oo = (Se, _t) => (Ft) => Se + Math.pow(Ft(), 1.15) * (_t - Se),
        so = (Se, _t, Ft, $e, jo = []) =>
          fo({
            seed: Se,
            count: $e,
            maxLen: 18,
            radius: 0.04,
            opacity: 0.55,
            sag: [0.05, 0.14],
            sets: [
              (ke) => [lt + ke() * (ye - lt), oo(_t, Ft)(ke), ne + 0.05],
              (ke) => [ye - 0.05, oo(_t, Ft)(ke), ne + 0.3 + Math.pow(ke(), 1.5) * 12],
              (ke) => [lt - 0.05, oo(_t, Ft)(ke), ne - ke() * 3],
            ],
            sheets: jo,
          }),
        Qt = (Se, _t, Ft = 10) => ({ p: [(lt + ye) / 2 - 0.4, Se, ne + 3.6], s: [Ft, _t], r: [0.05, -0.79, 0.06] }),
        Oe = new x.Group();
      Oe.add(so(61, 62, 100, 70, [Qt(72, 18), Qt(90, 12, 8)])),
        Oe.add(so(62, 100, 135, 40, [Qt(118, 10, 8)])),
        Oe.add(so(63, 134, 172, 64, [Qt(152, 24), Qt(140, 10, 7)])),
        Oe.add(so(64, 172, 215, 30, [Qt(196, 9, 7)])),
        Oe.add(so(65, 215, 262, 36, [Qt(244, 14, 9)])),
        Oe.traverse((Se) => {
          Se.isMesh && (Se.userData.noOcclude = !0);
        }),
        e.add(Oe);
    }
    e.add($n(On("funnel", { seed: 9, scale: 1.9 }), [D + 5, 268.5, -414.3], [-0.64, -0.12, -0.76], [0.3, 1, -0.2]));
  }
  let wt = new x.InstancedMesh(
    new x.DodecahedronGeometry(1, 0),
    new x.MeshStandardMaterial({ color: 4867392, roughness: 0.9, flatShading: !0 }),
    260,
  );
  for (let D = 0; D < 260; D++) {
    let F = 0.08 + Math.pow(o(), 3) * 0.5;
    _.compose(
      new x.Vector3(ct[0] + (o() - 0.5) * 70, jt.slab.top + F * 0.4, ct[2] + (o() - 0.5) * 90),
      q.setFromEuler(new x.Euler(o() * 6, o() * 6, o() * 6)),
      new x.Vector3(F, F * 0.6, F),
    ),
      wt.setMatrixAt(D, _);
  }
  (wt.castShadow = !0), (wt.receiveShadow = !0), (wt.userData.noOcclude = !0), e.add(wt);
  let vt = new x.Shape();
  vt.moveTo(0, 0), vt.bezierCurveTo(1.2, 1.2, 1.4, 3, 0, 4.4), vt.bezierCurveTo(-1.4, 3, -1.2, 1.2, 0, 0);
  let Pt = new x.InstancedMesh(
    new x.ShapeGeometry(vt, 6),
    new x.MeshStandardMaterial({ color: 3876887, roughness: 0.85, side: x.DoubleSide }),
    14,
  );
  for (let D = 0; D < 14; D++) {
    let F = o() * 6.28,
      B = 14 + o() * 40;
    _.compose(
      new x.Vector3(ct[0] - 10 + Math.cos(F) * B, jt.slab.top + 0.15, ct[2] + Math.sin(F) * B),
      q.setFromEuler(new x.Euler(-Math.PI / 2 + (o() - 0.5) * 0.3, 0, o() * 6)),
      new x.Vector3(0.6 + o() * 0.5, 0.6 + o() * 0.5, 1),
    ),
      Pt.setMatrixAt(D, _);
  }
  (Pt.receiveShadow = !0), (Pt.userData.noOcclude = !0), e.add(Pt);
  let [Dt, , qt] = ut.bucket,
    te = (() => {
      let B = document.createElement("canvas");
      (B.width = 512), (B.height = 256);
      let I = B.getContext("2d"),
        ot = xt(88);
      (I.fillStyle = "#fff"), I.fillRect(0, 0, 512, 256);
      let pt = I.createLinearGradient(0, 256, 0, 256 * 0.55);
      pt.addColorStop(0, "rgba(78,64,44,0.75)"),
        pt.addColorStop(0.18, "rgba(96,92,60,0.42)"),
        pt.addColorStop(0.55, "rgba(120,118,90,0.12)"),
        pt.addColorStop(1, "rgba(120,118,90,0)"),
        (I.fillStyle = pt),
        I.fillRect(0, 0, 512, 256);
      for (let Mt = 0; Mt < 900; Mt++) {
        let Lt = ot() * 512,
          Bt = 256 - Math.pow(ot(), 2.2) * 256 * 0.4,
          de = 0.4 + ot() * 1.6;
        (I.fillStyle = `rgba(70,56,38,${0.15 + ot() * 0.4})`), I.beginPath(), I.arc(Lt, Bt, de, 0, Math.PI * 2), I.fill();
      }
      for (let Mt = 0; Mt < 70; Mt++) {
        let Lt = ot() * 512,
          Bt = 20 + ot() * 150,
          de = 0.6 + ot() * 2.5,
          xe = I.createLinearGradient(0, 4, 0, 4 + Bt);
        xe.addColorStop(0, `rgba(105,96,80,${0.08 + ot() * 0.14})`),
          xe.addColorStop(1, "rgba(105,96,80,0)"),
          (I.fillStyle = xe),
          I.fillRect(Lt, 4, de, Bt);
      }
      for (let Mt = 0; Mt < 40; Mt++) {
        let Lt = ot() * 512,
          Bt = 256 * (0.15 + ot() * 0.6);
        (I.strokeStyle = `rgba(255,255,255,${0.12 + ot() * 0.2})`),
          (I.lineWidth = 0.6 + ot()),
          I.beginPath(),
          I.moveTo(Lt, Bt),
          I.lineTo(Lt + 6 + ot() * 26, Bt + (ot() - 0.5) * 4),
          I.stroke();
      }
      (I.fillStyle = "rgba(60,50,38,0.35)"), I.fillRect(0, 0, 512, 3);
      let bt = new x.CanvasTexture(B);
      return (bt.colorSpace = x.SRGBColorSpace), (bt.wrapS = x.RepeatWrapping), (bt.anisotropy = 4), bt;
    })(),
    se = new x.MeshPhysicalMaterial({ color: 12367528, map: te, roughness: 0.66, clearcoat: 0.12, side: x.DoubleSide }),
    oe = new x.MeshPhysicalMaterial({ color: 11117461, roughness: 0.6, clearcoat: 0.15 }),
    Xt = new x.Mesh(new x.CylinderGeometry(ut.bucketR, ut.bucketR - 2.5, ut.bucketH, 96, 1, !0), se);
  Xt.position.set(Dt, ut.bucketH / 2, qt), (Xt.castShadow = !0), (Xt.receiveShadow = !0), e.add(Xt);
  let ae = (D) => ut.bucketR - 2.5 + 2.5 * (D / ut.bucketH);
  for (let [D, F, B] of [
    [ut.bucketH - 0.5, 0.6, 0.6],
    [ut.bucketH - 3.4, 0.32, 1.05],
    [ut.bucketH - 4.8, 0.32, 1.05],
  ]) {
    let I = new x.Mesh(new x.TorusGeometry(ae(D) + F * B, F, 8, 96), oe);
    (I.rotation.x = Math.PI / 2), I.position.set(Dt, D, qt), e.add(I);
  }
  let He = new x.MeshStandardMaterial({ color: 7039074, roughness: 0.45, metalness: 0.8 });
  for (let D of [-1, 1]) {
    let F = new x.Mesh(new x.BoxGeometry(1.2, 3.2, 2.4), oe);
    F.position.set(Dt + D * (ae(ut.bucketH - 3) + 0.6), ut.bucketH - 3, qt), e.add(F);
  }
  let to = new x.Mesh(new x.TorusGeometry(ae(ut.bucketH - 3) + 1.3, 0.18, 6, 48, Math.PI), He);
  to.position.set(Dt, ut.bucketH - 3, qt), to.rotation.set(Math.PI / 2 + 1.25, 0, 0), e.add(to);
  let fs = {
      material: new x.MeshPhysicalMaterial({
        color: 461066,
        roughness: 0.03,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2.2,
      }),
    },
    $o = new x.Mesh(
      new x.CylinderGeometry(18, 15, 4, 32, 1, !0),
      new x.MeshStandardMaterial({ color: 9062958, roughness: 0.85, side: x.DoubleSide }),
    );
  $o.position.set(Dt + 70, 2, qt + 36), e.add($o);
  let eo = new x.Mesh(new x.CircleGeometry(17, 32), fs.material);
  (eo.rotation.x = -Math.PI / 2), eo.position.set(Dt + 70, 2.6, qt + 36), e.add(eo);
  let Ds = ut.grass,
    rr = jn({
      cx: Ds.cx,
      cz: Ds.cz,
      w: Ds.w,
      d: Ds.d,
      count: Math.floor(62e3 * s.density),
      height: [4, 11],
      avoid: (D, F) =>
        Math.hypot(D - Dt, F - qt) < ut.bucketR + 1 ||
        Math.hypot(D - Dt - 70, F - qt - 36) < 18 ||
        Math.hypot(D - Qe.pos[0] + 2, F - Qe.pos[2] - 3) < 10.5 ||
        Math.hypot(D + 213, F + 944.5) < 5 ||
        ha(D, F),
    });
  e.add(rr.mesh);
  {
    let D = xt(61),
      F = [];
    /* A fire ant mound: a low dome of loose, granular soil pushed up out of the turf, darker and
       damp where it was dug last, with crumbs spilled round the foot of it and the entrance on top. */
    let mR = 10.5,
      mH = 6.2;
    for (let _t = 0; _t <= 22; _t++) {
      let Ft = _t / 22,
        $e = mR * (1 - Ft) + 1.1 * Ft;
      F.push(new x.Vector2($e, mH * Math.pow(Math.sin((Ft * Math.PI) / 2), 1.25) * (1 - 0.2 * Ft * Ft)));
    }
    let B = new x.LatheGeometry(F, 64),
      I = B.attributes.position,
      mc = new Float32Array(I.count * 3);
    for (let _t = 0; _t < I.count; _t++) {
      let Ft = I.getX(_t),
        $e = I.getY(_t),
        jo = I.getZ(_t),
        ke = ao(Ft * 0.5, $e * 0.5, jo * 0.5, 3, 7) * 0.9 + ao(Ft * 1.7, $e * 1.7, jo * 1.7, 2, 11) * 0.35,
        Co = Math.min(1, $e / 1.2 + 0.25),
        ve = 1 + ke * 0.1 * Co,
        sh = 0.8 + ke * 0.3 + ($e / mH) * 0.12;
      I.setXYZ(_t, Ft * ve, $e + ke * 0.5 * Co, jo * ve), (mc[_t * 3] = 0.3 * sh), (mc[_t * 3 + 1] = 0.2 * sh), (mc[_t * 3 + 2] = 0.11 * sh);
    }
    B.setAttribute("color", new x.BufferAttribute(mc, 3)), B.computeVertexNormals();
    let ot = Cu(new x.MeshStandardMaterial({ vertexColors: !0, roughness: 1 }), { scale: 2.6, bump: 0.16, tone: 0.55, key: "mound" }),
      pt = new x.Mesh(B, ot);
    pt.position.set(bo[0], -0.3, bo[2]), (pt.receiveShadow = pt.castShadow = !0), e.add(pt);
    let bt = new x.Mesh(new x.CircleGeometry(1.05, 20), new x.MeshBasicMaterial({ color: 525314 }));
    (bt.rotation.x = -Math.PI / 2), bt.position.set(bo[0], mH * 0.8 - 0.3 + 0.1, bo[2]), e.add(bt);
    {
      let cr = new x.InstancedMesh(new x.IcosahedronGeometry(1, 0), new x.MeshStandardMaterial({ color: 6441776, roughness: 1, flatShading: !0 }), 260),
        cm = new x.Matrix4(),
        cq = new x.Quaternion(),
        ce2 = new x.Euler();
      for (let _t = 0; _t < 260; _t++) {
        let Ft = D() * Math.PI * 2,
          $e = mR * (0.25 + Math.pow(D(), 0.6) * 1.05),
          jo = Math.max(0, 1 - $e / mR),
          ke = 0.1 + D() * D() * 0.26;
        ce2.set(D() * 6, D() * 6, D() * 6),
          cm.compose(
            new x.Vector3(bo[0] + Math.cos(Ft) * $e, -0.3 + mH * Math.pow(Math.sin((jo * Math.PI) / 2), 1.25) * (1 - 0.2 * jo * jo) + ke * 0.5, bo[2] + Math.sin(Ft) * $e),
            cq.setFromEuler(ce2),
            new x.Vector3(ke, ke * 0.7, ke),
          ),
          cr.setMatrixAt(_t, cm);
      }
      (cr.receiveShadow = !0), e.add(cr);
    }
    let Mt = [new x.Vector3(bo[0], 0.12, bo[2]), ...Ce.map(([_t, , Ft]) => new x.Vector3(_t, 0.12, Ft))],
      Lt = new x.CatmullRomCurve3(Mt),
      Bt = 80,
      de = 1.5,
      xe = [],
      lt = [],
      ye = [];
    for (let _t = 0; _t <= Bt; _t++) {
      let Ft = _t / Bt,
        $e = Lt.getPointAt(Ft),
        jo = Lt.getTangentAt(Ft),
        ke = new x.Vector3(-jo.z, 0, jo.x).normalize(),
        Co = de * (0.8 + 0.4 * Math.sin(Ft * 17.3) * Math.sin(Ft * 5.1));
      for (let ve of [-1, 1]) xe.push($e.x + ke.x * Co * ve, $e.y, $e.z + ke.z * Co * ve), lt.push((ve + 1) / 2, Ft * 12);
      if (_t < Bt) {
        let ve = _t * 2;
        ye.push(ve, ve + 1, ve + 2, ve + 1, ve + 3, ve + 2);
      }
    }
    let ne = new x.BufferGeometry();
    ne.setAttribute("position", new x.Float32BufferAttribute(xe, 3)),
      ne.setAttribute("uv", new x.Float32BufferAttribute(lt, 2)),
      ne.setIndex(ye),
      ne.computeVertexNormals();
    let oo = document.createElement("canvas");
    (oo.width = 64), (oo.height = 256);
    let so = oo.getContext("2d"),
      Qt = so.createImageData(64, 256);
    for (let _t = 0; _t < 256; _t++)
      for (let Ft = 0; Ft < 64; Ft++) {
        let $e = 1 - Math.pow(Math.abs((Ft / 63) * 2 - 1), 1.6),
          jo = D() < 0.18 ? 0.25 + D() * 0.3 : 0.6 + D() * 0.4,
          ke = Math.max(0, Math.min(1, $e * 1.3 - 0.2)) * jo * (0.75 + 0.25 * Math.sin(_t * 0.37) * Math.sin(_t * 0.11)),
          Co = (_t * 64 + Ft) * 4,
          ve = 0.8 + D() * 0.4;
        (Qt.data[Co] = 255 * ve), (Qt.data[Co + 1] = 235 * ve), (Qt.data[Co + 2] = 205 * ve), (Qt.data[Co + 3] = 255 * ke);
      }
    so.putImageData(Qt, 0, 0);
    let Oe = new x.CanvasTexture(oo);
    (Oe.wrapT = x.RepeatWrapping), (Oe.colorSpace = x.SRGBColorSpace);
    let Se = new x.Mesh(
      ne,
      new x.MeshStandardMaterial({
        color: 7693388,
        map: Oe,
        transparent: !0,
        depthWrite: !1,
        roughness: 1,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
      }),
    );
    (Se.receiveShadow = !0), (Se.renderOrder = 1), e.add(Se);
  }
  let ar = jn({ cx: 150, cz: -720, w: 700, d: 120, count: Math.floor(26e3 * s.density), height: [3, 8], seed: 9, avoid: ha });
  e.add(ar.mesh);
  let ir = jn({ cx: jt.slab.x0 - 60, cz: -100, w: 120, d: 700, count: Math.floor(14e3 * s.density), height: [3, 8], seed: 13 });
  e.add(ir.mesh);
  /* Thick grass where the lens gets down into it: behind the tick, along the ant trail, and round
     the bucket. Lighter blades (half the triangles) because there are so many. */
  let gDense = [
    jn({
      cx: Qe.pos[0] + 16,
      cz: Qe.pos[2] - 22,
      w: 100,
      d: 100,
      count: Math.floor(9500 * s.density),
      height: [4, 11],
      seed: 31,
      segs: 3,
      avoid: (D, F) => Math.hypot(D - Qe.pos[0] + 2, F - Qe.pos[2] - 3) < 10.5,
    }),
    jn({
      cx: 80,
      cz: -735,
      w: 130,
      d: 210,
      count: Math.floor(26e3 * s.density),
      height: [3, 9],
      seed: 37,
      segs: 3,
      avoid: (D, F) => ha(D, F, 3.1),
    }),
    jn({
      cx: Dt,
      cz: qt,
      w: 170,
      d: 170,
      count: Math.floor(15e3 * s.density),
      height: [4, 11],
      seed: 43,
      segs: 3,
      avoid: (D, F) => Math.hypot(D - Dt, F - qt) < ut.bucketR + 1 || Math.hypot(D - Dt - 70, F - qt - 36) < 18,
    }),
  ];
  for (let D of gDense) e.add(D.mesh);
  return { group: e, grass: [rr, ar, ir, ...gDense], bulbs: Z, bulbMat: N, nbWin: zo, cellar: t };
}
import * as nt from "three";
import { mergeGeometries as Ui } from "three/addons/utils/BufferGeometryUtils.js";
var Zs = ut.bucketR - 2.5,
  qi = ut.bucketR,
  Be = ut.bucketH - 6,
  ts = (s) => Zs + (qi - Zs) * (s / ut.bucketH);
function Wi(s) {
  let t = s >>> 0;
  return () => {
    (t |= 0), (t = (t + 1831565813) | 0);
    let e = Math.imul(t ^ (t >>> 15), 1 | t);
    return (e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e), ((e ^ (e >>> 14)) >>> 0) / 4294967296;
  };
}
function Oi() {
  let s = [],
    t = new nt.SphereGeometry(0.075, 10, 8);
  t.scale(1, 0.9, 0.85), t.translate(0, -0.7, 0), s.push(t);
  let e = new nt.SphereGeometry(0.12, 12, 10);
  e.scale(1, 0.85, 0.9), e.translate(0, -0.56, 0), s.push(e);
  for (let a = 0; a < 8; a++) {
    let i = 0.075 - a * 0.004,
      h = new nt.SphereGeometry(i, 8, 6);
    h.scale(1, 1.25, 1), h.translate(0, -0.43 + a * 0.052, 0), s.push(h);
  }
  let n = new nt.CylinderGeometry(0.018, 0.028, 0.14, 6);
  n.translate(0.02, -0.03, 0), n.rotateZ(-0.35), s.push(n);
  let o = new nt.ConeGeometry(0.02, 0.09, 5);
  o.rotateZ(2.4), o.translate(-0.05, -0.04, 0), s.push(o);
  let r = Ui(s.map((a) => (a.index ? a.toNonIndexed() : a)));
  return r.computeVertexNormals(), r;
}
function pa(s, t) {
  let e = new nt.Group(),
    [n, , o] = ut.bucket,
    r = Wi(23),
    a = new nt.Mesh(new nt.CircleGeometry(Zs + 0.1, 40), new nt.MeshStandardMaterial({ color: 4866352, roughness: 0.95 }));
  (a.rotation.x = -Math.PI / 2), a.position.set(n, 0.6, o), e.add(a);
  let i = Be + 0.35 - 0.6,
    h = new nt.Mesh(
      new nt.CylinderGeometry(ts(Be + 0.35) - 0.05, Zs - 0.05, i, 96, 1, !0),
      new nt.MeshStandardMaterial({ color: 8156254, roughness: 0.8, side: nt.BackSide }),
    );
  h.position.set(n, 0.6 + i / 2, o), e.add(h);
  let l = new nt.Mesh(
    new nt.CylinderGeometry(ts(Be + 0.4) - 0.06, ts(Be + 0.05) - 0.06, 0.35, 96, 1, !0),
    new nt.MeshStandardMaterial({ color: 3879718, roughness: 0.6, side: nt.BackSide }),
  );
  l.position.set(n, Be + 0.22, o), e.add(l);
  let c = new nt.SphereGeometry(1, 8, 6),
    u = new nt.MeshPhysicalMaterial({ color: 328965, roughness: 0.35, clearcoat: 0.7, clearcoatRoughness: 0.2 }),
    d = 240,
    p = new nt.InstancedMesh(c, u, d),
    f = new nt.Matrix4(),
    m = new nt.Quaternion(),
    b = new nt.Euler(),
    S = new nt.Vector3(),
    M = new nt.Vector3();
  for (let V = 0; V < d; V++) {
    let Z = (r() - 0.5) * (r() < 0.75 ? 1.6 : 4.5),
      st = Be + 0.2 + Math.pow(r(), 1.6) * 2.3,
      at = ts(st) * Math.cos(Math.PI / 96) - 0.012;
    M.set(n - Math.sin(Z) * at, st, o + Math.cos(Z) * at), b.set(0, Math.PI - Z, 0, "YXZ"), m.setFromEuler(b);
    let Tt = new nt.Quaternion().setFromAxisAngle(new nt.Vector3(0, 0, 1), (r() - 0.5) * 1.6);
    m.multiply(Tt);
    let Ct = 0.042 + r() * 0.014;
    S.set(Ct, 0.02, 0.016), p.setMatrixAt(V, f.compose(M, m, S));
  }
  e.add(p);
  let g = new nt.MeshStandardMaterial({ color: 2827806, roughness: 0.45, metalness: 0 }),
    T = s.low ? 8 : 13,
    R = new nt.InstancedMesh(Oi(), g, T);
  R.frustumCulled = !1;
  let v = [];
  for (let V = 0; V < T; V++) {
    let Z = (r() - 0.5) * 2.6,
      st = 3 + r() * 9;
    v.push({
      x: n + Math.sin(Z) * st,
      z: o - Math.cos(Z) * st,
      yaw: r() * 6.28,
      lean: 0.35 + r() * 0.5,
      size: 0.8 + r() * 0.35,
      seed: r() * 100,
      period: 5 + r() * 6,
    });
  }
  e.add(R);
  let E = t.map(() => new nt.Vector3()),
    w = { time: { value: 0 }, bulbsV: { value: E } },
    k = new nt.MeshPhysicalMaterial({
      color: 3813922,
      roughness: 0.03,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.5,
      transparent: !0,
      opacity: 0.5,
    }),
    A = t.length;
  (k.onBeforeCompile = (V) => {
    (V.uniforms.time = w.time),
      (V.uniforms.bulbsV = w.bulbsV),
      (V.fragmentShader = V.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
uniform float time; uniform vec3 bulbsV[${A}];`,
        )
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
        {
          vec3 pv = -vViewPosition;
          vec3 wp = (inverse(viewMatrix) * vec4(pv, 1.)).xyz;
          vec2 q = wp.xz;
          vec3 rip = vec3(sin(q.x * 1.7 + time * 1.3) + 0.7 * sin(q.y * 2.3 - time * 1.1) + 0.3 * sin((q.x + q.y) * 4.1 + time * 2.7), 0.,
                          cos(q.y * 1.9 + time * 1.2) + 0.6 * cos(q.x * 2.9 - time * 0.9)) * 0.014;
          vec3 nn = normalize(normal + (viewMatrix * vec4(rip, 0.)).xyz);
          vec3 R = reflect(normalize(pv), nn);
          float gl = 0.;
          for (int i = 0; i < ${A}; i++) gl += smoothstep(0.99978, 0.99997, dot(R, normalize(bulbsV[i] - pv)));
          totalEmissiveRadiance += vec3(1., 0.62, 0.32) * gl * 5.;
        }`,
        ));
  }),
    (k.customProgramCacheKey = () => "bucket-water");
  let _ = new nt.Mesh(new nt.CircleGeometry(ts(Be) - 0.05, 64), k);
  (_.rotation.x = -Math.PI / 2), _.position.set(n, Be, o), (_.renderOrder = 3), e.add(_);
  let q = new nt.Matrix4(),
    L = new nt.Quaternion(),
    z = new nt.Quaternion(),
    G = new nt.Vector3(),
    O = new nt.Vector3(),
    U = new nt.Vector3(0, 1, 0),
    N = new nt.Vector3(0, 0, 1),
    j = new nt.Vector3(1, 0, 0);
  function P(V, Z) {
    w.time.value = V;
    for (let st = 0; st < A; st++) E[st].copy(t[st]).applyMatrix4(Z.matrixWorldInverse);
    for (let st = 0; st < T; st++) {
      let at = v[st],
        Tt = ((V + at.seed) % at.period) / at.period,
        Ct = Tt < 0.08 ? Math.sin(((Tt / 0.08) * Math.PI) / 2) : Tt < 0.45 ? 1 - (Tt - 0.08) / 0.37 : 0,
        ht = Ct * (1.5 + (at.seed % 1.5)),
        At = Tt < 0.12 ? Math.sin(V * 28 + at.seed) * 0.9 * (1 - Tt / 0.12) : Math.sin(V * 1.3 + at.seed) * 0.06;
      O.set(at.x + Math.sin(V * 0.21 + at.seed) * 0.25, Be - 0.01 - ht, at.z + Math.cos(V * 0.17 + at.seed) * 0.25),
        L.setFromAxisAngle(U, at.yaw + V * 0.03),
        z.setFromAxisAngle(N, at.lean * (1 - Ct * 0.6) + At),
        L.multiply(z),
        z.setFromAxisAngle(j, At * 0.4),
        L.multiply(z),
        G.setScalar(at.size),
        R.setMatrixAt(st, q.compose(O, L, G));
    }
    R.instanceMatrix.needsUpdate = !0;
  }
  return P(0, new nt.PerspectiveCamera()), { group: e, update: P, water: _, eggs: p, larvae: R };
}
function fa() {
  let [s, , t] = ut.bucket,
    e = -0.12,
    n = Be + 2.1,
    o = ts(n),
    r = new nt.Vector3(Math.sin(e), 0, -Math.cos(e)),
    a = new nt.Vector3(s - Math.sin(e) * o, n, t + Math.cos(e) * o);
  return { wall: a, n: r, pos: a.clone().addScaledVector(r, 0.2) };
}
import * as Ae from "three";
import * as $ from "three";
import * as et from "three";
import * as zt from "three";
var $i = `
float rlH(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rlN(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rlH(i + vec3(0, 0, 0)), rlH(i + vec3(1, 0, 0)), f.x), mix(rlH(i + vec3(0, 1, 0)), rlH(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(rlH(i + vec3(0, 0, 1)), rlH(i + vec3(1, 0, 1)), f.x), mix(rlH(i + vec3(0, 1, 1)), rlH(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
vec3 rlPerturb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd) {
  vec3 dx = dFdx(surf_pos), dy = dFdy(surf_pos);
  if (dot(dx, dx) < 1e-20 || dot(dy, dy) < 1e-20) return surf_norm;   // degenerate pixel: no relief
  vec3 sx = normalize(dx), sy = normalize(dy);
  vec3 r1 = cross(sy, surf_norm), r2 = cross(surf_norm, sx);
  float det = dot(sx, r1) * fd;
  vec3 g = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  vec3 n = abs(det) * surf_norm - g;
  return dot(n, n) > 1e-20 ? normalize(n) : surf_norm;
}
`;
function os(s, { mode: t = "grain", scale: e = 40, strength: n = 0.6, dir: o = [0, 0, -1] } = {}) {
  let r = s.onBeforeCompile,
    a = s.customProgramCacheKey?.() ?? "",
    i = new zt.Vector3(...o).normalize();
  return (
    (s.onBeforeCompile = (h, l) => {
      r?.call(s, h, l),
        (h.vertexShader = h.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vRelP;
varying vec2 vRelUV;`,
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
vRelP = position; vRelUV = uv;`,
          ));
      let c;
      t === "hair"
        ? (c = `vec3 q = vec3(vRelUV.x * ${e.toFixed(2)}, vRelUV.y * 46.0, 0.0);
           float h = rlN(vec3(q.x * 0.35, q.y, 1.3)) * 0.7 + rlN(vec3(q.x * 0.9, q.y * 2.1, 7.1)) * 0.3;
           vec3 fq = q * vec3(0.9, 2.1, 1.0);`)
        : t === "fur"
          ? (c = `vec3 d = vec3(${i.x.toFixed(3)}, ${i.y.toFixed(3)}, ${i.z.toFixed(3)});
           vec3 p = vRelP * ${e.toFixed(2)};
           vec3 q = p - d * dot(p, d) * 0.82;
           float h = rlN(q) * 0.65 + rlN(q * 2.3 + 4.1) * 0.35;
           vec3 fq = q * 2.3;`)
          : (c = `vec3 q = vRelP * ${e.toFixed(2)};
           float h = 1.0 - abs(rlN(q) * 2.0 - 1.0);
           h = h * 0.6 + rlN(q * 2.7 + 9.3) * 0.4;
           vec3 fq = q * 2.7;`),
        (h.fragmentShader = h.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vRelP;
varying vec2 vRelUV;
${$i}`,
          )
          .replace(
            "#include <normal_fragment_maps>",
            `#include <normal_fragment_maps>
        {
          ${c}
          // fade out where the detail would be finer than a pixel (no shimmer at a distance)
          float fw = length(fwidth(fq));
          float k = ${n.toFixed(3)} * (1.0 - smoothstep(0.35, 0.9, fw));
          if (k > 0.001) normal = rlPerturb(-vViewPosition, normal, vec2(dFdx(h), dFdy(h)) * k, faceDirection);
        }`,
          ));
    }),
    (s.customProgramCacheKey = () => `${a}|relief:${t}:${e}:${n}:${o}`),
    (s.needsUpdate = !0),
    s
  );
}
var Kt = new zt.Vector3(),
  Ve = new zt.Vector3(),
  es = new zt.Vector3(),
  ma = new zt.Vector3(),
  ji = new zt.Vector3(),
  Yi = new zt.Vector3(),
  mo = new zt.Color();
function Ts(s, t, e, n) {
  let o = s.length,
    r = s[t],
    a = s[Math.min(o - 1, t + 1)],
    i = t > 0 ? s[t - 1] : ji.copy(r).multiplyScalar(2).sub(a),
    h = t + 2 < o ? s[t + 2] : Yi.copy(a).multiplyScalar(2).sub(r),
    l = Math.sqrt(Math.max(1e-8, i.distanceTo(r))),
    c = Math.sqrt(Math.max(1e-8, r.distanceTo(a))),
    u = Math.sqrt(Math.max(1e-8, a.distanceTo(h)));
  for (let d = 0; d < 3; d++) {
    let p = i.getComponent(d),
      f = r.getComponent(d),
      m = a.getComponent(d),
      b = h.getComponent(d),
      S = (f - p) / l - (m - p) / (l + c) + (m - f) / c,
      M = (m - f) / c - (b - f) / (c + u) + (b - m) / u;
    (S *= c), (M *= c), n.setComponent(d, f + S * e + (-3 * f + 3 * m - 2 * S - M) * e * e + (2 * f - 2 * m + S + M) * e * e * e);
  }
  return n;
}
var Mo = class {
  constructor(t, e, { radial: n = 10, uvScale: o = 1 } = {}) {
    (this.radial = n),
      (this.uvScale = o),
      (this.layout = t.map((c) => ({ spans: c.spans, rings: c.spans.reduce((u, d) => u + d, 0) + 1 })));
    let r = 0,
      a = 0;
    for (let c of this.layout) (c.v0 = r), (r += c.rings * (n + 1) + 1), (a += (c.rings - 1) * n * 2 + n);
    let i = new zt.BufferGeometry();
    (this.pos = new Float32Array(r * 3)),
      (this.nrm = new Float32Array(r * 3)),
      (this.uv = new Float32Array(r * 2)),
      (this.col = new Float32Array(r * 3).fill(1)),
      i.setAttribute("position", new zt.BufferAttribute(this.pos, 3).setUsage(zt.DynamicDrawUsage)),
      i.setAttribute("normal", new zt.BufferAttribute(this.nrm, 3).setUsage(zt.DynamicDrawUsage)),
      i.setAttribute("uv", new zt.BufferAttribute(this.uv, 2).setUsage(zt.DynamicDrawUsage)),
      i.setAttribute("color", new zt.BufferAttribute(this.col, 3).setUsage(zt.DynamicDrawUsage));
    let h = new (r > 65535 ? Uint32Array : Uint16Array)(a * 3),
      l = 0;
    for (let c of this.layout) {
      let u = n + 1;
      for (let f = 0; f < c.rings - 1; f++)
        for (let m = 0; m < n; m++) {
          let b = c.v0 + f * u + m,
            S = b + 1,
            M = b + u,
            g = M + 1;
          (h[l++] = b), (h[l++] = S), (h[l++] = M), (h[l++] = S), (h[l++] = g), (h[l++] = M);
        }
      let d = c.v0 + c.rings * u,
        p = c.v0 + (c.rings - 1) * u;
      for (let f = 0; f < n; f++) (h[l++] = p + f), (h[l++] = p + f + 1), (h[l++] = d);
    }
    i.setIndex(new zt.BufferAttribute(h, 1)),
      (i.boundingSphere = new zt.Sphere(new zt.Vector3(), 1e5)),
      (this.geometry = i),
      (this.mesh = new zt.Mesh(i, e)),
      (this.mesh.frustumCulled = !1),
      (this._li = 0),
      (this._prevN = new zt.Vector3()),
      (this._c = new zt.Vector3()),
      (this._d = new zt.Vector3()),
      (this._tmp = new zt.Vector3());
  }
  begin() {
    this._li = 0;
  }
  limb(t, e, { swell: n = 0.1, pinch: o = 0.12, colors: r = null, colorFn: a = null, up: i = null, tipLen: h = 0 } = {}) {
    let l = this.layout[this._li++],
      c = this.radial + 1,
      u = l.v0,
      d = 0,
      p = 0,
      f = this._c,
      m = this._tmp,
      b = t.length - 1;
    Ts(t, 0, 0, f),
      Ts(t, 0, 0.02, Kt).sub(f).normalize(),
      Ve.copy(i || zt.Object3D.DEFAULT_UP).addScaledVector(Kt, -(i || zt.Object3D.DEFAULT_UP).dot(Kt)),
      Ve.lengthSq() < 1e-6 && Ve.set(1, 0, 0).addScaledVector(Kt, -Kt.x),
      Ve.normalize(),
      m.copy(f);
    let S = e[0];
    for (let T = 0; T < b; T++) {
      let R = l.spans[T];
      for (let v = T === 0 ? 0 : 1; v <= R; v++) {
        let E = v / R;
        Ts(t, T, E, f);
        let w = Math.min(1, E + 0.02),
          k = Math.max(0, E - 0.02);
        Ts(t, T, w, ma),
          Ts(t, T, k, es),
          Kt.subVectors(ma, es),
          Kt.lengthSq() < 1e-12 && Kt.subVectors(f, m),
          Kt.normalize(),
          Ve.addScaledVector(Kt, -Ve.dot(Kt)),
          Ve.lengthSq() < 1e-8 && Ve.set(0, 1, 0).addScaledVector(Kt, -Kt.y),
          Ve.normalize(),
          es.crossVectors(Kt, Ve);
        let A = f.distanceTo(m);
        (p += A), m.copy(f);
        let _ = e[T] + (e[T + 1] - e[T]) * E,
          q = 1 + n * Math.sin(Math.PI * E),
          L = (T > 0 && E < 0.5 ? Math.exp(-((E / 0.07) ** 2)) : 0) + (T + 1 < b && E > 0.5 ? Math.exp(-(((1 - E) / 0.07) ** 2)) : 0),
          z = _ * q * (1 - o * L),
          G = A > 1e-6 ? Math.max(-2, Math.min(2, -(z - S) / A)) : 0;
        (S = z), a ? a(T, E, mo) : r ? mo.copy(r[T]).lerp(r[T + 1], E) : mo.setRGB(1, 1, 1);
        let O = 1 - 0.35 * L;
        for (let U = 0; U <= this.radial; U++) {
          let N = (U / this.radial) * Math.PI * 2,
            j = Math.cos(N),
            P = Math.sin(N),
            V = Ve.x * j + es.x * P,
            Z = Ve.y * j + es.y * P,
            st = Ve.z * j + es.z * P,
            at = (u + U) * 3;
          (this.pos[at] = f.x + V * z), (this.pos[at + 1] = f.y + Z * z), (this.pos[at + 2] = f.z + st * z);
          let Tt = V + Kt.x * G,
            Ct = Z + Kt.y * G,
            ht = st + Kt.z * G,
            At = Math.hypot(Tt, Ct, ht) || 1;
          (this.nrm[at] = Tt / At),
            (this.nrm[at + 1] = Ct / At),
            (this.nrm[at + 2] = ht / At),
            (this.col[at] = mo.r * O),
            (this.col[at + 1] = mo.g * O),
            (this.col[at + 2] = mo.b * O);
          let Yt = (u + U) * 2;
          (this.uv[Yt] = p * this.uvScale), (this.uv[Yt + 1] = U / this.radial);
        }
        (u += c), d++;
      }
    }
    let M = u * 3,
      g = this._d.copy(f).addScaledVector(Kt, h || S * 1.5);
    (this.pos[M] = g.x),
      (this.pos[M + 1] = g.y),
      (this.pos[M + 2] = g.z),
      (this.nrm[M] = Kt.x),
      (this.nrm[M + 1] = Kt.y),
      (this.nrm[M + 2] = Kt.z),
      (this.col[M] = mo.r * 0.6),
      (this.col[M + 1] = mo.g * 0.6),
      (this.col[M + 2] = mo.b * 0.6),
      (this.uv[u * 2] = (p + S) * this.uvScale),
      (this.uv[u * 2 + 1] = 0);
  }
  end() {
    let t = this.geometry.attributes;
    t.position.needsUpdate = t.normal.needsUpdate = t.uv.needsUpdate = t.color.needsUpdate = !0;
  }
};
var Ea = new et.Vector3(0, 1, 0),
  ss = new et.Vector3(),
  bs = new et.Vector3(),
  Zc = new et.Quaternion();
function wa(s, t, e = 10, n = 6, o = 0) {
  let r = new et.CylinderGeometry(t, s, 1, e, Math.max(n, o ? 10 : n), !0);
  r.translate(0, 0.5, 0);
  let a = r.attributes.position;
  for (let h = 0; h < a.count; h++) {
    let l = a.getY(h),
      c = 1 + Math.sin(l * Math.PI) * 0.12;
    a.setX(h, a.getX(h) * c + Math.sin(l * Math.PI) * o), a.setZ(h, a.getZ(h) * c);
  }
  r.computeVertexNormals();
  let i = new Float32Array(a.count * 3);
  for (let h = 0; h < a.count; h++) {
    let l = a.getY(h),
      c = 1 - 0.45 * Math.max(0, (l - 0.82) / 0.18) - 0.15 * Math.max(0, (0.08 - l) / 0.08);
    i[h * 3] = i[h * 3 + 1] = i[h * 3 + 2] = Math.pow(c, 2.2);
  }
  return r.setAttribute("color", new et.BufferAttribute(i, 3)), r;
}
var Kc = new et.Vector3(),
  Jc = new et.Vector3(),
  tl = new et.Vector3(),
  el = new et.Matrix4();
var ol = new et.Matrix4(),
  sl = new et.Vector3();
function Yn(s, t, e, n, o, r) {
  ss.subVectors(e, t);
  let a = ss.length(),
    i = (n + o) * 0.999,
    h = Math.abs(n - o) * 1.001 + 1e-4;
  (a = Math.min(i, Math.max(h, a))), ss.normalize();
  let l = (n * n - o * o + a * a) / (2 * a),
    c = Math.sqrt(Math.max(0, n * n - l * l));
  return (
    bs.copy(r).addScaledVector(ss, -r.dot(ss)),
    bs.lengthSq() < 1e-8 && bs.set(0, 1, 0),
    bs.normalize(),
    s.copy(t).addScaledVector(ss, l).addScaledVector(bs, c)
  );
}
function Jt({ rx: s, ry: t, rz: e, w: n = 48, h: o = 32, noiseAmp: r = 0.04, noiseFreq: a = 2.2, seed: i = 1, deform: h }) {
  let l = new et.SphereGeometry(1, n, o),
    c = l.attributes.position,
    u = new et.Vector3();
  for (let d = 0; d < c.count; d++) {
    u.fromBufferAttribute(c, d);
    let f = 1 + ao(u.x * a + i, u.y * a, u.z * a, 3, i) * r;
    u.set(u.x * s * f, u.y * t * f, u.z * e * f), h && h(u), c.setXYZ(d, u.x, u.y, u.z);
  }
  return l.computeVertexNormals(), Go(l, [0, 1, 0]), l;
}
function ee({
  color: s = 7031347,
  roughness: t = 0.45,
  clearcoat: e = 0.35,
  hair: n = 0,
  sheenColor: o = 13081202,
  vertexColors: r = !1,
  normalScale: a = 0.6,
  relief: i = null,
  uvHair: h = !1,
  clearcoatRoughness: l = 0.35,
} = {}) {
  let c = new et.MeshPhysicalMaterial({
    color: s,
    roughness: t,
    metalness: 0,
    clearcoat: e,
    clearcoatRoughness: l,
    sheen: n,
    sheenRoughness: 0.45,
    sheenColor: new et.Color(o),
    vertexColors: r,
  });
  return h && ((c.normalMap = pr().normalMap), (c.normalScale = new et.Vector2(a, a))), ga(c), i && os(c, i), c;
}
/* Cuticle. Up close an insect is not a smooth painted shell: the surface is finely wrinkled and
   pitted, and it catches the light unevenly. This adds that relief (as a bump worked out from a
   3-D pattern, so it needs no texture coordinates), with the gloss broken up to match, and fades
   it out once it would be finer than a pixel. */
function Cu(s, { scale: t = 60, bump: e = 0.004, tone: n = 0.3, key: o = "" } = {}) {
  let r = s.onBeforeCompile,
    a = s.customProgramCacheKey?.() || "";
  return (
    (s.onBeforeCompile = (i, h) => {
      r?.call(s, i, h),
        (i.vertexShader = i.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec3 vCuP;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvCuP = position;")),
        (i.fragmentShader = i.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec3 vCuP;
float cuH3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float cuN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(cuH3(i), cuH3(i + vec3(1, 0, 0)), f.x), mix(cuH3(i + vec3(0, 1, 0)), cuH3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(cuH3(i + vec3(0, 0, 1)), cuH3(i + vec3(1, 0, 1)), f.x), mix(cuH3(i + vec3(0, 1, 1)), cuH3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float cuHt = 0.5, cuPit = 0., cuFd = 0.;`,
          )
          .replace(
            "#include <color_fragment>",
            `#include <color_fragment>
{ vec3 q = vCuP * ${t.toFixed(1)};
  cuFd = 1. - smoothstep(0.35, 1.1, length(fwidth(q)));
  if (cuFd > 0.001) {
    cuHt = cuN(q * vec3(1., 1., 0.45)) * 0.5 + cuN(q * 2.7 + 3.1) * 0.32 + cuN(q * 6.9 + 9.7) * 0.18;
    cuPit = smoothstep(0.66, 0.82, cuN(q * 4.3 + 17.));
    diffuseColor.rgb *= mix(1., (1. - ${n.toFixed(2)} * 0.5 + ${n.toFixed(2)} * cuHt) * (1. - 0.28 * cuPit), cuFd);
  } }`,
          )
          .replace(
            "#include <roughnessmap_fragment>",
            `#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + ((cuHt - 0.5) * 0.3 + cuPit * 0.2) * cuFd, 0.12, 1.);`,
          )
          .replace(
            "#include <normal_fragment_maps>",
            `#include <normal_fragment_maps>
if (cuFd > 0.001) {
  float hh = (cuHt - cuPit * 0.7) * ${e.toFixed(5)} * cuFd;
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(hh) * r1 + dFdy(hh) * r2);
  normal = normalize(abs(det) * normal - g);
}`,
          ));
    }),
    (s.customProgramCacheKey = () => `${a}|cu${t}${e}${n}${o}`),
    s
  );
}
function Js(s = 328965) {
  return ga(new et.MeshPhysicalMaterial({ color: s, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03, metalness: 0.1 }));
}
var ns = { color: { value: new et.Color(0.75, 0.03, 0.05) }, strength: { value: 1 }, power: { value: 3 } };
function ga(s) {
  return (
    (s.onBeforeCompile = (t) => {
      (t.uniforms.rimColor = ns.color),
        (t.uniforms.rimStrength = ns.strength),
        (t.uniforms.rimPower = ns.power),
        (t.fragmentShader = t.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
uniform vec3 rimColor; uniform float rimStrength; uniform float rimPower;`,
          )
          .replace(
            "#include <emissivemap_fragment>",
            `#include <emissivemap_fragment>
{ float fr = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), rimPower); totalEmissiveRadiance += rimColor * fr * rimStrength; }`,
          ));
    }),
    (s.customProgramCacheKey = () => "rim"),
    s
  );
}
function he(s, t) {
  let e = s.attributes.position,
    n = new Float32Array(e.count * 3),
    o = new et.Vector3(),
    r = new et.Color();
  for (let a = 0; a < e.count; a++)
    o.fromBufferAttribute(e, a), t(o, r), r.convertSRGBToLinear(), (n[a * 3] = r.r), (n[a * 3 + 1] = r.g), (n[a * 3 + 2] = r.b);
  return s.setAttribute("color", new et.BufferAttribute(n, 3)), s;
}
function rs(s, t, e, n = 24, o = 6) {
  let r = new et.CatmullRomCurve3(s),
    a = new et.TubeGeometry(r, n, 1, o, !1),
    i = a.attributes.position,
    h = a.attributes.normal,
    l = new et.Vector3(),
    c = new et.Vector3();
  for (let u = 0; u < i.count; u++) {
    let p = Math.floor(u / (o + 1)) / n;
    r.getPointAt(p, c), l.fromBufferAttribute(i, u).sub(c);
    let f = t + (e - t) * p;
    l.normalize().multiplyScalar(f), i.setXYZ(u, c.x + l.x, c.y + l.y, c.z + l.z);
  }
  return a.computeVertexNormals(), Go(a, [0, 1, 0]), a;
}
var Ks = class {
  constructor(t, e, { length: n = 0.12, thickness: o = 0.006, color: r = 2759956, seed: a = 1, tilt: i = [0.35, 0.8], material: h } = {}) {
    let l = new et.CylinderGeometry(0, o, 1, 3, 1, !0);
    l.translate(0, 0.5, 0);
    let c = h || new et.MeshStandardMaterial({ color: r, roughness: 0.6 });
    (this.mesh = new et.InstancedMesh(l, c, t * e)),
      (this.mesh.frustumCulled = !1),
      this.mesh.instanceMatrix.setUsage(et.DynamicDrawUsage),
      (this.perSeg = e);
    let u = (() => {
      let d = a * 9301;
      return () => ((d = (d * 16807) % 2147483647), d / 2147483647);
    })();
    this.hairs = [];
    for (let d = 0; d < t; d++)
      for (let p = 0; p < e; p++) {
        let f = 0.06 + u() * 0.9,
          m = u() * Math.PI * 2,
          b = i[0] + u() * (i[1] - i[0]),
          S = new et.Vector3(Math.cos(m) * Math.sin(b), Math.cos(b), Math.sin(m) * Math.sin(b));
        this.hairs.push({ t: f, th: m, q: new et.Quaternion().setFromUnitVectors(new et.Vector3(0, 1, 0), S), len: n * (0.5 + u() * 0.8) });
      }
    (this._i = 0),
      (this._seg = 0),
      (this._m = new et.Matrix4()),
      (this._q = new et.Quaternion()),
      (this._p = new et.Vector3()),
      (this._s = new et.Vector3()),
      (this._d = new et.Vector3()),
      (this._b = new et.Vector3());
  }
  begin() {
    this._seg = 0;
  }
  segment(t, e, n, o, r = 1) {
    let a = this._d.subVectors(e, t),
      i = a.length() || 1e-4;
    a.multiplyScalar(1 / i);
    let h = this._q.setFromUnitVectors(Ea, a),
      l = this._seg * this.perSeg,
      c = new et.Quaternion();
    for (let u = 0; u < this.perSeg; u++) {
      let d = this.hairs[l + u],
        p = (n + (o - n) * d.t) * r * 0.95;
      this._b
        .set(Math.cos(d.th) * p, d.t * i, Math.sin(d.th) * p)
        .applyQuaternion(h)
        .add(t),
        c.copy(h).multiply(d.q),
        this._s.set(r, d.len * r, r),
        this.mesh.setMatrixAt(l + u, this._m.compose(this._b, c, this._s));
    }
    this._seg++;
  }
  end() {
    this.mesh.instanceMatrix.needsUpdate = !0;
  }
};
function xa(
  s,
  t,
  {
    length: e = 0.08,
    thickness: n = 0.008,
    color: o = 3811870,
    seed: r = 3,
    combDir: a = new et.Vector3(0, 0, -1),
    comb: i = 0.6,
    material: h,
  } = {},
) {
  let l = s.attributes.position,
    c = s.attributes.normal,
    u = new et.CylinderGeometry(0, n, 1, 3, 1, !0);
  u.translate(0, 0.5, 0);
  let d = h || new et.MeshStandardMaterial({ color: o, roughness: 0.7 }),
    p = new et.InstancedMesh(u, d, t),
    f = r * 7919,
    m = () => ((f = (f * 16807) % 2147483647), f / 2147483647),
    b = new et.Matrix4(),
    S = new et.Quaternion(),
    M = new et.Vector3(),
    g = new et.Vector3(),
    T = new et.Vector3();
  for (let R = 0; R < t; R++) {
    let v = Math.floor(m() * l.count);
    M.fromBufferAttribute(l, v), g.fromBufferAttribute(c, v);
    let E = g
      .clone()
      .multiplyScalar(1 - i)
      .addScaledVector(a, i)
      .add(new et.Vector3(m() - 0.5, m() - 0.5, m() - 0.5).multiplyScalar(0.3))
      .normalize();
    S.setFromUnitVectors(Ea, E), T.set(1, e * (0.5 + m()), 1), p.setMatrixAt(R, b.compose(M, S, T));
  }
  return p;
}
function Go(s, t = [0, 0, 1]) {
  let e = s.attributes.normal;
  for (let n = 0; n < e.count; n++) {
    let o = e.getX(n),
      r = e.getY(n),
      a = e.getZ(n);
    Math.hypot(o, r, a) > 1e-6 || e.setXYZ(n, t[0], t[1], t[2]);
  }
  return (e.needsUpdate = !0), s;
}
var nl = new et.Vector3(),
  rl = new et.Vector3();
import { mergeGeometries as ya } from "three/addons/utils/BufferGeometryUtils.js";
var ul = new $.Vector3(0, 0, 1);
function va(s, t) {
  let e = new $.Shape();
  e.moveTo(0, 0),
    e.bezierCurveTo(s * 0.25, t * 0.55, s * 0.7, t * 0.6, s, t * 0.12),
    e.bezierCurveTo(s * 1.02, -t * 0.12, s * 0.75, -t * 0.42, s * 0.45, -t * 0.38),
    e.bezierCurveTo(s * 0.2, -t * 0.32, s * 0.05, -t * 0.12, 0, 0);
  let n = new $.ShapeGeometry(e, 24),
    o = n.attributes.position,
    r = n.attributes.uv;
  for (let a = 0; a < o.count; a++) r.setXY(a, o.getX(a) / s, 0.5 + o.getY(a) / t);
  for (let a = 0; a < o.count; a++) o.setZ(a, Math.sin((o.getX(a) / s) * Math.PI) * t * 0.04);
  return n.computeVertexNormals(), Go(n), n;
}
var as = class {
  constructor({ scale: t = 1, shadows: e = !0 } = {}) {
    (this.group = new $.Group()),
      (this.body = new $.Group()),
      this.group.add(this.body),
      this.group.scale.setScalar(t),
      (this.scale = t),
      (this.vel = new $.Vector3()),
      (this.acc = new $.Vector3()),
      (this.target = new $.Vector3()),
      (this.home = new $.Vector3()),
      (this.face = null),
      (this.wander = 1.6),
      (this.yaw = 0),
      (this.pitch = 0),
      (this.roll = 0),
      this._build(e);
  }
  _build(t) {
    let e = new $.Color(0.36, 0.17, 0.09),
      n = new $.Color(0.13, 0.05, 0.03),
      o = new $.Color(0.86, 0.66, 0.24),
      r = (P) =>
        ee({
          color: 16777215,
          vertexColors: !0,
          roughness: 0.5,
          clearcoat: 0.16,
          clearcoatRoughness: 0.4,
          hair: 0.35,
          sheenColor: 14195296,
          relief: { mode: "grain", scale: 55, strength: 0.45 },
          ...P,
        }),
      a = Jt({
        rx: 0.28,
        ry: 0.3,
        rz: 0.19,
        w: 40,
        h: 28,
        noiseAmp: 0.008,
        seed: 3,
        deform: (P) => {
          P.y < 0 && (P.x *= 1 + (P.y / 0.3) * 0.38), P.z > 0 && (P.z *= 0.82);
        },
      });
    he(a, (P, V) => {
      V.copy(e),
        P.y > 0.12 && V.lerp(n, 0.45),
        P.z > 0.06 && P.y < -0.04 && V.lerp(o, 0.7 * Rt(-0.04, -0.12, P.y)),
        P.z > 0.1 && Math.abs(P.y) < 0.05 && V.lerp(n, 0.25);
    });
    let i = new $.Mesh(a, r());
    i.position.set(0, 0.06, 1.07), (i.rotation.x = 0.35), this.body.add(i), (this.head = i);
    let h = Js(2035464);
    os(h, { mode: "grain", scale: 260, strength: 0.35 });
    let l = [];
    for (let P of [-1, 1]) {
      let V = Jt({
        rx: 0.085,
        ry: 0.22,
        rz: 0.12,
        w: 28,
        h: 20,
        noiseAmp: 0,
        deform: (Z) => {
          Z.x -= 0.05 * (1 - (Z.y / 0.22) ** 2);
        },
      });
      V.applyMatrix4(
        new $.Matrix4().compose(
          new $.Vector3(0.205 * P, 0.03, 0),
          new $.Quaternion().setFromEuler(new $.Euler(0, 0.25 * P, -0.12 * P)),
          new $.Vector3(P, 1, 1),
        ),
      ),
        l.push(V);
    }
    for (let [P, V] of [
      [0, 0.05],
      [0.06, -0.02],
      [-0.06, -0.02],
    ]) {
      let Z = new $.SphereGeometry(0.024, 10, 8);
      Z.translate(P, 0.285, V), l.push(Z);
    }
    i.add(new $.Mesh(ya(l.map((P) => (P.index ? P.toNonIndexed() : P)).map(Ta)), h));
    let c = r({ roughness: 0.3, relief: null }),
      u = [-1, 1].map((P) => {
        let V = Jt({ rx: 0.065, ry: 0.045, rz: 0.11, w: 14, h: 10, noiseAmp: 0 });
        return (
          V.applyMatrix4(
            new $.Matrix4().compose(
              new $.Vector3(0.065 * P, -0.27, 0.08),
              new $.Quaternion().setFromEuler(new $.Euler(0.2, 0.55 * P, 0)),
              new $.Vector3(1, 1, 1),
            ),
          ),
          V
        );
      }),
      d = ya(u.map((P) => (P.index ? P.toNonIndexed() : P)).map(Ta));
    he(d, (P, V) => V.copy(o).lerp(n, Rt(0.1, 0.2, P.z))), i.add(new $.Mesh(d, c));
    let p = ee({ color: 3806730, roughness: 0.45, clearcoat: 0.3 }),
      f = ee({
        color: 16777215,
        vertexColors: !0,
        roughness: 0.5,
        clearcoat: 0.2,
        hair: 0.3,
        relief: { mode: "grain", scale: 140, strength: 0.25 },
      });
    this.antennae = [];
    for (let P of [-1, 1]) {
      let V = rs(
        [
          new $.Vector3(0, 0, 0),
          new $.Vector3(0.04 * P, 0.2, 0.08),
          new $.Vector3(0.12 * P, 0.31, 0.36),
          new $.Vector3(0.28 * P, 0.29, 0.72),
          new $.Vector3(0.41 * P, 0.12, 0.97),
        ],
        0.024,
        0.02,
        40,
        7,
      );
      he(V, (at, Tt) => Tt.setRGB(0.22, 0.09, 0.04).lerp(new $.Color(0.85, 0.45, 0.12), Rt(0.55, 0.92, at.z)));
      let Z = new $.Mesh(V, f),
        st = new $.Group();
      st.position.set(0.065 * P, 0.11, 0.16), st.add(Z), i.add(st), this.antennae.push(st);
    }
    let m = Jt({
      rx: 0.31,
      ry: 0.31,
      rz: 0.47,
      w: 48,
      h: 32,
      noiseAmp: 0.012,
      seed: 5,
      deform: (P) => {
        if ((P.y > 0 && (P.y *= 0.92 - 0.1 * Rt(0.1, -0.4, P.z)), P.z > 0.36)) {
          let V = 1 - (P.z - 0.36) * 0.9;
          (P.x *= V), (P.y *= V);
        }
        P.y -= 0.025 * Math.exp(-(((P.z + 0.14) / 0.025) ** 2)) * Rt(0.05, 0.2, P.y);
      },
    });
    he(m, (P, V) => {
      V.copy(e),
        P.z > 0.3 && V.lerp(n, 0.35 * Rt(0.3, 0.42, P.z)),
        P.y > 0.1 && Math.abs(P.x) < 0.035 && P.z > -0.12 && V.lerp(n, 0.5),
        Math.abs(P.z + 0.14) < 0.025 && P.y > 0.05 && V.lerp(n, 0.7),
        P.y > 0.08 && P.z < -0.17 && P.z > -0.3 && V.lerp(o, 0.18),
        P.z < -0.3 && V.lerp(n, 0.3);
    });
    let b = new $.Mesh(m, r());
    b.position.set(0, 0.04, 0.5), this.body.add(b);
    let S = new $.Mesh(Jt({ rx: 0.06, ry: 0.058, rz: 0.17, w: 16, h: 12, noiseAmp: 0 }), r({ relief: null }));
    he(S.geometry, (P, V) => V.copy(e).lerp(n, 0.3)), S.position.set(0, -0.03, 0), this.body.add(S);
    let M = [new $.Vector2(0.001, 0.012)],
      g = 1.76,
      T = 72,
      R = 0.26;
    for (let P = 0; P <= T; P++) {
      let V = P / T,
        Z =
          V < R
            ? 0.06 + 0.3 * Math.sin(((V / R) * Math.PI) / 2) ** 2.2
            : 0.36 * Math.pow(Math.cos((((V - R) / (1 - R)) * Math.PI) / 2), 0.75),
        st = V < R ? -1 : (V - R) / 0.145;
      V >= R && st < 5 && (Z *= 1 + 0.035 * ((st % 1) - 0.5)),
        V > R - 0.05 && V < R + 0.02 && (Z *= 1 + 0.03 * Math.sin(((V - R + 0.05) / 0.07) * Math.PI)),
        M.push(new $.Vector2(Math.max(0.004, Z), -V * g));
    }
    let v = new $.LatheGeometry(M, 40);
    v.rotateX(Math.PI / 2),
      v.translate(0, 0, 0.88),
      v.scale(1, 0.9, 1),
      v.computeVertexNormals(),
      Go(v, [0, 0, -1]),
      he(v, (P, V) => {
        let Z = (0.88 - P.z) / g;
        V.copy(e).lerp(n, 0.15 + 0.25 * Rt(0.4, 1, Z)),
          Z > R - 0.06 && Z < R && V.lerp(o, Rt(R - 0.06, R - 0.045, Z) * (1 - Rt(R - 0.015, R, Z)) * 0.8);
        let st = (Z - R) / 0.145;
        Z > R && st < 5 && V.lerp(n, 0.55 * Rt(0.86, 0.98, st % 1)), P.y < -0.05 && V.multiplyScalar(0.85);
      });
    let E = new $.Mesh(v, r({ hair: 0.4, relief: { mode: "fur", scale: 60, strength: 0.35, dir: [0, 0, -1] } }));
    E.position.set(0, -0.04, -0.98), (E.rotation.x = 0.16), this.body.add(E), (this.gaster = E);
    let w = new $.Mesh(new $.ConeGeometry(0.014, 0.12, 6), p);
    (w.rotation.x = -Math.PI / 2), w.position.set(0, 0, -0.9), E.add(w);
    let k = Ls({ tint: "rgba(150,92,52,0.62)", vein: "rgba(52,26,14,0.95)", seed: 23 }),
      A = new $.MeshStandardMaterial({
        map: k,
        transparent: !0,
        side: $.DoubleSide,
        depthWrite: !1,
        roughness: 0.22,
        metalness: 0.1,
        opacity: 0.85,
      }),
      _ = A.clone();
    _.opacity = 0.24;
    let q = va(1.75, 0.42),
      L = va(1.15, 0.3);
    this.wings = [];
    for (let P of [-1, 1])
      for (let [V, Z, st] of [
        [q, 0.62, 0],
        [L, 0.38, 0.35],
      ]) {
        let at = new $.Group();
        at.position.set(0.24 * P, 0.24, Z);
        let Tt = [new $.Mesh(V, A)];
        for (let ht = 0; ht < 2; ht++) Tt.push(new $.Mesh(V, _));
        for (let ht of Tt) (ht.scale.x = P), (ht.rotation.x = Math.PI / 2), (ht.renderOrder = 2);
        let Ct = Tt.map((ht) => {
          let At = new $.Group();
          return At.add(ht), at.add(At), At;
        });
        this.body.add(at), this.wings.push({ sx: P, holders: Ct, phase: st });
      }
    let z = ee({
      color: 16777215,
      vertexColors: !0,
      roughness: 0.45,
      clearcoat: 0.3,
      clearcoatRoughness: 0.35,
      hair: 0.25,
      sheenColor: 14725232,
      relief: { mode: "hair", scale: 40, strength: 0.3 },
    });
    (this.legTubes = new Mo(Array(6).fill({ spans: [2, 4, 5, 3, 3] }), z, { radial: 8 })),
      (this.legTubes.mesh.castShadow = t),
      this.body.add(this.legTubes.mesh);
    let G = e.clone().multiplyScalar(0.85),
      O = new $.Color(0.66, 0.38, 0.13),
      U = new $.Color(0.74, 0.52, 0.2);
    (this.legColors = [G, G, G, O, U, new $.Color(0.35, 0.2, 0.08)]),
      (this.legPts = Array.from({ length: 6 }, () => Array.from({ length: 6 }, () => new $.Vector3()))),
      (this.legs = []);
    let N = [
        { z: 0.75, out: 0.55, down: 0.55, back: -0.1, len: [0.42, 0.42, 0.35], walk: [0.95, 0.7] },
        { z: 0.5, out: 0.7, down: 0.75, back: 0.35, len: [0.5, 0.5, 0.42], walk: [0.5, 0.95] },
        { z: 0.28, out: 0.6, down: 1.05, back: 0.9, len: [0.62, 0.66, 0.55], walk: [-0.35, 1.05] },
      ],
      j = 0;
    for (let P of [-1, 1])
      N.forEach((V, Z) =>
        this.legs.push({ sx: P, d: V, i: j++, group: (Z + (P > 0 ? 1 : 0)) % 2, hip: new $.Vector3(0.18 * P, -0.18, V.z) }),
      );
    (this.blend = 0),
      this.body.traverse((P) => {
        P.isMesh && !P.material.transparent && (P.castShadow = t);
      });
  }
  addTo(t) {
    t.add(this.group);
  }
  setHome(t) {
    this.home.copy(t), this.group.position.copy(t), this.target.copy(t);
  }
  update(t, e, n = null, o = 1, r = null, a = 0) {
    (t = Math.min(t, 1 / 20)), (this.blend = r ? a : 0);
    let i = this.scale,
      h = this.local || (this.local = new $.Vector3()),
      l = this.localVel || (this.localVel = new $.Vector3()),
      c = this.prevHome || (this.prevHome = this.home.clone()),
      u = this.homeVel || (this.homeVel = new $.Vector3()),
      d = this.homeAcc || (this.homeAcc = new $.Vector3()),
      p = this._tmp();
    if (t > 0) {
      p.subVectors(this.home, c).divideScalar(t), p.length() > 400 * i && p.setScalar(0);
      let z = 1 - Math.exp(-8 * t);
      d.lerp(p.clone().sub(u).divideScalar(Math.max(t, 0.001)), z), u.lerp(p, z);
    }
    c.copy(this.home);
    let f = this.wander * i;
    if (
      (this.target.set(
        Ht(e * 0.13, 1) * f * 1.4 + Math.sin(e * 0.21) * f * 0.6,
        Ht(e * 0.17, 2) * f * 0.45 - 0.4 * i,
        Ht(e * 0.11, 3) * f + Math.cos(e * 0.17) * f * 0.5,
      ),
      n)
    ) {
      p.subVectors(this.group.position, n);
      let z = p.length(),
        G = Rt(4 * i, 1 * i, z);
      G > 0 && this.target.addScaledVector(p.normalize(), G * 2 * i);
    }
    this.acc.subVectors(this.target, h).multiplyScalar(2.2).addScaledVector(l, -2.6),
      (this.acc.x += Ht(e * 2.3, 7) * 1.2 * i),
      (this.acc.y += Ht(e * 2.9, 8) * 0.9 * i),
      (this.acc.z += Ht(e * 2.1, 9) * 1.2 * i),
      l.addScaledVector(this.acc, t * o),
      h.addScaledVector(l, t * o),
      h.clampLength(0, f * 3),
      this.group.position.copy(this.home).add(h),
      this.vel.copy(l).add(u),
      this.acc.add(d.clone().clampLength(0, 60 * i));
    let S = Math.hypot(this.vel.x, this.vel.z),
      M = Math.atan2(this.vel.x, this.vel.z),
      g = n
        ? Math.atan2(n.x - this.group.position.x, n.z - this.group.position.z)
        : this.face
          ? Math.atan2(this.face.x - this.group.position.x, this.face.z - this.group.position.z)
          : Math.atan2(this.home.x - this.group.position.x, this.home.z - this.group.position.z),
      T = Rt(0.3 * i, 1.8 * i, S),
      R = g + Math.atan2(Math.sin(M - g), Math.cos(M - g)) * T - this.yaw;
    (R = Math.atan2(Math.sin(R), Math.cos(R))), (this.yaw += R * (1 - Math.exp(-2.5 * t)));
    let v = this.acc.x * Math.sin(this.yaw) + this.acc.z * Math.cos(this.yaw),
      E = this.acc.x * Math.cos(this.yaw) - this.acc.z * Math.sin(this.yaw);
    (this.pitch = Te(this.pitch, ze((v * 0.08) / i, -0.5, 0.5) + 0.12, 4, t)),
      (this.roll = Te(this.roll, ze((-E * 0.1) / i, -0.6, 0.6), 4, t)),
      this.group.rotation.set(0, 0, 0),
      this.group.rotateY(this.yaw),
      this.group.rotateX(this.pitch),
      this.group.rotateZ(this.roll);
    let w = this.blend;
    w > 0 && (this.group.position.lerp(r.pos, w), this.group.quaternion.slerp(r.quat, w), w > 0.98 && (h.set(0, 0, 0), l.set(0, 0, 0)));
    let k = w * (r && r.pause ? 1 : 0);
    (this.gaster.rotation.x = 0.16 * (1 - w) + 0.05 * w + Math.sin(e * 3.1) * 0.05 + Ht(e * 0.8, 4) * 0.06),
      (this.head.rotation.y = Ht(e * 0.6, 5) * 0.25),
      (this.head.rotation.x = 0.35 + k * (0.35 + 0.2 * Math.max(0, Math.sin(e * 2.3)))),
      this.antennae.forEach((z, G) => {
        (z.rotation.x = Ht(e * 1.7, 10 + G) * 0.25 * (1 - w) + w * (0.45 + 0.25 * Math.max(0, Math.sin(e * 7 + G * 1.7)))),
          (z.rotation.y = Ht(e * 1.3, 20 + G) * 0.2);
      });
    let A = 26 * o + 0.4;
    for (let z of this.wings)
      z.holders.forEach((G, O) => {
        let U = e * A * Math.PI * 2 + z.phase - O * 0.55,
          N = Math.sin(U),
          j = Math.cos(U) * 0.4 + 0.12;
        G.rotation.set(0, 0, 0),
          G.rotateY(z.sx * ((0.45 + N * 0.8) * (1 - w) + 1.5 * w)),
          G.rotateZ(z.sx * (j * (1 - w) - 0.06 * w)),
          G.scale.set(1, 1, 1 - 0.45 * w),
          (G.visible = O === 0 || w < 0.5);
      });
    let _ = this._kv || (this._kv = [new $.Vector3(), new $.Vector3(), new $.Vector3(), new $.Vector3(), new $.Vector3(), new $.Vector3()]),
      q = this._lm || (this._lm = new $.Matrix4()),
      L = (r && r.speed) || 0;
    (this._gait = (this._gait || 0) + t * (L > 0 ? 9 : 0)), this.legTubes.begin();
    for (let z of this.legs) {
      let G = z.d,
        O = z.sx,
        U = Ht(e * 1.1 + G.z * 3, 30 + G.z * 10) * 0.12,
        N = _[0].set(O * (0.18 + G.out * 0.55), -0.18 - G.down * 0.25, G.z + G.back * 0.1 + 0.15),
        j = _[1].set(O * (0.2 + G.out * 0.75), -0.25 - G.down * 0.65 + U, G.z - G.back * 0.45),
        P = _[2].set(O * (0.2 + G.out * 0.7), -0.35 - G.down * 0.95 + U, G.z - G.back * 0.95 - 0.1);
      if (w > 0) {
        let Z = this._gait + z.group * Math.PI,
          st = L > 0 ? Math.sin(Z) * 0.16 : 0,
          at = L > 0 ? Math.max(0, Math.cos(Z)) * 0.1 : 0,
          [Tt, Ct] = G.walk,
          ht = _[3].set(O * (0.3 + Ct * 0.32), 0.02 + at * 0.5, G.z + Tt * 0.4),
          At = _[5].set(O * (0.32 + Ct * 0.55), -0.58 + at, G.z + Tt + st),
          Yt = _[4].copy(ht).lerp(At, 0.6);
        (Yt.x += O * 0.08), (Yt.y -= 0.05), N.lerp(ht, w), j.lerp(Yt, w), P.lerp(At, w);
      }
      let V = this.legPts[z.i];
      V[0].copy(z.hip),
        (V[1].copy(z.hip).lerp(N, 0.22).y -= 0.02),
        V[2].copy(N),
        V[3].copy(j),
        V[4].copy(j).lerp(P, 0.55),
        (V[4].y -= 0.035 * (1 - w)),
        V[5].copy(P),
        this.legTubes.limb(V, [0.046, 0.04, 0.033, 0.025, 0.016, 0.01], {
          swell: 0.14,
          pinch: 0.18,
          colors: this.legColors,
          tipLen: 0.025,
        });
    }
    this.legTubes.end();
  }
  _tmp() {
    return this.__t || (this.__t = new $.Vector3());
  }
  get position() {
    return this.group.position;
  }
};
function Ta(s) {
  for (let t of Object.keys(s.attributes)) ["position", "normal", "uv"].includes(t) || s.deleteAttribute(t);
  return s.attributes.uv || s.setAttribute("uv", new $.Float32BufferAttribute(new Float32Array(s.attributes.position.count * 2), 2)), s;
}
var ba = 5.3,
  Xi = (s, t) => -(1.1 + Math.max(0, 1 - Math.hypot(s * 0.9, t * 1.1) / ba) * 1 + 0.08),
  Ms = class {
    constructor(t, e, n) {
      (this.seed = t),
        (this.r = xt(t)),
        (this.x = e),
        (this.z = n),
        (this.h = this.r() * 6.28),
        (this.walking = !1),
        (this.t = 0.5 + this.r()),
        (this.speed = 0);
    }
    place(t, e) {
      (this.x = t), (this.z = e), (this.walking = !1), (this.t = 0.8);
    }
    update(t, e, n, o = []) {
      this.t -= t;
      for (let i of o) {
        if (i === this) continue;
        let h = this.x - i.x,
          l = this.z - i.z;
        if (Math.hypot(h, l) < 2.6) {
          let d = Math.atan2(h, l) - this.h;
          (d = Math.atan2(Math.sin(d), Math.cos(d))),
            (this.h += d * Math.min(1, t * 4)),
            this.walking || ((this.walking = !0), (this.t = 0.8 + this.r()));
        }
      }
      this.t <= 0 &&
        ((this.walking = !this.walking),
        (this.t = this.walking ? 0.8 + this.r() * 1.8 : 0.7 + this.r() * 1.6),
        this.walking && (this.h += (this.r() - 0.5) * 2.2));
      let r = this.walking ? 0.9 : 0;
      if (
        ((this.speed += (r - this.speed) * Math.min(1, t * 6)),
        (this.h += Ht(e * 0.7, n) * t * 1.5),
        Math.hypot(this.x, this.z) > ba * 0.72)
      ) {
        let h = Math.atan2(-this.x, -this.z) - this.h;
        (h = Math.atan2(Math.sin(h), Math.cos(h))), (this.h += h * Math.min(1, t * 3));
      }
      (this.x += Math.sin(this.h) * this.speed * t), (this.z += Math.cos(this.h) * this.speed * t);
    }
  },
  tn = class {
    constructor(t, e, { mobile: n = !1, scale: o = 0.72 } = {}) {
      (this.nest = e), e.updateMatrixWorld(!0), (this.nq = new Ae.Quaternion()), e.getWorldQuaternion(this.nq);
      let r = (a) => {
        let i = new as({ scale: o, shadows: !1 });
        return i.addTo(t), (i.wander = a.wander ?? 0.5), (i.face = e.position.clone()), { w: i, ...a };
      };
      (this.members = [
        r({ kind: "walk", walker: new Ms(11, -2.6, 1.4) }),
        r({ kind: "land", walker: new Ms(23, 3, 0.8), period: 13, off: 2.5, R: 9, dir: -1, y: -6 }),
      ]),
        n || this.members.push(r({ kind: "walk", walker: new Ms(37, 1.2, -2.8) }), r({ kind: "orbit", R: 12, dir: 1, y: -10, off: 0 })),
        (this.walkers = this.members.filter((a) => a.walker).map((a) => a.walker)),
        (this.center = e.position.clone().add(new Ae.Vector3(0, -8, -5))),
        (this._p = new Ae.Vector3()),
        (this._q = new Ae.Quaternion()),
        (this._m = new Ae.Matrix4()),
        (this._X = new Ae.Vector3()),
        (this._Y = new Ae.Vector3(0, -1, 0)),
        (this._Z = new Ae.Vector3()),
        (this._home = new Ae.Vector3()),
        (this._land = new Ae.Vector3());
      for (let a of this.members)
        if (a.kind === "orbit" || a.kind === "land") this.orbitPoint(a, 0, this._home), a.w.setHome(this._home);
        else {
          let i = this.walkPose(a.walker);
          a.w.setHome(i.pos);
        }
    }
    setVisible(t) {
      for (let e of this.members) e.w.group.visible !== t && (e.w.group.visible = t);
    }
    orbitPoint(t, e, n) {
      let o = t.R + (t.off || 0) * 3.1,
        r = e * 0.85 * t.dir + (t.off || 0) + 0.45 * Math.sin(e * 0.47 + o) + 0.2 * Math.sin(e * 1.13 + o * 2.3),
        a = t.R * (1 + 0.24 * Math.sin(e * 0.61 + o * 1.7) + 0.09 * Math.sin(e * 2.3 + o)),
        i = t.y + 8 + Math.sin(e * 1.3 + t.R) * 2.2 + 1.4 * Math.sin(e * 0.37 + o) + 0.5 * Math.sin(e * 3.1 + o * 0.7);
      return n.set(this.center.x + Math.cos(r) * a, this.center.y + i, this.center.z + Math.sin(r) * a * 0.75);
    }
    walkPose(t) {
      let e = this._p.set(t.x, Xi(t.x, t.z) - 0.42, t.z);
      return (
        this.nest.localToWorld(e),
        this._Z.set(Math.sin(t.h), 0, Math.cos(t.h)),
        this._X.crossVectors(this._Y, this._Z),
        this._m.makeBasis(this._X, this._Y, this._Z),
        this._q.setFromRotationMatrix(this._m).premultiply(this.nq),
        { pos: e, quat: this._q, speed: t.speed, pause: !t.walking }
      );
    }
    update(t, e, n = 1) {
      for (let o of this.members)
        if (o.kind === "walk") {
          o.walker.update(t * n, e, o.walker.seed, this.walkers);
          let r = this.walkPose(o.walker);
          o.w.home.copy(r.pos), o.w.update(t, e, null, n, r, 1);
        } else if (o.kind === "orbit") this.orbitPoint(o, e, o.w.home), o.w.update(t, e + o.R, null, n);
        else {
          let r = (e + o.off) % o.period,
            a = Rt(6, 6.9, r) * (1 - Rt(11, 11.7, r));
          (r < 6 || r > 11.7) && o.walker.place(3 + Math.sin(o.off) * 0.6, 0.8),
            a > 0.99 && o.walker.update(t * n, e, o.walker.seed, this.walkers);
          let i = this.walkPose(o.walker);
          this.orbitPoint(o, e, this._home),
            o.w.home.copy(this._home).lerp(i.pos, Rt(5, 6.6, r) * (1 - Rt(11, 12.4, r))),
            o.w.update(t, e + 7, null, n, a > 0 ? i : null, a);
        }
    }
  };
import * as Do from "three";
import { mergeGeometries as Qi } from "three/addons/utils/BufferGeometryUtils.js";
function en(s, { keep: t = new Set() } = {}) {
  s.updateMatrixWorld(!0);
  let e = new Do.Matrix4().copy(s.matrixWorld).invert(),
    n = new Map(),
    o = [];
  s.traverse((h) => {
    if (!h.isMesh || h.isInstancedMesh || h.isSkinnedMesh || t.has(h)) return;
    let l = h.material;
    if (
      !l ||
      Array.isArray(l) ||
      l.isShaderMaterial ||
      l.transparent ||
      l.onBeforeCompile?.toString().includes("time") ||
      h.userData.dynamic
    )
      return;
    let c = `${l.uuid}|${h.castShadow}|${h.receiveShadow}|${h.renderOrder}`;
    n.has(c) || n.set(c, { material: l, cast: h.castShadow, receive: h.receiveShadow, order: h.renderOrder, items: [] }),
      n.get(c).items.push(h);
  });
  let r = 0,
    a = 0,
    i = new Do.Matrix4();
  for (let h of n.values()) {
    if (((r += h.items.length), h.items.length < 2)) {
      a += h.items.length;
      continue;
    }
    let l = [];
    for (let d of h.items) {
      let p = d.geometry.clone();
      p = p.index ? p.toNonIndexed() : p;
      for (let f of Object.keys(p.attributes)) ["position", "normal", "uv"].includes(f) || p.deleteAttribute(f);
      p.attributes.normal || p.computeVertexNormals(),
        p.attributes.uv || p.setAttribute("uv", new Do.Float32BufferAttribute(new Float32Array(p.attributes.position.count * 2), 2)),
        (p.morphAttributes = {}),
        i.multiplyMatrices(e, d.matrixWorld),
        p.applyMatrix4(i),
        l.push(p),
        o.push(d);
    }
    let c = Qi(l, !1);
    if (!c) {
      a += h.items.length;
      continue;
    }
    c.computeBoundingSphere();
    let u = new Do.Mesh(c, h.material);
    (u.castShadow = h.cast),
      (u.receiveShadow = h.receive),
      (u.renderOrder = h.order),
      (u.name = `merged:${h.material.type}`),
      s.add(u),
      (a += 1);
  }
  for (let h of o) h.parent?.remove(h);
  return { before: r, after: a };
}
import * as K from "three";
var Ma = [1, -1],
  Zi = [
    [36, 2.75, 1],
    [74, 2.95, 1.1],
    [112, 2.45, 0.86],
    [150, 2.85, 1.05],
  ],
  Ro = { femur: 1.02, tibia: 1.1, meta: 0.92, tarsus: 0.36 },
  sn = class {
    constructor({ scale: t = 1, shadows: e = !0, seed: n = 4 } = {}) {
      (this.rnd = xt(n)),
        (this.group = new K.Group()),
        (this.body = new K.Group()),
        this.group.add(this.body),
        this.group.scale.setScalar(t),
        (this.scale = t),
        (this.bodyH = 0.62),
        (this.heading = 0),
        (this.speed = 0),
        (this.state = "pause"),
        (this.stateT = 1.2),
        (this.target = new K.Vector2(0, 0)),
        (this.alert = 0),
        (this.bounds = 2.4),
        (this.center = new K.Vector2(0, 0)),
        (this.legsWorld = []),
        this._build(e);
    }
    _build(t) {
      let e = new K.Color(0.56, 0.39, 0.22),
        n = new K.Color(0.13, 0.075, 0.04),
        o = Jt({
          rx: 0.5,
          ry: 0.17,
          rz: 0.62,
          w: 64,
          h: 40,
          noiseAmp: 0.015,
          seed: 2,
          deform: (z) => {
            (z.x *= 1 - 0.24 * Rt(0.05, 0.62, z.z)),
              z.y > 0
                ? ((z.y *= 1 - 0.35 * Rt(0.25, 0.62, z.z) + 0.12 * Rt(0.1, 0.4, z.z) * (1 - Rt(0.4, 0.6, z.z))),
                  (z.y -= 0.022 * Math.exp(-((z.x / 0.045) ** 2) - ((z.z + 0.12) / 0.11) ** 2)))
                : (z.y *= 0.5);
          },
        });
      {
        let z = o.attributes.position,
          G = o.attributes.uv;
        for (let O = 0; O < z.count; O++) G.setXY(O, z.getX(O) / 1 + 0.5, z.getZ(O) / 1.24 + 0.5);
      }
      let r = Ki(),
        a = ee({ color: 16777215, roughness: 0.58, clearcoat: 0.12, clearcoatRoughness: 0.5, hair: 0.25, sheenColor: 11569760 });
      (a.map = r.map), (a.bumpMap = r.bump), (a.bumpScale = 0.9);
      let i = new K.Mesh(o, a);
      i.position.set(0, 0, 0.32), this.body.add(i), (this.carapace = i);
      let h = Jt({ rx: 0.3, ry: 0.06, rz: 0.4, w: 24, h: 12, noiseAmp: 0 }),
        l = new K.Mesh(h, ee({ color: 6965806, roughness: 0.55, clearcoat: 0.15, relief: { mode: "grain", scale: 60, strength: 0.3 } }));
      l.position.set(0, -0.11, 0.3), this.body.add(l);
      let c = Jt({
        rx: 0.43,
        ry: 0.37,
        rz: 0.78,
        noiseAmp: 0.025,
        seed: 9,
        deform: (z) => {
          z.z > 0.35 && ((z.x *= 0.9), (z.y *= 0.95)), z.y < 0 && (z.y *= 0.85);
        },
      });
      he(c, (z, G) => {
        let O = 0.6 + 0.4 * Rt(-0.4, 0.35, z.y),
          U = 0.92 + 0.16 * Ht(z.x * 9 + z.z * 5, 3) * Ht(z.z * 8 - z.y * 6, 7);
        G.setRGB(0.33 * O * U, 0.265 * O * U, 0.2 * O * U);
      });
      let u = ee({
          color: 16777215,
          vertexColors: !0,
          roughness: 0.88,
          clearcoat: 0,
          hair: 0.55,
          sheenColor: 9074532,
          relief: { mode: "fur", scale: 70, strength: 1, dir: [0, -0.15, -1] },
        }),
        d = new K.Mesh(c, u);
      d.position.set(0, 0.1, -0.76),
        (d.rotation.x = -0.12),
        this.body.add(d),
        (this.abdomen = d),
        d.add(
          xa(c, 6500, { length: 0.02, thickness: 0.0013, color: 5653556, comb: 0.88, combDir: new K.Vector3(0, -0.2, -1).normalize() }),
        );
      let p = new K.Mesh(new K.CylinderGeometry(0.08, 0.1, 0.3, 10), a);
      (p.rotation.x = Math.PI / 2), p.position.set(0, 0.03, -0.28), this.body.add(p);
      let f = ee({ color: 3877407, roughness: 0.5 });
      for (let z of [-0.05, 0.05]) {
        let G = new K.Mesh(new K.SphereGeometry(0.045, 10, 8), f);
        G.position.set(z, 0.05, -1.46), this.body.add(G);
      }
      let m = Js(854022),
        b = ee({ color: 2759184, roughness: 0.45, clearcoat: 0.3 });
      i.updateMatrixWorld(!0);
      let S = new K.Raycaster(),
        M = (z, G) => {
          S.set(new K.Vector3(z, 2, G), new K.Vector3(0, -1, 0));
          let O = S.intersectObject(i, !1)[0];
          return O ? { p: O.point, n: O.face.normal.clone().transformDirection(i.matrixWorld) } : null;
        },
        g = 0.028,
        T = new K.SphereGeometry(g, 14, 10),
        R = new K.SphereGeometry(g * 1.7, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
        v = [
          [0.032, 0.87],
          [-0.032, 0.87],
          [0.098, 0.8],
          [0.13, 0.735],
          [-0.098, 0.8],
          [-0.13, 0.735],
        ];
      for (let [z, G] of v) {
        let O = M(z, G);
        if (!O) continue;
        let U = Math.sign(z),
          N = new K.Mesh(R, b);
        N.position.copy(O.p).addScaledVector(O.n, -g * 0.75),
          N.quaternion.setFromUnitVectors(new K.Vector3(0, 1, 0), O.n),
          this.body.add(N);
        let j = new K.Mesh(T, m);
        j.position
          .copy(O.p)
          .addScaledVector(O.n, g * 0.05)
          .add(new K.Vector3(U * 0.005, 0, 0.006)),
          this.body.add(j);
      }
      let E = ee({ color: 7227948, roughness: 0.5, clearcoat: 0.25 });
      for (let z of [-0.06, 0.06]) {
        let G = new K.Mesh(Jt({ rx: 0.055, ry: 0.12, rz: 0.055, w: 16, h: 12, noiseAmp: 0 }), E);
        G.position.set(z, -0.09, 0.93), (G.rotation.x = 0.35), this.body.add(G);
      }
      let w = ee({
          color: 16777215,
          vertexColors: !0,
          roughness: 0.62,
          clearcoat: 0.08,
          clearcoatRoughness: 0.5,
          hair: 0.55,
          sheenColor: 13214330,
          relief: { mode: "hair", scale: 60, strength: 0.5 },
        }),
        k = { spans: [2, 7, 6, 6, 5] },
        A = { spans: [4, 4, 4] };
      (this.limbs = new Mo([...Array(8).fill(k), A, A], w, { radial: 12 })), (this.limbs.mesh.castShadow = t);
      let _ = new K.Color(9333318),
        q = new K.Color(10254418),
        L = new K.Color(4862496);
      (this.legColors = [q, q, _, _, _.clone().lerp(L, 0.25), L]), (this.palpColors = [q, _, _, _.clone().lerp(L, 0.35)]), (this.legs = []);
      for (let z of Ma)
        for (let G = 0; G < 4; G++) {
          let [O, U, N] = Zi[G],
            j = K.MathUtils.degToRad(O),
            P = new K.Vector3(Math.sin(j) * 0.42 * z, -0.02, 0.32 + Math.cos(j) * 0.5),
            V = new K.Vector3(Math.sin(j) * U * N * z, 0, 0.32 + Math.cos(j) * U * N);
          this.legs.push({
            side: z,
            index: G,
            ls: N,
            hipLocal: P,
            restLocal: V,
            group: (G % 2 === 0) == (z === 1) ? 0 : 1,
            foot: new K.Vector3(),
            from: new K.Vector3(),
            to: new K.Vector3(),
            stepping: !1,
            t: 0,
            dur: 0.16 + this.rnd() * 0.05,
            hipW: new K.Vector3(),
            coxa: new K.Vector3(),
            knee: new K.Vector3(),
            heel: new K.Vector3(),
            mid: new K.Vector3(),
            tip: new K.Vector3(),
            pts: null,
            phaseOff: this.rnd() * 10,
          });
        }
      for (let z of this.legs) z.pts = [z.hipW, z.coxa, z.knee, z.mid, z.heel, z.tip];
      (this.palps = Ma.map((z) => ({
        side: z,
        base: new K.Vector3(0.12 * z, -0.05, 0.9),
        b: new K.Vector3(),
        k: new K.Vector3(),
        m: new K.Vector3(),
        t: new K.Vector3(),
      }))),
        (this.setae = new Ks(38, 34, { length: 0.075, thickness: 0.0042, color: 9071178, seed: 11, tilt: [0.18, 0.45] })),
        (this.setae.mesh.castShadow = !1),
        (this.limbRoot = new K.Group()),
        this.limbRoot.add(this.setae.mesh),
        this.limbRoot.add(this.limbs.mesh),
        this.body.traverse((z) => {
          z.isMesh && (z.castShadow = t);
        });
    }
    addTo(t) {
      t.add(this.group), t.add(this.limbRoot), (this.parent = t), this.group.updateMatrixWorld(!0), this._plantAll();
    }
    _restWorld(t, e, n = 0) {
      return e.copy(t.restLocal), (e.z += n), this.group.localToWorld(e).applyMatrix4(this._parentInv());
    }
    _parentInv() {
      return (
        this._pinv ||
          ((this._pinv = new K.Matrix4()), this.parent.updateWorldMatrix(!0, !1), this._pinv.copy(this.parent.matrixWorld).invert()),
        this._pinv
      );
    }
    _plantAll() {
      for (let t of this.legs) this._restWorld(t, t.foot), (t.foot.y = 0);
    }
    setPosition(t, e, n) {
      this.group.position.set(t, 0, e),
        (this.heading = n),
        (this.group.rotation.y = n),
        this.group.updateMatrixWorld(!0),
        this.parent && this._plantAll();
    }
    update(t, e, n = null, o = 1) {
      t = Math.min(t, 1 / 20);
      let r = this.group,
        a = (this._pos2 || (this._pos2 = new K.Vector2())).set(r.position.x, r.position.z);
      this.stateT -= t;
      let i = this.heading,
        h = 0,
        l = n && Math.hypot(n.x - a.x, n.z - a.y) < 3.2 * this.scale;
      if (l) (i = Math.atan2(n.x - a.x, n.z - a.y)), (this.alert = Te(this.alert, 1, 4, t)), (h = 0);
      else {
        if (((this.alert = Te(this.alert, 0, 2.5, t)), this.stateT <= 0))
          if (this.state === "pause") {
            (this.state = "walk"), (this.stateT = 1.6 + this.rnd() * 2.4);
            let E = this.rnd() * Math.PI * 2,
              w = this.rnd() * this.bounds * this.scale;
            this.target.set(this.center.x + Math.cos(E) * w, this.center.y + Math.sin(E) * w);
          } else (this.state = "pause"), (this.stateT = 0.9 + this.rnd() * 2.2);
        if (this.state === "walk") {
          let E = this.target.x - a.x,
            w = this.target.y - a.y;
          Math.hypot(E, w) < 0.3 * this.scale && ((this.state = "pause"), (this.stateT = 0.8 + this.rnd() * 1.5)),
            (i = Math.atan2(E, w)),
            (h = 0.75 * this.scale * (0.8 + 0.4 * Ht(e * 0.7, 2)));
        }
      }
      h *= o;
      let c = i - this.heading;
      c = Math.atan2(Math.sin(c), Math.cos(c));
      let u = 2.2 * o;
      (this.heading += ze(c, -u * t, u * t)),
        (this.speed = Te(this.speed, Math.abs(c) > 0.9 ? h * 0.3 : h, 6, t)),
        (r.position.x += Math.sin(this.heading) * this.speed * t),
        (r.position.z += Math.cos(this.heading) * this.speed * t),
        (r.rotation.y = this.heading);
      let d = Math.sin(e * 1.3) * 0.012;
      (this.body.position.y = this.bodyH + d + this.alert * 0.12),
        (this.body.rotation.x = -this.alert * 0.22 + Ht(e * 0.5, 9) * 0.02),
        (this.body.rotation.z = Ht(e * 0.8, 5) * 0.02),
        (this.abdomen.rotation.x = -0.12 + Math.sin(e * 1.3) * 0.015),
        r.updateMatrixWorld(!0);
      let p = this._parentInv(),
        f = (this.speed * 0.42) / this.scale,
        m = [0, 0];
      for (let E of this.legs) E.stepping && m[E.group]++;
      let b = this._tmp || (this._tmp = new K.Vector3());
      for (let E of this.legs) {
        this._restWorld(E, b, f), (b.y = 0);
        let w = b.distanceTo(E.foot),
          k = (this.speed > 0.01 ? 0.55 : 0.32) * this.scale,
          A = Math.abs(c) > 0.2 && l;
        if (
          (!E.stepping &&
            (w > k || (A && w > 0.18 * this.scale)) &&
            m[1 - E.group] === 0 &&
            ((E.stepping = !0), (E.t = 0), E.from.copy(E.foot), E.to.copy(b), m[E.group]++),
          E.stepping)
        ) {
          E.t += t / (E.dur * (this.speed > 0.01 ? 1 : 1.4));
          let _ = Math.min(1, E.t),
            q = _ * _ * (3 - 2 * _);
          E.foot.lerpVectors(E.from, E.to, q),
            (E.foot.y = Math.sin(_ * Math.PI) * 0.32 * this.scale),
            _ >= 1 && ((E.stepping = !1), (E.foot.y = 0));
        }
      }
      this.setae.begin(), this.limbs.begin();
      let S =
          this._sc ||
          (this._sc = {
            up: new K.Vector3(0, 1, 0),
            out: new K.Vector3(),
            pole: new K.Vector3(),
            foot: new K.Vector3(),
            base: new K.Vector3(),
            tip: new K.Vector3(),
            knee: new K.Vector3(),
            mid: new K.Vector3(),
          }),
        M = S.up,
        g = S.out,
        T = S.pole,
        R = S.foot,
        v = this.scale;
      for (let E of this.legs) {
        if ((E.hipW.copy(E.hipLocal), this.body.localToWorld(E.hipW).applyMatrix4(p), R.copy(E.foot), E.index === 0 && this.alert > 0.01)) {
          let _ = this.alert * (0.9 + 0.15 * Math.sin(e * 6 + E.side));
          (R.y += _ * v),
            b
              .copy(E.hipW)
              .sub(R)
              .setY(0)
              .multiplyScalar(0.25 * this.alert),
            R.add(b);
        }
        g.copy(R).sub(E.hipW).setY(0).normalize(),
          E.heel
            .copy(R)
            .addScaledVector(M, Ro.tarsus * 0.55 * v * E.ls)
            .addScaledVector(g, Ro.tarsus * 0.8 * v * E.ls),
          T.copy(M).multiplyScalar(1).addScaledVector(g, 0.55);
        let w = Ro.femur * v * E.ls,
          k = (Ro.tibia + Ro.meta) * v * E.ls * 0.97;
        Yn(E.knee, E.hipW, E.heel, w, k, T);
        let A = Ro.tibia / (Ro.tibia + Ro.meta);
        E.mid
          .lerpVectors(E.knee, E.heel, A)
          .addScaledVector(M, 0.16 * v * E.ls)
          .addScaledVector(g, 0.06 * v * E.ls),
          E.coxa
            .copy(E.hipW)
            .addScaledVector(g, 0.16 * v)
            .addScaledVector(M, 0.06 * v),
          E.tip.copy(R),
          this.limbs.limb(E.pts, [0.045 * v, 0.041 * v, 0.033 * v, 0.024 * v, 0.016 * v, 0.007 * v], {
            swell: 0.1,
            pinch: 0.16,
            colors: this.legColors,
            tipLen: 0.012 * v,
          }),
          this.setae.segment(E.hipW, E.knee, 0.052, 0.04, v),
          this.setae.segment(E.knee, E.mid, 0.042, 0.032, v),
          this.setae.segment(E.mid, E.heel, 0.03, 0.022, v),
          this.setae.segment(E.heel, R, 0.022, 0.009, v);
      }
      for (let E of this.palps) {
        let w = S.base.copy(E.base);
        this.body.localToWorld(w).applyMatrix4(p);
        let k = Math.max(0, Math.sin(e * (this.speed > 0.01 ? 9 : 3.2) + E.side * 1.7)),
          A = S.tip.set(0.22 * E.side, 0.03 + k * 0.12, 1.45);
        this.group.localToWorld(A).applyMatrix4(p);
        let _ = S.knee;
        Yn(_, w, A, 0.42 * v, 0.4 * v, M);
        let q = S.mid.copy(_).lerp(A, 0.55);
        (q.y += 0.04 * v),
          E.b.copy(w),
          E.k.copy(_),
          E.m.copy(q),
          E.t.copy(A),
          this.limbs.limb([E.b, E.k, E.m, E.t], [0.034 * v, 0.028 * v, 0.021 * v, 0.014 * v], {
            swell: 0.08,
            pinch: 0.14,
            colors: this.palpColors,
            tipLen: 0.02 * v,
          }),
          this.setae.segment(w, _, 0.034, 0.026, v),
          this.setae.segment(_, q, 0.024, 0.018, v),
          this.setae.segment(q, A, 0.018, 0.008, v);
      }
      this.setae.end(), this.limbs.end();
    }
    get position() {
      return this.group.position;
    }
  },
  on = null;
function Ki() {
  if (on) return on;
  let s = 512,
    t = document.createElement("canvas");
  t.width = t.height = s;
  let e = t.getContext("2d"),
    n = xt(77),
    o = (u) => (u * 0.5 + 0.5) * s,
    r = (u) => (1 - (u * 0.5 + 0.5)) * s,
    a = e.createRadialGradient(s / 2, s / 2, s * 0.05, s / 2, s / 2, s * 0.5);
  a.addColorStop(0, "#9c7244"),
    a.addColorStop(0.75, "#8e653b"),
    a.addColorStop(0.93, "#6c4a2a"),
    a.addColorStop(1, "#4a301a"),
    (e.fillStyle = a),
    e.fillRect(0, 0, s, s);
  {
    let u = document.createElement("canvas");
    u.width = u.height = s;
    let d = u.getContext("2d");
    d.lineCap = "round";
    for (let p of [0.7, 1.35, 1.95, 2.55])
      for (let f of [-1, 1]) {
        let m = o(0),
          b = r(-0.12),
          S = s * 0.3,
          M = d.createLinearGradient(m, b, m + f * Math.sin(p) * S, b - Math.cos(p) * S);
        M.addColorStop(0, "rgba(70,42,20,0.0)"),
          M.addColorStop(0.25, "rgba(70,42,20,0.3)"),
          M.addColorStop(1, "rgba(70,42,20,0)"),
          (d.strokeStyle = M),
          (d.lineWidth = 10),
          d.beginPath(),
          d.moveTo(m, b),
          d.lineTo(m + f * Math.sin(p) * S, b - Math.cos(p) * S),
          d.stroke();
      }
    (e.filter = "blur(5px)"), e.drawImage(u, 0, 0), (e.filter = "none");
  }
  {
    let u = document.createElement("canvas");
    u.width = u.height = s;
    let d = u.getContext("2d");
    (d.fillStyle = "#2c180b"),
      d.beginPath(),
      d.moveTo(o(0), r(0.88)),
      d.bezierCurveTo(o(0.34), r(0.88), o(0.4), r(0.58), o(0.22), r(0.4)),
      d.bezierCurveTo(o(0.09), r(0.3), o(0.055), r(0.18), o(0.045), r(-0.1)),
      d.lineTo(o(-0.045), r(-0.1)),
      d.bezierCurveTo(o(-0.055), r(0.18), o(-0.09), r(0.3), o(-0.22), r(0.4)),
      d.bezierCurveTo(o(-0.4), r(0.58), o(-0.34), r(0.88), o(0), r(0.88)),
      d.fill();
    for (let p = 0; p < 160; p++)
      (d.fillStyle = `rgba(120,80,45,${0.15 + n() * 0.2})`),
        d.beginPath(),
        d.arc(o((n() - 0.5) * 0.5), r(0.45 + n() * 0.4), 1 + n() * 2.5, 0, Math.PI * 2),
        d.fill();
    (e.filter = "blur(1.5px)"), e.drawImage(u, 0, 0), (e.filter = "none");
  }
  (e.fillStyle = "#21130a"), e.beginPath(), e.ellipse(o(0), r(-0.13), s * 0.016, s * 0.05, 0, 0, Math.PI * 2), e.fill();
  for (let u = 0; u < 2600; u++) {
    let d = n() * s,
      p = n() * s,
      f = 3 + n() * 5;
    (e.strokeStyle = n() < 0.5 ? "rgba(60,38,18,0.35)" : "rgba(205,165,115,0.22)"),
      (e.lineWidth = 0.8),
      e.beginPath(),
      e.moveTo(d, p),
      e.lineTo(d + (n() - 0.5) * 2, p - f),
      e.stroke();
  }
  let i = new K.CanvasTexture(t);
  (i.colorSpace = K.SRGBColorSpace), (i.anisotropy = 8);
  let h = document.createElement("canvas");
  h.width = h.height = s;
  let l = h.getContext("2d");
  l.drawImage(t, 0, 0), (l.globalCompositeOperation = "saturation"), (l.fillStyle = "#808080"), l.fillRect(0, 0, s, s);
  let c = new K.CanvasTexture(h);
  return (c.colorSpace = K.NoColorSpace), (on = { map: i, bump: c }), on;
}
import * as it from "three";
import { mergeGeometries as Xn } from "three/addons/utils/BufferGeometryUtils.js";
var cs = new it.Color(0.035, 0.035, 0.04),
  Fo = new it.Color(0.86, 0.86, 0.84),
  is = (s) => {
    s = s.index ? s.toNonIndexed() : s;
    for (let t of Object.keys(s.attributes)) ["position", "normal", "uv", "color"].includes(t) || s.deleteAttribute(t);
    if (
      (s.attributes.uv || s.setAttribute("uv", new it.Float32BufferAttribute(new Float32Array(s.attributes.position.count * 2), 2)),
      !s.attributes.color)
    ) {
      let t = new Float32Array(s.attributes.position.count * 3).fill(1);
      s.setAttribute("color", new it.BufferAttribute(t, 3));
    }
    return s;
  },
  Rs = (s, t, e = [0, 0, 0]) =>
    s.applyMatrix4(
      new it.Matrix4().compose(new it.Vector3(...t), new it.Quaternion().setFromEuler(new it.Euler(...e)), new it.Vector3(1, 1, 1)),
    ),
  nn = null;
function Ji() {
  if (nn) return nn;
  let s = ee({
      color: 16777215,
      vertexColors: !0,
      roughness: 0.5,
      clearcoat: 0.25,
      clearcoatRoughness: 0.4,
      hair: 0.5,
      sheenColor: 10132128,
      relief: { mode: "grain", scale: 160, strength: 0.4 },
    }),
    t = Jt({ rx: 0.11, ry: 0.11, rz: 0.1, w: 24, h: 16, noiseAmp: 0 });
  he(t, (g, T) => T.copy(cs).lerp(Fo, Rt(0.06, 0.1, g.y) * 0.8));
  let e = Jt({ rx: 0.11, ry: 0.14, rz: 0.19, w: 44, h: 30, noiseAmp: 0.015, seed: 4 });
  he(e, (g, T) =>
    T.copy(cs).lerp(
      Fo,
      (g.y > 0.05 ? 1 - Rt(0.016, 0.026, Math.abs(g.x)) : 0) * Rt(-0.2, 0, g.z) + (g.y < -0.04 && Math.abs(g.z) < 0.07 ? 0.6 : 0),
    ),
  );
  let n = Xn([is(e), is(Rs(t, [0, -0.06, 0.23]))]),
    o = Jt({
      rx: 0.062,
      ry: 0.07,
      rz: 0.5,
      w: 28,
      h: 18,
      noiseAmp: 0.01,
      seed: 6,
      deform: (g) => {
        if (g.z < -0.2) {
          let T = 1 + (g.z + 0.2) * 1.2;
          (g.x *= T), (g.y *= T);
        }
      },
    });
  he(o, (g, T) => {
    let R = ((0.48 - g.z) / 0.12) % 1;
    T.copy(cs), R < 0.22 && g.y < 0.02 && T.copy(Fo), R < 0.12 && Math.abs(g.x) > 0.05 && T.lerp(Fo, 0.7);
  });
  let r = new it.MeshPhysicalMaterial({ color: 723208, roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.25 });
  os(r, { mode: "grain", scale: 900, strength: 0.45 });
  let a = Xn([-1, 1].map((g) => is(Rs(Jt({ rx: 0.07, ry: 0.1, rz: 0.08, w: 20, h: 14, noiseAmp: 0 }), [0.05 * g, -0.06, 0.26])))),
    i = rs(
      [new it.Vector3(0, 0, 0), new it.Vector3(0, -0.06, 0.18), new it.Vector3(0, -0.14, 0.42), new it.Vector3(0, -0.2, 0.56)],
      0.012,
      0.006,
      20,
      6,
    ),
    h = [is(Rs(i, [0, -0.12, 0.3]))];
  for (let g of [-1, 1]) {
    let T = rs([new it.Vector3(0, 0, 0), new it.Vector3(0, -0.02, 0.06), new it.Vector3(0, -0.05, 0.12)], 0.013, 0.009, 10, 6);
    he(T, (v, E) => E.copy(cs).lerp(Fo, v.z > 0.09 ? 1 : 0)), h.push(is(Rs(T, [0.02 * g, -0.12, 0.3], [0, 0.15 * g, 0])));
    let R = rs(
      [new it.Vector3(0, 0, 0), new it.Vector3(0, 0.06, 0.12), new it.Vector3(0, 0.08, 0.26), new it.Vector3(0, 0.05, 0.38)],
      0.008,
      0.003,
      18,
      5,
    );
    h.push(is(Rs(R, [0.03 * g, -0.02, 0.31], [0, 0.35 * g, 0])));
  }
  for (let g of h) (!g.attributes.color || g.attributes.color.array.every((T) => T === 1)) && he(g, (T, R) => R.copy(cs));
  let l = Xn(h),
    c = ee({ color: 16777215, vertexColors: !0, roughness: 0.45, clearcoat: 0.2, hair: 0.4, sheenColor: 7368824 }),
    u = ee({
      color: 16777215,
      vertexColors: !0,
      roughness: 0.48,
      clearcoat: 0.2,
      hair: 0.4,
      sheenColor: 9079442,
      relief: { mode: "hair", scale: 90, strength: 0.3 },
    }),
    d = new it.Shape();
  d.moveTo(0, 0),
    d.bezierCurveTo(0.25, 0.06, 0.6, 0.09, 0.82, 0.03),
    d.bezierCurveTo(0.86, -0.02, 0.6, -0.08, 0.3, -0.06),
    d.bezierCurveTo(0.12, -0.05, 0.03, -0.02, 0, 0);
  let p = new it.ShapeGeometry(d, 16),
    f = p.attributes.position,
    m = p.attributes.uv;
  for (let g = 0; g < f.count; g++) m.setXY(g, f.getX(g) / 0.85, 0.5 + f.getY(g) / 0.18);
  p.computeVertexNormals(), Go(p);
  let b = Ls({ tint: "rgba(225,228,240,0.42)", vein: "rgba(40,40,46,0.9)", seed: 41, cells: 3 }),
    S = new it.MeshStandardMaterial({ map: b, transparent: !0, side: it.DoubleSide, depthWrite: !1, roughness: 0.2, opacity: 0.8 }),
    M = S.clone();
  return (
    (M.opacity = 0.28),
    Cu(s, { scale: 40, bump: 0.0014, tone: 0.24, key: "mq" }),
    Cu(u, { scale: 70, bump: 0.0008, tone: 0.2, key: "mql" }),
    (nn = { body: s, bodyGeo: n, abGeo: o, eyeGeo: a, eyeMat: r, mouthGeo: l, dark: c, legMat: u, wingGeo: p, wingMat: S, ghostMat: M }),
    nn
  );
}
var Hs = class {
  constructor({ scale: t = 1, shadows: e = !1, seed: n = 1 } = {}) {
    let o = Ji();
    (this.seed = n),
      (this.group = new it.Group()),
      (this.body = new it.Group()),
      this.group.add(this.body),
      this.group.scale.setScalar(t),
      (this.scale = t);
    let r = (i, h, l, c) => {
      let u = new it.Mesh(i, h);
      return l && u.position.set(...l), c && u.rotation.set(...c), this.body.add(u), u;
    };
    r(o.bodyGeo, o.body),
      r(o.eyeGeo, o.eyeMat),
      r(o.mouthGeo, o.dark),
      (this.abdomen = r(o.abGeo, o.body, [0, -0.1, -0.6], [0.32, 0, 0])),
      (this.wings = []);
    for (let i of [-1, 1]) {
      let h = new it.Group();
      h.position.set(0.1 * i, 0.12, 0.08), this.body.add(h);
      let l = [o.wingMat, o.ghostMat, o.ghostMat].map((c) => {
        let u = new it.Group(),
          d = new it.Mesh(o.wingGeo, c);
        return (d.scale.x = i), (d.rotation.x = Math.PI / 2), (d.renderOrder = 2), u.add(d), h.add(u), u;
      });
      this.wings.push({ sx: i, holders: l });
    }
    (this.legs = []),
      (this.legTubes = new Mo(Array(6).fill({ spans: [4, 5, 4, 4] }), o.legMat, { radial: 6 })),
      (this.legTubes.mesh.castShadow = e),
      this.body.add(this.legTubes.mesh);
    let a = [
      { z: 0.12, len: [0.45, 0.5, 0.65], f: 0.4 },
      { z: 0.02, len: [0.5, 0.55, 0.7], f: 0.05 },
      { z: -0.08, len: [0.55, 0.62, 0.85], f: -0.4 },
    ];
    for (let i of [-1, 1])
      for (let h of a)
        this.legs.push({ sx: i, d: h, hip: new it.Vector3(0.06 * i, -0.12, h.z), pts: [0, 1, 2, 3, 4].map(() => new it.Vector3()) });
    (this.bandFns = [!1, !0].map((i) => (h, l, c) => {
      if ((c.copy(cs), h === 1 && l < 0.07 && c.copy(Fo), h >= 2)) {
        let u = (h - 2 + l) / 2,
          d = i ? 0.11 : 0.06;
        for (let p of [0, 0.3, 0.55, 0.78]) u > p && u < p + d && c.copy(Fo);
      }
    })),
      (this.yaw = 0),
      (this.vel = new it.Vector3()),
      (this.prev = new it.Vector3());
  }
  addTo(t) {
    t.add(this.group);
  }
  update(t, e, n = 1, o = 0, r = null) {
    let a = this.group;
    if (
      (this.vel.subVectors(a.position, this.prev).divideScalar(Math.max(t, 0.001)),
      this.prev.copy(a.position),
      Math.hypot(this.vel.x, this.vel.z) > 0.05 * this.scale)
    ) {
      let d = Math.atan2(this.vel.x, this.vel.z) - this.yaw;
      (d = Math.atan2(Math.sin(d), Math.cos(d))), (this.yaw += d * (1 - Math.exp(-2 * t)));
    }
    a.rotation.set(0, 0, 0),
      a.rotateY(this.yaw),
      a.rotateX(-0.25 + Ht(e * 0.9, this.seed) * 0.12),
      a.rotateZ(Ht(e * 1.3, this.seed + 5) * 0.15),
      o > 0 && r && a.quaternion.slerp(r, o),
      (this.abdomen.rotation.x = 0.32 + Math.sin(e * 2.2 + this.seed) * 0.04);
    let h = 31 * n + 0.3,
      l = 1 - o;
    for (let u of this.wings)
      u.holders.forEach((d, p) => {
        let f = e * h * Math.PI * 2 - p * 0.7 + this.seed;
        d.rotation.set(0, 0, 0),
          d.rotateY(u.sx * ((0.35 + Math.sin(f) * 0.9) * l + 1.5 * o)),
          d.rotateZ(u.sx * ((0.2 + Math.cos(f) * 0.5) * l + 0.06 * o)),
          (d.visible = p === 0 || o < 0.5);
      });
    let c = this._kv || (this._kv = [new it.Vector3(), new it.Vector3(), new it.Vector3()]);
    this.legTubes.begin();
    for (let u of this.legs) {
      let { sx: d, d: p } = u,
        f = Ht(e * 1.4 + p.z * 5, this.seed + 20 + p.z * 7) * 0.08,
        m = c[0].set(d * (0.22 + Math.abs(p.f) * 0.1), -0.12 - 0.35, p.z + p.f * 0.35),
        b = c[1].set(d * 0.3, -0.55 - 0.25 + f, p.z + p.f * 0.6 - 0.25),
        S = c[2].set(d * 0.28, -0.65 - 0.6 + f * 2, p.z + p.f * 0.5 - 0.75);
      if ((p.f < 0 && ((S.y = -0.2 + f), (S.z = p.z - 1.25), (b.y = -0.5), (b.z = p.z - 0.55)), o > 0)) {
        let g = p.f < 0,
          T = g ? [d * 0.3, 0.12, p.z - 0.3] : [d * 0.3, -0.05, p.z + p.f * 0.45],
          R = g ? [d * 0.42, 0.28, p.z - 0.75] : [d * 0.52, -0.3, p.z + p.f * 0.9],
          v = g ? [d * 0.36, 0.42, p.z - 1.2] : [d * 0.62, -0.42, p.z + p.f * 1.35 + 0.05];
        m.lerp(new it.Vector3(...T), o), b.lerp(new it.Vector3(...R), o), S.lerp(new it.Vector3(...v), o);
      }
      let M = u.pts;
      M[0].copy(u.hip),
        M[1].copy(m),
        M[2].copy(b),
        M[3].copy(b).lerp(S, 0.45),
        (M[3].y += 0.03 * (1 - o)),
        M[4].copy(S),
        this.legTubes.limb(M, [0.017, 0.013, 0.009, 0.006, 0.0035], {
          swell: 0.06,
          pinch: 0.12,
          colorFn: this.bandFns[p.f < 0 ? 1 : 0],
          tipLen: 0.01,
        });
    }
    this.legTubes.end();
  }
};
import * as mt from "three";
import { mergeGeometries as t0 } from "three/addons/utils/BufferGeometryUtils.js";
var Ie = { body: 8010786, bodyDark: 4858900, scutum: 4925978, spot: 15260868, leg: 6961698, legDark: 3808786, mouth: 5911074 };
function ls(s, t) {
  let e = s.attributes.position,
    n = new Float32Array(e.count * 3),
    o = new mt.Color();
  for (let r = 0; r < e.count; r++) t(o, e.getX(r), e.getY(r), e.getZ(r), r), n.set([o.r, o.g, o.b], r * 3);
  return s.setAttribute("color", new mt.BufferAttribute(n, 3)), s.attributes.uv && s.deleteAttribute("uv"), s;
}
function e0({ seed: s = 3, legs: t = !0 } = {}) {
  let e = xt(s),
    n = [],
    o = 0.38,
    r = 0.24,
    a = 0.08,
    i = new mt.SphereGeometry(1, 28, 16),
    h = i.attributes.position;
  for (let p = 0; p < h.count; p++) {
    let f = h.getX(p),
      m = h.getY(p),
      b = h.getZ(p),
      S = 1 + 0.12 * -b;
    (f *= (r / 2) * S), (b *= o / 2), (m *= m > 0 ? a * 0.55 : a * 0.45);
    let M = Math.atan2(f, -b);
    if (b < -o * 0.18) {
      let g = 0.5 + 0.5 * Math.cos(M * 11),
        T = Math.min(1, (-b - o * 0.18) / (o * 0.3));
      (f *= 1 - 0.04 * g * T), (b *= 1 - 0.04 * g * T);
    }
    h.setXYZ(p, f, m, b);
  }
  ls(i, (p, f, m, b) => {
    let S = m > 0 && b > -o * 0.04 && Math.abs(f) < r * 0.42 * (0.6 + 0.4 * Math.min(1, (b + o * 0.04) / (o * 0.2))),
      M = m > 0 && Math.hypot(f / 0.019, (b + o * 0.01) / 0.021) < 1,
      g = m > 0 && b < -o * 0.2 && Math.abs(Math.sin(Math.atan2(f, -b) * 5.5)) < 0.12;
    p.set(M ? Ie.spot : S ? Ie.scutum : g ? Ie.bodyDark : Ie.body),
      !S && !M && p.lerp(new mt.Color(Ie.bodyDark), 0.15 + (e() - 0.5) * 0.1 + (m < 0 ? 0.25 : 0));
  }),
    n.push(i);
  let l = new mt.SphereGeometry(1, 12, 8);
  l.scale(0.038, 0.017, 0.03), l.translate(0, 0.006, o / 2 + 0.012), n.push(ls(l, (p) => p.set(Ie.mouth)));
  for (let p of [-1, 1]) {
    let f = new mt.CapsuleGeometry(0.011, 0.07, 3, 6);
    f.rotateX(Math.PI / 2), f.translate(p * 0.018, 0.004, o / 2 + 0.07), n.push(ls(f, (m) => m.set(Ie.mouth)));
  }
  let c = new mt.CapsuleGeometry(0.008, 0.06, 3, 5);
  c.rotateX(Math.PI / 2), c.translate(0, -0.004, o / 2 + 0.07), n.push(ls(c, (p) => p.set(Ie.legDark)));
  let u = [
    {
      a: 0.42,
      len: 0.4,
      path: [
        [0.3, 0.06, 0.25],
        [0.55, 0.16, 0.55],
        [0.75, 0.24, 0.95],
      ],
    },
    {
      a: 1.05,
      len: 0.3,
      path: [
        [0.5, 0.08, 0.15],
        [0.8, -0.02, 0.1],
        [0.7, -0.16, -0.05],
      ],
    },
    {
      a: 1.75,
      len: 0.3,
      path: [
        [0.5, 0.08, -0.05],
        [0.75, -0.04, -0.12],
        [0.45, -0.18, -0.15],
      ],
    },
    {
      a: 2.35,
      len: 0.34,
      path: [
        [0.45, 0.07, -0.2],
        [0.6, -0.04, -0.45],
        [0.3, -0.18, -0.55],
      ],
    },
  ];
  for (let p of t ? [-1, 1] : [])
    u.forEach(({ a: f, len: m, path: b }, S) => {
      let M = new mt.Vector3(p * 0.06 * Math.sin(f), -0.025, o * 0.2 - S * 0.04),
        g = [M, ...b.map(([k, A, _]) => new mt.Vector3(M.x + p * k * m, M.y + A * m, M.z + _ * m))],
        T = new mt.CatmullRomCurve3(g, !1, "catmullrom", 0.15),
        R = 18,
        v = 6,
        E = new mt.TubeGeometry(T, R, 0.017, 5, !1),
        w = E.attributes.position;
      for (let k = 0; k <= R; k++) {
        let A = k / R,
          _ = T.getPoint(A),
          q = (1 - A * 0.45) * (1 + 0.12 * Math.sin(A * Math.PI * 3)) * (Math.abs(A - 0.34) < 0.03 || Math.abs(A - 0.67) < 0.03 ? 0.8 : 1);
        for (let L = 0; L < v; L++) {
          let z = k * v + L,
            G = new mt.Vector3().fromBufferAttribute(w, z).sub(_).multiplyScalar(q).add(_);
          w.setXYZ(z, G.x, G.y, G.z);
        }
      }
      n.push(
        ls(E, (k, A, _, q, L) => {
          let z = Math.floor(L / v) / R;
          k.set(Ie.leg).lerp(new mt.Color(Ie.legDark), Math.abs(z - 0.34) < 0.04 || Math.abs(z - 0.67) < 0.04 || z > 0.9 ? 0.6 : 0.08);
        }),
      );
    });
  let d = t0(n);
  return d.computeVertexNormals(), d;
}
var rn = class {
  constructor({ center: t, radius: e = 3.5, speed: n = 0.45, scale: o = 1.35, seed: r = 3 } = {}) {
    (this.center = new mt.Vector3(...t)), (this.radius = e), (this.speed = n), (this.scale = o), (this.group = new mt.Group());
    let a = Cu(new mt.MeshPhysicalMaterial({ vertexColors: !0, roughness: 0.46, clearcoat: 0.45, clearcoatRoughness: 0.32, sheen: 0.2, sheenRoughness: 0.6, sheenColor: new mt.Color(13402979) }), { scale: 46, bump: 0.0016, tone: 0.3, key: "tick" });
    (this.body = new mt.Mesh(e0({ seed: r, legs: !1 }), a)),
      (this.body.userData.noOcclude = !0),
      (this.root = new mt.Group()),
      this.root.scale.setScalar(o),
      this.root.add(this.body),
      this.group.add(this.root),
      (this.legs = []);
    let i = 0.38,
      h = 0.08,
      l = -0.085,
      c = [
        [0.55, 0.2],
        [1.15, 0.17],
        [1.85, 0.17],
        [2.4, 0.2],
      ];
    for (let u of [-1, 1])
      c.forEach(([d, p], f) => {
        let m = new mt.Vector3(u * 0.055 * Math.sin(d), -0.02, i * 0.2 - f * 0.04),
          b = new mt.Vector3(u * Math.sin(d), 0, Math.cos(d)),
          S = b
            .clone()
            .multiplyScalar(p * 0.32)
            .add(new mt.Vector3(0, 0.05, 0)),
          M = b
            .clone()
            .multiplyScalar(p * 0.68)
            .add(new mt.Vector3(0, 0.035, 0)),
          g = b
            .clone()
            .multiplyScalar(p)
            .add(new mt.Vector3(0, l - m.y, 0)),
          T = new mt.CatmullRomCurve3([new mt.Vector3(), S, M, g], !1, "catmullrom", 0.2),
          R = 16,
          v = 7,
          E = new mt.TubeGeometry(T, R, 0.0155, 6, !1),
          w = E.attributes.position;
        for (let _ = 0; _ <= R; _++) {
          let q = _ / R,
            L = T.getPoint(q),
            z = (1 - q * 0.4) * (Math.abs(q - 0.34) < 0.03 || Math.abs(q - 0.67) < 0.03 ? 0.8 : 1);
          for (let G = 0; G < v; G++) {
            let O = _ * v + G,
              U = new mt.Vector3().fromBufferAttribute(w, O).sub(L).multiplyScalar(z).add(L);
            w.setXYZ(O, U.x, U.y, U.z);
          }
        }
        ls(E, (_, q, L, z, G) => {
          let O = Math.floor(G / v) / R;
          _.set(Ie.leg).lerp(new mt.Color(Ie.legDark), Math.abs(O - 0.34) < 0.04 || Math.abs(O - 0.67) < 0.04 || O > 0.9 ? 0.6 : 0.08);
        }),
          E.computeVertexNormals();
        let k = new mt.Group();
        k.position.copy(m);
        let A = new mt.Mesh(E, a);
        (A.userData.noOcclude = !0),
          k.add(A),
          this.root.add(k),
          this.legs.push({ pivot: k, phase: (f % 2 === 0) == u < 0 ? 0 : Math.PI, side: u });
      });
    this.root.position.y = 0.085 * o;
  }
  update(t) {
    let e = (t * this.speed) / this.radius,
      n = Math.cos(e) * this.radius,
      o = Math.sin(e) * this.radius;
    this.group.position.set(this.center.x + n, this.center.y, this.center.z + o), (this.group.rotation.y = -e);
    let r = t * 5.2;
    for (let a of this.legs) {
      let i = r + a.phase,
        h = Math.sin(i),
        l = Math.max(0, Math.cos(i));
      a.pivot.rotation.set(0, a.side * h * 0.28, a.side * l * 0.22);
    }
    this.root.position.y = 0.085 * this.scale + Math.abs(Math.sin(r)) * 0.006;
  }
};
import * as Vt from "three";
import { mergeGeometries as o0 } from "three/addons/utils/BufferGeometryUtils.js";
var s0 = new Vt.Vector3(0, 1, 0);
function n0(s = 1) {
  let t = [],
    e = (c) => Math.max(5, Math.round(c * s)),
    n = (c, u) => ((c.userData.id = u), c),
    o = Jt({
      rx: 0.064,
      ry: 0.044,
      rz: 0.068,
      w: e(20),
      h: e(14),
      noiseAmp: 0,
      deform: (c) => {
        (c.x *= 1 - 0.28 * Math.max(0, c.z / 0.068)), c.z < -0.03 && Math.abs(c.x) < 0.02 && c.y > 0 && (c.z += 0.008);
      },
    });
  o.translate(0, 0.004, 0.175), t.push(n(o, 0));
  for (let c of [-1, 1]) {
    let u = new Vt.SphereGeometry(0.014, 8, 6);
    u.scale(0.8, 1, 1.15), u.translate(0.058 * c, 0.012, 0.17), t.push(n(u, 3));
    let d = Jt({
      rx: 0.022,
      ry: 0.008,
      rz: 0.03,
      w: e(8),
      h: e(6),
      noiseAmp: 0,
      deform: (p) => {
        p.x *= 1 - 0.5 * Math.max(0, p.z / 0.03);
      },
    });
    d.rotateY(-0.65 * c), d.translate(0.022 * c, -0.012, 0.248), t.push(n(d, 4));
  }
  let r = Jt({
    rx: 0.036,
    ry: 0.04,
    rz: 0.075,
    w: e(18),
    h: e(12),
    noiseAmp: 0,
    deform: (c) => {
      c.y > 0 && (c.y *= 1.15 + 0.25 * Math.exp(-(((c.z - 0.035) / 0.03) ** 2)) - 0.35 * Math.exp(-(((c.z + 0.01) / 0.015) ** 2))),
        c.z > 0.04 && (c.x *= 1.12);
    },
  });
  r.translate(0, 0.012, 0.052), t.push(n(r, 1));
  let a = new Vt.SphereGeometry(0.02, 10, 8);
  a.scale(1, 1.45, 0.62), a.translate(0, 0.02, -0.04), t.push(n(a, 1));
  let i = new Vt.CylinderGeometry(0.008, 0.008, 0.05, 6, 1, !0);
  i.rotateX(Math.PI / 2), i.translate(0, 0.004, -0.035), t.push(n(i, 1));
  let h = Jt({
    rx: 0.074,
    ry: 0.064,
    rz: 0.1,
    w: e(22),
    h: e(16),
    noiseAmp: 0,
    deform: (c) => {
      let u = (0.1 - c.z) / 0.05;
      if (u > 0.4 && u < 3.6) {
        let d = u % 1,
          p = 1 + 0.035 * (d - 0.5) * (d < 0.92 ? 1 : -6);
        (c.x *= p), (c.y *= p);
      }
    },
  });
  h.translate(0, 0.018, -0.155), t.push(n(h, 2));
  for (let c of t) for (let u of Object.keys(c.attributes)) ["position", "normal", "uv"].includes(u) || c.deleteAttribute(u);
  let l = t.map((c) => {
    let u = c.index ? c.toNonIndexed() : c;
    return (u.userData.id = c.userData.id), u;
  });
  for (let c of l)
    he(c, (u, d) => {
      let p = c.userData.id;
      if (p === 3) {
        d.setRGB(0.05, 0.04, 0.035);
        return;
      }
      if (p === 4) {
        d.setRGB(0.22, 0.1, 0.05);
        return;
      }
      d.setRGB(0.13, 0.065, 0.04),
        p === 2 && (d.setRGB(0.075, 0.048, 0.035), ((0.1 - (u.z + 0.155)) / 0.05) % 1 > 0.86 && d.multiplyScalar(0.55));
    });
  return o0(l, !1);
}
var an = class {
  constructor({
    count: t = 60,
    trail: e,
    seed: n = 3,
    shadows: o = !0,
    scale: r = 1,
    scouts: a = 6,
    scoutArea: i = null,
    detail: h = 1,
  } = {}) {
    (this.rnd = xt(n)), (this.trail = e), (this.scale = r);
    let l = ee({
        color: 16777215,
        vertexColors: !0,
        roughness: 0.5,
        clearcoat: 0.18,
        clearcoatRoughness: 0.35,
        hair: 0.3,
        sheenColor: 9071184,
        relief: { mode: "grain", scale: 420, strength: 0.5 },
      }),
      c = ee({ color: 3809812, roughness: 0.42, clearcoat: 0.25, hair: 0.3, sheenColor: 9071184 });
    (this.bodies = new Vt.InstancedMesh(n0(h), l, t)), (this.legs = new Vt.InstancedMesh(wa(0.009, 0.0065, 5, 1), c, t * 24));
    for (let d of [this.bodies, this.legs]) d.instanceMatrix.setUsage(Vt.DynamicDrawUsage), (d.frustumCulled = !1), (d.castShadow = o);
    (this.group = new Vt.Group()), this.group.add(this.bodies, this.legs), (this.ants = []);
    let u = e.curve.getLength();
    this.trailLen = u;
    for (let d = 0; d < t; d++) {
      let p = d < a && i;
      if (
        (this.ants.push({
          s: this.rnd(),
          dir: this.rnd() < 0.62 ? 1 : -1,
          speed: (0.9 + this.rnd() * 0.6) * r,
          lane: (this.rnd() - 0.5) * 0.9 * r,
          phase: this.rnd() * 10,
          pause: 0,
          seed: this.rnd() * 100,
          scout: p,
          pos: new Vt.Vector3(),
          heading: this.rnd() * Math.PI * 2,
          dist: 0,
          fwd: new Vt.Vector3(0, 0, 1),
          up: new Vt.Vector3(0, 1, 0),
        }),
        p)
      ) {
        let f = this.ants[d];
        f.pos.set(i.x + (this.rnd() - 0.5) * i.w, i.y || 0, i.z + (this.rnd() - 0.5) * i.d), (f.area = i);
      }
    }
    (this._m = new Vt.Matrix4()),
      (this._mb = new Vt.Matrix4()),
      (this._q = new Vt.Quaternion()),
      (this._p = new Vt.Vector3()),
      (this._t = new Vt.Vector3()),
      (this._n = new Vt.Vector3()),
      (this._side = new Vt.Vector3()),
      (this._basis = new Vt.Matrix4()),
      (this._k = new Vt.Vector3()),
      (this._f = new Vt.Vector3()),
      (this._a = new Vt.Vector3()),
      (this._d = new Vt.Vector3()),
      (this._s3 = new Vt.Vector3());
  }
  update(t, e, n = null, o = 1) {
    t = Math.min(t, 1 / 20) * o;
    let { curve: r, normalAt: a } = this.trail,
      i = this.scale,
      h = 0;
    for (let l = 0; l < this.ants.length; l++) {
      let c = this.ants[l];
      c.pause > 0 ? (c.pause -= t) : this.rnd() < t * 0.08 && (c.pause = 0.3 + this.rnd() * 0.9);
      let u = c.pause > 0 ? 0 : c.speed * (0.85 + 0.3 * Ht(e * 0.6 + c.seed, 3));
      if ((n && c.pos.distanceToSquared(n) < (3 * i) ** 2 && ((u *= 1.8), (c.pause = 0)), (c.dist += u * t), c.scout)) {
        c.heading += Ht(e * 0.8 + c.seed, 7) * t * 2.4;
        let m = c.area,
          b = m.x - c.pos.x,
          S = m.z - c.pos.z;
        if (Math.abs(b) > m.w * 0.5 || Math.abs(S) > m.d * 0.5) {
          let g = Math.atan2(b, S) - c.heading;
          (g = Math.atan2(Math.sin(g), Math.cos(g))), (c.heading += g * t * 2);
        }
        c.fwd.set(Math.sin(c.heading), 0, Math.cos(c.heading)), c.pos.addScaledVector(c.fwd, u * t), c.up.set(0, 1, 0);
      } else {
        (c.s += (c.dir * u * t) / this.trailLen),
          c.s > 1 && (c.s -= 1),
          c.s < 0 && (c.s += 1),
          r.getPointAt(c.s, this._p),
          r.getTangentAt(c.s, this._t).multiplyScalar(c.dir),
          a(this._p, this._n),
          this._side.crossVectors(this._t, this._n).normalize();
        let m = c.lane + Ht(e * 0.5 + c.seed, 11) * 0.35 * i + (c.dir < 0 ? 0.25 * i : -0.25 * i);
        c.pos.copy(this._p).addScaledVector(this._side, m),
          c.fwd.copy(this._t).addScaledVector(this._n, -this._t.dot(this._n)).normalize(),
          c.fwd.addScaledVector(this._side, Ht(e * 1.5 + c.seed, 13) * 0.25).normalize(),
          c.up.copy(this._n);
      }
      this._side.crossVectors(c.up, c.fwd).normalize();
      let d = this._n.crossVectors(c.fwd, this._side).normalize();
      this._basis.makeBasis(this._side, d, c.fwd);
      let p = Math.abs(Math.sin(c.dist * 14)) * 0.006 * i;
      this._p.copy(c.pos).addScaledVector(d, 0.085 * i + p),
        this._basis.setPosition(this._p),
        this._mb.copy(this._basis).scale(this._t.set(i, i, i)),
        this.bodies.setMatrixAt(l, this._mb);
      let f = (c.dist * 9) / i;
      for (let m = 0; m < 6; m++) {
        let b = m < 3 ? 1 : -1,
          S = m % 3,
          M = (S + (b > 0 ? 0 : 1)) % 2,
          g = f + M * Math.PI,
          T = Math.sin(g) * 0.06,
          R = Math.max(0, Math.cos(g)) * 0.03,
          v = [0.075, 0.05, 0.025][S],
          E = [0.13, 0, -0.15][S],
          w = this._t.set(0.03 * b, -0.012, v),
          k = this._k.set(0.12 * b, 0.055 + R, v + E * 0.45 + T * 0.5),
          A = this._a.set(0.19 * b, -0.07 + R * 0.8, v + E * 0.85 + T * 0.9),
          _ = this._f.set(0.235 * b, -0.085 + R * 0.5, v + E * 1.15 + T + (S === 2 ? -0.03 : S === 0 ? 0.02 : 0));
        w.applyMatrix4(this._mb),
          k.applyMatrix4(this._mb),
          A.applyMatrix4(this._mb),
          _.applyMatrix4(this._mb),
          this._setSeg(h++, w, k, 1.05),
          this._setSeg(h++, k, A, 0.85),
          this._setSeg(h++, A, _, 0.6);
      }
      for (let m of [-1, 1]) {
        let b = Ht(e * 3 + c.seed + m, 17) * 0.05,
          S = this._t.set(0.018 * m, 0.02, 0.215),
          M = this._k.set(0.075 * m, 0.075, 0.2),
          g = this._a.set(0.1 * m + b * 0.5, 0.07, 0.29 + b * 0.5),
          T = this._f.set(0.115 * m + b, 0.035, 0.37 + b);
        S.applyMatrix4(this._mb),
          M.applyMatrix4(this._mb),
          g.applyMatrix4(this._mb),
          T.applyMatrix4(this._mb),
          this._setSeg(h++, S, M, 0.62),
          this._setSeg(h++, M, g, 0.5),
          this._setSeg(h++, g, T, 0.62);
      }
    }
    (this.bodies.instanceMatrix.needsUpdate = !0), (this.legs.instanceMatrix.needsUpdate = !0);
  }
  _setSeg(t, e, n, o = 1) {
    let r = this._d.subVectors(n, e),
      a = r.length() || 1e-4;
    r.multiplyScalar(1 / a), this._q.setFromUnitVectors(s0, r);
    let i = this.scale * o,
      h = 0.004 * this.scale;
    this.legs.setMatrixAt(t, this._m.compose(this._s3.copy(e).addScaledVector(r, -h), this._q, this._d.set(i, a + h * 2, i)));
  }
};
var Ra = {
  recluse: [0.08, 0.112],
  cellar: [0.14],
  funnel: [0.192],
  wasps: [0.262, 0.315],
  mosquito: [0.458, 0.537],
  tick: [0.458],
  larvae: [0.537],
  ants: [0.612, 0.632, 0.672, 0.684],
};
function Ha(s, t, e, n) {
  let o = [],
    r = [],
    a = new Q.Vector3(),
    i = new Q.Vector3(),
    h = new Q.Vector3();
  for (let c = 0; c <= e; c++) {
    let u = c / e;
    s.getPointAt(u, a), s.getTangentAt(u, i), h.set(-i.z, 0, i.x).normalize();
    let d = t * (0.4 + n() * 0.9) * Math.sin((Math.min(1, u * 8, (1 - u) * 8) * Math.PI) / 2 + 0.2),
      p = (n() - 0.5) * t * 0.8;
    if (
      (o.push(
        a.x + h.x * (d / 2 + p),
        Gt.top + 0.01,
        a.z + h.z * (d / 2 + p),
        a.x - h.x * (d / 2 - p),
        Gt.top + 0.01,
        a.z - h.z * (d / 2 - p),
      ),
      c < e)
    ) {
      let f = c * 2;
      r.push(f, f + 1, f + 2, f + 1, f + 3, f + 2);
    }
  }
  let l = new Q.BufferGeometry();
  return l.setAttribute("position", new Q.Float32BufferAttribute(o, 3)), l.setIndex(r), l.computeVertexNormals(), l;
}
var r0 = () => new Promise((s) => requestAnimationFrame(() => s()));
function a0(s, t) {
  if (t >= 0.72) return s;
  let e = Math.min(1.4, 0.72 / t);
  return (2 * Math.atan(Math.tan((s * Math.PI) / 360) * e) * 180) / Math.PI;
}
function i0(s, t) {
  if (s === 1 || t >= 0.72) return 1;
  let e = Math.min(1, (0.72 - t) / 0.26);
  return 1 + (s - 1) * e;
}
var cn = class {
  constructor(t) {
    (this.engine = t),
      (this.scene = t.scene),
      (this.camera = t.camera),
      (this.path = new Us(po, Br)),
      (this.sample = { pos: [0, 0, 0], look: [0, 0, 0], fov: 32, r: 1, params: {} }),
      (this.pointer = new Q.Vector2()),
      (this.shift = { x: 0, y: 0 }),
      (this.hoverGroup = null),
      (this.ray = new Q.Raycaster()),
      (this._v = new Q.Vector3()),
      (this._v2 = new Q.Vector3()),
      (this._v3 = new Q.Vector3()),
      (this._look = new Q.Vector3()),
      (this._r = new Q.Vector3()),
      (this._u = new Q.Vector3()),
      (this._f = new Q.Vector3()),
      (this._plane = new Q.Plane(new Q.Vector3(0, 1, 0), 0)),
      (this._att = new Q.Vector3());
  }
  async build(t = () => {}) {
    let e = this.engine.quality,
      n = this.scene,
      o = this.engine.renderer,
      r = 7,
      a = 0,
      i = async (w) => {
        t(++a / r, w), await r0();
      };
    (n.background = new Q.Color(329226)),
      (n.fog = new Q.FogExp2(Or(), 75e-6)),
      (this.sky = qn()),
      n.add(this.sky),
      (this.skyEnv = new gs(o, this.sky.material.uniforms, e.tier === "high" ? 128 : 64)),
      (n.environment = this.skyEnv.update(0, { force: !0 })),
      (n.environmentIntensity = 0.6),
      (this.light = Un(0)),
      await i("Sky"),
      (this.house = Kr(e)),
      n.add(this.house.group),
      (this.mergeStats = { house: en(this.house.group) }),
      await i("House"),
      (this.grounds = ua(e)),
      n.add(this.grounds.group),
      (this.mergeStats.grounds = en(this.grounds.group)),
      (this.delta = ta(e)),
      n.add(this.delta.group),
      (this.mergeStats.delta = en(this.delta.group));
    {
      let w = X,
        k = { center: [0, 0], half: [w.x1 + 5, w.z1 + 5], radius: 4 };
      (this.contacts = new Q.Group()),
        n.add(this.contacts),
        this.contacts.add(
          _o({ ...k, falloff: 38, strength: 0.5, y: 0.2 }),
          _o({ ...k, falloff: 26, strength: 0.42, y: Gt.top + 0.05, area: [Gt.x0, Gt.x1, Gt.z0, w.z0] }),
          _o({ ...k, falloff: 20, strength: 0.45, y: jt.slab.top + 0.05, area: [jt.slab.x0, w.x0, jt.slab.z0, jt.slab.z1] }),
          _o({ center: [Me.x, w.z1 + 77], half: [90, 77], radius: 3, falloff: 16, strength: 0.45 }),
          _o({ center: [w.x1 + 90, -220], half: [45, 45], radius: 3, falloff: 14, strength: 0.5 }),
          _o({
            center: [ut.bucket[0], ut.bucket[2]],
            half: [ut.bucketR - 2.5, ut.bucketR - 2.5],
            radius: ut.bucketR - 2.5,
            falloff: 7,
            strength: 0.55,
          }),
        ),
        (this.contacts.children[5].userData.keep = !0);
    }
    (this.bucket = pa(e, this.grounds.bulbs)),
      n.add(this.bucket.group),
      (this.landing = fa()),
      (this.landQuat = new Q.Quaternion().setFromRotationMatrix(
        new Q.Matrix4().makeBasis(
          new Q.Vector3().crossVectors(this.landing.n, new Q.Vector3(0, 1, 0)),
          this.landing.n,
          new Q.Vector3(0, 1, 0),
        ),
      )),
      await i("Grounds"),
      (this.hemi = new Q.HemisphereLight(11055826, 4864556, 1.7)),
      n.add(this.hemi),
      (this.glow = new Q.DirectionalLight(16752752, 1.3)),
      this.glow.position.copy(this.light.sunDir).multiplyScalar(5e3),
      n.add(this.glow);
    let h = this.house.lights;
    this.practicals = [];
    let l = (w, k, A) => {
      let _ = new Q.PointLight(16756848, k, A, 2);
      return _.position.copy(w), n.add(_), this.practicals.push({ l: _, base: k }), _;
    };
    l(h.front, 9e4, 1100),
      l(h.back, 9e4, 1100),
      l(new Q.Vector3(-310, 140, X.z1 + 60), 35e3, 600),
      l(new Q.Vector3(-330, 140, X.z0 - 60), 35e3, 600),
      l(new Q.Vector3(-560, 250, ut.fenceZ + 80), 12e4, 1400),
      l(new Q.Vector3(100, 250, ut.fenceZ + 80), 12e4, 1400),
      (this.key = new Q.SpotLight(16773344, 4, 0, 0.45, 0.7, 0)),
      (this.key.castShadow = e.shadows),
      this.key.shadow.mapSize.setScalar(e.shadowSize),
      (this.key.shadow.radius = 3),
      n.add(this.key, this.key.target),
      (this.nest = da()),
      this.nest.position.set(ce.pos[0], ce.pos[1] - 1.7, ce.pos[2]),
      this.nest.rotation.set(0.45, 0.5, -0.06),
      n.add(this.nest),
      (this.nestFill = new Q.PointLight(16757370, 5e3, 320, 2)),
      this.nestFill.position.set(ce.pos[0] + 120, ce.pos[1] - 95, ce.pos[2] - 60),
      n.add(this.nestFill),
      await i("Nest"),
      (this.spiderRoot = new Q.Group()),
      this.spiderRoot.position.set(0, jt.slab.top, 0),
      n.add(this.spiderRoot),
      (this.spider = new sn({ scale: 0.8, shadows: e.shadows, seed: 4 })),
      this.spider.addTo(this.spiderRoot);
    let c = jt.anchor;
    this.spider.center.set(c[0], c[2]),
      (this.spider.bounds = 4.5),
      this.spider.setPosition(c[0] - 2, c[2] + 1.5, 2.3),
      (this.wasp = new as({ scale: 0.72, shadows: e.shadows })),
      this.wasp.addTo(n),
      (this.wasp.wander = 0.7),
      (this.wasp.face = new Q.Vector3(...ce.pos)),
      (this.waspHome = new Q.Vector3()),
      this.waspAnchor(0.2, this.waspHome),
      this.wasp.setHome(this.waspHome),
      (this.colony3 = new tn(n, this.nest, { mobile: e.light || e.low, scale: 0.72 })),
      (this.hero = new Hs({ scale: 0.72, seed: 1, shadows: e.shadows })),
      this.hero.addTo(n),
      (this.tick = new rn({ center: [Qe.pos[0], 0, Qe.pos[2]], radius: 0.6, speed: 0.2, scale: 1.35 })),
      this.tick.update(0),
      n.add(this.tick.group),
      (this.swarm = []);
    let u = xt(17),
      [d, , p] = ut.bucket,
      f = e.low ? 5 : e.mobile ? 7 : 9;
    for (let w = 0; w < f; w++) {
      let k = new Hs({ scale: 0.55, seed: 10 + w });
      k.addTo(n);
      let A = w < 6,
        _ = A
          ? new Q.Vector3(d + (u() - 0.5) * 50, ut.bucketH + 10 + u() * 30, p + (u() - 0.5) * 50)
          : new Q.Vector3(-260 + u() * 220, 30 + u() * 50, -1150 - u() * 250);
      this.swarm.push({ mq: k, base: _, seed: w * 3.7 + 1, amp: A ? 14 : 40 });
    }
    await i("Insects"),
      this.engine.onDegrade((w) => {
        if (!(w < 3)) {
          for (let k of this.grounds.grass) k.mesh.count = Math.floor(k.mesh.count * 0.5);
          for (let k of this.swarm.splice(3)) k.mq.group.visible = !1;
        }
      });
    let m = X.z0,
      b = Gt.z0,
      S = [
        [108, 4, -630],
        [112, 4, -560],
        [121, 4, -538],
        [133, 4, -496],
        [146, 4, -470],
        [157, 4, -446],
        [166, 4, -424],
        [171, 4, -408],
      ],
      M = [
        [Ce[0][0] - 2.5, 2.25, Ce[0][2] - 7],
        [Ce[0][0] - 1.4, 1.75, Ce[0][2] - 3.6],
        ...Ce,
        [104.6, 1, b - 0.08],
        [104.8, 3, b - 0.05],
        [105.2, 4, b + 0.8],
        ...S,
        [172, 4.2, m - 0.6],
        [172.5, 6, m - 0.06],
        [173.2, 16, m - 0.06],
        [172.2, 28, m - 0.06],
        [173, 40, m - 0.06],
        [173.4, X.floor + 0.8, m - 0.06],
      ].map((w) => new Q.Vector3(...w)),
      g = new Q.CatmullRomCurve3(M, !1, "centripetal"),
      T = (w, k) => {
        let A = Q.MathUtils.clamp((w.z - (m - 1.5)) / 1.5, 0, 1) * Q.MathUtils.clamp((w.y - 4) / 0.8 + 0.3, 0, 1),
          _ =
            Q.MathUtils.clamp(1 - Math.abs(w.z - b) / 0.8, 0, 1) *
            Q.MathUtils.clamp((w.y - 0.25) / 0.5, 0, 1) *
            Q.MathUtils.clamp((4.1 - w.y) / 0.4, 0, 1),
          q = Math.max(A, _);
        return k.set(0, 1 - q, -q).normalize();
      };
    (this.colony = new an({
      scale: 1.6,
      count: Math.floor(280 * Math.max(0.55, e.density)),
      trail: { curve: g, normalAt: T },
      shadows: e.shadows && !e.low,
      detail: e.low ? 0.6 : e.mobile ? 0.5 : 1,
      scouts: 10,
      scoutArea: { x: 120, z: -520, w: 50, d: 60, y: Gt.top },
    })),
      n.add(this.colony.group),
      (this._antShadows = this.colony.bodies.castShadow);
    let R = S.map((w) => new Q.Vector3(...w).setY(Gt.top + 0.01)),
      v = new Q.CatmullRomCurve3(R, !1, "centripetal"),
      E = new Q.MeshStandardMaterial({ color: 723208, roughness: 1, polygonOffset: !0, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    (this.cracks = new Q.Group()), n.add(this.cracks), this.cracks.add(new Q.Mesh(Ha(v, 0.22, 400, u), E));
    for (let w = 0; w < 7; w++) {
      let k = v.getPointAt(0.08 + u() * 0.84),
        A = new Q.CatmullRomCurve3([
          k,
          k.clone().add(new Q.Vector3((u() - 0.5) * 6, 0, (u() - 0.5) * 6)),
          k.clone().add(new Q.Vector3((u() - 0.5) * 16, 0, (u() - 0.5) * 16)),
        ]);
      this.cracks.add(new Q.Mesh(Ha(A, 0.08, 60, u), E));
    }
    await i("Ants"),
      (this.motes = [
        new To({
          count: Math.floor(160 * e.density),
          box: [60, 30, 60],
          center: [c[0] - 10, 18, c[2]],
          color: 15260876,
          size: 0.05,
          opacity: 0.35,
          drift: 0.4,
        }),
        new To({
          count: Math.floor(160 * e.density),
          box: [120, 60, 120],
          center: [ce.pos[0], ce.pos[1] - 40, ce.pos[2] - 40],
          color: 16763296,
          size: 0.12,
          opacity: 0.35,
          drift: 0.8,
        }),
        new To({
          count: Math.floor(260 * e.density),
          box: [400, 120, 400],
          center: [-150, 60, -1e3],
          color: 16767146,
          size: 0.35,
          opacity: 0.3,
          drift: 1.5,
        }),
        new To({
          count: 28,
          box: [220, 110, 420],
          center: [-860, 75, -230],
          color: 14086778,
          size: 1.5,
          opacity: 0.75,
          drift: 0.7,
          seed: 5,
        }),
        new To({
          count: Math.floor(90 * Math.max(0.6, e.density)),
          box: [3400, 140, 1700],
          center: [100, 80, 1350],
          color: 14086778,
          size: 3.2,
          opacity: 0.75,
          drift: 1.6,
          seed: 8,
        }),
      ]);
    for (let w of this.motes) n.add(w.points);
    if (zr()) {
      this.bakeStrength = { world: { value: 1 }, bugs: { value: 0.7 } };
      let w = new Set(this.grounds.grass.map((k) => k.mesh));
      this.bakedMaterials =
        Fn([this.house.group, this.grounds.group, this.nest, this.bucket.group, this.cracks], this.bakeStrength.world, {
          vertex: (k) => w.has(k),
        }) +
        Fn(
          [
            this.tick.group,
            this.spider.group,
            this.spider.limbRoot,
            this.wasp.group,
            ...this.colony3.members.map((k) => k.w.group),
            this.hero.group,
            ...this.swarm.map((k) => k.mq.group),
            this.colony.group,
          ],
          this.bakeStrength.bugs,
          { vertex: () => !0 },
        );
      for (let k of this.contacts.children) k.userData.keep || (k.visible = !1);
    }
    (this.windows = []),
      (this.emissives = []),
      n.traverse((w) => {
        for (let k of Array.isArray(w.material) ? w.material : w.material ? [w.material] : [])
          k.isShaderMaterial && k.uniforms?.lit && k.uniforms?.dusk
            ? this.windows.some((A) => A.m === k) || this.windows.push({ m: k, lit: k.uniforms.lit.value > 0.5 })
            : k.isMeshStandardMaterial &&
              k.emissiveIntensity > 1 &&
              k.emissive &&
              k.emissive.r + k.emissive.g + k.emissive.b > 0.5 &&
              !this.emissives.some((A) => A.m === k) &&
              this.emissives.push({ m: k, base: k.emissiveIntensity });
      }),
      (this.bulbBase = this.grounds.bulbMat.color.clone()),
      (this.nbBase = this.grounds.nbWin.color.clone()),
      (this.fireflies = [this.motes[3], this.motes[4]]),
      (this.ready = !0),
      await i("Done");
  }
  waspAnchor(t, e) {
    let n = ce.pos,
      o = n[1] - 4,
      r = Rt(0.17, 0.225, t),
      a = Rt(0.33, 0.41, t),
      i = -2.6 + 2.1 * Rt(0.215, 0.33, t),
      h = 7.5,
      l = [n[0] - 30, n[1] - 50, n[2] - 140],
      c = [n[0] + h * Math.cos(i), o - 2.5 + Math.sin(t * 90) * 0.8, n[2] + h * Math.sin(i)],
      u = [n[0] + 120, n[1] - 140, n[2] - 420];
    for (let d = 0; d < 3; d++) e.setComponent(d, l[d] + (c[d] - l[d]) * r + (u[d] - c[d]) * a);
    return e;
  }
  setShift(t, e) {
    (t !== this.shift.x || e !== this.shift.y) && ((this.shift.x = t), (this.shift.y = e), (this._shiftDirty = !0));
  }
  update(t, e, n, o, r = 1) {
    let a = this.engine;
    this._dt = t;
    let i = this.camera,
      h = this.path.sample(n, this.sample),
      l = h.params;
    {
      let U = i0(l.pull ?? 1, a.width / a.height);
      if (U !== 1) {
        for (let N = 0; N < 3; N++) h.pos[N] = h.look[N] + (h.pos[N] - h.look[N]) * U;
        h.r *= U;
      }
    }
    (this.pointer.x = Te(this.pointer.x, o.x * r, 3, t)), (this.pointer.y = Te(this.pointer.y, o.y * r, 3, t));
    let c = pe(n, 0.03, 0.065, 0.086, 0.106),
      u = this._track || (this._track = new Q.Vector3());
    if (this.spider) {
      let U = jt.anchor,
        N = a.width < a.height,
        j = N ? 1 : 0.8,
        P = N ? 3 : 1.6,
        V = (this.spider.position.x - U[0]) * j,
        Z = (this.spider.position.z - U[2]) * j;
      (u.x = Te(u.x, V, P, t)), (u.z = Te(u.z, Z, P, t));
    }
    let d = this._look.fromArray(h.look);
    (d.x += u.x * c), (d.z += u.z * c);
    let p = this.inspect || (this.inspect = { id: null, amt: 0, sx: 0, sy: 0, p: new Q.Vector3() });
    (p.amt = Te(p.amt, p.id ? 1 : 0, 2.2, t)),
      p.amt > 0.001 && (p.id && this.bugPosition(p.id, n, p.p), d.lerp(p.p, 0.55 * p.amt)),
      i.position.fromArray(h.pos),
      (i.position.x += u.x * c),
      (i.position.z += u.z * c),
      i.up.set(0, 1, 0),
      i.lookAt(d),
      i.updateMatrix(),
      this._r.setFromMatrixColumn(i.matrix, 0),
      this._u.setFromMatrixColumn(i.matrix, 1);
    let f = h.r * 0.035;
    if ((i.position.addScaledVector(this._r, this.pointer.x * f).addScaledVector(this._u, this.pointer.y * f * 0.6), r)) {
      let U = h.r * 0.005;
      i.position
        .addScaledVector(this._r, (Math.sin(e * 0.23) + Math.sin(e * 0.61 + 2) * 0.3) * U)
        .addScaledVector(this._u, Math.sin(e * 0.19 + 1) * U * 0.6);
    }
    i.lookAt(d);
    let m = Math.min(40, Math.max(0.18, h.r * 0.035)),
      b = this.shift.x * (l.shift ?? 1) * (1 - p.amt) + p.sx * p.amt,
      S = this.shift.y * (1 - p.amt) + p.sy * p.amt,
      M = a0(h.fov, a.width / a.height) * (1 - 0.14 * p.amt);
    if (
      Math.abs(i.fov - M) > 1e-4 ||
      Math.abs(i.near - m) > 1e-4 ||
      this._shiftDirty ||
      Math.abs(b - (this._shx ?? -1)) > 1e-4 ||
      Math.abs(S - (this._shy ?? -1)) > 1e-4
    ) {
      (i.fov = M), (i.near = m), (i.far = 16e4);
      let U = a.width,
        N = a.height;
      (this._shx = b),
        (this._shy = S),
        b || S ? i.setViewOffset(U, N, -b * U, S * N, U, N) : i.clearViewOffset(),
        i.updateProjectionMatrix(),
        (this._shiftDirty = !1);
    }
    i.updateMatrixWorld(), LwS.value.set(Math.round(i.position.x / 110) * 110, Math.round(i.position.z / 110) * 110);
    let g = h.r;
    c > 0 && this.spider && (g += (i.position.distanceTo(this.spider.group.getWorldPosition(this._v2)) - g) * c),
      p.amt > 0.001 && (g += (i.position.distanceTo(p.p) - g) * p.amt),
      (a.dof.focus = g),
      (a.ao.radius = Math.min(60, Math.max(0.6, h.r * 0.06))),
      (this._moving = Te(this._moving ?? 0, this.moving ? 1 : 0, this.moving ? 6 : 1.6, t)),
      (a.dof.range = Math.max(0.05, h.r * l.aperture * (1 + 1.4 * this._moving))),
      (a.dof.maxBlur = a.quality.mobile ? 4 : 6.5),
      this._f.setFromMatrixColumn(i.matrixWorld, 2),
      this._r.setFromMatrixColumn(i.matrixWorld, 0);
    let T = this._v
        .set(0, 0, 0)
        .addScaledVector(this._r, -0.6)
        .add(this._v2.set(0, l.keyY ?? 0.85, 0))
        .addScaledVector(this._f, 0.45)
        .normalize(),
      R = h.r * 2.4;
    this.key.position.copy(d).addScaledVector(T, R),
      this.key.target.position.copy(d),
      this.key.target.updateMatrixWorld(),
      xs.keyDir.value.subVectors(this.key.position, d).normalize(),
      xs.glowDir.value.copy(this.glow.position).sub(this.glow.target.position).normalize(),
      (xs.viewH.value = this.engine.height * this.engine.pixelRatio),
      (this.key.intensity = 3.6 * l.key);
    let v = Un(l.tod ?? 1, this.light);
    this.applyTimeOfDay(v, i);
    let E = this.bakedMaterials && kr.bakeOn.value > 0.5 ? (l.amb ?? 1) : 1;
    (this.hemi.intensity = v.hemiI * E),
      (this.scene.environmentIntensity = v.envI * E),
      (a.renderer.toneMappingExposure = l.exposure * v.exposure * (1 + 0.5 * (E - 1)) * (window.__tmExposure || a.exposureScale || 1));
    let w = this.key.shadow.camera;
    (w.near = R * 0.4),
      (w.far = R * 3.5),
      (this.key.shadow.bias = -4e-4),
      (this.key.shadow.normalBias = h.r * 0.004),
      (ns.strength.value = l.rim),
      (ns.power.value = 3.2);
    let k = Math.min(t, 1 / 20) * (r ? 1 : 0.15),
      A = e,
      _ = (U, N) => {
        U.visible !== N && (U.visible = N);
      },
      q = pe(n, 0.9, 0.93, 0.2, 0.24) > 0;
    _(this.spider.group, q),
      _(this.spider.limbRoot, q),
      _(this.wasp.group, pe(n, 0.14, 0.16, 0.42, 0.44) > 0),
      this.colony3.setVisible(pe(n, 0.14, 0.16, 0.36, 0.38) > 0);
    let L = pe(n, 0.33, 0.35, 0.6, 0.62) > 0;
    _(this.hero.group, L);
    for (let U of this.swarm) _(U.mq.group, L);
    let z = pe(n, 0.36, 0.38, 0.52, 0.54) > 0;
    if (
      (_(this.tick.group, z),
      z && this.tick.update(A),
      _(this.colony.group, pe(n, 0.55, 0.57, 0.76, 0.78) > 0),
      this.engine.quality.mobile && this._antShadows)
    ) {
      let U = h.r < 150 && n > 0.6 && n < 0.7;
      U !== this.colony.bodies.castShadow && (this.colony.bodies.castShadow = this.colony.legs.castShadow = U);
    }
    if (q) {
      let U = r && this._pointerActive ? this.pointerOn(jt.slab.top) : null;
      this.spider.update(k, A, U, 1);
    }
    if (pe(n, 0.14, 0.16, 0.42, 0.44) > 0) {
      this.waspAnchor(n, this.waspHome),
        this.wasp.home.copy(this.waspHome),
        e - (this._waspSeen ?? -10) > 0.5 && (this.wasp.prevHome?.copy(this.waspHome), this.wasp.homeVel?.set(0, 0, 0)),
        (this._waspSeen = e);
      let U = null;
      if (r && this._pointerActive) {
        this.ray.setFromCamera(this._pnd || this.pointer, i);
        let N = i.position.distanceTo(this.wasp.position);
        U = this._att.copy(this.ray.ray.direction).multiplyScalar(N).add(this.ray.ray.origin);
      }
      this.wasp.update(k, A, U, 1), pe(n, 0.14, 0.16, 0.36, 0.38) > 0 && this.colony3.update(k, A, r ? 1 : 0.15);
    }
    if ((r && this.grounds.cellar && pe(n, 0.1, 0.115, 0.175, 0.2) > 0 && la(this.grounds.cellar, A), pe(n, 0.33, 0.35, 0.6, 0.62) > 0)) {
      /* At the tick stop the mosquito does not hang in the frame: after a beat it flies on along
         its route and out of the picture, and waits ahead until the film catches it up. */
      let mqp = n;
      if (n > 0.44 && n < 0.5) {
        if (!this.moving && n > 0.452 && n < 0.466) {
          this._mqIdle = (this._mqIdle || 0) + k;
          if (this._mqIdle > 0.7)
            (this._mqV = Math.min(0.017, (this._mqV || 0) + 0.011 * k)), (this._mqA = Math.min(0.497, Math.max(this._mqA || n, n) + this._mqV * k));
        } else this._mqIdle = 0;
        this._mqA > n && (mqp = n + (this._mqA - n) * Rt(0.44, 0.452, n));
      } else (this._mqA = 0), (this._mqV = 0), (this._mqIdle = 0);
      let U = vo(mqp, this._mq || (this._mq = [0, 0, 0])),
        N = Rt(0.524, 0.536, n),
        j = Rt(0.512, 0.533, n),
        P = 1 - j * 0.9;
      this.hero.group.position.set(
        U[0] + (Ht(A * 0.8, 3) * 0.5 + this.pointer.x * 0.5) * P,
        U[1] + (Ht(A * 1.1, 4) * 0.35 + Math.sin(A * 2.4) * 0.08 + this.pointer.y * 0.3) * P,
        U[2] + Ht(A * 0.7, 5) * 0.5 * P,
      ),
        N > 0 && this.hero.group.position.lerp(this.landing.pos, N),
        this.hero.update(k, A, 1, N, this.landQuat),
        i.updateMatrixWorld(),
        i.matrixWorldInverse.copy(i.matrixWorld).invert(),
        this.bucket.update(A, i);
      for (let V of this.swarm)
        V.mq.group.position.set(
          V.base.x + Ht(A * 0.35 + V.seed, 40 + V.seed) * V.amp,
          V.base.y + Ht(A * 0.45 + V.seed, 50 + V.seed) * V.amp * 0.4,
          V.base.z + Ht(A * 0.3 + V.seed, 60 + V.seed) * V.amp,
        ),
          V.mq.update(k, A + V.seed, 1);
    }
    if (pe(n, 0.55, 0.57, 0.76, 0.78) > 0) {
      let U = r && this._pointerActive ? this.pointerOn(Gt.top) : null;
      this.colony.update(k, A, U, 1);
    }
    for (let U of this.grounds.grass) U.uniforms.time.value = A;
    this.sky.material.uniforms.time.value = A;
    for (let U of this.motes) U.update(A, a.pixelRatio);
    this.delta.update(n, A);
    let G = l.trace,
      O = { foundation: [0, 0.45], openings: [0.25, 0.7], eaves: [0.45, 0.85], utility: [0.6, 1] };
    for (let [U, N] of Object.entries(this.house.traces)) {
      let [j, P] = O[U],
        V = Rt(j, P, G) * 1.05,
        Z = this.hoverGroup === U ? 1 : 0;
      for (let st of N) {
        let at = st.material.uniforms;
        (at.reveal.value = V), (at.time.value = A), (at.hover.value += (Z - at.hover.value) * Math.min(1, t * 6)), (st.visible = V > 0.001);
      }
    }
    (this.house.band.material.uniforms.reveal.value = Rt(0.1, 0.6, G)), (this.house.band.visible = G > 0.01), (this.traceLevel = G);
  }
  applyTimeOfDay(t, e) {
    let n = this.engine,
      o = this.sky.material.uniforms;
    o.sunDir.value.copy(t.sunDir), (o.tod.value = t.tod), (o.stars.value = t.stars);
    let r = this.skyEnv.last;
    ((this._envAge ?? 1) > 0.35 || Math.abs(t.tod - r) > 0.25) && (this.scene.environment = this.skyEnv.update(t.tod, { step: 0.03 })),
      (this._envAge = this.skyEnv.last !== r ? 0 : (this._envAge ?? 1) + (this._dt ?? 0.016)),
      this.hemi.color.copy(t.hemiSky),
      this.hemi.groundColor.copy(t.hemiGround),
      this.glow.color.copy(t.sunCol),
      (this.glow.intensity = t.sunI),
      this.glow.position.copy(t.sunDir).multiplyScalar(5e3),
      this.scene.fog.color.copy(t.fogCol),
      (fe.sun.x = t.sunDir.x),
      (fe.sun.y = t.sunDir.y),
      (fe.sun.z = t.sunDir.z),
      (fe.sunCol.x = t.hazeSunCol.r),
      (fe.sunCol.y = t.hazeSunCol.g),
      (fe.sunCol.z = t.hazeSunCol.b),
      (fe.params.x = t.hazeDensity),
      (fe.params.y = t.hazeFalloff),
      (fe.params.z = t.hazeLobe),
      (fe.params.w = 1),
      this.key.color.copy(t.keyCol);
    let a = t.lights;
    for (let u of this.practicals) u.l.intensity = u.base * a;
    for (let u of this.windows) {
      let d = u.m.uniforms;
      (d.lit.value = u.lit ? 0.06 + 0.94 * a : 0.06), (d.dusk.value = 1 + (1 - a) * 2.2);
    }
    for (let u of this.emissives) u.m.emissiveIntensity = u.base * (0.04 + 0.96 * a);
    this.grounds.bulbMat.color
      .copy(this.bulbBase)
      .multiplyScalar(0.06 + 0.94 * a)
      .add(this._glass || (this._glass = new Q.Color(0.28, 0.27, 0.25))),
      this.grounds.nbWin.color.copy(this.nbBase).multiplyScalar(0.05 + 0.95 * a);
    for (let u of this.fireflies || []) u.uniforms.opacity.value = 0.75 * Math.max(0, (t.tod - 0.7) / 0.3);
    let i = this._sunW || (this._sunW = new Q.Vector3()),
      h = this._v.setFromMatrixColumn(e.matrixWorld, 2).negate(),
      l = h.dot(t.sunDir);
    i.copy(t.sunDir).multiplyScalar(2e4).add(e.position).project(e);
    let c = Math.min(1, Math.max(0, (l - 0.15) / 0.45));
    (n.shafts.x = i.x * 0.5 + 0.5),
      (n.shafts.y = i.y * 0.5 + 0.5),
      (n.shafts.strength = t.shafts * c * c * (3 - 2 * c)),
      (this.brightView = t.shafts * Rt(0.62, 0.9, l) * Rt(-0.4, -0.08, h.y)),
      n.shafts.color.copy(t.sunCol).multiplyScalar(0.22),
      (n.grade.warm = t.gradeWarm);
  }
  setPointer(t, e, n) {
    (this._pnd = (this._pnd || new Q.Vector2()).set(t, e)), (this._pointerActive = n);
  }
  pointerOn(t) {
    return (
      this.ray.setFromCamera(this._pnd || this.pointer, this.camera),
      (this._plane.constant = -t),
      this.ray.ray.intersectPlane(this._plane, this._att)
    );
  }
  bugPosition(t, e, n) {
    switch (t) {
      case "recluse":
        return this.spider.group.getWorldPosition(n), (n.y += 0.6), n;
      case "cellar":
        return n.set(-611, 40.5, -338);
      case "funnel":
        return n.set(X.x0 + 11, 268.5, -414.3);
      case "wasps":
        return n.set(ce.pos[0], ce.pos[1] - 4, ce.pos[2]);
      case "mosquito":
        return this.hero.group.getWorldPosition(n);
      case "tick":
        return this.tick.root.getWorldPosition(n);
      case "larvae":
        return n.set(ut.bucket[0] - 1, Be - 1.5, ut.bucket[2] - 5);
      case "ants": {
        let o = [
            [0.612, 60, 1, -797],
            [0.632, 103, 2.5, -664],
            [0.672, 172.5, 35, -401],
            [0.684, 171, 14, -410],
          ],
          r = 0;
        for (let c = 1; c < o.length; c++) Math.abs(e - o[c][0]) < Math.abs(e - o[r][0]) && (r = c);
        let a = this._v3.set(o[r][1], o[r][2], o[r][3]),
          i = this._trailPts || (this._trailPts = this.colony.trail.curve.getSpacedPoints(400)),
          h = i[0],
          l = 1 / 0;
        for (let c of i) {
          let u = c.distanceToSquared(a);
          u < l && ((l = u), (h = c));
        }
        return n.copy(h);
      }
    }
    return n;
  }
  projectBugs(t, e, n, o, r = {}) {
    let a = this._v;
    for (let i in Ra) {
      let h = r[i] || (r[i] = { x: 0, y: 0, on: !1 });
      (h.on = !1),
        !(!o || !Ra[i].some((l) => Math.abs(n - l) < 0.004)) &&
          (this.bugPosition(i, n, a).project(this.camera),
          (h.x = (a.x * 0.5 + 0.5) * t),
          (h.y = (-a.y * 0.5 + 0.5) * e),
          (h.on = a.z < 1 && Math.abs(a.x) < 0.9 && Math.abs(a.y) < 0.85));
    }
    return r;
  }
  projectHotspots(t, e, n = []) {
    let o = this._v,
      r = this._v2;
    return (
      this.house.hotspots.forEach((a, i) => {
        let h = r.subVectors(this.camera.position, a.pos).dot(a.normal) > 0;
        o.copy(a.pos).project(this.camera);
        let l = n[i] || (n[i] = {});
        (l.id = a.id),
          (l.group = a.group),
          (l.x = Math.min(t - 24, Math.max(24, (o.x * 0.5 + 0.5) * t))),
          (l.y = (-o.y * 0.5 + 0.5) * e),
          (l.visible = h && o.z < 1 && Math.abs(o.x) < 0.95 && Math.abs(o.y) < 0.9);
      }),
      n
    );
  }
};
var me = (s) => s - Math.floor(s),
  c0 = (s, t) => {
    let e = me(t - s);
    return e > 0.5 ? e - 1 : e;
  },
  ln = class {
    constructor({ loopPx: t = 1e4, smoothTime: e = 0.2, maxLead: n = 0.045 } = {}) {
      (this.loopPx = t),
        (this.smoothTime = e),
        (this.maxLead = n),
        (this.target = 0),
        (this.current = 0),
        (this.velocity = 0),
        (this.inertia = 0),
        (this.tween = null),
        (this.locked = !1),
        (this.mode = "smooth"),
        (this.stations = []),
        (this.onCut = null),
        (this.onDip = null),
        (this._wheelAcc = 0),
        (this.speedLimit = null),
        (this.queueSeconds = 1.6),
        (this.chase = 0),
        (this.chaseVel = 0),
        (this.stops = []),
        (this.at = 0),
        (this.durFor = null),
        (this.moveFor = null),
        (this.peek = 0.35),
        (this._gate = !1);
    }
    stopU(t) {
      let e = this.stops.length;
      return Math.floor(t / e) + this.stops[((t % e) + e) % e];
    }
    nearestStop(t) {
      let e = this.stops.length,
        n = Math.floor(t) * e,
        o = 0,
        r = 1 / 0;
      for (let a = n - 1; a <= n + e; a++) {
        let i = Math.abs(this.stopU(a) - t);
        i < r && ((r = i), (o = a));
      }
      return o;
    }
    goToStop(t, e) {
      let n = this.stopU(t);
      if (((this.at = t), this.mode === "stations")) {
        this.cutTo(n);
        return;
      }
      this.inertia = 0;
      let o = this.tween;
      if (
        o &&
        o.map &&
        e === void 0 &&
        Math.sign(n - o.target0) === Math.sign(o.to - o.target0) &&
        Math.abs(n - o.target0) > Math.abs(o.to - o.target0)
      ) {
        let u = this.moveFor(o.target0, n),
          d = u.map,
          p = this.target,
          f = 0,
          m = d.length - 1,
          b = d[m] > d[0];
        for (; m - f > 1; ) {
          let w = (f + m) >> 1;
          d[w] < p === b ? (f = w) : (m = w);
        }
        let S = Math.min(1, Math.max(0, (f + (p - d[f]) / (d[m] - d[f] || 1)) / (d.length - 1))),
          M = S;
        for (let w = 0; w < 8; w++) {
          let k = 3 * M * M - 2 * M * M * M - S,
            A = 6 * M - 6 * M * M;
          if (Math.abs(A) < 1e-6) break;
          M = Math.min(1, Math.max(0, M - k / A));
        }
        let g = Math.abs(this._tweenSpeed()),
          T = Math.abs((d[Math.min(d.length - 1, f + 1)] - d[f]) * (d.length - 1)) || 1e-9,
          R = g > 1e-6 ? (6 * M * (1 - M) * T) / g : u.dur,
          v = u.need ?? u.dur,
          E = Math.min(Math.max(u.dur, v * 0.85) * 1.6, Math.max(v * 0.85, R));
        this.tween = { from: o.target0, target0: o.target0, to: n, t: M, dur: E, v0: 0, hermite: !0, map: d };
        return;
      }
      let r = this.target,
        a = this.moveFor && r !== n ? this.moveFor(r, n) : null,
        i = e ?? (a ? a.dur : this.durFor ? this.durFor(r, n) : 1.4),
        h = a ? 0 : o ? this._tweenVel() : this._touching ? 0 : this.velocity,
        l = Math.max(0.25, i),
        c = n - r;
      (h = Math.sign(h) !== Math.sign(c) ? 0 : (Math.sign(c) * Math.min(Math.abs(h * l), Math.abs(c))) / l),
        (this.tween = { from: r, target0: r, to: n, t: 0, dur: l, v0: h * l, hermite: !0, map: a?.map });
    }
    _tweenSpeed() {
      let t = this.tween;
      if (!t) return 0;
      let e = t.t,
        n = 6 * e * (1 - e);
      if (!t.map) return ((t.to - t.from) * n) / t.dur;
      let o = t.map,
        r = (3 * e * e - 2 * e * e * e) * (o.length - 1),
        a = Math.min(o.length - 2, Math.floor(r));
      return ((o[a + 1] - o[a]) * (o.length - 1) * n) / t.dur;
    }
    _tweenVel() {
      let t = this.tween;
      if (!t) return 0;
      if (t.map) return this.velocity;
      let e = t.t,
        n = t.to - t.from;
      if (!t.hermite) return 0;
      let o = 3 * e * e - 4 * e + 1,
        r = -6 * e * e + 6 * e;
      return (t.v0 * o + n * r) / t.dur;
    }
    get moving() {
      return !!this.tween || Math.abs(this.velocity) > 1e-4;
    }
    reset(t) {
      (this.target = this.current = this.chase = t),
        (this.velocity = this.chaseVel = 0),
        (this.tween = null),
        (this.inertia = 0),
        this.stops.length && (this.at = this.nearestStop(t));
    }
    get phase() {
      return me(this.current);
    }
    get loops() {
      return Math.floor(this.current);
    }
    scrollBy(t, e = typeof performance < "u" ? performance.now() : 0) {
      if (!this.locked) {
        if (this.stops.length) {
          this._wheelStep(t, e);
          return;
        }
        if (((this.tween = null), this.mode === "stations")) {
          this._stationWheel(t);
          return;
        }
        (this.target += t / this.loopPx), this._clampLead();
      }
    }
    step(t) {
      if (this.stops.length) {
        if (this.locked || (this.tween && Math.sign(this.stopU(this.at) - this.current) === t)) return;
        this.goToStop(this.at + t);
        return;
      }
      if (!this.stations.length) return;
      let e = me(this.mode === "stations" ? this.current : this.target),
        n = this.stations,
        o = null;
      for (let a of n) {
        let i = me(a - e);
        t < 0 && (i = me(e - a)), !(i < 0.004) && (o === null || i < o) && (o = i);
      }
      if (o === null) return;
      let r = (this.mode === "stations" ? this.current : this.target) + t * o;
      this.mode === "stations" ? this.cutTo(r) : this.travelTo(r, Math.min(1.6, 0.6 + o * 6));
    }
    travelTo(t, e = 1.6) {
      if (this.mode === "stations") {
        this.cutTo(t);
        return;
      }
      (this.inertia = 0), (this.tween = { from: this.target, to: t, t: 0, dur: e });
    }
    goToPhase(t) {
      let e = this.target + c0(this.target, t),
        n = Math.abs(e - this.target);
      if (this.stops.length) {
        let o = this.nearestStop(e),
          r = Math.abs(this.stopU(o) - this.target),
          a = this.nearestStop(this.current);
        if (Math.abs(o - a) > 2 && this.onDip) {
          this.onDip(o);
          return;
        }
        this.goToStop(o, Math.max(2.2, Math.min(7, 1.8 + r * 12)));
        return;
      }
      this.travelTo(e, Math.max(2.2, Math.min(7, 1.8 + n * 12)));
    }
    cutTo(t) {
      (this.tween = null),
        (this.inertia = 0),
        (this.target = this.current = this.chase = t),
        (this.velocity = this.chaseVel = 0),
        this.onCut?.();
    }
    touchStart() {
      if (((this.inertia = 0), (this._touching = !0), this.stops.length)) {
        this._drag = { px: 0, base: this.at, moving: !!this.tween };
        return;
      }
      this.tween = null;
    }
    touchMove(t) {
      if (!this.locked) {
        if (this.stops.length && this._drag) {
          let e = this._drag;
          if (((e.px += t), e.moving || this.mode === "stations")) return;
          let n = this.viewH || 800,
            o = Math.sign(e.px) || 1,
            r = Math.min(1, Math.abs(e.px) / (n * 1.2)),
            a = 1 - (1 - r) * (1 - r);
          if (
            (e.dir !== o && ((e.dir = o), (e.mv = this.moveFor ? this.moveFor(this.stopU(e.base), this.stopU(e.base + o)) : null)),
            (this.tween = null),
            e.mv)
          ) {
            let i = e.mv.map,
              l = Math.min(0.35, 0.45 / Math.max(1, e.mv.dur)) * a * (i.length - 1),
              c = Math.min(i.length - 2, Math.floor(l));
            this.target = i[c] + (i[c + 1] - i[c]) * (l - c);
          } else this.target = this.stopU(e.base) + (this.stopU(e.base + o) - this.stopU(e.base)) * this.peek * a;
          return;
        }
        (this.target += t / this.loopPx), this._clampLead();
      }
    }
    touchEnd(t) {
      if (((this._touching = !1), this.stops.length && this._drag)) {
        let n = this._drag;
        if (((this._drag = null), this.locked)) return;
        let o = t,
          r = this.viewH || 800,
          a =
            Math.abs(n.px) > r * 0.08
              ? Math.sign(n.px)
              : Math.abs(o) > 220 && (n.px === 0 || Math.sign(o) === Math.sign(n.px))
                ? Math.sign(o)
                : 0;
        a ? this.step(a) : n.moving || this.goToStop(n.base, 0.5);
        return;
      }
      if (this.mode === "stations") {
        this._stationWheel(t * 0.25);
        return;
      }
      let e = Math.max(-4e3, Math.min(4e3, t));
      this.inertia = e / this.loopPx;
    }
    _wheelStep(t, e) {
      let n = e - (this._wLast ?? -1e9),
        o = Math.abs(t),
        r = Math.sign(t);
      n > 180 || (r && r !== this._wDir)
        ? ((this._gate = !1), (this._wAcc = 0), (this._wPeak = 0))
        : this._gate && o > 12 && o > (this._wMin ?? 0) * 2.5 && e - (this._wFired ?? 0) > 280 && ((this._gate = !1), (this._wAcc = 0)),
        (this._wLast = e),
        r && (this._wDir = r),
        (this._wMin = this._gate ? Math.min(this._wMin ?? o, o) : o),
        !this._gate &&
          ((this._wAcc = (this._wAcc || 0) + t),
          Math.abs(this._wAcc) >= 24 && ((this._gate = !0), (this._wFired = e), (this._wMin = o), this.step(Math.sign(this._wAcc))));
    }
    _stationWheel(t) {
      if (((this._wheelAcc += t), Math.abs(this._wheelAcc) > 60)) {
        let e = Math.sign(this._wheelAcc);
        (this._wheelAcc = 0), this.step(e);
      }
    }
    _clampLead() {
      if (this.speedLimit) {
        let e = Math.min(this.maxLead, Math.max(0.004, this.speedLimit(this.chase) * this.queueSeconds)),
          n = this.target - this.chase;
        n > e && (this.target = this.chase + e), n < -e && (this.target = this.chase - e);
        return;
      }
      let t = this.target - this.current;
      t > this.maxLead && (this.target = this.current + this.maxLead), t < -this.maxLead && (this.target = this.current - this.maxLead);
    }
    _advanceChase(t) {
      if (!this.speedLimit || this.tween || this.mode === "stations" || this.stops.length) {
        (this.chase = this.target), (this.chaseVel = 0);
        return;
      }
      this._acc = (this._acc || 0) + t;
      let e = 1 / 240;
      for (; this._acc >= e; ) {
        this._acc -= e;
        let n = this.target - this.chase,
          o = this.speedLimit(this.chase),
          r = Math.sign(n) * Math.min(Math.abs(n) * 25, o),
          a = Math.max(o * 3.5, 2);
        this.chaseVel += Math.max(-a * e, Math.min(a * e, r - this.chaseVel));
        let i = this.chase + this.chaseVel * e;
        (this.target - i) * n <= 0 ? ((this.chase = this.target), (this.chaseVel = 0)) : (this.chase = i);
      }
    }
    update(t) {
      if (((t = Math.min(Math.max(t, 0), 0.1)), this.tween)) {
        let l = this.tween;
        l.t = Math.min(1, l.t + t / l.dur);
        let c = l.t;
        if (l.hermite) {
          let u = c * c * c - 2 * c * c + c,
            d = -2 * c * c * c + 3 * c * c,
            p = l.from + (l.to - l.from) * d;
          if (l.map) {
            let f = l.map,
              m = d * (f.length - 1),
              b = Math.min(f.length - 2, Math.floor(m));
            p = f[b] + (f[b + 1] - f[b]) * (m - b);
          }
          this.target = p + l.v0 * u;
        } else {
          let u = c < 0.5 ? 4 * c ** 3 : 1 - (-2 * c + 2) ** 3 / 2;
          this.target = l.from + (l.to - l.from) * u;
        }
        l.t >= 1 && (this.tween = null);
      }
      if (
        (this.inertia &&
          ((this.target += this.inertia * t),
          (this.inertia *= Math.exp(-t / 0.33)),
          Math.abs(this.inertia) < 1e-5 && (this.inertia = 0),
          this._clampLead()),
        this.mode === "stations")
      )
        return (this.current = this.chase = this.target), (this.velocity = 0), this.phase;
      this._advanceChase(t);
      let e = this.chase,
        o = 2 / (this.stops.length ? (this._touching ? 0.08 : 0.06) : this.tween ? 0.08 : this._touching ? 0.1 : this.smoothTime),
        r = this.current - e,
        a = Math.exp(-o * t),
        i = this.velocity + o * r,
        h = e + (r + i * t) * a;
      if (
        ((this.velocity = (this.velocity - o * i * t) * a),
        r !== 0 && Math.sign(h - e) !== Math.sign(r) && ((h = e), (this.velocity = 0)),
        (this.current = h),
        Math.abs(this.current) > 1e3)
      ) {
        let l = Math.floor(this.current);
        if (((this.current -= l), (this.target -= l), (this.chase -= l), this.tween)) {
          let c = this.tween;
          (c.from -= l), (c.to -= l), c.target0 !== void 0 && (c.target0 -= l), c.map && (c.map = c.map.map((u) => u - l));
        }
        this.at -= l * this.stops.length;
      }
      return this.phase;
    }
    attach(t, { isBlocked: e = () => !1 } = {}) {
      let o = (c) => {
        if (e(c)) return;
        c.preventDefault();
        let u = c.deltaY;
        c.deltaMode === 1 ? (u *= 16) : c.deltaMode === 2 && (u *= window.innerHeight),
          Math.abs(c.deltaX) > Math.abs(u) * 1.5 && (u = c.deltaX),
          this.scrollBy(u);
      };
      window.addEventListener("wheel", o, { passive: !1 });
      let r = 0,
        a = 0,
        i = 0,
        h = !1;
      t.addEventListener("pointerdown", (c) => {
        c.pointerType === "mouse" || e(c) || ((h = !0), (r = c.clientY), (a = performance.now()), (i = 0), this.touchStart());
      }),
        window.addEventListener(
          "pointermove",
          (c) => {
            if (!h || c.pointerType === "mouse") return;
            let u = performance.now(),
              d = (r - c.clientY) * 1.6,
              p = Math.max(1, u - a);
            (i = 0.75 * i + 0.25 * (d / p) * 1e3), (r = c.clientY), (a = u), this.touchMove(d);
          },
          { passive: !0 },
        );
      let l = () => {
        h && ((h = !1), this.touchEnd(performance.now() - a > 80 ? 0 : i));
      };
      window.addEventListener("pointerup", l),
        window.addEventListener("pointercancel", l),
        window.addEventListener("keydown", (c) => {
          if (e(c) || c.altKey || c.ctrlKey || c.metaKey) return;
          let u = (c.target && c.target.tagName) || "";
          if (/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(u) && (c.key === " " || c.key === "Enter")) return;
          let d = c.key;
          d === "ArrowDown" || d === "PageDown" || (d === " " && !c.shiftKey)
            ? (c.preventDefault(), this.step(1))
            : d === "ArrowUp" || d === "PageUp" || (d === " " && c.shiftKey)
              ? (c.preventDefault(), this.step(-1))
              : d === "Home" && (c.preventDefault(), this.goToPhase(this.stops.length ? this.stops[0] : (this.stations[0] ?? 0)));
        });
    }
  };
var Ne = {
  LOGO_SRC: "",
  FORM_ENDPOINT: "",
  PORTAL_URL: "",
  TESTIMONIALS: [],
  PHONE: "8709197114",
  PHONE_DISPLAY: "870-919-7114",
  EMAIL: "gmail@allseasonpestllc.com",
};
var Sa = (s, t = document) => t.querySelector(s),
  Ss = {
    recluse: [
      "Brown recluse",
      "Loxosceles reclusa",
      "A shy spider with a venomous bite that can need a doctor. It\u2019s common in and around Northeast Arkansas homes.",
      "Woodpiles, stored boxes, closets, garages: the dry, undisturbed gaps behind things nobody moves.",
      "Our general pest service treats the foundation, the edges and the hiding places around the house. If they turn up between visits, we come back at no charge.",
      "General pest (spiders, ants and more)",
    ],
    cellar: [
      "Cellar spider",
      "Pholcidae \xB7 \u201Cdaddy long-legs\u201D",
      "Harmless to people, but their loose, tangled webs pile up fast. Lots of webbing usually means lots of insects for them to eat.",
      "Where the woodpile meets the siding, the corners of eaves, garages, sheds and crawl spaces.",
      "We sweep webs from the eaves and corners and treat the edges where they build, as part of general pest service.",
      "General pest (spiders, ants and more)",
    ],
    funnel: [
      "Funnel weaver",
      "Agelenidae \xB7 barn funnel weaver",
      "A fast spider that builds a flat sheet of web with a funnel to hide in. Not dangerous, but a sign of a busy perimeter.",
      "Pockets where the trim meets the soffit, window corners, shrubs and stacked wood.",
      "We sweep the eave line and treat the corners where they settle, as part of general pest service.",
      "General pest (spiders, ants and more)",
    ],
    wasps: [
      "Paper wasps",
      "Polistes",
      "They sting to defend the nest, and a nest started under an eave or by a door keeps growing all summer.",
      "Under eaves and soffits, porch ceilings, gutters, shutters, grill covers and play sets.",
      "Wasps are part of general pest service: we knock down and treat nests on every visit, and come back free if they rebuild.",
      "General pest (spiders, ants and more)",
    ],
    mosquito: [
      "Asian tiger mosquito",
      "Aedes albopictus",
      "Bites in the daytime and the evening, not just at dusk, and can breed in a bottle cap of water.",
      "Shady shrubs and under decks by day. It breeds in anything that holds water: buckets, tires, clogged gutters, plant saucers.",
      "We don\u2019t offer mosquito treatment. The biggest fix is free: tip out anything holding water at least once a week, and keep gutters flowing.",
      "Not sure",
    ],
    larvae: [
      "Mosquito larvae",
      "\u201Cwrigglers\u201D",
      "One bucket of rainwater can raise a new crop of mosquitoes in about a week of summer heat.",
      "Buckets, tarps, toys, birdbaths, tire swings, plant saucers: any water that sits.",
      "Dump it and scrub the sides. The eggs stick to the wall just above the waterline and can wait out dry spells for months.",
      "Not sure",
    ],
    tick: [
      "Lone star tick",
      "Amblyomma americanum",
      "Can carry ehrlichiosis, and its bite is linked to alpha-gal syndrome, an allergy to red meat.",
      "Tall grass, brush and leaf litter at the edges of the yard, along tree lines and fences.",
      "Our exterior-only tick and flea yard treatment works the edges, the shade and the tall grass where they wait for a host.",
      "Tick and flea yard treatment",
    ],
    ants: [
      "Ants",
      "Formicidae",
      "One scout that finds food inside lays a trail, and the trail brings the rest in by the thousands.",
      "Cracks in the patio and foundation, under siding, along the slab edge and in mulch beds.",
      "General pest service treats the foundation line and the ways in, so the trail stops at the wall.",
      "General pest (spiders, ants and more)",
    ],
  },
  Ho = Object.keys(Ss),
  ka = "asp-fieldguide";
function l0() {
  try {
    return new Set(JSON.parse(localStorage.getItem(ka) || "[]").filter((s) => Ss[s]));
  } catch {
    return new Set();
  }
}
function h0(s) {
  try {
    localStorage.setItem(ka, JSON.stringify([...s]));
  } catch {}
}
function za({ open: s }) {
  let t = Sa("#glints"),
    e = Sa("#fieldCount"),
    n = l0(),
    o = {};
  for (let i of Ho) {
    let h = document.createElement("button");
    (h.type = "button"),
      (h.className = "glint"),
      (h.dataset.bug = i),
      (h.tabIndex = -1),
      h.setAttribute("aria-hidden", "true"),
      (h.innerHTML = `<span class="glint-ring" aria-hidden="true"></span><span class="sr">Identify: ${Ss[i][0]}</span>`),
      h.addEventListener("click", () => a(i)),
      t.appendChild(h),
      (o[i] = h);
  }
  let r = () => {
    (e.querySelector("b").textContent = String(n.size)),
      e.setAttribute("aria-label", `Pests found: ${n.size} of ${Ho.length}. Tap the glint on a creature to identify it.`),
      e.classList.toggle("done", n.size === Ho.length),
      (e.hidden = !1);
    for (let i of Ho) o[i].classList.toggle("found", n.has(i));
  };
  r();
  function a(i) {
    let h = !n.has(i);
    n.add(i), h0(n), r(), s(i, { all: h && n.size === Ho.length });
  }
  return (
    e.addEventListener("click", () => s(null, { all: n.size === Ho.length, list: !0 })),
    {
      found: n,
      update(i) {
        for (let h of Ho) {
          let l = o[h],
            c = i[h],
            u = !!(c && c.on);
          u !== l._on && ((l._on = u), l.classList.toggle("on", u), (l.tabIndex = u ? 0 : -1), l.setAttribute("aria-hidden", String(!u))),
            u
              ? (l._seen || ((l._x = c.x), (l._y = c.y), (l._seen = !0)),
                (l._x += (c.x - l._x) * 0.25),
                (l._y += (c.y - l._y) * 0.25),
                (l.style.transform = `translate3d(${l._x.toFixed(1)}px, ${l._y.toFixed(1)}px, 0)`))
              : (l._seen = !1);
        }
      },
    }
  );
}
function Ca(s, t, { all: e = !1, found: n = new Set() } = {}) {
  let o = s.querySelector(".bug-h"),
    r = s.querySelector(".bug-sci"),
    a = s.querySelector(".bug-body"),
    i = s.querySelector(".bug-req");
  a.textContent = "";
  let h = (c, u, d) => {
    let p = document.createElement(c);
    return u && (p.className = u), (p.textContent = d), a.appendChild(p), p;
  };
  if (t) {
    let [c, u, d, p, f, m] = Ss[t];
    (o.textContent = c),
      (r.textContent = u),
      (r.hidden = !1),
      h("h3", "panel-sub", "Why it matters"),
      h("p", null, d),
      h("h3", "panel-sub", "Where it hides"),
      h("p", null, p),
      h("h3", "panel-sub", t === "mosquito" || t === "larvae" ? "What helps" : "What we do"),
      h("p", null, f),
      (i.dataset.service = m);
  } else
    (o.textContent = "Field guide"),
      (r.hidden = !0),
      h("p", "panel-lede", "Everything living around this house is tappable. Look for the glint when the camera settles on a shot."),
      (i.dataset.service = "Not sure");
  if (e) {
    let c = h("div", "bug-finale", ""),
      u = document.createElement("p");
    (u.className = "bug-finale-h"), (u.textContent = "You found them all.");
    let d = document.createElement("p");
    (d.textContent = "We find them for a living."), c.append(u, d);
  }
  let l = h("ol", "bug-list", "");
  for (let c of Ho) {
    let u = document.createElement("li");
    (u.className = n.has(c) ? "got" : ""),
      (u.textContent = n.has(c) ? Ss[c][0] : "Not found yet"),
      c === t && u.classList.add("here"),
      l.appendChild(u);
  }
}
var rt = (s, t = document) => t.querySelector(s),
  hs = (s, t = document) => Array.from(t.querySelectorAll(s)),
  Zn = {
    foundation: [
      "Foundation line",
      "Where crawling pests make first contact with the home. Cracks, expansion joints and the siding seam become highways in.",
      "We treat the foundation and the ground right next to it, so pests hit a barrier before they reach the walls.",
    ],
    door: [
      "Doors",
      "Gaps under thresholds and around frames let pests walk straight inside.",
      "We treat around door frames and thresholds, where foot traffic and light draw pests in.",
    ],
    window: [
      "Windows",
      "Torn screens, gaps around frames and weep holes are common ways in.",
      "We treat window frames and sills from the outside, sealing off a favorite route indoors.",
    ],
    eaves: [
      "Eaves",
      "Soffit vents and fascia gaps, and a favorite place for paper wasps to start a nest.",
      "We sweep the eaves for nests and treat the soffit line where wasps and spiders settle.",
    ],
    utility: [
      "Utility lines",
      "Where pipes, hose bibs and AC line sets pass through the wall, the gaps around them are often left open.",
      "We treat where lines and pipes enter the house, the gaps most often left open.",
    ],
  },
  Ue = ["services", "about", "areas", "request"],
  Lo = !1,
  hn = null,
  un = () => {},
  pn = () => Lo;
function _a({ onMotionChange: s, onDrawer: t } = {}) {
  (un = t || un), d0(), u0(), p0(), f0(), m0(), E0(), w0(s);
}
function Cs() {
  document.documentElement.classList.add("no-webgl");
  let s = rt("#drawer");
  (s.hidden = !1),
    s.removeAttribute("role"),
    s.removeAttribute("aria-modal"),
    hs(".panel").forEach((t) => {
      t.id !== "bug" && (t.id !== "testimonials" || Ne.TESTIMONIALS.length) && (t.hidden = !1);
    }),
    hs(".beat").forEach((t) => t.removeAttribute("inert")),
    rt("#loader").classList.add("done");
}
function d0() {
  if (Ne.LOGO_SRC) {
    let s = rt("#brandLogo"),
      t = new Image();
    (t.alt = "All Season Pest Control"),
      (t.src = Ne.LOGO_SRC),
      (t.decoding = "async"),
      s.appendChild(t),
      (s.hidden = !1),
      (rt("#brandWord").hidden = !0);
  }
  Ne.PORTAL_URL &&
    hs(".portal-link").forEach((s) => {
      (s.href = Ne.PORTAL_URL), (s.hidden = !1), (s.target = "_blank"), (s.rel = "noopener");
    });
}
function Qn(s, { focusPanel: t = !1 } = {}) {
  Jn(null);
  for (let e of Ue) {
    let n = e === s,
      o = rt(`#tab-${e}`);
    o.setAttribute("aria-selected", String(n)), (o.tabIndex = n ? 0 : -1), (rt(`#${e}`).hidden = !n);
  }
  (rt("#drawerBody").scrollTop = 0), (rt("#drawer").scrollTop = 0), t && rt(`#${s}`).focus({ preventScroll: !0 });
  try {
    history.replaceState(null, "", `#${s}`);
  } catch {}
}
function Va() {
  let s = rt("#drawer"),
    t = rt("#drawerBackdrop");
  if (!Lo) {
    (hn = document.activeElement), (s.hidden = !1), (t.hidden = !1);
    for (let e of [rt("#top"), rt("#hud"), rt("#hotspots"), rt("#glints"), rt("#nav"), rt(".skip")]) e?.setAttribute("inert", "");
    requestAnimationFrame(() => {
      s.classList.add("on"), t.classList.add("on");
    }),
      (Lo = !0),
      un(!0);
  }
}
function dn(s = "services", { service: t } = {}) {
  if ((Ue.includes(s) || (s = "services"), document.documentElement.classList.contains("no-webgl"))) {
    rt(`#${s}`)?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  if ((Va(), Jn(null), t)) {
    let e = rt("#qService");
    e && (e.value = t);
  }
  Qn(s), requestAnimationFrame(() => rt(`#tab-${s}`).focus({ preventScroll: !0 }));
}
var Kn = () => {};
function Aa(s) {
  Kn = s;
}
function Pa(s, { all: t = !1, found: e } = {}) {
  Va();
  let n = rt("#bug");
  Ca(n, s, { all: t, found: e });
  for (let o of Ue) {
    let r = rt(`#tab-${o}`);
    r.setAttribute("aria-selected", "false"), (r.tabIndex = o === "services" ? 0 : -1), (rt(`#${o}`).hidden = !0);
  }
  (n.hidden = !1),
    (rt("#drawerBody").scrollTop = 0),
    (rt("#drawer").scrollTop = 0),
    Jn(s),
    requestAnimationFrame(() => n.focus({ preventScroll: !0 }));
}
function Jn(s) {
  let t = s != null;
  rt("#drawer").classList.toggle("bug-mode", t),
    rt("#drawerBackdrop").classList.toggle("bug-mode", t),
    t || (rt("#bug").hidden = !0),
    Kn(t ? s : null);
}
function zs() {
  if (!Lo) return;
  let s = rt("#drawer"),
    t = rt("#drawerBackdrop");
  s.classList.remove("on"), t.classList.remove("on");
  for (let e of [rt("#top"), rt("#hud"), rt("#hotspots"), rt("#glints"), rt("#nav"), rt(".skip")]) e?.removeAttribute("inert");
  Kn(null),
    (Lo = !1),
    un(!1),
    setTimeout(() => {
      Lo || ((s.hidden = !0), (t.hidden = !0));
    }, 450);
  try {
    history.replaceState(null, "", location.pathname + location.search);
  } catch {}
  (hn && document.contains(hn) ? hn : rt("#brandLink"))?.focus({ preventScroll: !0 });
}
function u0() {
  document.addEventListener("click", (s) => {
    let t = s.target.closest("[data-panel]");
    t && (s.preventDefault(), dn(t.dataset.panel, { service: t.dataset.service }));
  }),
    rt(".skip").addEventListener("click", (s) => {
      s.preventDefault(), dn("services");
    }),
    rt("#menuBtn").addEventListener("click", () => dn("services")),
    rt("#drawerClose").addEventListener("click", zs),
    rt("#drawerBackdrop").addEventListener("click", zs);
  for (let s of Ue) rt(`#tab-${s}`).addEventListener("click", () => Qn(s));
  rt(".tabs").addEventListener("keydown", (s) => {
    let t = Ue.findIndex((n) => rt(`#tab-${n}`) === document.activeElement);
    if (t < 0) return;
    let e = null;
    s.key === "ArrowRight" && (e = (t + 1) % Ue.length),
      s.key === "ArrowLeft" && (e = (t - 1 + Ue.length) % Ue.length),
      s.key === "Home" && (e = 0),
      s.key === "End" && (e = Ue.length - 1),
      e !== null && (s.preventDefault(), Qn(Ue[e]), rt(`#tab-${Ue[e]}`).focus());
  }),
    document.addEventListener(
      "keydown",
      (s) => {
        s.key === "Tab" && document.documentElement.classList.add("kbd");
      },
      { capture: !0 },
    ),
    document.addEventListener("pointerdown", () => document.documentElement.classList.remove("kbd"), { capture: !0, passive: !0 }),
    document.addEventListener("keydown", (s) => {
      if (!Lo) return;
      if (s.key === "Escape") {
        s.preventDefault(), zs();
        return;
      }
      if (s.key !== "Tab") return;
      let t = hs(
        '#drawer a[href], #drawer button:not([disabled]), #drawer input, #drawer select, #drawer textarea, #drawer [tabindex="0"]',
      ).filter((o) => o.offsetParent !== null && !o.closest("[hidden]"));
      if (!t.length) return;
      let e = t[0],
        n = t[t.length - 1];
      s.shiftKey && document.activeElement === e
        ? (s.preventDefault(), n.focus())
        : !s.shiftKey && document.activeElement === n && (s.preventDefault(), e.focus());
    }),
    window.addEventListener("hashchange", () => tr());
}
function tr() {
  let s = (location.hash || "").slice(1),
    t = s === "contact" ? "request" : s;
  return Ue.includes(t) ? (dn(t), !0) : !1;
}
async function Ga(s, t) {
  let e = t.textContent;
  try {
    await navigator.clipboard.writeText(s), (t.textContent = "Copied");
  } catch {
    let n = t.previousElementSibling;
    if (n) {
      let o = document.createRange();
      o.selectNodeContents(n);
      let r = getSelection();
      r.removeAllRanges(), r.addRange(o);
    }
    t.textContent = "Selected";
  }
  setTimeout(() => {
    t.textContent = e;
  }, 1800);
}
function p0() {
  hs("button.copy-btn").forEach((s) => s.addEventListener("click", () => Ga(s.dataset.copy, s)));
}
function f0() {
  let s = rt("#quoteForm"),
    t = rt("#formStatus"),
    e = rt("#handoff"),
    n = rt("#qSubmit"),
    o = hs("[required]", s);
  o.forEach((a) => a.addEventListener("input", () => a.removeAttribute("aria-invalid"))),
    s.addEventListener("submit", async (a) => {
      a.preventDefault(), (t.className = "form-status");
      let i = o.filter((d) => !d.value.trim()),
        h = rt("#qEmail"),
        l = h.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(h.value.trim());
      if (
        (o.forEach((d) => {
          i.includes(d) ? d.setAttribute("aria-invalid", "true") : d.removeAttribute("aria-invalid");
        }),
        l && h.setAttribute("aria-invalid", "true"),
        i.length || l)
      ) {
        let d = {
            name: "your name",
            phone: "your phone number",
            address: "your address or town",
            details: "a short description of the problem",
          },
          p = i.map((m) => d[m.name] || m.name),
          f = p.length > 1 ? `${p.slice(0, -1).join(", ")} and ${p[p.length - 1]}` : p[0];
        (t.textContent = i.length ? `Add ${f} to continue.` : "Check the email address format."),
          t.classList.add("err"),
          (i[0] || h).focus();
        return;
      }
      let c = Object.fromEntries(new FormData(s).entries()),
        u = [
          "Service request: All Season Pest Control",
          `Name: ${c.name}`,
          `Phone: ${c.phone}`,
          c.email ? `Email: ${c.email}` : null,
          `Address/town: ${c.address}`,
          `Service: ${c.service}`,
          `Best way to reach me: ${c.contactPref}`,
          "",
          c.details,
        ].filter((d) => d !== null).join(`
`);
      if (Ne.FORM_ENDPOINT) {
        (n.disabled = !0), (n.textContent = "Sending\u2026");
        try {
          let d = await fetch(Ne.FORM_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ ...c, _subject: `Service request: ${c.service}` }),
          });
          if (!d.ok) throw new Error(String(d.status));
          (t.textContent = `Request sent. We\u2019ll reach out by ${c.contactPref.toLowerCase()}.`),
            t.classList.add("ok"),
            s.reset(),
            (e.hidden = !0);
        } catch {
          (t.textContent = "The request didn\u2019t go through. Send it by text or email below."), t.classList.add("err"), r(u);
        } finally {
          (n.disabled = !1), (n.textContent = "Send request");
        }
        return;
      }
      (t.textContent = "Not sent yet. Choose how to send it below."), r(u);
    });
  function r(a) {
    (rt("#handoffText").textContent = a),
      (rt("#handoffSms").href = `sms:+1${Ne.PHONE}?&body=${encodeURIComponent(a)}`),
      (rt("#handoffMail").href = `mailto:${Ne.EMAIL}?subject=${encodeURIComponent("Service request")}&body=${encodeURIComponent(a)}`),
      (e.hidden = !1);
    let i = rt("#handoffCopy");
    (i.onclick = () => Ga(a, i)), e.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
}
var ks = [
  { name: "Jonesboro", lat: 35.8423, lon: -90.7043, hub: !0 },
  { name: "Lake City", lat: 35.8162, lon: -90.4343 },
];
function m0() {
  let s = rt("#areaMap"),
    t = "http://www.w3.org/2000/svg",
    e = (N, j, P = s) => {
      let V = document.createElementNS(t, N);
      for (let [Z, st] of Object.entries(j)) V.setAttribute(Z, st);
      return P.appendChild(V), V;
    },
    n = 600,
    o = 420,
    r = 70,
    a = 35.94,
    i = Math.cos((a * Math.PI) / 180),
    h = -90.88,
    l = -90.36,
    c = 35.76,
    u = 36.11,
    d = (n - r * 2) / ((l - h) * i),
    p = (o - r * 2) / (u - c),
    f = Math.min(d, p),
    m = (n - (l - h) * i * f) / 2,
    b = (o - (u - c) * f) / 2,
    S = (N, j) => [m + (j - h) * i * f, o - b - (N - c) * f],
    M = e("g", { stroke: "rgba(241,237,232,0.07)", "stroke-width": 1 });
  for (let N = -90.9; N <= -90.3; N += 0.1) {
    let [j] = S(0, N);
    e("line", { x1: j, y1: 0, x2: j, y2: o }, M);
  }
  for (let N = 35.7; N <= 36.2; N += 0.1) {
    let [, j] = S(N, 0);
    e("line", { x1: 0, y1: j, x2: n, y2: j }, M);
  }
  let g = ks[0],
    [T, R] = S(g.lat, g.lon),
    v = e("defs", {}),
    E = e("radialGradient", { id: "cov" }, v);
  e("stop", { offset: "0%", "stop-color": "#a5121d", "stop-opacity": "0.35" }, E),
    e("stop", { offset: "100%", "stop-color": "#a5121d", "stop-opacity": "0" }, E);
  let w = ks.map((N) => S(N.lat, N.lon)),
    k = w.reduce((N, j) => N + j[0], 0) / w.length,
    A = w.reduce((N, j) => N + j[1], 0) / w.length,
    _ = Math.max(...w.map((N) => Math.hypot(N[0] - k, N[1] - A))) + 60;
  e("circle", { cx: k, cy: A, r: _, fill: "url(#cov)" });
  let q = e("g", { stroke: "rgba(239,74,83,0.5)", "stroke-width": 1, "stroke-dasharray": "3 5", fill: "none" });
  for (let N of ks.slice(1)) {
    let [j, P] = S(N.lat, N.lon);
    e("line", { x1: T, y1: R, x2: j, y2: P }, q);
  }
  for (let N of ks) {
    let [j, P] = S(N.lat, N.lon);
    N.hub
      ? (e("circle", { cx: j, cy: P, r: 14, fill: "none", stroke: "#ef4a53", "stroke-width": 1 }),
        e("circle", { cx: j, cy: P, r: 6, fill: "#ef4a53" }))
      : e("circle", { cx: j, cy: P, r: 4.5, fill: "#f1ede8" });
    let V = e("text", {
      x: j + (N.hub ? 20 : 10),
      y: P + 4,
      fill: N.hub ? "#f1ede8" : "#c9c0b9",
      "font-family": "JetBrains Mono, monospace",
      "font-size": N.hub ? 14 : 12,
      "letter-spacing": "1.5",
    });
    V.textContent = N.name.toUpperCase();
  }
  let L = (10 / 69.05) * f,
    z = o - 26,
    G = 28;
  e("line", { x1: G, y1: z, x2: G + L, y2: z, stroke: "#a39992", "stroke-width": 1 }),
    e("line", { x1: G, y1: z - 5, x2: G, y2: z + 5, stroke: "#a39992" }),
    e("line", { x1: G + L, y1: z - 5, x2: G + L, y2: z + 5, stroke: "#a39992" });
  let O = e("text", {
    x: G,
    y: z - 10,
    fill: "#a39992",
    "font-family": "JetBrains Mono, monospace",
    "font-size": 11,
    "letter-spacing": "1",
  });
  O.textContent = "10 MI";
  let U = e("text", { x: n - 34, y: 34, fill: "#a39992", "font-family": "JetBrains Mono, monospace", "font-size": 12 });
  (U.textContent = "N"),
    e("line", { x1: n - 30, y1: 42, x2: n - 30, y2: 66, stroke: "#a39992" }),
    (rt("#townList").innerHTML = ks.map((N) => `<li>${N.name}</li>`).join("") + "<li>Surrounding areas</li>");
}
function E0() {
  if (!Ne.TESTIMONIALS.length) return;
  let s = rt("#testiGrid");
  for (let t of Ne.TESTIMONIALS) {
    let e = document.createElement("figure");
    e.className = "founder";
    let n = document.createElement("blockquote");
    (n.textContent = `\u201C${t.quote}\u201D`), (n.style.margin = "0");
    let o = document.createElement("figcaption");
    (o.className = "founder-role"), (o.textContent = [t.name, t.town].filter(Boolean).join(" \xB7 ")), e.append(n, o), s.appendChild(e);
  }
  rt("#testimonials").hidden = !1;
}
function Da() {
  try {
    let s = localStorage.getItem("asp-reduce-motion");
    if (s !== null) return s === "1";
  } catch {}
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function w0(s) {
  let t = rt("#motionToggle"),
    e = (n) => {
      t.setAttribute("aria-pressed", String(n)), (t.textContent = n ? "Motion reduced" : "Reduce motion"), s?.(n);
    };
  e(Da()),
    t.addEventListener("click", () => {
      let n = t.getAttribute("aria-pressed") !== "true";
      try {
        localStorage.setItem("asp-reduce-motion", n ? "1" : "0");
      } catch {}
      e(n);
    });
}
var Fa = Da;
var qe = (s) => document.querySelector(s),
  vn = (s) => Array.from(document.querySelectorAll(s)),
  Oa = Math.PI * 2,
  g0 = qe("#scene"),
  fn = qe("#loader"),
  La = qe("#loaderBar"),
  mn = qe("#loaderText"),
  xn = qe("#scrollHint"),
  _s = vn(".hs"),
  Io = qe("#hud"),
  $a = vn("#hud button"),
  Ba = qe("#hudPos"),
  x0 = qe("#hudTicks"),
  y0 = qe("#hudCurrent"),
  v0 = Fr(),
  us = vn(".beat").map((s) => {
    let t = Vo.findIndex((e) => e[1] === s.dataset.stop);
    return { el: s, w: v0[t], station: Vo[t][0], o: -1, on: !1, inert: s.hasAttribute("inert") };
  }),
  As = Fa(),
  kt = null,
  Wt = null,
  It = null,
  Pe = null,
  So = { x: 0, y: 0 },
  Ke = null,
  wn = !1,
  yn = null,
  T0 = {},
  er = !1,
  ja = !1,
  Ya = performance.now();
for (let s of ["wheel", "touchstart", "keydown", "pointerdown"])
  addEventListener(
    s,
    () => {
      (Ya = performance.now()), wn && xn.classList.add("gone");
    },
    { passive: !0 },
  );
var No = 0;
document.documentElement.classList.add("js");
_a({
  onMotionChange: (s) => {
    (As = s), It && (It.mode = s ? "stations" : "smooth");
  },
  onDrawer: (s) => {
    (ja = s), It && (It.locked = s), s && xn.classList.add("gone");
  },
});
tr();
window.matchMedia("(pointer: coarse)").matches && (qe("#scrollHintText").textContent = "Swipe to explore");
function b0() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return !1;
  }
}
function Xa(s) {
  for (let t of us) {
    let [e, n, o, r] = t.w,
      a = pe(s, e, n, o, r);
    if (Math.abs(a - t.o) > 0.002 || (a === 0) != (t.o === 0)) {
      t.o = a;
      let l = t.kids || (t.kids = Array.from(t.el.children)),
        c = l.length,
        u = 0.22;
      (t.el.style.opacity = a > 0 ? "1" : "0"),
        l.forEach((d, p) => {
          let f = Math.min(1, Math.max(0, a * (1 + (c - 1) * u) - p * u));
          (d.style.opacity = f.toFixed(3)), (d.style.transform = As ? "none" : `translate3d(0, ${((1 - f) * 12).toFixed(1)}px, 0)`);
        });
    }
    let i = a > 0.01;
    i !== t.on && ((t.on = i), t.el.classList.toggle("on", i));
    let h = a < 0.5;
    h !== t.inert && ((t.inert = h), t.el.toggleAttribute("inert", h));
  }
}
var Ia = -1;
function M0(s) {
  let t = 0,
    e = 1 / 0;
  return (
    Xo.forEach((n, o) => {
      let r = me(s - n.start);
      r < e && ((e = r), (t = o));
    }),
    t
  );
}
function R0() {
  let s = "http://www.w3.org/2000/svg";
  Xo.forEach((t, e) => {
    let n = Pe.toScroll(t.start) * Oa,
      o = document.createElementNS(s, "line");
    o.setAttribute("x1", (Math.sin(n) * 18).toFixed(2)),
      o.setAttribute("y1", (-Math.cos(n) * 18).toFixed(2)),
      o.setAttribute("x2", (Math.sin(n) * 26).toFixed(2)),
      o.setAttribute("y2", (-Math.cos(n) * 26).toFixed(2)),
      o.setAttribute("class", "tick"),
      (o.dataset.i = e),
      x0.appendChild(o);
  });
}
function Qa(s, t) {
  let e = me(t) * Oa;
  Ba.setAttribute("cx", (Math.sin(e) * 22).toFixed(2)), Ba.setAttribute("cy", (-Math.cos(e) * 22).toFixed(2));
  let n = M0(s);
  n !== Ia &&
    ((Ia = n),
    $a.forEach((o, r) => o.setAttribute("aria-current", String(r === n))),
    vn("#hudTicks .tick").forEach((o, r) => o.classList.toggle("on", r === n)),
    (y0.textContent = `${String(n + 1).padStart(2, "0")} ${Xo[n].label}`));
}
var Bo = [],
  H0 = 0,
  Za = [],
  Ka = [],
  Na = !1,
  Ja = [];
function S0(s) {
  let t = !pn() && pe(s, 0.79, 0.805, 0.905, 0.92) > 0.5;
  t !== Na && ((Na = t), Io.classList.toggle("quiet", t)), t && Wt.projectHotspots(kt.width, kt.height, Bo);
  let e = [];
  for (let i of us) i.o > 0.3 && i.rects && e.push(...i.rects);
  e.push(...(t ? Ka : Za)), (Ja = e);
  let n = Ke && Vs && ro && !ro.hidden ? ro.getBoundingClientRect() : null,
    o = 14,
    r = _s.map((i, h) => (t && Bo[h]?.visible ? { left: Bo[h].x - o, right: Bo[h].x + o, top: Bo[h].y - o, bottom: Bo[h].y + o } : null)),
    a = [];
  _s.forEach((i, h) => {
    let l = Bo[h],
      c = t && l && l.visible;
    if (c) {
      i._off || k0(i);
      let u = kt.width,
        d = (v, E) => (w) => w && v[0] < w.right + E && v[2] > w.left - E && v[1] < w.bottom + E && v[3] > w.top - E,
        p = (v, E) => e.some(d(v, E)),
        f = (v) => v[0] < 8 || v[2] > u - 8 || p(v, 8) || a.some(d(v, 4)) || r.some((E, w) => w !== h && d(v, 2)(E)),
        m = [l.x - o, l.y - o, l.x + o, l.y + o],
        b = l.x + i._lw > u - 24,
        S = i._tw / 2,
        M = 4,
        g = {
          right: [l.x - o, l.y - o, l.x + i._lw, l.y + o],
          left: [l.x - i._lw, l.y - o, l.x + o, l.y + o],
          above: [l.x - S, l.y - o - M - 26, l.x + S, l.y + o],
          below: [l.x - S, l.y - o, l.x + S, l.y + o + M + 26],
        },
        T = "bare";
      if (p(m, 4)) c = !1;
      else if (i._tw) {
        for (let v of b ? ["left", "right", "above", "below"] : ["right", "left", "above", "below"])
          if (!f(g[v])) {
            T = v;
            break;
          }
      }
      if (
        (c &&
          T !== i._place &&
          ((i._place = T),
          i.classList.toggle("flip", T === "left"),
          i.classList.toggle("bare", T === "bare"),
          i.classList.toggle("above", T === "above"),
          i.classList.toggle("below", T === "below")),
        c && T !== "bare")
      ) {
        let v = g[T];
        a.push({ left: v[0], top: v[1], right: v[2], bottom: v[3] });
      }
      let R = l.y > kt.height * 0.52;
      c && R !== i._up && ((i._up = R), i.classList.toggle("up", R)),
        c && n && i.dataset.id !== Ke && m[0] < n.right && m[2] > n.left && m[1] < n.bottom && m[3] > n.top && (c = !1);
    }
    if (
      (c !== i._on &&
        ((i._on = c),
        i.classList.toggle("on", c),
        (i.tabIndex = c ? 0 : -1),
        i.setAttribute("aria-hidden", String(!c)),
        !c && Ke === i.dataset.id && ko(null)),
      c)
    ) {
      let u = i._place === "left" ? (i._w || (i._w = i.offsetWidth)) - i._off : i._off;
      i.style.transform = `translate3d(${(l.x - u).toFixed(1)}px, ${(l.y - i._off).toFixed(1)}px, 0)`;
    }
  }),
    !t && Ke && ko(null);
}
function k0(s) {
  s._off = s.offsetHeight / 2 || 13;
  let t = s.querySelector(".hs-label"),
    e = s.classList.contains("bare");
  e && s.classList.remove("bare"),
    (s._tw = t ? t.offsetWidth : 0),
    (s._lw = 14 + (s._tw ? 10 + s._tw + 8 : 0)),
    e && s.classList.add("bare"),
    (s._w = 0);
}
var ro = qe("#hsSheet");
function ko(s) {
  if (
    s !== Ke &&
    ((Ke = s),
    _s.forEach((t) => t.classList.toggle("active", t.dataset.id === s)),
    Wt && (Wt.hoverGroup = s ? Wt.house.hotspots.find((t) => t.id === s)?.group : null),
    ro)
  ) {
    if (s && Vs) {
      let [t, e, n] = Zn[s];
      (ro.querySelector("strong").textContent = t),
        (ro.querySelector(".hs-sheet-why").textContent = e),
        (ro.querySelector(".hs-sheet-how").textContent = n || ""),
        (ro.hidden = !1);
    } else ro.hidden = !0;
    document.documentElement.classList.toggle("hs-open", !ro.hidden);
  }
}
var Vs = !!window.matchMedia?.("(hover: none) and (pointer: coarse)").matches;
Vs && document.documentElement.classList.add("touch");
document.addEventListener(
  "pointerdown",
  (s) => {
    s.pointerType !== "mouse" && !Vs && ((Vs = !0), document.documentElement.classList.add("touch"), Wt && gn()),
      Ke && s.pointerType !== "mouse" && !(s.target.closest && (s.target.closest(".hs") || s.target.closest("#hsSheet"))) && ko(null);
  },
  { capture: !0 },
);
_s.forEach((s) => {
  let [t, e, n] = Zn[s.dataset.id],
    o = document.createElement("span");
  (o.className = "hs-tip"),
    (o.id = `tip-${s.dataset.id}`),
    o.setAttribute("role", "tooltip"),
    (o.innerHTML = '<strong></strong><span class="hs-why"></span><span class="hs-how"></span>'),
    (o.children[0].textContent = t),
    (o.children[1].textContent = e),
    (o.children[2].textContent = n || ""),
    s.appendChild(o),
    s.setAttribute("aria-describedby", o.id),
    s.addEventListener("pointerenter", (r) => {
      r.pointerType === "mouse" && ko(s.dataset.id);
    }),
    s.addEventListener("pointerleave", (r) => {
      r.pointerType === "mouse" && Ke === s.dataset.id && ko(null);
    }),
    s.addEventListener("pointerdown", (r) => {
      r.pointerType !== "mouse" && ko(Ke === s.dataset.id ? null : s.dataset.id);
    }),
    s.addEventListener("focus", () => ko(s.dataset.id)),
    s.addEventListener("blur", () => {
      Ke === s.dataset.id && ko(null);
    }),
    s.addEventListener("click", (r) => r.preventDefault());
});
var Eo = 0;
function z0(s, t) {
  let e = It.current;
  It.update(s);
  let n = It.current;
  (Eo = me(Pe.toFilm(n))),
    Wt.update(s, t, Eo, So, As ? 0 : 1),
    Xa(Eo),
    Qa(Eo, n),
    S0(Eo),
    !wn && Math.abs(n - No) > 0.004 && ((wn = !0), xn.classList.add("gone")),
    (Wt.moving = Math.abs(n - e) > 1e-6);
  {
    let o = (Wt.brightView || 0) > (er ? 0.12 : 0.25);
    o !== er && ((er = o), document.documentElement.classList.toggle("bright-bg", o));
  }
  Ee && !Wt.moving && A0(),
    !Ee && !Wt.moving && WQ(),
    (kt.adaptHold = (!!Ee || !wq || wq.length > 0) && !Wt.moving),
    ds && _0(s),
    yn &&
      yn.update(Wt.projectBugs(kt.width, kt.height, Eo, !pn() && Math.abs(n - e) < 1e-6 && !document.body.classList.contains("dip"), T0)),
    wn && !ja && Math.abs(n - e) < 1e-6 && performance.now() - Ya > 14e3 && xn.classList.remove("gone");
}
function C0(s) {
  let t = [],
    e = 0,
    n = (r) => {
      r && r.width > 0 && r.height > 0 && t.push({ left: r.left, right: r.right, top: r.top - e, bottom: r.bottom - e });
    },
    o = document.createRange();
  for (let r of s.el.children) {
    if (getComputedStyle(r).display === "none") continue;
    if (((e = parseFloat(r.style.transform?.split(",")[1]) || 0), r.querySelector("a, button, li"))) {
      for (let i of r.children) n(i.getBoundingClientRect());
      continue;
    }
    o.selectNodeContents(r);
    let a = [...o.getClientRects()].filter((i) => i.width > 1);
    if (!a.length) {
      n(r.getBoundingClientRect());
      continue;
    }
    n({
      left: Math.min(...a.map((i) => i.left)),
      right: Math.max(...a.map((i) => i.right)),
      top: Math.min(...a.map((i) => i.top)),
      bottom: Math.max(...a.map((i) => i.bottom)),
      width: 1,
      height: 1,
    });
  }
  return t;
}
function gn() {
  It && (It.viewH = window.innerHeight);
  let s = window.matchMedia("(max-width: 760px) and (orientation: portrait), (max-width: 760px) and (min-height: 541px)").matches;
  for (let a of us) a.rects = C0(a);
  for (let a of _s) (a._off = 0), (a._w = 0);
  let t = (a) => {
      let i = a?.getBoundingClientRect();
      return i && i.width && i.height ? i : null;
    },
    e = [t(document.querySelector(".nav"))];
  Za = e.concat([t(Io)]).filter(Boolean);
  let n = Io.classList.contains("quiet");
  Io.classList.add("quiet");
  let o = t(Io.querySelector(".hud-current"));
  (Ka = e
    .concat([t(Io.querySelector(".hud-dial")), o && { left: o.right - 150, right: o.right, top: o.top, bottom: o.bottom }])
    .filter(Boolean)),
    Io.classList.toggle("quiet", n);
  let r = us[0].el.getBoundingClientRect();
  (H0 = Math.min(window.innerWidth * 0.55, r.left + Math.min(r.width, 544)) + 24),
    s ? Wt.setShift(0, 0.2) : Wt.setShift(window.innerWidth < 1150 ? 0.21 : 0.15, 0);
}
var Ua = !1,
  Ee = null,
  qa = 0,
  ds = null,
  En = 0,
  or = 0,
  sr = 0;
function _0(s) {
  (En += s),
    or++,
    s > 1 / 40 && sr++,
    !(En < 0.5) &&
      ((ds.textContent = `${Math.round(or / En)} fps \xB7 slow ${sr} \xB7 res ${kt.pixelRatio.toFixed(2)} \xB7 q${kt.degradeLevel} \xB7 prep ${Ee ? Ee.length : 0} \xB7 ${kt.quality.tier}`),
      (En = 0),
      (or = 0),
      (sr = 0));
}
function V0() {
  let s = [];
  return (
    kt.scene.traverse((t) => {
      (t.isMesh || t.isPoints || t.isLine) && t.material && s.push(t);
    }),
    s
  );
}
var Wa = ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap", "alphaMap", "bumpMap"];
/* Scenes ahead, drawn before they are reached. Compiling shaders is not enough on a phone: the
   first real draw of a scene still has to upload its meshes and build its pipelines, which is the
   stutter on a first pass that is gone on the second. So while the picture is still (and during
   loading, for the first few), each stop and the stretch between is drawn once, unseen, from its
   own camera, nearest ahead first. */
var wq = null,
  wcam = null,
  wlast = 0,
  wn4 = 0;
function WV(s) {
  let t = kt.renderer,
    e = Wt.path.sample(me(s), { pos: [0, 0, 0], look: [0, 0, 0], params: {} });
  wcam || (wcam = kt.camera.clone()),
    wcam.copy(kt.camera),
    wcam.position.fromArray(e.pos),
    wcam.up.set(0, 1, 0),
    wcam.lookAt(e.look[0], e.look[1], e.look[2]),
    (wcam.fov = Math.min(75, e.fov * 1.7)),
    wcam.clearViewOffset(),
    wcam.updateProjectionMatrix(),
    wcam.updateMatrixWorld();
  let n = t.shadowMap.autoUpdate;
  t.shadowMap.autoUpdate = !1;
  try {
    t.setRenderTarget(kt.mainTarget || null), t.render(kt.scene, wcam);
  } catch {}
  (t.shadowMap.autoUpdate = n), t.setRenderTarget(null);
}
function WQ() {
  if (!wq) {
    wq = [];
    for (let e = 0; e < Vo.length; e++) {
      let n = Vo[e][0],
        o = me(Vo[(e + 1) % Vo.length][0] - n);
      wq.push(n, me(n + o / 3), me(n + (2 * o) / 3));
    }
  }
  let s = performance.now();
  if (!wq.length || s - wlast < 140 || document.body.classList.contains("dip")) return;
  wlast = s;
  let t = 0,
    e = 9,
    n = wn4++ % 4 === 3;
  for (let o = 0; o < wq.length; o++) {
    let r = n ? me(Eo - wq[o]) : me(wq[o] - Eo);
    r < e && ((e = r), (t = o));
  }
  WV(wq.splice(t, 1)[0]);
}
function A0() {
  let s = kt.renderer,
    t = performance.now();
  if (t - qa < 70 || document.body.classList.contains("dip")) return;
  qa = t;
  let e = s.extensions.has("KHR_parallel_shader_compile"),
    n = kt.mainTarget;
  s.setRenderTarget(n || null);
  try {
    if (e) {
      s.compile(kt.scene, kt.camera);
      for (let o of Ee) for (let r of [].concat(o.material)) for (let a of Wa) r[a]?.isTexture && s.initTexture(r[a]);
      Ee = null;
    } else {
      for (; Ee.length; ) {
        let o = Ee.shift(),
          r = [].concat(o.material),
          a = r.some((i) => !s.properties.get(i).currentProgram);
        for (let i of r) for (let h of Wa) i[h]?.isTexture && s.initTexture(i[h]);
        if (a) {
          s.compile(o, kt.camera, kt.scene);
          break;
        }
      }
      Ee.length || (Ee = null);
    }
  } catch {
    Ee = null;
  }
  s.setRenderTarget(null);
}
function P0() {
  let s = fn.querySelector(".logo-loader"),
    t = document.querySelector(".logo-nav"),
    e = s?.getBoundingClientRect(),
    n = t?.getBoundingClientRect();
  if (As || !e?.width || !n?.width) {
    fn.classList.add("done");
    return;
  }
  let o = n.left + n.width / 2 - (e.left + e.width / 2),
    r = n.top + n.height / 2 - (e.top + e.height / 2);
  document.documentElement.classList.add("handoff"),
    fn.classList.add("leaving"),
    (s.style.transform = `translate(${o}px, ${r}px) scale(${n.width / e.width})`),
    setTimeout(() => {
      document.documentElement.classList.remove("handoff"), fn.classList.add("done");
    }, 1250);
}
async function G0() {
  if (!b0()) {
    Cs();
    return;
  }
  let s = new URLSearchParams(location.search).get("tier");
  (mn.textContent = "Tuning for this device"), await new Promise((l) => requestAnimationFrame(l));
  let t = Cn({ tier: ["high", "mid", "low"].includes(s) ? s : null, gpu: s ? null : xr() });
  try {
    kt = new Bs(g0, { quality: t });
  } catch (l) {
    console.warn("WebGL unavailable, showing the static page.", l), Cs();
    return;
  }
  document.documentElement.classList.add("film");
  let e = (l, c) => {
      (La.style.transform = `scaleX(${Math.min(1, l).toFixed(3)})`), (document.getElementById("loaderPct").textContent = `${Math.round(Math.min(1, l) * 100)}%`), c && (mn.textContent = c);
    },
    n = new URLSearchParams(location.search),
    o = n.get("bake") === "0" ? null : Cr();
  t.tier !== "low" &&
    n.get("photos") !== "0" &&
    (await Rr({ aniso: Math.min(8, kt.renderer.capabilities.getMaxAnisotropy()), onProgress: (l) => e(l * 0.25, "Materials") })),
    await o,
    (Wt = new cn(kt));
  let r = (l, c) => {
    (La.style.transform = `scaleX(${Math.min(1, l).toFixed(3)})`), (document.getElementById("loaderPct").textContent = `${Math.round(Math.min(1, l) * 100)}%`), c && (mn.textContent = c);
  };
  try {
    await Wt.build((l, c) => r(0.25 + l * 0.5, c === "Done" ? "Lighting" : c));
  } catch (l) {
    console.error(l), Cs();
    return;
  }
  let a = us.map((l) => [l.w[0], l.w[3], Ao.hold]);
  (Pe = new qs(Wt.path, { holds: a, floor: Ao.floor, blur: Ao.blur, regions: Ao.regions, plateaus: us.map((l) => [l.w[1], l.w[2]]) })),
    (It = new ln({ loopPx: Ao.loopPx })),
    (It.stops = Vo.map(([l]) => me(Pe.toScroll(l)))),
    (It.durFor = Ur(Wt.path, Pe, Ir(Wt.path, Pe, { shotsPerSec: Ao.shotsPerSec }))),
    (It.moveFor = Nr(Wt.path, Pe, Lr)),
    (It.stations = It.stops.slice()),
    (It.mode = As ? "stations" : "smooth"),
    (No = It.stops[Vo.findIndex((l) => l[1] === "landing")]),
    It.reset(No);
  let i = !1;
  (It.onDip = (l) => {
    i ||
      ((i = !0),
      document.body.classList.add("dip"),
      setTimeout(() => {
        (It.at = l),
          It.cutTo(It.stopU(l)),
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              document.body.classList.remove("dip"), (i = !1);
            }),
          );
      }, 420));
  }),
    It.attach(document.body, { isBlocked: (l) => Ua || pn() || !!(l.target && l.target.closest && l.target.closest(".drawer")) }),
    R0(),
    gn(),
    window.addEventListener("resize", gn),
    (() => {
      let l = document.getElementById("scene"), c = 0, u = screen.orientation?.type ?? window.orientation;
      let d = () => { let p = screen.orientation?.type ?? window.orientation; p !== u && ((u = p), l.classList.add("cut"), clearTimeout(c), (c = setTimeout(() => l.classList.remove("cut"), 380))); };
      window.addEventListener("orientationchange", d), window.addEventListener("resize", d);
    })(),
    document.fonts?.ready.then(gn),
    window.addEventListener(
      "pointermove",
      (l) => {
        l.pointerType === "mouse" &&
          (Ke ||
            ((So.x = (l.clientX / window.innerWidth) * 2 - 1),
            (So.y = -((l.clientY / window.innerHeight) * 2 - 1)),
            Wt.setPointer(So.x, So.y, !0)));
      },
      { passive: !0 },
    ),
    document.addEventListener("pointerleave", () => {
      (So.x = So.y = 0), Wt.setPointer(0, 0, !1);
    }),
    (yn = za({ open: (l, c) => Pa(l, { ...c, found: yn.found }) })),
    Aa((l) => {
      let c = Wt.inspect || (Wt.inspect = { id: null, amt: 0, sx: 0, sy: 0, p: new nr.Vector3() });
      if (((c.id = l), document.documentElement.classList.toggle("bug-open", !!l), !l)) return;
      let u = window.innerWidth,
        d = u <= 760 && window.innerHeight > u * 0.9;
      (c.sx = d ? 0 : -Math.min(600, u) / 2 / u), (c.sy = d ? 0.3 : 0);
    }),
    $a.forEach((l, c) => l.addEventListener("click", () => It.goToPhase(me(Pe.toScroll(Xo[c].land))))),
    qe("#brandLink").addEventListener("click", (l) => {
      l.preventDefault(), zs(), It.goToPhase(me(Pe.toScroll(Xo[0].land)));
    }),
    r(0.78, "Lighting"),
    await new Promise((l) => requestAnimationFrame(l));
  let h = me(Pe.toFilm(No));
  for (let l = 0; l < 2; l++)
    Wt.update(1 / 60, l / 60, h, So, 1),
      l === 0 && (kt.shafts.strength = Math.max(kt.shafts.strength, 0.5)),
      kt.composer.render(1 / 60),
      r(0.8 + 0.03 * (l + 1), "Lighting"),
      await new Promise((c) => requestAnimationFrame(c));
  {
    let l = [0.096, 0.112, 0.126, 0.14, 0.153, 0.192, 0.923, 0.966];
    for (let c = 0; c < l.length; c++)
      WV(l[c]), r(0.86 + (0.14 * (c + 1)) / l.length, "Getting the first scenes ready"), await new Promise((u) => requestAnimationFrame(u));
  }
  if (
    ((Ee = V0()),
    (kt.dof.enabled = !1),
    kt.composer.render(1 / 60),
    (kt.dof.enabled = !0),
    Xa(me(Pe.toFilm(No))),
    Qa(me(Pe.toFilm(No)), No),
    kt.onLost(() => {
      (Ua = !0), document.documentElement.classList.remove("film"), Cs();
      let l = document.getElementById("lostNote");
      l && (l.hidden = !1);
    }),
    new URLSearchParams(location.search).has("stats") &&
      ((ds = document.createElement("div")),
      ds.setAttribute("aria-hidden", "true"),
      (ds.style.cssText =
        "position:fixed;left:8px;bottom:calc(6px + env(safe-area-inset-bottom));z-index:99;font:10px/1 ui-monospace,Menlo,monospace;color:#fff;opacity:.55;pointer-events:none;text-shadow:0 0 3px #000"),
      document.body.appendChild(ds)),
    kt.onFrame(z0),
    (kt.adaptiveDelay = 3),
    kt.start(),
    (mn.textContent = "Ready"),
    requestAnimationFrame(P0),
    (window.__THREE = nr),
    (window.__engine = kt),
    (window.__world = Wt),
    (window.__journey = It),
    (window.__pacing = Pe),
    (window.__phase = () => Eo),
    (window.__stops = Vo),
    (window.__hsObstacles = () => Ja),
    (window.__stats = () => kt.summary()),
    (window.__warmLeft = (l) => (l && (Ee = null), Ee ? Ee.length : 0)),
    (window.__viewsLeft = () => (wq ? wq.length : -1)),
    (window.__manual = () => kt.stop()),
    (window.__place = (l, c = 12, u = 1 / 30) => {
      It.reset(l);
      for (let d = 0; d < c; d++) kt.frame(u);
      return Eo;
    }),
    (window.__scroll = (l, c = 1, u = 1 / 60) => {
      It.scrollBy(l);
      let d = Math.round(c / u);
      for (let p = 0; p < d; p++) kt.frame(u);
      return Eo;
    }),
    (window.__ready = !0),
    location.hash === "#perf")
  ) {
    let l = document.createElement("div");
    (l.style.cssText =
      "position:fixed;left:8px;bottom:8px;z-index:200;font:12px/1.4 ui-monospace,monospace;background:rgba(0,0,0,.75);color:#fff;padding:6px 8px;pointer-events:none;white-space:pre"),
      document.body.appendChild(l),
      setInterval(() => {
        let c = kt.summary();
        l.textContent = `tier ${c.tier} (${c.device})  gpu test ${c.gpuTestMs ?? "-"} ms
${c.fpsMean.toFixed(0)} fps  p95 ${c.frameMs.p95.toFixed(1)} ms  res ${c.pixelRatio.toFixed(2)}x  step-down ${c.degradeLevel}
${c.drawCalls} draws  ${(c.triangles / 1e3).toFixed(0)}k tris  baked light ${Wt.bakedMaterials ? "on" : "off"}`;
      }, 1e3);
  }
}
G0();
