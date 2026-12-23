import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { FullScreenQuad, Pass } from "three/addons/postprocessing/Pass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { FXAAShader } from "three/addons/shaders/FXAAShader.js";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
function seededRandom(s) {
  let t = s >>> 0;
  return function () {
    t |= 0;
    t = (t + 1831565813) | 0;
    let e = Math.imul(t ^ (t >>> 15), 1 | t);
    e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e;
    return ((e ^ (e >>> 14)) >>> 0) / 4294967296;
  };
}
function hash3(s, t, e) {
  let n = (s * 374761393 + t * 668265263 + e * 2147483647) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
function hash4(s, t, e, n) {
  let o = (s * 374761393 + t * 668265263 + e * 2246822519 + n * 3266489917) | 0;
  o = Math.imul(o ^ (o >>> 13), 1274126177);
  return ((o ^ (o >>> 16)) >>> 0) / 4294967296;
}
var quinticFade = (s) => s * s * s * (s * (s * 6 - 15) + 10),
  lerp = (s, t, e) => s + (t - s) * e;
/* Smooth noise for a whole picture at once, one value per pixel, repeating every `period` cells: the
   picture spans fx cells across and fy down. Each column's and row's place in the grid is worked
   out once, not at every pixel; drawing these pictures was the longest part of starting up on the
   phones that use them. fbmLayer adds up several, each twice as fine and half as strong. */
function noiseLayer(size, fx, fy, period, seed, into = new Float64Array(size * size), weight = 1) {
  let axis = (f) => {
      let low = new Int32Array(size),
        high = new Int32Array(size),
        fade = new Float64Array(size);
      for (let i = 0; i < size; i++) {
        let at = (i / size) * f,
          cell = Math.floor(at);
        low[i] = ((cell % period) + period) % period;
        high[i] = (low[i] + 1) % period;
        fade[i] = quinticFade(at - cell);
      }
      return { low, high, fade };
    },
    X = axis(fx),
    Y = axis(fy),
    row = (cy) => {
      let values = new Float64Array(period);
      for (let i = 0; i < period; i++) values[i] = hash3(i, cy, seed);
      return values;
    },
    top = null,
    bottom = null,
    { low, high, fade } = X;
  for (let y = 0, p = 0; y < size; y++) {
    if (!top || Y.low[y] !== Y.low[y - 1]) {
      top = row(Y.low[y]);
      bottom = row(Y.high[y]);
    }
    let f = Y.fade[y];
    for (let x = 0; x < size; x++, p++) {
      let l = low[x],
        h = high[x],
        k = fade[x],
        a = lerp(top[l], top[h], k);
      into[p] += weight * lerp(a, lerp(bottom[l], bottom[h], k), f);
    }
  }
  return into;
}
function fbmLayer(size, fx, fy, { octaves: e = 5, period: n = 8, seed: o = 1 } = {}) {
  let sum = new Float64Array(size * size),
    total = 0;
  for (let u = 0, i = 0.5, c = 1; u < e; u++, i *= 0.5, c *= 2) {
    noiseLayer(size, fx * c, fy * c, n * c, o + u * 17, sum, i);
    total += i;
  }
  for (let p = 0; p < sum.length; p++) sum[p] /= total;
  return sum;
}
function valueNoise3(s, t, e, n = 7) {
  let o = Math.floor(s),
    r = Math.floor(t),
    a = Math.floor(e),
    i = s - o,
    h = t - r,
    l = e - a,
    c = quinticFade(i),
    u = quinticFade(h),
    d = quinticFade(l),
    p = (m, b, S) => hash4(o + m, r + b, a + S, n);
  return (
    lerp(
      lerp(lerp(p(0, 0, 0), p(1, 0, 0), c), lerp(p(0, 1, 0), p(1, 1, 0), c), u),
      lerp(lerp(p(0, 0, 1), p(1, 0, 1), c), lerp(p(0, 1, 1), p(1, 1, 1), c), u),
      d,
    ) *
      2 -
    1
  );
}
function fbm3(s, t, e, n = 3, o = 7) {
  let r = 0.5,
    a = 0,
    i = 0,
    h = 1;
  for (let l = 0; l < n; l++) {
    a += r * valueNoise3(s * h, t * h, e * h, o + l * 31);
    i += r;
    r *= 0.5;
    h *= 2.03;
  }
  return a / i;
}
function noise1d(s, t = 3) {
  return valueNoise3(s, t * 1.37, t * 0.71, t);
}
var clamp = (s, t = 0, e = 1) => Math.min(e, Math.max(t, s)),
  smoothstep = (s, t, e) => {
    let n = clamp((e - s) / (t - s));
    return n * n * (3 - 2 * n);
  };
var dampTo = (s, t, e, n) => lerp(s, t, 1 - Math.exp(-e * n));
var textureAnisotropy = 4;
function setTextureAnisotropy(s) {
  textureAnisotropy = s;
}
function makeDataTexture(s, t, e, n = [1, 1]) {
  let o = new THREE.DataTexture(s, t, t, THREE.RGBAFormat);
  o.wrapS = o.wrapT = THREE.RepeatWrapping;
  o.repeat.set(n[0], n[1]);
  o.generateMipmaps = true;
  o.minFilter = THREE.LinearMipmapLinearFilter;
  o.magFilter = THREE.LinearFilter;
  o.anisotropy = textureAnisotropy;
  if (e) o.colorSpace = THREE.SRGBColorSpace;
  o.needsUpdate = true;
  return o;
}
/* Colour, roughness and bump (normal) maps generated from noise functions. Nothing is computed
   until a map is first asked for, and the colour and roughness only if they are: with the photo
   textures loaded, most of these are never needed (they are the fallback), or only for their bump
   map, and generating them was the slowest part of starting up. The pixels are the same either
   way. `heightFn` and `colorFn` are given the picture's size once and return the function that
   answers for a pixel (u, v from 0 to 1, height, index), so each can prepare its noise first. */
function proceduralMaps(size, { heightFn, colorFn, roughFn, normalStrength = 2, repeat = [1, 1] }) {
  let count = size * size,
    heights = null,
    normalMap = null,
    surface = null,
    heightField = () => {
      if (!heights) {
        let at = heightFn(size);
        heights = new Float32Array(count);
        for (let y = 0, p = 0; y < size; y++) for (let x = 0; x < size; x++, p++) heights[p] = at(x / size, y / size, p);
      }
      return heights;
    },
    makeNormal = () => {
      let h = heightField(),
        pixels = new Uint8Array(count * 4);
      for (let y = 0; y < size; y++)
        for (let x = 0; x < size; x++) {
          let p = y * size + x,
            left = h[y * size + ((x - 1 + size) % size)],
            right = h[y * size + ((x + 1) % size)],
            up = h[((y - 1 + size) % size) * size + x],
            down = h[((y + 1) % size) * size + x],
            nx = ((left - right) * normalStrength * size) / 256,
            ny = ((down - up) * normalStrength * size) / 256,
            nz = 1,
            length = Math.sqrt(nx * nx + ny * ny + 1);
          nx /= length;
          ny /= length;
          nz /= length;
          pixels[p * 4] = (nx * 0.5 + 0.5) * 255;
          pixels[p * 4 + 1] = (ny * 0.5 + 0.5) * 255;
          pixels[p * 4 + 2] = (nz * 0.5 + 0.5) * 255;
          pixels[p * 4 + 3] = 255;
        }
      return makeDataTexture(pixels, size, false, repeat);
    },
    makeSurface = () => {
      let h = heightField(),
        colorAt = colorFn(size),
        color = new Uint8Array(count * 4),
        rough = new Uint8Array(count * 4);
      for (let y = 0; y < size; y++)
        for (let x = 0; x < size; x++) {
          let p = y * size + x,
            u = x / size,
            v = y / size,
            c = colorAt(u, v, h[p], p);
          color[p * 4] = clamp(c[0]) * 255;
          color[p * 4 + 1] = clamp(c[1]) * 255;
          color[p * 4 + 2] = clamp(c[2]) * 255;
          color[p * 4 + 3] = 255;
          let r = roughFn ? roughFn(u, v, h[p]) : 0.8;
          rough[p * 4] = rough[p * 4 + 1] = rough[p * 4 + 2] = clamp(r) * 255;
          rough[p * 4 + 3] = 255;
        }
      return { map: makeDataTexture(color, size, true, repeat), roughnessMap: makeDataTexture(rough, size, false, repeat) };
    };
  return {
    get map() {
      return (surface || (surface = makeSurface())).map;
    },
    get roughnessMap() {
      return (surface || (surface = makeSurface())).roughnessMap;
    },
    get normalMap() {
      return normalMap || (normalMap = makeNormal());
    },
  };
}
var proceduralCache = new Map();
function cached(s, t) {
  if (!proceduralCache.has(s)) proceduralCache.set(s, t());
  return proceduralCache.get(s);
}
function concreteMaps(s = 512, t = 3, e = [0.42, 0.4, 0.38]) {
  return cached(`concrete2${s}${t}`, () =>
    proceduralMaps(s, {
      heightFn: (z) => {
        let r = fbmLayer(z, 3, 3, { octaves: 5, period: 3, seed: t }),
          a = noiseLayer(z, 3, 260, 3, t + 7),
          i = noiseLayer(z, 220, 220, 220, t + 9),
          h = noiseLayer(z, 40, 40, 40, t + 4);
        return (n, o, p) => {
          let l = h[p] > 0.93 ? (h[p] - 0.93) * 5 : 0;
          return r[p] * 0.25 + a[p] * 0.1 + i[p] * 0.12 - l * 0.35;
        };
      },
      colorFn: (z) => {
        let a = fbmLayer(z, 2, 2, { octaves: 4, period: 2, seed: t + 2 }),
          i = fbmLayer(z, 5, 5, { octaves: 3, period: 5, seed: t + 5 }),
          h = noiseLayer(z, 300, 300, 300, t + 11);
        return (n, o, r, p) => {
          let l = 0.8 + (a[p] - 0.5) * 0.1 + (r - 0.3) * 0.18 - Math.max(0, i[p] - 0.68) * 0.35;
          if (h[p] > 0.82) l *= 0.88;
          else if (h[p] < 0.12) l *= 1.06;
          return [e[0] * l, e[1] * l, e[2] * l];
        };
      },
      roughFn: (n, o, r) => 0.8 + (1 - r) * 0.12,
      normalStrength: 2.2,
    }),
  );
}
function woodMaps(s = 512, t = 5, e = [0.3, 0.22, 0.16]) {
  return cached(`wood${s}${t}`, () =>
    proceduralMaps(s, {
      heightFn: (z) => {
        let r = fbmLayer(z, 2, 8, { octaves: 3, period: 2, seed: t }),
          i = noiseLayer(z, 8, 240, 8, t + 3);
        return (n, o, p) => 0.5 + Math.sin((o * 40 + r[p] * 6) * Math.PI) * 0.18 + i[p] * 0.25;
      },
      colorFn: () => (n, o, r) => {
        let a = 0.55 + r * 0.6;
        return [e[0] * a, e[1] * a, e[2] * a];
      },
      roughFn: (n, o, r) => 0.7 + (1 - r) * 0.2,
      normalStrength: 1.8,
    }),
  );
}
function sidingMaps(s = 512, t = 8, e = [0.78, 0.76, 0.72], n = 6) {
  return cached(`siding${s}${t}${n}`, () =>
    proceduralMaps(s, {
      heightFn: (z) => {
        let h = noiseLayer(z, 6, 220, 6, t);
        return (o, r, p) => {
          let a = (r * n) % 1;
          return (a < 0.06 ? (a / 0.06) * 0.3 : 0.3 + (a - 0.06) * 0.7) + h[p] * 0.05;
        };
      },
      colorFn: (z) => {
        let a = fbmLayer(z, 4, 4, { octaves: 3, period: 4, seed: t + 1 });
        return (o, r, i, p) => {
          let c = (0.82 - a[p] * 0.25) * ((r * n) % 1 < 0.05 ? 0.45 : 1);
          return [e[0] * c, e[1] * c, e[2] * c];
        };
      },
      roughFn: () => 0.62,
      normalStrength: 5,
    }),
  );
}
function shingleMaps(s = 512, t = 11) {
  let e = seededRandom(t),
    n = Array.from(
      {
        length: 256,
      },
      () => 0.62 + e() * 0.5,
    ),
    o = Array.from(
      {
        length: 64,
      },
      () => e(),
    ),
    r = Array.from(
      {
        length: 256,
      },
      () => 0.7 + e() * 0.6,
    ),
    a = 10,
    i = 8,
    h = (l, c) => {
      let u = Math.floor(c * a),
        d = l * i + o[u & 63] * i,
        p = Math.floor(d),
        f = d - p,
        m = r[(u * 31 + p) & 255];
      return {
        r: u,
        c: p,
        f: f / Math.min(1, m),
        b: (c * a) % 1,
      };
    };
  return cached(`shingles2${s}${t}`, () =>
    proceduralMaps(s, {
      heightFn: (z) => {
        let p = noiseLayer(z, 260, 260, 260, t);
        return (l, c, i) => {
          let u = h(l, c),
            d = u.f < 0.025 || u.f > 0.995 ? 0.25 : 1;
          return u.b * 0.7 * d + p[i] * 0.22;
        };
      },
      colorFn: (z) => {
        let g = noiseLayer(z, 420, 420, 420, t + 3);
        return (l, c, u, i) => {
          let d = h(l, c),
            p = n[(d.r * 13 + d.c * 7) & 255],
            f = d.b < 0.14 ? 0.55 + d.b * 3 : 1,
            b = p * f * (0.82 + g[i] * 0.36) * (0.62 + u * 0.45);
          return [0.205 * b, 0.195 * b, 0.19 * b];
        };
      },
      roughFn: () => 0.92,
      normalStrength: 4,
    }),
  );
}
function paperMaps(s = 256, t = 17) {
  return cached(`paper2${s}${t}`, () =>
    proceduralMaps(s, {
      heightFn: (z) => {
        let h = fbmLayer(z, 4, 30, { octaves: 4, period: 4, seed: t });
        return (e, n, p) => h[p];
      },
      colorFn: (z) => {
        let r = fbmLayer(z, 2, 12, { octaves: 3, period: 2, seed: t + 5 });
        return (e, n, o, p) => {
          let a = r[p] > 0.55 ? [0.64, 0.61, 0.55] : r[p] > 0.42 ? [0.5, 0.46, 0.41] : [0.37, 0.34, 0.3],
            i = 0.8 + o * 0.4;
          return [a[0] * i, a[1] * i, a[2] * i];
        };
      },
      roughFn: () => 0.95,
      normalStrength: 2,
    }),
  );
}
function hairMaps(s = 256, t = 19) {
  return cached(`hair${s}${t}`, () =>
    proceduralMaps(s, {
      heightFn: (z) => {
        let a = noiseLayer(z, 120, 12, 120, t),
          i = noiseLayer(z, 240, 40, 240, t + 1);
        return (e, n, p) => a[p] * 0.7 + i[p] * 0.3;
      },
      colorFn: () => (e, n, o) => [0.75 + o * 0.25, 0.75 + o * 0.25, 0.75 + o * 0.25],
      roughFn: (e, n, o) => 0.45 + o * 0.4,
      normalStrength: 1.6,
    }),
  );
}
function wingTexture({ size: s = 512, tint: t = "rgba(70,40,25,0.55)", vein: e = "rgba(30,18,12,0.95)", seed: n = 23, cells: o = 7 } = {}) {
  return cached(`wing${s}${n}${t}`, () => {
    let r = document.createElement("canvas");
    r.width = s;
    r.height = s / 2;
    let a = r.getContext("2d"),
      i = r.width,
      h = r.height,
      l = seededRandom(n),
      c = a.createLinearGradient(0, 0, 0, h);
    c.addColorStop(0, t);
    c.addColorStop(1, t.replace(/[\d.]+\)$/, "0.25)"));
    a.fillStyle = c;
    a.fillRect(0, 0, i, h);
    a.strokeStyle = e;
    a.lineCap = "round";
    a.lineWidth = 5;
    a.beginPath();
    a.moveTo(0, 4);
    a.lineTo(i, 6);
    a.stroke();
    let u = [];
    for (let p = 0; p < 5; p++) {
      let f = 10 + (p * (h - 20)) / 5,
        m = [];
      a.lineWidth = 2.6 - p * 0.35;
      a.beginPath();
      a.moveTo(0, h * 0.15 + p * 2);
      for (let b = 0; b <= i; b += i / 8) {
        let S = h * 0.12 + f * (0.4 + 0.6 * (b / i)) + (l() - 0.5) * 6;
        m.push([b, S]);
        a.lineTo(b, S);
      }
      a.stroke();
      u.push(m);
    }
    a.lineWidth = 1.5;
    for (let p = 0; p < u.length - 1; p++)
      for (let f = 0; f < o; f++) {
        let m = 1 + Math.floor(l() * 7),
          b = u[p][m],
          S = u[p + 1][Math.min(8, m + (l() > 0.5 ? 1 : 0))];
        a.beginPath();
        a.moveTo(b[0], b[1]);
        a.lineTo(S[0], S[1]);
        a.stroke();
      }
    a.fillStyle = e;
    a.beginPath();
    a.ellipse(i * 0.7, 9, i * 0.05, 5, 0, 0, Math.PI * 2);
    a.fill();
    let d = new THREE.CanvasTexture(r);
    d.colorSpace = THREE.SRGBColorSpace;
    d.anisotropy = textureAnisotropy;
    return d;
  });
}
function dotTexture(s = 64) {
  return cached(`dot${s}`, () => {
    let t = document.createElement("canvas");
    t.width = t.height = s;
    let e = t.getContext("2d"),
      n = e.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    n.addColorStop(0, "rgba(255,255,255,1)");
    n.addColorStop(0.35, "rgba(255,255,255,0.55)");
    n.addColorStop(1, "rgba(255,255,255,0)");
    e.fillStyle = n;
    e.fillRect(0, 0, s, s);
    let o = new THREE.CanvasTexture(t);
    o.colorSpace = THREE.SRGBColorSpace;
    return o;
  });
}
function barkMaps(s = 512, t = 37) {
  return cached(`bark${s}${t}`, () =>
    proceduralMaps(s, {
      heightFn: (z) => {
        let r = fbmLayer(z, 4, 2, { octaves: 3, period: 4, seed: t }),
          a = noiseLayer(z, 90, 30, 90, t + 1);
        return (e, n, p) => Math.abs(Math.sin((e * 18 + r[p] * 3) * Math.PI)) * 0.7 + a[p] * 0.3;
      },
      colorFn: () => (e, n, o) => {
        let r = 0.35 + o * 0.6;
        return [0.27 * r, 0.2 * r, 0.15 * r];
      },
      roughFn: () => 0.95,
      normalStrength: 5,
    }),
  );
}
function mulchMaps(s = 512, t = 41) {
  return cached(`mulch${s}${t}`, () =>
    proceduralMaps(s, {
      heightFn: (z) => {
        let r = noiseLayer(z, 60, 14, 60, t),
          a = noiseLayer(z, 14, 60, 14, t + 3),
          i = noiseLayer(z, 200, 200, 200, t + 5);
        return (n, o, p) => Math.max(r[p], a[p]) * 0.8 + i[p] * 0.2;
      },
      colorFn: () => (n, o, r) => {
        let a = 0.25 + r * 0.7;
        return [0.24 * a, 0.14 * a, 0.09 * a];
      },
      roughFn: () => 0.9,
      normalStrength: 5,
    }),
  );
}
if (!THREE.ShaderChunk.opaque_fragment.includes("hdrGuard"))
  THREE.ShaderChunk.opaque_fragment += `
/* hdrGuard */ gl_FragColor.rgb = min(max(gl_FragColor.rgb, vec3(0.0)), vec3(512.0));`;
/* A lamp that doesn't reach a pixel (out of range, not lit yet by day, or pointing elsewhere) adds
   exactly nothing to it, yet its highlight was still worked out there, for every one of the yard's
   lamps. Leaving those out gives the same picture for a good part less work per pixel. */
THREE.ShaderChunk.lights_fragment_begin = THREE.ShaderChunk.lights_fragment_begin.replaceAll("RE_Direct( directLight,", "if ( directLight.visible ) RE_Direct( directLight,");
var dofShader = {
    uniforms: {
      tColor: {
        value: null,
      },
      tDepth: {
        value: null,
      },
      tAO: {
        value: null,
      },
      aoOn: {
        value: 0,
      },
      near: {
        value: 0.1,
      },
      far: {
        value: 1e3,
      },
      focus: {
        value: 5,
      },
      range: {
        value: 2,
      },
      maxBlur: {
        value: 6,
      },
      falloff: {
        value: 0,
      },
      resolution: {
        value: new THREE.Vector2(1, 1),
      },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader: `
    precision highp float;
    uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tAO; uniform float aoOn;
    uniform float near, far, focus, range, maxBlur, falloff; uniform vec2 resolution;
    float aoAt(vec2 uv){ if (aoOn < 0.5) return 1.; vec2 t = 2. / resolution; float s = 0.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) s += texture2D(tAO, uv + vec2(float(x), float(y)) * t).x; return s / 9.; }
    varying vec2 vUv;
    float viewZ(float d){ float z = d*2.-1.; return (2.*near*far)/(far+near - z*(far-near)); }
    float cocAt(float d){ float z = viewZ(d); float c = clamp((abs(z-focus) - range*0.25)/range, 0., 1.); return c >= 0. ? c : 0.; }
    float coc(vec2 uv){ return cocAt(texture2D(tDepth, uv).x); }
    // no NaN or overflow ever leaves this pass (comparisons with NaN are false)
    vec4 clean(vec4 c){ c.rgb = min(c.rgb, vec3(512.)); return vec4(c.r >= 0. ? c.r : 0., c.g >= 0. ? c.g : 0., c.b >= 0. ? c.b : 0., 1.); }
    void main(){
      float d0 = texture2D(tDepth, vUv).x;
      float c0 = cocAt(d0);
      vec4 base = clean(texture2D(tColor, vUv));
      float ao = aoAt(vUv); ao = ao >= 0. && ao <= 1. ? ao : 1.;
      if (c0 < 0.02 || maxBlur < 0.5) {
        #ifdef SHARP
        // the plane of focus resolves a little crisper: fine texture is lifted, edges that are
        // already hard are left alone, and nothing goes past its neighbours (no halos)
        if (c0 < 0.02) {
          vec2 px = 1. / resolution;
          vec3 a = clean(texture2D(tColor, vUv + vec2(px.x, 0.))).rgb, b = clean(texture2D(tColor, vUv - vec2(px.x, 0.))).rgb;
          vec3 c = clean(texture2D(tColor, vUv + vec2(0., px.y))).rgb, d = clean(texture2D(tColor, vUv - vec2(0., px.y))).rgb;
          vec3 mn = min(base.rgb, min(min(a, b), min(c, d))), mx = max(base.rgb, max(max(a, b), max(c, d)));
          float k = 0.22 * (1. - c0 * 50.) * (1. - smoothstep(0.15, 0.6, (mx.g - mn.g) / (mx.g + mn.g + 0.02)));
          base.rgb = clamp(base.rgb + (base.rgb * 4. - a - b - c - d) * k, mn, mx);
        }
        #endif
        // where the lens blur is off (small phones), the out-of-focus ground in close-ups falls
        // away a little in light and colour instead, so the subject still stands apart
        float f = d0 < 0.9999 ? falloff * c0 : 0.;
        base.rgb = mix(base.rgb, vec3(dot(base.rgb, vec3(.299,.587,.114))), f * 0.8) * (1. - f);
        gl_FragColor = vec4(base.rgb * ao, base.a); return;
      }
      vec4 sum = base; float wsum = 1.;
      float r = c0 * maxBlur;
      const float GA = 2.39996323;
      // toward the corners the lens barrel clips the aperture, so the blur discs narrow along the
      // line to the centre (cat's-eye bokeh)
      vec2 q = (vUv - .5) * vec2(resolution.x / resolution.y, 1.); float ql = dot(q, q);
      vec2 rad = q * inversesqrt(max(ql, 1e-4)); float squeeze = 0.34 * smoothstep(0.06, 0.7, ql);
      // the spiral is turned by a different amount at every pixel, so a wide blur resolves into
      // fine grain instead of ghost copies of every edge
      float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float rot = jit * 6.2831853;
      for (int i = 1; i < TAPS; i++) {
        float fi = float(i);
        float rr = sqrt((fi - 0.5 + (jit - 0.5) * 0.6) / float(TAPS - 1)) * r;
        vec2 o = vec2(cos(fi*GA + rot), sin(fi*GA + rot)) * rr;
        o = (o - rad * dot(o, rad) * squeeze) / resolution;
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
  aoShader = {
    uniforms: {
      tDepth: {
        value: null,
      },
      projInv: {
        value: new THREE.Matrix4(),
      },
      proj: {
        value: new THREE.Matrix4(),
      },
      radius: {
        value: 20,
      },
      strength: {
        value: 0.9,
      },
      resolution: {
        value: new THREE.Vector2(1, 1),
      },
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
  shaftsShader = {
    uniforms: {
      tDepth: {
        value: null,
      },
      tColor: {
        value: null,
      },
      sunUV: {
        value: new THREE.Vector2(0.5, 0.5),
      },
      aspect: {
        value: 1,
      },
    },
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
  gradeShader = {
    uniforms: {
      tDiffuse: {
        value: null,
      },
      tShafts: {
        value: null,
      },
      shaftOn: {
        value: 0,
      },
      shaftCol: {
        value: new THREE.Color(1, 0.8, 0.5),
      },
      time: {
        value: 0,
      },
      vignette: {
        value: 0.6,
      },
      grain: {
        value: 0.018,
      },
      ca: {
        value: 25e-5,
      },
      lensScale: {
        value: new THREE.Vector2(1, 1),
      },
      grainPx: {
        value: 1,
      },
      tHalo: {
        value: null,
      },
      tGlare: {
        value: null,
      },
      tStreak: {
        value: null,
      },
      glow: {
        value: 0,
      },
      fade: {
        value: 1,
      },
      exposure: {
        value: 1,
      },
      warm: {
        value: 0,
      },
      tDepth: {
        value: null,
      },
      lens: {
        value: new THREE.Vector4(1, 1, 1, 1),
      },
      falloff: {
        value: 0,
      },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: `
    precision highp float;
    #ifdef DIRECT
    uniform sampler2D tDepth; uniform vec4 lens; uniform float falloff;   // lens: near, far, focus, range
    #endif
    uniform sampler2D tDiffuse, tShafts; uniform float shaftOn; uniform vec3 shaftCol;
    uniform float time, vignette, grain, ca, grainPx, glow, fade, exposure, warm; uniform vec2 lensScale; varying vec2 vUv;
    uniform sampler2D tHalo, tGlare, tStreak;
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
      float r2 = dot(d*lensScale, d*lensScale);
      vec2 off = d * ca * (1. + r2*3.);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - off).b;
      #ifdef DIRECT
      // the scene comes straight in, with no lens pass before this one: the same guard against
      // stray values, and the same falling away of the out-of-focus ground in close-ups
      col = vec3(col.r >= 0. ? min(col.r, 512.) : 0., col.g >= 0. ? min(col.g, 512.) : 0., col.b >= 0. ? min(col.b, 512.) : 0.);
      float d0 = texture2D(tDepth, vUv).x;
      if (falloff > 0. && d0 < 0.9999) {
        float z = 2. * lens.x * lens.y / (lens.y + lens.x - (d0 * 2. - 1.) * (lens.y - lens.x));
        float f = falloff * clamp((abs(z - lens.z) - lens.w * 0.25) / lens.w, 0., 1.);
        col = mix(col, vec3(dot(col, vec3(.299, .587, .114))), f * 0.8) * (1. - f);
      }
      #endif
      if (shaftOn > 0.001) col += texture2D(tShafts, vUv).r * shaftCol * shaftOn;
      #ifdef GLOW
      // the lens answers bright lamps and lit glass: a tight red-orange halo (light scattering back
      // through the film) and a wider warm glare, both read from the glow's own blurs
      col += (dot(texture2D(tHalo, vUv).rgb, vec3(0.2126, 0.7152, 0.0722)) * vec3(0.13, 0.039, 0.01) + texture2D(tGlare, vUv).rgb * vec3(0.12, 0.103, 0.084)) * glow;
      #endif
      #ifdef STREAK
      col += texture2D(tStreak, vUv).rgb * glow;
      #endif
      col = max(col, 0.);
      col *= mix(.3, 1., 1. - smoothstep(.2, 1.3, r2 * vignette * 1.5));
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
      // film grain: the same size on every screen, strongest in the lower mid-tones, gone in pure black
      vec2 gp = floor(gl_FragCoord.xy / grainPx);
      col += (h(gp * 0.731) - .5) * grain * 2.6 * sqrt(y) * (1. - y);
      // dither of one 8-bit step per channel, so smooth skies never band
      float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(time) * 61., vec2(0.06711056, 0.00583715))));
      col += (fract(n + vec3(0., 0.333, 0.667)) - .5) / 255.;
      gl_FragColor = vec4(clamp(col, 0., 1.) * fade, 1.);
    }`,
  },
  streakShader = {
    uniforms: {
      tSrc: {
        value: null,
      },
      knee: {
        value: 2.5,
      },
      gain: {
        value: 0.9,
      },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader: `
    precision highp float;
    uniform sampler2D tSrc; uniform float knee, gain; varying vec2 vUv;
    void main(){
      vec3 s = vec3(0.); float ws = 0.;
      for (int i = -15; i <= 15; i++) {
        float f = float(i), w = exp(-abs(f) * 0.24);
        vec3 c = texture2D(tSrc, vUv + vec2(f * STEP, 0.)).rgb;
        s += c * smoothstep(knee, knee * 2.5, dot(c, vec3(0.2126, 0.7152, 0.0722))) * w; ws += w;
      }
      s = min(s / ws * gain, vec3(4.));
      gl_FragColor = vec4(s.r >= 0. ? s.r : 0., s.g >= 0. ? s.g : 0., s.b >= 0. ? s.b : 0., 1.);
    }`,
  },
  /* The last pass: grade, vignette, grain. With a glow pass before it, it also reads that pass's
     blurs for the lens halo and glare, and on the high tier first draws the horizontal streak of
     the very brightest lamps into a small strip (1/16 of the width, 1/4 of the height). */
  GradePass = class extends ShaderPass {
    constructor(t) {
      let e = !!t.bloom && t.quality.glow,
        n = e && t.quality.streak,
        o = {};
      if (e) o.GLOW = 1;
      if (n) o.STREAK = 1;
      if (t.direct) o.DIRECT = 1;
      super({
        ...gradeShader,
        defines: o,
      });
      this.engine = t;
      if (e) {
        this.uniforms.tHalo.value = t.bloom.renderTargetsVertical[1].texture;
        this.uniforms.tGlare.value = t.bloom.renderTargetsVertical[3].texture;
      }
      if (n) {
        this.streakTarget = new THREE.WebGLRenderTarget(8, 8, {
          type: THREE.HalfFloatType,
          depthBuffer: false,
        });
        this.streakQuad = new FullScreenQuad(
          new THREE.ShaderMaterial({
            ...streakShader,
            defines: {
              STEP: "0.0125",
            },
          }),
        );
        this.streakQuad.material.uniforms.tSrc.value = t.bloom.renderTargetsVertical[0].texture;
        this.uniforms.tStreak.value = this.streakTarget.texture;
      }
    }
    render(t, e, n, o, r) {
      let a = this.engine,
        i = !!a.bloom && a.bloom.enabled;
      this.uniforms.glow.value = i ? 1 : 0;
      if (i && this.streakTarget) {
        let h = Math.max(8, a.mainTarget.width >> 4),
          l = Math.max(8, a.mainTarget.height >> 2),
          c = this.streakTarget;
        if (c.width !== h || c.height !== l) c.setSize(h, l);
        t.setRenderTarget(c);
        this.streakQuad.render(t);
      }
      if (a.direct) {
        let h = this.uniforms;
        n = a.mainTarget;
        h.tDepth.value = n.depthTexture;
        h.lens.value.set(a.camera.near, a.camera.far, a.dof.focus, a.dof.range);
        h.falloff.value = 0.14 * a.closeness;
      }
      super.render(t, e, n, o, r);
    }
  },
  PostPass = class extends Pass {
    constructor(t) {
      super();
      this.engine = t;
      this.dofQuad = new FullScreenQuad(
        new THREE.ShaderMaterial({
          ...dofShader,
          defines: {
            TAPS: t.quality.mobile ? 16 : t.quality.bokeh ? 40 : 28,
            ...(t.quality.sharp ? { SHARP: 1 } : null),
          },
        }),
      );
      this.aoQuad = new FullScreenQuad(new THREE.ShaderMaterial(aoShader));
      this.shaftQuad = new FullScreenQuad(new THREE.ShaderMaterial(shaftsShader));
      this.needsSwap = !t.direct;
    }
    render(t, e) {
      let n = this.engine,
        o = n.mainTarget;
      t.setRenderTarget(o);
      n.unseen?.hide(n.camera, o.height);
      t.render(n.scene, n.camera);
      n.unseen?.restore();
      if (n.direct) return;
      let r = n.quality.ao && n.ao.enabled;
      if (r) {
        let h = Math.max(1, o.width >> 1),
          l = Math.max(1, o.height >> 1);
        if (this.aoTarget) {
          if (this.aoTarget.width !== h || this.aoTarget.height !== l) this.aoTarget.setSize(h, l);
        } else
          this.aoTarget = new THREE.WebGLRenderTarget(h, l, {
            type: THREE.UnsignedByteType,
            depthBuffer: false,
          });
        let c = this.aoQuad.material.uniforms;
        c.tDepth.value = o.depthTexture;
        c.projInv.value.copy(n.camera.projectionMatrixInverse);
        c.proj.value.copy(n.camera.projectionMatrix);
        c.radius.value = n.ao.radius;
        c.strength.value = n.ao.strength;
        c.resolution.value.set(h, l);
        t.setRenderTarget(this.aoTarget);
        this.aoQuad.render(t);
      }
      let a = n.shafts;
      if (n.quality.shafts && a.strength > 0.01) {
        let h = Math.max(1, o.width >> 2),
          l = Math.max(1, o.height >> 2);
        if (this.shaftTarget) {
          if (this.shaftTarget.width !== h || this.shaftTarget.height !== l) this.shaftTarget.setSize(h, l);
        } else
          this.shaftTarget = new THREE.WebGLRenderTarget(h, l, {
            type: THREE.HalfFloatType,
            depthBuffer: false,
          });
        let c = this.shaftQuad.material.uniforms;
        c.tDepth.value = o.depthTexture;
        c.tColor.value = o.texture;
        c.sunUV.value.set(a.x, a.y);
        c.aspect.value = o.width / o.height;
        t.setRenderTarget(this.shaftTarget);
        this.shaftQuad.render(t);
        n.shaftTexture = this.shaftTarget.texture;
      } else n.shaftTexture = null;
      t.setRenderTarget(this.renderToScreen ? null : e);
      let i = this.dofQuad.material.uniforms;
      i.tColor.value = o.texture;
      i.tDepth.value = o.depthTexture;
      i.tAO.value = r ? this.aoTarget.texture : null;
      i.aoOn.value = r ? 1 : 0;
      i.near.value = n.camera.near;
      i.far.value = n.camera.far;
      i.focus.value = n.dof.focus;
      i.range.value = n.dof.range;
      /* close-ups get a wider blur on the high tier, and the light falloff where there is no blur at all */
      let u = n.closeness;
      i.maxBlur.value = n.dof.enabled && n.quality.dof ? n.dof.maxBlur * n.pixelRatio * (1 + n.quality.bokeh * u) : 0;
      i.falloff.value = i.maxBlur.value ? 0 : 0.14 * u;
      i.resolution.value.set(o.width, o.height);
      this.dofQuad.render(t);
    }
  };
function measureGpu({ budgetMs: s = 250 } = {}) {
  let t = document.createElement("canvas");
  t.width = t.height = 512;
  let e = t.getContext("webgl2", {
    antialias: false,
    powerPreference: "high-performance",
    preserveDrawingBuffer: false,
  });
  if (!e)
    return {
      ms: 1 / 0,
      renderer: "",
    };
  let n = (b, S) => {
      let M = e.createShader(b);
      e.shaderSource(M, S);
      e.compileShader(M);
      return M;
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
    return {
      ms: 1 / 0,
      renderer: "",
    };
  e.useProgram(o);
  let r = e.createBuffer();
  e.bindBuffer(e.ARRAY_BUFFER, r);
  e.bufferData(e.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), e.STATIC_DRAW);
  let a = e.getAttribLocation(o, "p");
  e.enableVertexAttribArray(a);
  e.vertexAttribPointer(a, 2, e.FLOAT, false, 0, 0);
  let i = e.getUniformLocation(o, "t"),
    h = new Uint8Array(4),
    l = (b) => {
      e.uniform1f(i, b * 0.37);
      e.drawArrays(e.TRIANGLES, 0, 3);
      e.readPixels(0, 0, 1, 1, e.RGBA, e.UNSIGNED_BYTE, h);
    },
    c = performance.now();
  l(0);
  l(1);
  let u = performance.now() - c,
    d = 0;
  if (((c = performance.now()), u < s)) for (; d < 12 && performance.now() - c < s; ) l(2 + d++);
  let p = d ? (performance.now() - c) / d : 1 / 0,
    f = e.getExtension("WEBGL_debug_renderer_info"),
    m = f ? e.getParameter(f.UNMASKED_RENDERER_WEBGL) : e.getParameter(e.RENDERER);
  e.getExtension("WEBGL_lose_context")?.loseContext();
  return {
    ms: p,
    renderer: String(m || ""),
  };
}
function chooseQuality({ tier: s = null, gpu: t = null } = {}) {
  let e = window.innerWidth,
    n = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)) || e < 760,
    o = navigator.deviceMemory || (n ? 6 : 8),
    r = s;
  if (!r) {
    let i = t ? t.ms : 1 / 0,
      h = t && /Apple/i.test(t.renderer);
    r = i <= (h ? 12 : 8) ? "high" : i <= (h ? 24 : 18) ? "mid" : "low";
    if (o <= 3 && r === "high") r = "mid";
  }
  let a = {
    desktop: {
      high: {
        maxDpr: 2,
        samples: 4,
        bloom: true,
        dof: true,
        ao: true,
        shafts: true,
        density: 1,
        texSize: 1024,
        shadowSize: 2048,
      },
      mid: {
        maxDpr: 1.5,
        samples: 4,
        bloom: true,
        dof: true,
        ao: true,
        shafts: true,
        density: 0.8,
        texSize: 1024,
        shadowSize: 2048,
      },
      low: {
        maxDpr: 1.25,
        samples: 2,
        bloom: true,
        dof: false,
        ao: false,
        shafts: true,
        density: 0.6,
        texSize: 1024,
        shadowSize: 1024,
      },
    },
    mobile: {
      high: {
        maxDpr: 2,
        samples: 4,
        bloom: true,
        dof: true,
        ao: true,
        shafts: true,
        density: 0.85,
        texSize: 1024,
        shadowSize: 2048,
      },
      mid: {
        maxDpr: 1.5,
        samples: 2,
        bloom: true,
        dof: true,
        ao: false,
        shafts: true,
        density: 0.6,
        texSize: 1024,
        shadowSize: 2048,
      },
      low: {
        maxDpr: 1,
        samples: 0,
        bloom: false,
        dof: false,
        ao: false,
        shafts: false,
        density: 0.4,
        texSize: 512,
        shadowSize: 1024,
      },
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
    shadows: true,
    fxaa: a.samples === 0,
    /* lens extras, all inside passes that already run: glow = halo and glare read from the glow
       pass (two texture reads), streak = lamp streak (one small strip), sharp = crisper plane of
       focus (four reads on in-focus pixels), bokeh = extra blur width in close-ups (40 taps not 28) */
    glow: a.bloom && r !== "low",
    streak: a.bloom && r === "high",
    sharp: r === "high" || (!n && r === "mid"),
    bokeh: !n && r === "high" ? 0.4 : 0,
    ...a,
  };
}
var Engine = class {
  constructor(t, { quality: e = chooseQuality() } = {}) {
    this.canvas = t;
    this.quality = e;
    this.renderer = new THREE.WebGLRenderer({
      canvas: t,
      antialias: false,
      powerPreference: "high-performance",
      alpha: false,
      stencil: false,
    });
    let n = this.renderer;
    /* Checking every shader for errors as it compiles makes the browser finish each compile before
       starting the next, which stalls the first frames on phones. The demo's shaders are tested;
       add ?debug to the address to turn the checks back on. */
    n.debug.checkShaderErrors = new URLSearchParams(location.search).has("debug");
    n.toneMapping = THREE.NeutralToneMapping;
    this.exposureScale = 0.88;
    n.toneMappingExposure = 1;
    n.outputColorSpace = THREE.SRGBColorSpace;
    n.shadowMap.enabled = e.shadows;
    n.shadowMap.type = THREE.PCFSoftShadowMap;
    n.info.autoReset = false;
    this.lostHooks = [];
    t.addEventListener("webglcontextlost", (o) => {
      o.preventDefault();
      this.lost = true;
      this.stop();
      for (let r of this.lostHooks) r();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.stop();
      else if (this.started && !this.lost) this.start();
    });
    this.degradeLevel = 0;
    this.degradeHooks = [];
    setTextureAnisotropy(Math.min(8, n.capabilities.getMaxAnisotropy()));
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, e.maxDpr);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.3, 6e4);
    this.dof = {
      enabled: true,
      focus: 10,
      range: 2,
      maxBlur: 6,
    };
    this.ao = {
      enabled: true,
      radius: 20,
      strength: 0.9,
    };
    this.shafts = {
      x: 0.5,
      y: 0.5,
      strength: 0,
      color: new THREE.Color(1, 0.8, 0.5),
    };
    this.grade = {
      warm: 0,
    };
    this.shaftTexture = null;
    this.time = 0;
    this.frameHooks = [];
    this.adaptive = true;
    this.paused = false;
    this._ft = [];
    this._lastAdapt = 0;
    this.stats = {
      frames: 0,
      cpuMs: [],
      dt: [],
    };
    /* Small phones have no blur, glow or shafts, so the scene goes straight to the last pass: one
       full-screen pass fewer. What travels between the passes needs no depth buffer, and there it
       is already the finished 8-bit picture. */
    this.direct = !e.bloom && !e.dof && !e.ao && !e.shafts;
    this.composer = new EffectComposer(
      n,
      new THREE.WebGLRenderTarget(1, 1, {
        type: this.direct ? THREE.UnsignedByteType : THREE.HalfFloatType,
        depthBuffer: false,
      }),
    );
    this.scenePass = new PostPass(this);
    this.composer.addPass(this.scenePass);
    if (e.bloom) {
      this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.28, 0.5, 0.9);
      for (let o of [this.bloom.renderTargetBright, ...this.bloom.renderTargetsHorizontal, ...this.bloom.renderTargetsVertical]) o.depthBuffer = false;
      this.composer.addPass(this.bloom);
    }
    this.finalPass = new GradePass(this);
    this.composer.addPass(this.finalPass);
    if (e.fxaa) {
      this.fxaa = new ShaderPass(FXAAShader);
      this.composer.addPass(this.fxaa);
    }
    this.resize();
    window.addEventListener("resize", () => this.resize());
  }
  resize() {
    if (this.raf) {
      this._resizePending = true;
      return;
    }
    this._applyResize();
  }
  _applyResize() {
    this._resizePending = false;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(this.width, this.height, false);
    this.composer.setPixelRatio(this.pixelRatio);
    this.composer.setSize(this.width, this.height);
    if (this.bloom) this.bloom.setSize(this.width * this.pixelRatio * 0.5, this.height * this.pixelRatio * 0.5);
    {
      /* the vignette follows the long side, so upright phones get a gentle one top and bottom */
      let n = this.width / this.height;
      this.finalPass.uniforms.lensScale.value.set(Math.max(n, 1), n < 1 ? 0.8 / n : 1);
      this.finalPass.uniforms.grainPx.value = Math.max(1, this.pixelRatio * 0.75);
    }
    if (this.fxaa) this.fxaa.material.uniforms.resolution.value.set(1 / (this.width * this.pixelRatio), 1 / (this.height * this.pixelRatio));
    let t = Math.max(1, Math.floor(this.width * this.pixelRatio)),
      e = Math.max(1, Math.floor(this.height * this.pixelRatio));
    if (this.mainTarget) {
      this.mainTarget.depthTexture.image.width = t;
      this.mainTarget.depthTexture.image.height = e;
      this.mainTarget.setSize(t, e);
    } else
      this.mainTarget = new THREE.WebGLRenderTarget(t, e, {
        type: THREE.HalfFloatType,
        samples: this.quality.samples,
        depthTexture: new THREE.DepthTexture(t, e),
      });
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    for (let n of this.resizeHooks || []) n(this.width, this.height);
  }
  /* How close the lens is working: 1 in the close-ups, 0 from a few metres out. */
  get closeness() {
    return 1 - Math.min(1, Math.max(0, (this.dof.focus - 150) / 450));
  }
  onResize(t) {
    (this.resizeHooks || (this.resizeHooks = [])).push(t);
  }
  onFrame(t) {
    this.frameHooks.push(t);
  }
  setPixelRatio(t) {
    t = clamp(t, this.quality.minDpr, this.quality.maxDpr);
    if (!(Math.abs(t - this.pixelRatio) < 0.05)) {
      this.pixelRatio = t;
      this.resize();
    }
  }
  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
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
      frameMs: {
        p50: n(o, 0.5) * 1e3,
        p95: n(o, 0.95) * 1e3,
        p99: n(o, 0.99) * 1e3,
        max: (o[o.length - 1] || 0) * 1e3,
      },
      cpuMs: {
        p50: n(r, 0.5),
        p95: n(r, 0.95),
        p99: n(r, 0.99),
        max: r[r.length - 1] || 0,
      },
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
    this.started = true;
    let t = performance.now(),
      e = (n) => {
        this.raf = requestAnimationFrame(e);
        let o = Math.min((n - t) / 1e3, 0.1);
        t = n;
        this.frame(o);
      };
    this.raf = requestAnimationFrame(e);
  }
  frame(t) {
    let e = performance.now();
    if (this._resizePending) this._applyResize();
    this.time += t;
    for (let a of this.frameHooks) a(t, this.time);
    if (this.paused || this.renderEnabled === false) {
      this.stats.cpuMs.push(performance.now() - e);
      this.stats.dt.push(t);
      if (this.stats.cpuMs.length > 600) {
        this.stats.cpuMs.shift();
        this.stats.dt.shift();
      }
      return;
    }
    let n = this.finalPass.uniforms;
    n.time.value = reduceMotion ? 0 : this.time;
    n.exposure.value = this.renderer.toneMappingExposure;
    n.warm.value = this.grade.warm;
    n.shaftOn.value = this.shaftTexture ? this.shafts.strength : 0;
    n.tShafts.value = this.shaftTexture;
    n.shaftCol.value.copy(this.shafts.color);
    this.renderer.info.reset();
    this.composer.render(t);
    let o = performance.now() - e,
      r = this.stats;
    r.frames++;
    r.cpuMs.push(o);
    r.dt.push(t);
    if (r.cpuMs.length > 600) {
      r.cpuMs.shift();
      r.dt.shift();
    }
    this.adapt(t);
  }
  degrade() {
    this.degradeLevel++;
    if (this.degradeLevel === 1) {
      this._fxWas = {
        dof: this.dof.enabled,
        ao: this.ao.enabled,
      };
      this.dof.enabled = false;
      this.ao.enabled = false;
    }
    if (this.degradeLevel === 2 && this.bloom) {
      this._bloomWas = this.bloom.enabled;
      this.bloom.enabled = false;
    }
    for (let t of this.degradeHooks) t(this.degradeLevel);
  }
  /* Give back the last effect that was switched off (levels 1 and 2 only; level 3 thins the scene and stays). */
  restore() {
    if (this.degradeLevel === 2) {
      if (this.bloom) this.bloom.enabled = this._bloomWas ?? true;
      this.degradeLevel--;
    } else if (this.degradeLevel === 1) {
      this.dof.enabled = this._fxWas?.dof ?? true;
      this.ao.enabled = this._fxWas?.ao ?? true;
      this.degradeLevel--;
    } else return false;
    return true;
  }
  adapt(t) {
    if (!this.adaptive || this.time < (this.adaptiveDelay || 0)) return;
    let e = this._ft;
    if (this.adaptHold) {
      e.length = 0;
      this._holdUntil = this.time + 1;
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
        if (c.res) this.setPixelRatio(c.res);
        else this.restore();
        this._pace = r;
        this._paceN = Math.min(8, (this._paceN || 0.5) * 2);
        this._paceUntil = this.time + 20 * this._paceN;
        this._capUntil = 0;
        this._lastAdapt = this.time;
        return;
      }
      if (c) this._paceN = 0;
      let h = r > 1 / 45 && !(this.time < (this._paceUntil ?? 0) && r < this._pace * 1.25);
      if (h && this.pixelRatio > this.quality.minDpr + 0.05) {
        this._cut = {
          before: r,
          res: this.pixelRatio,
        };
        this._cap = this.pixelRatio * 0.92;
        this._capUntil = this.time + 15;
        this.setPixelRatio(this.pixelRatio * (r > 1 / 36 ? 0.75 : 0.85));
        this._lastAdapt = this.time;
        this._noUpUntil = this.time + 4;
      } else if (h && r > 1 / 30 && this.degradeLevel < 2) {
        this._cut = {
          before: r,
        };
        this.degrade();
        this._lastAdapt = this.time;
        this._noUpUntil = this.time + 4;
      } else if (r < 1 / 55 && this.time > (this._noUpUntil ?? 0)) {
        if (this.pixelRatio < i - 0.05) {
          let l = this.pixelRatio * 1.15;
          this.setPixelRatio(l > i - 0.06 ? i : l); // all the way: a hair under full size would stay a little soft
          this._lastAdapt = this.time;
        } else if (this.pixelRatio >= a - 0.05 && this.restore()) {
          this._lastAdapt = this.time;
          this._noUpUntil = this.time + 4;
        }
      }
      return;
    }
    if (r > 1 / 45 && this.pixelRatio > this.quality.minDpr + 0.05) {
      this.setPixelRatio(this.pixelRatio * (n && r > 1 / 36 ? 0.75 : 0.85));
      this._lastAdapt = this.time;
      this._noUpUntil = this.time + 30;
      this._ups = (this._ups ?? 2) - 1;
    } else if (r > 1 / 30 && this.degradeLevel < 3) {
      this.degrade();
      this._lastAdapt = this.time;
      this._noUpUntil = this.time + 30;
    } else if (r < 1 / 57 && this.pixelRatio < a && this.time > (this._noUpUntil ?? 0) && (this._ups ?? 2) > 0) {
      this.setPixelRatio(Math.min(a, this.pixelRatio * 1.1));
      this._lastAdapt = this.time;
    }
  }
};
var HOUSE = {
  x0: -600,
  x1: 600,
  z0: -400,
  z1: 400,
  floor: 45,
  wallTop: 320,
  overhang: 50,
  pitch: 0.42,
};
HOUSE.ridge = HOUSE.wallTop + ((HOUSE.z1 - HOUSE.z0) / 2) * HOUSE.pitch;
HOUSE.eaveY = HOUSE.wallTop - HOUSE.overhang * HOUSE.pitch;
HOUSE.soffit = HOUSE.eaveY - 16;
var SPIDER_SITE = {
    anchor: [-628, 4, -305],
    slab: {
      x0: -715,
      x1: -600,
      z0: -400,
      z1: 360,
      top: 4,
    },
  },
  DOWNSPOUTS = [
    [HOUSE.x1 - 14, HOUSE.z0],
    [HOUSE.x0 + 14, HOUSE.z1],
    [HOUSE.x1 - 14, HOUSE.z1],
  ],
  NEST = {
    pos: [-540, HOUSE.soffit, -428],
  },
  TICK = {
    pos: [-220, 0.5, -938],
  },
  ANT_TRAIL = [
    [58, 0.15, -800],
    [66, 0.15, -778],
    [76, 0.15, -752],
    [88, 0.15, -726],
    [98, 0.15, -698],
    [103, 0.15, -676],
    [104.4, 0.15, -662.5],
  ],
  YARD = {
    bucket: [-110, 0, -1090],
    bucketR: 15,
    bucketH: 37,
    fenceZ: -1900,
    grass: {
      cx: -150,
      cz: -980,
      w: 520,
      d: 520,
    },
  },
  PATIO = {
    x0: -150,
    x1: 450,
    z0: -660,
    z1: -400,
    top: 4,
  },
  BACK_DOOR = {
    x: 300,
  },
  FRONT_DOOR = {
    x: 160,
  },
  MOSQUITO_PATH = [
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
  MOSQUITO_LAND_P = 0.536,
  mosquitoSlope = (s, t) =>
    s === 0 || s >= MOSQUITO_PATH.length - 1 || MOSQUITO_PATH[s][0] >= MOSQUITO_LAND_P
      ? 0
      : (MOSQUITO_PATH[s + 1][1][t] - MOSQUITO_PATH[s - 1][1][t]) / (MOSQUITO_PATH[s + 1][0] - MOSQUITO_PATH[s - 1][0]);
function mosquitoAt(s, t = [0, 0, 0]) {
  if (s <= MOSQUITO_PATH[0][0]) return (t[0] = MOSQUITO_PATH[0][1][0]), (t[1] = MOSQUITO_PATH[0][1][1]), (t[2] = MOSQUITO_PATH[0][1][2]), t;
  for (let e = 0; e < MOSQUITO_PATH.length - 1; e++) {
    let [n, o] = MOSQUITO_PATH[e],
      [r, a] = MOSQUITO_PATH[e + 1];
    if (s <= r || e === MOSQUITO_PATH.length - 2) {
      let i = r - n,
        h = Math.min(1, Math.max(0, (s - n) / i)),
        l = h * h,
        c = l * h,
        u = 2 * c - 3 * l + 1,
        d = c - 2 * l + h,
        p = -2 * c + 3 * l,
        f = c - l;
      for (let m = 0; m < 3; m++) t[m] = u * o[m] + d * i * mosquitoSlope(e, m) + p * a[m] + f * i * mosquitoSlope(e + 1, m);
      return t;
    }
  }
  return t;
}
var TREES = [
    [-1700, -700, 1.3],
    [-1760, 860, 1.1],
    [2350, -1450, 1.85],
    [2700, 1500, 1.2],
    [-2700, -1750, 1.7],
    [2900, -1800, 1.4],
    [-3200, 400, 1.6],
    [3300, -200, 1.5],
    [400, 2800, 1.3],
    [-1900, 2600, 1.4],
  ],
  PROPS = {
    myrtles: [[1600, 900, 0.85]],
    rockers: [
      [372, -478, 0.25],
      [430, -492, -0.12],
    ],
    mailbox: [1330, 2050],
  };
var contactShadowVertex =
    "varying vec2 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",
  contactShadowFragment = `
  uniform vec2 c, hs; uniform float rad, fall, k;
  varying vec2 vW;
  void main() {
    vec2 q = abs(vW - c) - hs + rad;
    float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - rad;   // < 0 inside the footprint
    float a = d < 0. ? 1. : exp(-d / fall) * (1. - smoothstep(fall * 2.5, fall * 3.2, d));
    gl_FragColor = vec4(0., 0., 0., a * k);
  }`;
function contactShadow({ center: s, half: t, radius: e = 2, falloff: n = 30, strength: o = 0.5, y: r = 0.2, area: a = null }) {
  let i = n * 3.2,
    [h, l, c, u] = a || [s[0] - t[0] - i, s[0] + t[0] + i, s[1] - t[1] - i, s[1] + t[1] + i],
    d = new THREE.PlaneGeometry(l - h, u - c);
  d.rotateX(-Math.PI / 2);
  let p = new THREE.ShaderMaterial({
      vertexShader: contactShadowVertex,
      fragmentShader: contactShadowFragment,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      uniforms: {
        c: {
          value: new THREE.Vector2(...s),
        },
        hs: {
          value: new THREE.Vector2(...t),
        },
        rad: {
          value: e,
        },
        fall: {
          value: n,
        },
        k: {
          value: o,
        },
      },
    }),
    f = new THREE.Mesh(d, p);
  f.position.set((h + l) / 2, r, (c + u) / 2);
  f.renderOrder = 1;
  return f;
}
var TEXTURE_DIR = "/demo/textures/",
  SURFACES = {
    siding: {
      size: [240, 120],
    },
    roof: {
      size: [323, 323],
    },
    concrete: {
      size: [150, 150],
    },
    bark: {
      size: [60, 60],
    },
    mulch: {
      size: [80, 80],
    },
    fence: {
      size: [117, 117],
    },
  },
  loadedTextures = null;
/* The dusk sky for reflections, as an RGBE image: the top half holds the colour, the bottom half
   the shared exponent (grey). A lossless image instead of the old JSON text: the same pixels, a
   third of the download. It is opaque and read with colour management off, so the bytes come back
   exactly as stored. */
async function loadSkyMap(s) {
  try {
    let t = await createImageBitmap(await (await fetch(s)).blob(), {
        colorSpaceConversion: "none",
        premultiplyAlpha: "none",
      }),
      n = t.width,
      o = t.height / 2,
      g = document.createElement("canvas");
    g.width = n;
    g.height = o * 2;
    let k = g.getContext("2d", {
      willReadFrequently: true,
    });
    k.drawImage(t, 0, 0);
    t.close?.();
    let e = k.getImageData(0, 0, n, o * 2).data,
      r = new Uint16Array(n * o * 4);
    for (let i = 0; i < o; i++) {
      let h = i * n * 4,
        l = (o - 1 - i) * n * 4,
        m = (i + o) * n * 4;
      for (let c = 0; c < n; c++) {
        let u = h + c * 4,
          d = e[m + c * 4],
          p = l + c * 4,
          f = d ? Math.pow(2, d - 136) : 0;
        r[p] = THREE.DataUtils.toHalfFloat(e[u] * f);
        r[p + 1] = THREE.DataUtils.toHalfFloat(e[u + 1] * f);
        r[p + 2] = THREE.DataUtils.toHalfFloat(e[u + 2] * f);
        r[p + 3] = THREE.DataUtils.toHalfFloat(1);
      }
    }
    let a = new THREE.DataTexture(r, n, o, THREE.RGBAFormat, THREE.HalfFloatType);
    a.mapping = THREE.EquirectangularReflectionMapping;
    a.colorSpace = THREE.LinearSRGBColorSpace;
    a.magFilter = a.minFilter = THREE.LinearFilter;
    a.generateMipmaps = false;
    a.needsUpdate = true;
    return a;
  } catch {
    return null;
  }
}
var getSurface = (s) => (loadedTextures && loadedTextures[s]) || null;
function loadTexture(s, t, e, n) {
  return new Promise((o) => {
    s.load(
      t,
      (r) => {
        r.wrapS = r.wrapT = THREE.RepeatWrapping;
        r.colorSpace = e ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        r.anisotropy = n;
        o(r);
      },
      void 0,
      () => o(null),
    );
  });
}
async function loadTextures({ onProgress: s = () => {}, aniso: t = 8, timeout: e = 15e3 } = {}) {
  let n = new THREE.TextureLoader(),
    o = [],
    r = {},
    a = 0,
    i = () => s(++a / h);
  for (let l of Object.keys(SURFACES)) {
    r[l] = {
      size: SURFACES[l].size,
    };
    for (let [c, u, d] of [
      ["map", `${l}_c.webp`, true],
      ["normalMap", `${l}_n.webp`, false],
      ["orm", `${l}_orm.webp`, false],
    ])
      o.push(
        loadTexture(n, TEXTURE_DIR + u, d, t).then((p) => {
          r[l][c] = p;
          i();
        }),
      );
  }
  o.push(
    loadSkyMap(TEXTURE_DIR + "dusk_env.webp").then((l) => {
      r.sky = l;
      i();
    }),
  );
  let h = o.length;
  await Promise.race([Promise.all(o), new Promise((l) => setTimeout(l, e))]);
  for (let l of Object.keys(SURFACES)) {
    let c = r[l];
    if (!(c.map && c.normalMap && c.orm)) delete r[l];
  }
  loadedTextures = r;
  return r;
}
function surfaceMaps(s, { w: t = null, h: e = null, perUnit: n = null } = {}) {
  let o = n ? n / s.size[0] : t / s.size[0],
    r = n ? n / s.size[1] : e / s.size[1],
    a = (h) => {
      let l = h.clone();
      l.needsUpdate = true;
      l.repeat.set(o, r);
      return l;
    },
    i = a(s.orm);
  return {
    map: a(s.map),
    normalMap: a(s.normalMap),
    roughnessMap: i,
    aoMap: i,
    aoMapIntensity: 1,
    roughness: 1,
  };
}
function addDetailNormal(s, t, { scale: e = 8, strength: n = 0.6 } = {}) {
  let o = s.onBeforeCompile;
  s.onBeforeCompile = (a, i) => {
    o?.call(s, a, i);
    a.uniforms.detailNormal = {
      value: t,
    };
    a.fragmentShader = a.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform sampler2D detailNormal;`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        THREE.ShaderChunk.normal_fragment_maps.replace(
          "mapN.xy *= normalScale;",
          `mapN.xy *= normalScale;
         vec3 dN = texture2D(detailNormal, vNormalMapUv * ${e.toFixed(2)}).xyz * 2. - 1.;
         mapN = normalize(vec3(mapN.xy + dN.xy * ${n.toFixed(2)}, mapN.z));`,
        ),
      );
  };
  let r = s.customProgramCacheKey?.() || "";
  s.customProgramCacheKey = () => `${r}|detail${e}${n}`;
  return s;
}
function addGrime(s, { splash: t = [45, 100], dust: e = [0.36, 0.3, 0.23], amount: n = 0.38, streaks: o = 0.1, damp: r = 0 } = {}) {
  let a = s.onBeforeCompile;
  s.onBeforeCompile = (h, l) => {
    a?.call(s, h, l);
    h.vertexShader = h.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vWthr;`,
      )
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
vWthr = (modelMatrix * vec4(transformed, 1.)).xyz;`,
      );
    h.fragmentShader = h.fragmentShader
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
      );
  };
  let i = s.customProgramCacheKey?.() || "";
  s.customProgramCacheKey = () => `${i}|wthr${t}${n}${r}`;
  return s;
}
/* The lawn, painted once at load instead of worked out per pixel.
   Three small tiles and one plan of the yard, each one plain RGBA picture holding numbers rather
   than colors, so a single read gives brightness, dryness and relief together:
     turf    110 cm of mown grass, drawn blade by blade (brightness, dryness, slope x, slope z)
     thatch  13.75 cm of what lies under it: dead blades, crumbs of soil, moss (same layout)
     clumps  440 cm of tufts and thin places (same layout)
     yard    the whole lot from above (distance to the nearest paving or wall, the way the last mow
             left the blades leaning, and how worn or how lush each spot is) */
var lawnSnap = {
    value: new THREE.Vector2(),
  },
  lawnWind = {
    value: 0,
  },
  YARD_MAP = { x0: -2400, z0: -2100, size: 4800, reach: 80 },
  MOW = 53,
  /* everything the mower goes round: [x0, x1, z0, z1, height] */
  HARDSCAPE = [
    [HOUSE.x0, HOUSE.x1, HOUSE.z0, HOUSE.z1, 0],
    [SPIDER_SITE.slab.x0, SPIDER_SITE.slab.x1, SPIDER_SITE.slab.z0, SPIDER_SITE.slab.z1, SPIDER_SITE.slab.top],
    [PATIO.x0, PATIO.x1, PATIO.z0, PATIO.z1, PATIO.top],
    [FRONT_DOOR.x - 60, FRONT_DOOR.x + 60, HOUSE.z1 + 150, HOUSE.z1 + 900, 3],
    [FRONT_DOOR.x - 90, FRONT_DOOR.x + 90, HOUSE.z1, HOUSE.z1 + 154, 0],
    [700, 1250, HOUSE.z1 - 300, HOUSE.z1 + 1700, 1.2],
    [HOUSE.x1 + 45, HOUSE.x1 + 135, -265, -175, 0],
    [HOUSE.x0, FRONT_DOOR.x - 110, HOUSE.z1, HOUSE.z1 + 112, 0],
    [FRONT_DOOR.x + 110, HOUSE.x1, HOUSE.z1, HOUSE.z1 + 112, 0],
    [HOUSE.x0 + 80, PATIO.x0 - 10, HOUSE.z0 - 102, HOUSE.z0, 0],
  ],
  /* where people cut across the grass: drive to front steps, and drive round to the patio */
  FOOTPATHS = [
    [[708, 800], [560, 742], [390, 652], [252, 604]],
    [[770, 96], [812, -80], [800, -260], [690, -420], [452, -545]],
  ];
/* Distance to the nearest hard edge, negative inside it; `out.along` is 1 where that edge runs
   along x and 0 where it runs along z. */
function hardscapeDistance(x, z, out) {
  let best = 1e9;
  for (let i = 0; i < HARDSCAPE.length; i++) {
    let r = HARDSCAPE[i],
      dx = Math.max(r[0] - x, x - r[1]),
      dz = Math.max(r[2] - z, z - r[3]),
      d = dx > 0 && dz > 0 ? Math.sqrt(dx * dx + dz * dz) : Math.max(dx, dz);
    if (d < best) {
      best = d;
      if (out) out.along = dz > dx ? 1 : 0;
    }
  }
  return best;
}
function segmentDistance(x, z, a, b) {
  let dx = b[0] - a[0],
    dz = b[1] - a[1],
    t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz));
  return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t);
}
/* Smooth noise that repeats at its edges, blended from a small table of random numbers. Adds
   `amp` times the noise to `out`; far cheaper than hashing at every pixel. */
function addNoiseTile(out, size, cells, seed, amp) {
  let rnd = seededRandom(seed),
    table = new Float32Array(cells * cells),
    i0 = new Uint16Array(size),
    i1 = new Uint16Array(size),
    f = new Float32Array(size);
  for (let i = 0; i < table.length; i++) table[i] = rnd();
  for (let i = 0; i < size; i++) {
    let u = (i * cells) / size,
      c = Math.floor(u);
    i0[i] = c;
    i1[i] = (c + 1) % cells;
    f[i] = (u - c) * (u - c) * (3 - 2 * (u - c));
  }
  for (let y = 0; y < size; y++) {
    let r0 = i0[y] * cells,
      r1 = i1[y] * cells,
      fy = f[y];
    for (let x = 0; x < size; x++) {
      let a = table[r0 + i0[x]],
        b = table[r1 + i0[x]];
      a += (table[r0 + i1[x]] - a) * f[x];
      b += (table[r1 + i1[x]] - b) * f[x];
      out[y * size + x] += (a + (b - a) * fy) * amp;
    }
  }
  return out;
}
/* One blade laid into a tile, wrapping at the edges and hidden where something taller lies over
   it. Lengths in pixels. Dark at the root, lit toward the tip, creased down the midrib. */
function layBlade(tile, x, y, angle, len, wide, bend, z, lum, dry) {
  let { size, depth, data } = tile,
    mask = size - 1,
    steps = Math.ceil(len * 1.4),
    across = Math.max(1, Math.ceil(wide * 0.75)),
    step = len / steps;
  for (let i = 0; i <= steps; i++) {
    let t = i / steps,
      c = Math.cos(angle),
      s = Math.sin(angle),
      half = wide * 0.5 * Math.min(1, 0.55 + t * 1.8) * Math.min(1, (1 - t) * 2.6 + 0.12),
      top = z + 0.3 * t * (2 - t),
      shade = lum * (0.5 + 0.5 * Math.min(1, t * 1.6)),
      tip = dry + (t > 0.86 ? (t - 0.86) * 3.5 : 0);
    for (let j = -across; j <= across; j++) {
      let u = j / across,
        p = ((Math.floor(y + c * u * half) & mask) * size + (Math.floor(x - s * u * half) & mask)) | 0;
      if (depth[p] > top) continue;
      depth[p] = top;
      p *= 4;
      data[p] = 255 * Math.min(1, shade * (1 - 0.22 * (1 - Math.abs(u))));
      data[p + 1] = 255 * Math.min(1, tip);
      data[p + 2] = 127.5 - 92 * s * u;
      data[p + 3] = 127.5 + 92 * c * u;
    }
    x += c * step;
    y += s * step;
    angle += bend / steps;
  }
}
function newTile(size) {
  return { size, depth: new Float32Array(size * size), data: new Uint8Array(size * size * 4) };
}
function tileTexture(data, size, aniso) {
  let t = makeDataTexture(data, size, false);
  t.anisotropy = aniso;
  return t;
}
function turfTile(size) {
  let tile = newTile(size),
    rnd = seededRandom(31),
    k = size / 110,
    fine = size > 512;
  for (let i = 0; i < tile.data.length; i += 4) {
    tile.data[i] = 26 + rnd() * 26;
    tile.data[i + 1] = 150;
    tile.data[i + 2] = tile.data[i + 3] = 128;
  }
  /* grass grows in tufts: each has its own tone, height and lean, and its blades fan out of it */
  for (let i = 0, n = fine ? 1900 : 1250; i < n; i++) {
    let x = rnd() * size,
      y = rnd() * size,
      tone = 0.4 + rnd() * 0.42,
      z = rnd() * 0.5,
      dry = rnd() < 0.09 ? 0.42 : 0.03,
      lean = rnd() * 6.283,
      r = (1 + rnd() * 2.2) * k;
    for (let j = 0, m = fine ? 11 : 9; j < m; j++) {
      let a = lean + (rnd() - 0.5) * 4.4,
        q = rnd() * r,
        dead = rnd() < 0.07;
      layBlade(
        tile,
        x + Math.cos(a) * q,
        y + Math.sin(a) * q,
        a + (rnd() - 0.5) * 0.9,
        (2.4 + rnd() * 3.4) * k,
        (fine ? 0.26 + rnd() * 0.22 : 0.36 + rnd() * 0.22) * k,
        (rnd() - 0.5) * 1.5,
        z + rnd() * 0.3,
        tone * (0.72 + rnd() * 0.56) * (0.72 + z * 0.55),
        dead ? 0.6 + rnd() * 0.35 : dry + rnd() * 0.16,
      );
    }
  }
  return tileTexture(tile.data, size, fine ? Math.min(8, textureAnisotropy) : 2);
}
/* What the lens sees between the stems: crumbled soil, last year's dead blades lying every way,
   and a little moss and new growth. Dryness runs green (0), soil (0.5), straw (1). */
function thatchTile(size) {
  let tile = newTile(size),
    { depth, data } = tile,
    rnd = seededRandom(47),
    k = size / 13.75,
    mask = size - 1;
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 20 + rnd() * 16;
    data[i + 1] = 128;
    data[i + 2] = data[i + 3] = 128;
  }
  for (let i = 0; i < 5200; i++) {
    let big = Math.pow(rnd(), 3),
      r = (0.05 + 0.2 * big) * k,
      cx = rnd() * size,
      cy = rnd() * size,
      z = rnd() * 0.22 + big * 0.12,
      lum = (0.2 + rnd() * 0.26) * (0.75 + z),
      tint = rnd() < 0.13 ? 0.16 + rnd() * 0.12 : 0.46 + rnd() * 0.16,
      n = Math.ceil(r * 1.3),
      /* crumbs are lumps, not balls: squashed, turned and broken along the edge */
      ea = 0.75 + rnd() * 0.6,
      eb = 0.75 + rnd() * 0.6,
      ec = (rnd() - 0.5) * 1.1;
    for (let y = -n; y <= n; y++)
      for (let x = -n; x <= n; x++) {
        let q = (x * x * ea + y * y * eb + x * y * ec) / (r * r) + (rnd() - 0.5) * 0.3;
        if (q > 1) continue;
        q = Math.max(0, q);
        let p = ((Math.floor(cy + y) & mask) * size + (Math.floor(cx + x) & mask)) | 0,
          h = z + 0.12 * (1 - q);
        if (depth[p] > h) continue;
        depth[p] = h;
        p *= 4;
        data[p] = 255 * lum * (1.12 - 0.55 * q);
        data[p + 1] = 255 * tint;
        data[p + 2] = 127.5 + (100 * x) / r;
        data[p + 3] = 127.5 + (100 * y) / r;
      }
  }
  for (let i = 0; i < 210; i++) {
    let green = rnd() < 0.24,
      z = 0.14 + rnd() * rnd() * 0.6;
    layBlade(
      tile,
      rnd() * size,
      rnd() * size,
      rnd() * 6.283,
      (1.4 + rnd() * 3.6) * k,
      (0.07 + rnd() * rnd() * 0.26) * k,
      (rnd() - 0.5) * 1.8,
      z,
      (green ? 0.36 : 0.24 + rnd() * rnd() * 0.46) * (0.62 + z * 0.7),
      green ? 0.08 + rnd() * 0.14 : 0.72 + rnd() * 0.28,
    );
  }
  return tileTexture(data, size, Math.min(4, textureAnisotropy));
}
function clumpTile(size) {
  let n = size * size,
    h = new Float32Array(n),
    dry = new Float32Array(n),
    data = new Uint8Array(n * 4),
    mask = size - 1;
  addNoiseTile(h, size, 46, 5, 0.42);
  addNoiseTile(h, size, 27, 6, 0.34);
  addNoiseTile(h, size, 9, 7, 0.24);
  addNoiseTile(dry, size, 38, 8, 0.45);
  addNoiseTile(dry, size, 13, 9, 0.55);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      let p = y * size + x;
      data[p * 4] = 255 * h[p];
      data[p * 4 + 1] = 255 * dry[p];
      data[p * 4 + 2] = clamp(0.5 + (h[y * size + ((x - 1) & mask)] - h[y * size + ((x + 1) & mask)]) * 1.6) * 255;
      data[p * 4 + 3] = clamp(0.5 + (h[((y - 1) & mask) * size + x] - h[((y + 1) & mask) * size + x]) * 1.6) * 255;
    }
  return tileTexture(data, size, Math.min(4, textureAnisotropy));
}
function yardPlan(size) {
  let n = size * size,
    { x0, z0, size: span, reach } = YARD_MAP,
    data = new Uint8Array(n * 4),
    dry = new Float32Array(n),
    lush = new Float32Array(n),
    wob = new Float32Array(n),
    cell = span / size,
    edge = { along: 0 },
    trees = TREES.filter(([x, z]) => x > x0 - 300 && x < x0 + span + 300 && z > z0 - 300 && z < z0 + span + 300);
  addNoiseTile(dry, size, 9, 61, 0.5);
  addNoiseTile(dry, size, 24, 62, 0.32);
  addNoiseTile(dry, size, 80, 63, 0.18);
  addNoiseTile(lush, size, 17, 64, 0.6);
  addNoiseTile(lush, size, 47, 65, 0.4);
  addNoiseTile(wob, size, 8, 66, 26);
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      let p = j * size + i,
        x = x0 + (i + 0.5) * cell,
        z = z0 + (j + 0.5) * cell,
        d = hardscapeDistance(x, z, edge);
      if (d < -30) continue; // under the house
      let state = 0.75 * smoothstep(0.55, 0.78, dry[p]) - 0.7 * smoothstep(0.6, 0.78, lush[p]);
      /* the mower goes twice round everything first, then up and down on the diagonal */
      let laps = 1 - smoothstep(MOW * 2 - 8, MOW * 2 + 8, d),
        sx = (x + z) * 0.7071 + wob[p],
        st = Math.sin((sx * Math.PI) / MOW),
        lap = -Math.sin((d * Math.PI) / MOW),
        yard = 1 - smoothstep(1500, 2150, Math.hypot(x, z - 250));
      st = (st / Math.sqrt(st * st + 0.1)) * (1 - laps) * yard;
      lap = (lap / Math.sqrt(lap * lap + 0.1)) * laps * yard;
      let lx = -0.7071 * st + (edge.along ? lap : 0),
        lz = 0.7071 * st + (edge.along ? 0 : lap);
      if (d < 60 && d > 0) state += (0.55 - state * 0.3) * (1 - smoothstep(4, 60, d)) * (0.4 + dry[p]);
      for (let path of FOOTPATHS)
        for (let q = 0; q + 1 < path.length; q++) {
          let a = path[q],
            b = path[q + 1];
          if (x < Math.min(a[0], b[0]) - 70 || x > Math.max(a[0], b[0]) + 70 || z < Math.min(a[1], b[1]) - 70 || z > Math.max(a[1], b[1]) + 70) continue;
          let w = segmentDistance(x, z, a, b);
          if (w < 60) state = Math.max(state, 1.05 * (1 - smoothstep(10, 60, w + (lush[p] - 0.5) * 34)));
        }
      for (let t of trees) {
        let tx = x - t[0],
          tz = z - t[1];
        if (tx * tx + tz * tz > 6e4) continue;
        let w = Math.sqrt(tx * tx + tz * tz) - 24 * t[2];
        state = Math.max(state, 0.95 * (1 - smoothstep(20, 190, w)));
        d = Math.min(d, w);
      }
      p *= 4;
      data[p] = 255 * clamp(d / reach);
      data[p + 1] = 127.5 + 127 * lx;
      data[p + 2] = 127.5 + 127 * lz;
      data[p + 3] = 127.5 + 127 * clamp(state, -1, 1);
    }
  let t = tileTexture(data, size, Math.min(4, textureAnisotropy));
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}
var turfSet = (s) =>
    cached("turfSet", () => ({
      turfTex: { value: turfTile(s.low ? 512 : 1024) },
      thatchTex: { value: thatchTile(s.low ? 512 : 1024) },
      clumpTex: { value: clumpTile(256) },
      yardTex: { value: yardPlan(s.low ? 320 : 768) },
      lawnSnap,
      lawnWind,
    })),
  /* shared by the ground and by the tufts standing on it, so the two always match */
  turfPars = `
  uniform sampler2D turfTex, clumpTex, yardTex;
  uniform float lawnWind;
  vec4 yardAt(vec2 w){ return texture2D(yardTex, (w - vec2(${YARD_MAP.x0.toFixed(1)}, ${YARD_MAP.z0.toFixed(1)})) / ${YARD_MAP.size.toFixed(1)}); }
  // worn: how much of the green is gone; lush: clover and damp ground; tone: brightness of the clump
  vec3 turfTint(float worn, float lush, float tone){
    vec3 c = mix(vec3(0.045, 0.063, 0.020), vec3(0.083, 0.094, 0.030), tone);
    c = mix(c, vec3(0.036, 0.062, 0.027), lush * 0.75);
    return mix(c, vec3(0.150, 0.112, 0.058), worn);
  }
  // blades pushed over by the mower look pale from behind and dark head on, so each stripe
  // changes places with its neighbor as the lens comes round the house
  float turfSheen(vec2 lean, vec2 w){ return dot(lean, normalize(w - cameraPosition.xz + 1e-3)); }
  float turfGust(vec2 w){
    return pow(max(sin(w.y * 0.0042 - w.x * 0.0013 + lawnWind * 0.85), 0.), 5.) * (0.6 + 0.4 * sin(lawnWind * 0.31 + w.x * 0.003));
  }
`;
/* Lighting for standing grass. Blades are matte, so the shiny half of the usual light model is
   left out (nine lights' worth of it: this is what pays for the texture reads on phones), and a
   light low over the lawn still finds the sides of the blades. The last glow in the sky comes
   through them from behind. */
function turfLighting(a, s) {
  a.fragmentShader = a.fragmentShader
    .replace(
      "#include <lights_physical_pars_fragment>",
      `#include <lights_physical_pars_fragment>
      float turfOpen = 1., turfAlong = 0., turfThrough = 1.;
      void RE_Direct_Turf(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
        float nl = dot(geometryNormal, directLight.direction);
        float side = sqrt(max(1. - nl * nl, 0.));
        reflectedLight.directDiffuse += (max(nl, 0.) * 0.8 + side * 0.5 * smoothstep(-0.05, 0.2, nl)) * directLight.color * RECIPROCAL_PI * material.diffuseColor;
      }
      #undef RE_Direct
      #define RE_Direct RE_Direct_Turf
      #undef RE_IndirectSpecular`,
    )
    .replace(
      "#include <lights_fragment_end>",
      `#include <lights_fragment_end>
      reflectedLight.indirectDiffuse += iblIrradiance * RECIPROCAL_PI * material.diffuseColor;
      { vec3 up = viewMatrix[1].xyz;
        float low = 1. - max(dot(up, geometryViewDir), 0.);
        // the sky, caught on the tips where the lawn is seen at a low angle
        reflectedLight.indirectSpecular += iblIrradiance * RECIPROCAL_PI * turfOpen * (0.004 + 0.016 * low * low * low * low) * (1. + 0.5 * turfAlong);
        #if NUM_DIR_LIGHTS > 0
        vec3 sun = directionalLights[0].direction;
        float graze = 1. - clamp(dot(normal, sun), 0., 1.);
        float back = max(dot(-geometryViewDir, sun), 0.);
        reflectedLight.directDiffuse += material.diffuseColor * directionalLights[0].color * turfThrough * (vec3(0.095, 0.1, 0.066) * graze + vec3(0.16, 0.15, 0.05) * back * back * back) * ${s.userData.baked ? "bakeGlowVis" : "1."};
        #endif
      }`,
    );
}
function lawnMaterial(q) {
  let s = new THREE.MeshStandardMaterial({
    roughness: 1,
    envMapIntensity: 0.35,
  });
  s.onBeforeCompile = (a) => {
    Object.assign(a.uniforms, turfSet(q));
    /* The fine tiles are placed from the world position relative to the camera (snapped to whole
       tiles, so the picture doesn't move): a plane this big otherwise runs out of float precision
       in a macro shot and the texture breaks into combs and bands. */
    a.vertexShader = a.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
uniform vec2 lawnSnap;
varying vec2 vLawnW, vLawnR;`,
      )
      .replace(
        "#include <uv_vertex>",
        `#include <uv_vertex>
        vLawnW = (modelMatrix * vec4(position, 1.)).xz;
        vLawnR = (vLawnW - lawnSnap) / 110.;`,
      );
    a.fragmentShader = a.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec2 vLawnW, vLawnR;
        uniform sampler2D thatchTex;
        vec2 turfSlope = vec2(0.);
        #ifdef TURF_LOW
        const float turfBias = 0.;
        #else
        const float turfBias = -0.6;
        #endif
        ${turfPars}`,
      )
      .replace(
        "#include <map_fragment>",
        `
        float turfD = length(vViewPosition);
        vec4 yd = yardAt(vLawnW), cl = texture2D(clumpTex, vLawnW / 440.), bl = texture2D(turfTex, vLawnR, turfBias);
        { float edge = yd.r * ${YARD_MAP.reach.toFixed(1)}, state = yd.a * 2. - 1.;
          turfAlong = turfSheen(yd.gb * 2. - 1., vLawnW);
          turfSlope = (bl.ba - 0.5) * 0.9 + (cl.ba - 0.5) * 0.8;
          // bare spots open up between the clumps rather than fading in evenly
          float worn = smoothstep(0.34, 0.95, bl.g) * 0.8;
          worn = max(worn, smoothstep(0.25, 1., state * 0.8 + (cl.g - 0.5) * 0.9 + (0.32 - bl.r) * 0.7) * 0.85);
          vec3 c = turfTint(worn, clamp(-state, 0., 1.), cl.r * 0.7 + cl.g * 0.5 - 0.1);
          c *= (0.12 + 2.35 * bl.r) * (0.5 + 0.96 * cl.r);
          c *= 1. + 0.22 * turfAlong;
          #ifndef TURF_LOW
          c *= 1. + turfGust(vLawnW) * 0.08 * (1. - smoothstep(2500., 9000., turfD));
          #endif
          // a dark line of soil and shade where the grass meets paving, a wall or a trunk
          c *= mix(0.42, 1., smoothstep(0.5, 7., edge));
          // close to, look down between the stems
          float into = 1. - smoothstep(26., 120., turfD);
          if (into > 0.001) {
            vec4 th = texture2D(thatchTex, vLawnR * 8.);
            vec3 g = mix(mix(vec3(0.050, 0.064, 0.020), vec3(0.074, 0.052, 0.034), smoothstep(0.12, 0.45, th.g)), vec3(0.150, 0.112, 0.066), smoothstep(0.55, 0.95, th.g));
            g *= (0.12 + 2.1 * th.r) * (0.6 + 0.8 * bl.r + 0.2 * cl.r);
            c = mix(c, g, into);
            turfSlope = mix(turfSlope, (th.ba - 0.5) * 1.5 + (bl.ba - 0.5) * 0.3, into);
          }
          turfThrough = smoothstep(25., 160., turfD);
          turfOpen = turfThrough * (0.4 + 1.2 * bl.r);
          diffuseColor.rgb = c; }`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        normal = normalize((viewMatrix * vec4(turfSlope.x, 1., turfSlope.y, 0.)).xyz);`,
      );
    turfLighting(a, s);
  };
  if (q.low) s.defines = { ...s.defines, TURF_LOW: 1 };
  s.customProgramCacheKey = () => "lawn";
  return s;
}
/* Fine detail for surfaces the lens gets close to: the surface's own photo again at finer scales,
   as a ratio to its average colour, faded in with nearness. A texture made for a wall seen from
   across the yard otherwise magnifies into blur in a macro shot. */
function addFineDetail(s, { mean: t, scale: e = 5.3, near: n = 40, far: o = 260, micro: r = 23, amount: a = 0.8 } = {}) {
  let i = s.onBeforeCompile;
  s.onBeforeCompile = (l, c) => {
    i?.call(s, l, c);
    l.fragmentShader = l.fragmentShader.replace(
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
    );
  };
  let h = s.customProgramCacheKey?.() || "";
  s.customProgramCacheKey = () => `${h}|fine${e}${n}${o}`;
  return s;
}
/* Poured, broom-finished concrete: pulls the photo texture's blotchy trowel swirls back
   toward its own average (contrast), cools it toward grey, lifts it a little, then adds the
   fine broom striations running across the pour (broom: world axis the broom was pulled
   along, 'x' or 'z'; off for walls) and a few broad, faint stains. */
function addConcreteFinish(s, { contrast: t = 0.45, desat: e = 0.55, lift: n = 1.12, broom: o = "x", broomAmt: r = 0.07, stain: a = 0.08, ties: ti = false, pores: po = false, wall: wl = false, key: k = "" } = {}) {
  let i = s.onBeforeCompile;
  s.onBeforeCompile = (h, l) => {
    i?.call(s, h, l);
    h.vertexShader = h.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vCfW;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvCfW = (modelMatrix * vec4(transformed, 1.)).xyz;");
    let along = o === "z" ? "vCfW.z" : "vCfW.x",
      across = o === "z" ? "vCfW.x" : "vCfW.z";
    h.fragmentShader = h.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vCfW;
float cfH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cfN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(cfH(i), cfH(i + vec2(1, 0)), f.x), mix(cfH(i + vec2(0, 1)), cfH(i + vec2(1, 1)), f.x), f.y); }`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
{ vec3 c = diffuseColor.rgb;
  #ifdef USE_MAP
    vec3 cm = texture2D(map, vMapUv, 12.).rgb * diffuse;
  #else
    vec3 cm = diffuse;
  #endif
  float lm = max(dot(cm, vec3(0.2126, 0.7152, 0.0722)), 1e-4), lc = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  vec3 chroma = mix(c / lc, vec3(1.), ${e.toFixed(2)});
  c = lm * mix(1., lc / lm, ${t.toFixed(2)}) * chroma * ${n.toFixed(2)};
  ${
    o
      ? `float bw = fwidth(${across}) * 9.;
  float br = cfN(vec2(${along} * 0.35, ${across} * 9.)) * 0.65 + cfN(vec2(${along} * 0.9, ${across} * 23.)) * 0.35;
  c *= 1. + (br - 0.5) * ${(r * 2).toFixed(3)} * (1. - smoothstep(0.6, 1.6, bw));`
      : ""
  }
  float st = cfN(vCfW.xz / 70. + vCfW.y / 90.) * 0.6 + cfN(vCfW.xz / 23. + 7.1) * 0.4;
  c *= 1. - ${a.toFixed(3)} * smoothstep(0.45, 0.9, st);
  ${
    ti
      ? `{ float al = vCfW.x + vCfW.z, aw = fwidth(al) + fwidth(vCfW.y);
    vec2 q = vec2((fract(al / 61. + 0.25) - 0.5) * 61., vCfW.y - (vCfW.y < 22.5 ? 11. : 33.5));
    float r = length(q);
    float tie = (1. - smoothstep(0.55, 0.85 + aw, r)) * 0.55 - (smoothstep(0.85, 1.1, r) - smoothstep(1.2, 1.8 + aw, r)) * 0.08;
    float seam = (1. - smoothstep(0.08, 0.3 + aw, abs(vCfW.y - 22.5))) * 0.22 + (1. - smoothstep(0.1, 0.35 + aw, abs(fract(al / 244. + 0.13) - 0.5) * 244. - 121.8)) * 0.0;
    c *= 1. - tie - seam; }`
      : ""
  }
  ${
    po
      ? `{ vec2 pq = vCfW.xz * 3.4; float pw = fwidth(pq.x) + fwidth(pq.y);
    vec2 cell = floor(pq), fr = fract(pq) - 0.5;
    vec2 jit = vec2(cfH(cell), cfH(cell + 17.3)) - 0.5;
    float pd = length(fr - jit * 0.7), ps = 0.035 + 0.07 * cfH(cell + 3.1);
    float pit = (1. - smoothstep(ps, ps + 0.04 + pw, pd)) * step(0.8, cfH(cell + 9.7)) * (0.5 + 0.5 * cfH(cell + 5.5));
    float sp = cfN(vCfW.xz * 9.) * cfN(vCfW.xz * 4.3 + 2.);
    float fade = 1. - smoothstep(0.35, 1.1, pw);
    c *= 1. - fade * (0.32 * pit - 0.16 * (sp - 0.25)); }`
      : ""
  }
  ${
    wl
      ? `{ // a poured wall up close: the air voids left against the form, a hairline shrinkage crack
    // every few feet running down from the sill, and lime bloom weeping below the form seam
    float al = vCfW.x + vCfW.z, aw = fwidth(al) + fwidth(vCfW.y), fade = 1. - smoothstep(0.4, 1.4, aw);
    vec2 pq = vec2(al, vCfW.y) * 0.6, cell = floor(pq), fr = fract(pq) - 0.5;
    vec2 jit = vec2(cfH(cell), cfH(cell + 17.3)) - 0.5;
    float ps = 0.03 + 0.09 * cfH(cell + 3.1) * cfH(cell + 3.1);
    float pit = (1. - smoothstep(ps, ps + 0.04 + aw * 0.6, length(fr - jit * 0.7))) * step(0.86, cfH(cell + 9.7));
    float ci = floor((al - 68.5) / 137. + 0.5);
    float wob = (cfN(vec2(vCfW.y / 7., ci)) - 0.5) * 9. + (cfN(vec2(vCfW.y / 1.6, ci + 9.)) - 0.5) * 1.4;
    float cw = 0.03 + 0.06 * cfN(vec2(vCfW.y / 5., ci + 3.));
    float crack = (1. - smoothstep(cw, cw + 0.05 + aw, abs(al - ci * 137. - 68.5 - wob)))
      * step(0.3, cfH(vec2(ci, 8.))) * smoothstep(4. + 30. * cfH(vec2(ci, 2.)), 16. + 30. * cfH(vec2(ci, 2.)), vCfW.y);
    c *= 1. - fade * (0.26 * pit + 0.5 * crack);
    float bloom = smoothstep(0.5, 0.85, cfN(vec2(al / 9., 3.))) * (1. - smoothstep(21., 22.3, vCfW.y)) * smoothstep(6., 19., vCfW.y) * (0.4 + 0.6 * cfN(vec2(al / 1.3, vCfW.y / 14.)));
    c = mix(c, vec3(lm * 1.45), bloom * 0.2); }`
      : ""
  }
  diffuseColor.rgb = c; }`,
      );
  };
  let m = s.customProgramCacheKey?.() || "";
  s.customProgramCacheKey = () => `${m}|cf${t}${e}${n}${o}${r}${a}${ti}${po}${wl}${k}`;
  return o ? addDoorLight(s) : s;
}
function addMacroVariation(s, { period: t = 6, amount: e = 0.22 } = {}) {
  let n = s.onBeforeCompile;
  s.onBeforeCompile = (r, a) => {
    n?.call(s, r, a);
    r.fragmentShader = r.fragmentShader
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
      );
  };
  let o = s.customProgramCacheKey?.() || "";
  s.customProgramCacheKey = () => `${o}|macro${t}${e}`;
  return s;
}
var BAKE_FILES = {
  meta: "/demo/textures/bake.json",
  a: "/demo/textures/bake_a.webp",
  b: "/demo/textures/bake_b.webp",
};
var bakeUniforms = {
    bakeA: {
      value: null,
    },
    bakeB: {
      value: null,
    },
    bakeAtlas: {
      value: new THREE.Vector2(1, 1),
    },
    bakeO: {
      value: [0, 1, 2, 3, 4].map(() => new THREE.Vector4()),
    },
    bakeN: {
      value: [0, 1, 2, 3, 4].map(() => new THREE.Vector4()),
    },
    bakeT: {
      value: [0, 1, 2, 3, 4].map(() => new THREE.Vector4()),
    },
    bakeCount: {
      value: 0,
    },
    bakeOn: {
      value: 1,
    },
    bakeGlowOn: {
      value: 1,
    },
    bakeSpecK: {
      value: 0.6,
    },
  },
  lightBake = null,
  getLightBake = () => lightBake;
function loadImageTexture(s) {
  return new Promise((t) => {
    new THREE.TextureLoader().load(
      s,
      (e) => t(e),
      void 0,
      () => t(null),
    );
  });
}
async function loadLightBake({ timeout: s = 15e3 } = {}) {
  try {
    let t = (async () => {
        let a = await (await fetch(BAKE_FILES.meta)).json(),
          [i, h] = await Promise.all([loadImageTexture(BAKE_FILES.a), loadImageTexture(BAKE_FILES.b)]);
        if (!i || !h || !a?.volumes?.length) return null;
        for (let l of [i, h]) {
          l.colorSpace = THREE.NoColorSpace;
          l.flipY = false;
          l.generateMipmaps = false;
          l.magFilter = l.minFilter = THREE.LinearFilter;
          l.wrapS = l.wrapT = THREE.ClampToEdgeWrapping;
          l.needsUpdate = true;
        }
        return {
          meta: a,
          a: i,
          b: h,
        };
      })(),
      e = await Promise.race([t, new Promise((a) => setTimeout(() => a(null), s))]);
    if (!e) return null;
    let { meta: n, a: o, b: r } = e;
    bakeUniforms.bakeA.value = o;
    bakeUniforms.bakeB.value = r;
    bakeUniforms.bakeAtlas.value.set(n.atlas[0], n.atlas[1]);
    n.volumes.slice(0, 5).forEach((a, i) => {
      bakeUniforms.bakeO.value[i].set(a.origin[0], a.origin[1], a.origin[2], a.voxel);
      bakeUniforms.bakeN.value[i].set(a.n[0], a.n[1], a.n[2], a.cols);
      bakeUniforms.bakeT.value[i].set(a.at[0], a.at[1], a.fade, a.origin[1] <= 0 ? 1 : 0);
    });
    bakeUniforms.bakeCount.value = Math.min(5, n.volumes.length);
    lightBake = n;
    return n;
  } catch {
    return null;
  }
}
var bakeChunk = `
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
  multiBounceChunk = `
// occluded directions aren't black: they see nearby surfaces that pass some light on, more so
// the lighter those surfaces are (Jimenez et al. 2016, multi-bounce fit). Uses this surface's
// brightness, not its colour, so warm concrete and brick don't tint their own corners orange.
vec3 bakeBounce(float v, vec3 al) {
  float l = dot(al, vec3(0.2126, 0.7152, 0.0722));
  float a = 2.0404 * l - 0.3324, b = -4.7951 * l + 0.6417, c = 2.7552 * l + 0.6903;
  return vec3(max(v, ((v * a + b) * v + c) * v));
}
`;
function applyBake(s, t, { vertex: e = false } = {}) {
  if (!s || !s.isMeshStandardMaterial || s.userData.baked) return s;
  s.userData.baked = true;
  let n = s.onBeforeCompile,
    o = e
      ? `varying vec3 vBakeP;
varying vec4 vBakeK;
varying vec2 vBakeX;`
      : "varying vec3 vBakeP;";
  s.onBeforeCompile = (a, i) => {
    n?.call(s, a, i);
    Object.assign(a.uniforms, bakeUniforms, {
      bakeStrength: t,
    });
    a.vertexShader = a.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
${o}
${e ? bakeChunk : ""}`,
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
      );
    let h = THREE.ShaderChunk.lights_fragment_begin.replace(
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
${bakeChunk}
${multiBounceChunk}`,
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
  s.customProgramCacheKey = () => `${r}|baked${e ? "V" : ""}`;
  s.needsUpdate = true;
  return s;
}
function applyBakeToScene(
  s,
  t = {
    value: 1,
  },
  { vertex: e = () => false } = {},
) {
  if (!lightBake) return 0;
  let n = 0;
  for (let o of s)
    o?.traverse((r) => {
      if (!(!r.isMesh || r.userData.noBake))
        for (let a of Array.isArray(r.material) ? r.material : [r.material]) {
          if (a?.isMeshStandardMaterial && !a.userData.baked) {
            applyBake(a, t, {
              vertex: e(r),
            });
            n++;
          }
        }
    });
  return n;
}
var mosquitoPlus = (s, t = [0, 0, 0]) => {
    let e = mosquitoAt(s);
    return [e[0] + t[0], e[1] + t[1], e[2] + t[2]];
  },
  spiderAnchor = SPIDER_SITE.anchor,
  nestPos = NEST.pos,
  bucketPos = YARD.bucket,
  nestBelow = [nestPos[0], nestPos[1] - 4, nestPos[2]],
  add3 = (s, t) => [s[0] + t[0], s[1] + t[1], s[2] + t[2]],
  lerp3 = (s, t, e) => [s[0] + (t[0] - s[0]) * e, s[1] + (t[1] - s[1]) * e, s[2] + (t[2] - s[2]) * e],
  /* `window` is how much of the flight (in film) the heading is averaged over: a mosquito weaves,
     and a camera that copied every weave would sway. */
  behindMosquito = (s, t, e = 0, window = 0.004) => {
    let n = mosquitoAt(s - window),
      o = mosquitoAt(s + window),
      r = mosquitoAt(s),
      a = [o[0] - n[0], o[1] - n[1], o[2] - n[2]],
      i = Math.hypot(...a) || 1;
    return [r[0] - (a[0] / i) * t, r[1] - (a[1] / i) * t + e, r[2] - (a[2] / i) * t];
  },
  orbitMosquito = (s, t, e, n) => {
    let o = mosquitoAt(s),
      r = Math.cos((e * Math.PI) / 180),
      a = Math.sin((e * Math.PI) / 180),
      i = (n * Math.PI) / 180;
    return [o[0] - t * r * Math.sin(i), o[1] - t * a, o[2] + t * r * Math.cos(i)];
  },
  CHAPTERS = [
    {
      id: "recluse",
      label: "Recluse",
      start: 0.94,
      land: 0.08,
    },
    {
      id: "wasp",
      label: "Paper wasp",
      start: 0.19,
      land: 0.27,
    },
    {
      id: "yard",
      label: "Backyard",
      start: 0.385,
      land: 0.45,
    },
    {
      id: "foundation",
      label: "Foundation",
      start: 0.59,
      land: 0.645,
    },
    {
      id: "home",
      label: "The home",
      start: 0.74,
      land: 0.812,
    },
  ],
  STOPS = [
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
function cardWindows(s = STOPS) {
  let t = s.length,
    e = (n) => n - Math.floor(n);
  return s.map(([n], o) => {
    let r = s[(o - 1 + t) % t][0],
      a = s[(o + 1) % t][0],
      i = e(n - r),
      h = e(a - n);
    return [e(n - Math.min(i * 0.3, 0.014)), e(n - Math.min(i * 0.08, 0.004)), e(n + Math.min(h * 0.06, 0.003)), e(n + Math.min(h * 0.22, 0.011))];
  });
}
var PACING = {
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
  MOVE = {
    maxTurn: 70,
    maxTravel: 4.5,
    minDur: 1.1,
    maxDur: 3.4,
    turnLimit: 100,
    /* Slower where the camera has the furthest to turn in the least room: the woodpile and the
       climb to the eave, the swing from the bucket down behind the anthill, and the short hops
       along the foundation to the back door. */
    scale: (s, t) =>
      inLoopBridge(s) && inLoopBridge(t)
        ? 1.35
        : inWoodpile(s) && inWoodpile(t)
          ? 1.45
          : inEaveToNest(s) && inEaveToNest(t)
            ? 1.15
            : inNestToTick(s) && inNestToTick(t)
              ? NEST_TO_TICK.scale
              : inTickToBucket(s) && inTickToBucket(t)
                ? 1.5
                : inBucketToAnthill(s) && inBucketToAnthill(t)
                  ? 1.2
                  : inAntTrail(s) && inAntTrail(t)
                    ? ANT_TRAIL_SLOW
                    : inFoundation(s) && inFoundation(t)
                      ? 1.25
                      : 1,
    weight: (s) =>
      1 +
      NEST_TO_TICK.extra * smoothBand(s, 0.25, 0.262, 0.358, 0.374) +
      // the long dive from the eave to the grass keeps its share of time too, so the scenery
      // never rushes past between the slow start and the slow landing
      0.9 * smoothBand(s, 0.35, 0.372, 0.41, 0.43) +
      1.7 * smoothBand(s, 0.418, 0.438, 0.4585, 0.459) +
      6 * smoothBand(s, 0.508, 0.515, 0.5372, 0.5376),
  },
  NEST_TO_TICK = {
    extra: 1.2,
    scale: 1.9,
  };
function inLoopBridge(s) {
  return s >= 0.92 || s <= 0.081;
}
function inNestToTick(s) {
  return s >= 0.261 && s <= 0.459;
}
function inWoodpile(s) {
  return s >= 0.079 && s <= 0.193;
}
function inEaveToNest(s) {
  return s >= 0.191 && s <= 0.263;
}
function inBucketToAnthill(s) {
  return s >= 0.536 && s <= 0.613;
}
function inTickToBucket(s) {
  return s >= 0.457 && s <= 0.538;
}
function inFoundation(s) {
  return s >= 0.671 && s <= 0.719;
}
var ANT_TRAIL_SLOW = 2.2;
function inAntTrail(s) {
  return s >= 0.611 && s <= 0.633;
}
function smoothBand(s, t, e, n, o) {
  let r = (a, i, h) => {
    let l = Math.min(1, Math.max(0, (h - a) / (i - a)));
    return l * l * (3 - 2 * l);
  };
  return r(t, e, s) * (1 - r(n, o, s));
}
/* Camera feel: every amplitude, rhythm and time constant of the life added on top of the film
   (see CameraFeel and the carry in ScrollJourney). Lengths are fractions of the distance to the
   subject, angles are fractions of the lens angle, rates are per second. All of it is off for
   reduced motion and while the engine is stepped by hand (the test hooks), and all of it settles
   back to the keyed framing. */
var FEEL = {
  // rest: how fast the life fades out when a move starts and seeps back in after it lands
  restOut: 5,
  restIn: 0.7,
  still: 0.002, // scroll speed (loops per second) below which the camera counts as resting
  phone: 0.6, // phones are held close: wander, roll and breath are scaled by this
  // slow float around the subject (as before this pass): sideways and vertical, radians per second
  floatX: 0.005,
  floatY: 0.003,
  floatRates: [0.23, 0.61, 0.19],
  // handheld wander of the aim: three unrelated slow rhythms per axis (Hz), strongest first; the
  // peaks reach 1.75 times `wander` and 1.5 times `roll`
  wander: 0.0013,
  wanderHz: [0.071, 0.173, 0.397],
  roll: 0.0005, // radians (0.03 degrees)
  rollHz: [0.053, 0.131],
  // breathing: a small rise and fall, its rhythm slightly uneven
  breath: 0.0012,
  breathHz: 0.21,
  // computers: lean toward the pointer (spring rate; sideways and vertical reach)
  pointerX: 0.035,
  pointerY: 0.021,
  pointerRate: 5,
  // phones: a sideways drag turns the scene with the finger and springs back
  touchX: 0.015,
  touchSpan: 0.5, // of the screen width for the full lean
  touchRate: 6,
  // arrival: the move lands a touch wide and keeps pushing in to the keyed frame
  settle: 0.01,
  settleIn: 2.5,
  settleOut: 0.8,
  // arrival focus pull: focus starts in front of the subject (in rest focus ranges) and lands on it
  focusPull: 1.1,
  focusIn: 4,
  focusOut: 2.4,
  inspectTighten: 0.35, // field guide open: this much shallower, so the background falls away
  // carry: speed kept through a reversal or a finger release (seconds; share of the move at most)
  kickTau: 0.28,
  kickMax: 0.3,
};
var CAMERA_KEYS = [
  {
    p: 0,
    look: [-638, 20, -316],
    pos: [-760, 66, -35],
    fov: 28,
    exposure: 1.02,
    key: 0.85,
    aperture: 0.4,
    rim: 0.1,
    trace: 0,
  },
  {
    p: 0.04,
    look: [-630, 9, -308],
    pos: [-671, 28, -215],
    fov: 24,
    exposure: 1.03,
    key: 0.95,
    aperture: 0.1,
    rim: 0.12,
    trace: 0,
  },
  {
    p: 0.08,
    look: add3(spiderAnchor, [0, 1.4, -1]),
    pos: add3(spiderAnchor, [-8, 6, 17]),
    fov: 21,
    exposure: 1.05,
    key: 1,
    aperture: 0.08,
    rim: 0.12,
    trace: 0,
    tangent: {
      px: 0,
      py: 0,
      pz: 0,
      tx: 150,
      ty: 30,
      tz: -118.75,
      fov: 0,
      exposure: 0,
      tod: 0.15347,
    },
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
    /* upright phones: turn toward the recluse so it walks in the middle of the slab, and aim a
       little up so it sits below the middle and the cellar spider on the stack is in view */
    pan: 8.5,
    tilt: 3.3,
  },
  {
    p: 0.14,
    look: [-615, 42, -340],
    pos: [-664, 64, -246],
    fov: 22,
    exposure: 1.16,
    key: 1,
    aperture: 0.16,
    rim: 0.12,
    trace: 0,
  },
  {
    p: 0.153,
    look: [-613, 56, -360],
    pos: [-812, 104, -318],
    fov: 30,
    exposure: 1.12,
    key: 1,
    aperture: 0.4,
    rim: 0.12,
    trace: 0,
  },
  {
    p: 0.166,
    look: [-611, 118, -388],
    pos: [-905, 148, -505],
    fov: 32,
    exposure: 1.05,
    key: 0.95,
    aperture: 0.45,
    rim: 0.1,
    trace: 0,
  },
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
    tangent: {
      px: 0,
      py: 833.3333,
      pz: 0,
      tx: 903.8462,
      ty: 2632.134,
      tz: -872.8288,
      fov: 0,
      exposure: 0,
    },
  },
  {
    p: 0.228,
    look: [-560, 258, -432],
    tilt: 5,
    pos: [-700, 205, -505],
    fov: 31,
    exposure: 1.03,
    key: 0.95,
    aperture: 0.3,
    rim: 0.12,
    trace: 0,
  },
  {
    p: 0.262,
    look: add3(nestBelow, [0, -2, -3]),
    tilt: 5,
    pos: [-575, 236, -412],
    fov: 30,
    exposure: 1.04,
    key: 1,
    aperture: 0.18,
    rim: 0.12,
    trace: 0,
    tangent: {
      px: 509.434,
      py: 666.0479,
      tx: 56.6038,
      tz: 25.2912,
    },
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
    tangent: {
      pz: -248.5914,
    },
  },
  {
    p: 0.335,
    look: mosquitoPlus(0.335),
    pos: orbitMosquito(0.335, 30, 3, 65),
    fov: 30,
    exposure: 0.86,
    key: 0.95,
    aperture: 0.14,
    rim: 0.24,
    trace: 0,
  },
  {
    p: 0.36,
    look: mosquitoPlus(0.36),
    pos: orbitMosquito(0.36, 16, -26, 43),
    fov: 30,
    exposure: 1.03,
    key: 0.95,
    aperture: 0.14,
    rim: 0.26,
    trace: 0,
  },
  {
    p: 0.39,
    look: mosquitoPlus(0.39),
    pos: behindMosquito(0.39, 15, 5, 0.02),
    fov: 30,
    exposure: 1.03,
    key: 0.95,
    aperture: 0.14,
    rim: 0.28,
    trace: 0,
  },
  {
    p: 0.418,
    look: mosquitoPlus(0.418),
    pos: behindMosquito(0.418, 13, 3, 0.016),
    fov: 30,
    exposure: 1.04,
    key: 0.97,
    aperture: 0.12,
    rim: 0.3,
    trace: 0,
  },
  {
    p: 0.44,
    look: mosquitoPlus(0.44),
    /* already lined up on the way the last shot looks, so the camera settles onto the tick
       instead of swinging across and back */
    pos: (() => {
      let behind = behindMosquito(0.44, 7.5, 1.6, 0.012),
        lined = lerp3(behind, [TICK.pos[0] - 2.35 * 2.6, 0, TICK.pos[2] + 2.95 * 2.6], 0.55);
      return [lined[0], behind[1], lined[2]];
    })(),
    fov: 30,
    exposure: 1.05,
    key: 1,
    aperture: 0.09,
    rim: 0.3,
    trace: 0,
  },
  {
    p: 0.458,
    look: [TICK.pos[0], 0.3, TICK.pos[2]],
    pos: [TICK.pos[0] - 2.35, 0.86, TICK.pos[2] + 2.95],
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
    look: lerp3(mosquitoPlus(0.492), add3(bucketPos, [0, 30, 0]), 0.3),
    pos: mosquitoPlus(0.492, [-34, 26, -16]),
    fov: 32,
    exposure: 1.05,
    key: 1,
    aperture: 0.12,
    rim: 0.22,
    trace: 0,
  },
  {
    p: 0.514,
    look: mosquitoPlus(0.514),
    pos: mosquitoPlus(0.514, [-6, 20, -66]),
    fov: 36,
    exposure: 1.05,
    key: 1,
    aperture: 0.2,
    rim: 0.16,
    trace: 0,
    pull: 1.2,
  },
  {
    p: 0.537,
    look: add3(bucketPos, [3, 43, 10]),
    pos: add3(bucketPos, [-10, 63, -47]),
    fov: 46,
    exposure: 1.06,
    key: 1,
    aperture: 0.5,
    rim: 0.14,
    trace: 0,
    pull: 1.7,
    tilt: 1.5,
  },
  {
    p: 0.566,
    look: add3(bucketPos, [60, 30, 120]),
    pos: add3(bucketPos, [0, 78, -10]),
    fov: 36,
    exposure: 1.04,
    key: 0.9,
    aperture: 0.4,
    rim: 0.12,
    trace: 0,
  },
  {
    p: 0.59,
    look: [70, 8, -745],
    pos: [-60, 75, -950],
    fov: 32,
    exposure: 1.02,
    key: 0.85,
    aperture: 0.3,
    rim: 0.1,
    trace: 0,
  },
  {
    p: 0.612,
    look: [57, 3, -801],
    pos: [48, 25, -826],
    fov: 31,
    exposure: 1.03,
    key: 0.92,
    aperture: 0.2,
    rim: 0.12,
    trace: 0,
    pull: 1.4,
    tangent: {
      px: 0,
      py: 0,
      pz: 0,
      tx: 0,
      ty: 0,
      tz: 0,
    },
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
  {
    p: 0.632,
    look: [103, 2.5, -664],
    pos: [93.3, 16, -687.8],
    fov: 30,
    exposure: 1.05,
    key: 1,
    aperture: 0.25,
    rim: 0.1,
    trace: 0,
  },
  {
    p: 0.658,
    look: [128, 5, -540],
    pos: [104, 42, -612],
    fov: 30,
    exposure: 1.22,
    key: 1,
    aperture: 0.3,
    rim: 0.1,
    trace: 0,
  },
  {
    p: 0.672,
    look: [172.5, 37, -401],
    pos: [143, 44, -498],
    fov: 30,
    exposure: 1.3,
    key: 1,
    aperture: 0.4,
    rim: 0.1,
    trace: 0,
    pull: 1.15,
  },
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
    tangent: {
      px: 1441.4922,
      py: 902.8202,
      pz: 0,
      tx: 2823.2137,
      ty: 1162.1067,
      tz: 0,
      amb: -1.85878,
      tod: 2.24897,
    },
  },
  {
    p: 0.701,
    look: [236, 60, -405],
    pos: [168, 92, -640],
    fov: 31,
    exposure: 1.02,
    key: 0.9,
    aperture: 0.3,
    rim: 0.1,
    trace: 0.05,
  },
  {
    p: 0.718,
    look: [280, 125, -405],
    pos: [70, 175, -1110],
    fov: 32,
    exposure: 1,
    key: 0.85,
    aperture: 0.3,
    rim: 0.08,
    trace: 0.1,
  },
  {
    p: 0.778,
    look: [80, 150, -150],
    pos: [1050, 430, -1450],
    fov: 34,
    exposure: 1,
    key: 0.5,
    aperture: 0.6,
    rim: 0.06,
    trace: 0.6,
    pull: 1.35,
    /* the house sits further right on a computer so the story text clears the roof */
    shift: 1.9,
  },
  {
    p: 0.832,
    look: [0, 165, 0],
    pos: [2050, 620, 900],
    fov: 34,
    exposure: 1,
    key: 0.5,
    aperture: 0.7,
    rim: 0.06,
    trace: 1,
    pull: 1.7,
    shift: 1.9,
  },
  {
    p: 0.88,
    look: [-80, 160, 0],
    pos: [480, 360, 2150],
    fov: 34,
    exposure: 1,
    key: 0.5,
    aperture: 0.7,
    rim: 0.06,
    trace: 1,
    pull: 1.7,
  },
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
    tangent: {
      py: -3890.599,
      pz: -61472.906,
      tx: -12165.23,
      ty: -3303.058,
    },
  },
  {
    p: 0.938,
    look: [-590, 58, -205],
    pos: [-1229, 185, 791],
    fov: 32,
    exposure: 1,
    key: 0.7,
    aperture: 0.35,
    rim: 0.08,
    trace: 0.3,
  },
  {
    p: 0.966,
    look: [-646, 30, -325],
    pos: [-923, 120, 274],
    fov: 31,
    exposure: 1.01,
    key: 0.8,
    aperture: 0.38,
    rim: 0.1,
    trace: 0.1,
  },
];
for (let s of CAMERA_KEYS) s.shift ?? (s.shift = s.p >= 0.76 && s.p <= 0.93 ? 1.5 : 1);
for (let s of CAMERA_KEYS) s.aperture *= s.aperture >= 0.2 ? 1.6 : 1.25;
for (let s of CAMERA_KEYS) s.keyY ?? (s.keyY = s.p >= 0.205 && s.p <= 0.325 ? -0.55 : 0.85);
var AMBIENT_KEYS = [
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
  ambientAt = (s) => {
    let t = AMBIENT_KEYS.map(([e, n]) => [e < 0.5 && s > 0.9 ? e + 1 : e > 0.9 && s < 0.5 ? e - 1 : e, n]).sort((e, n) => e[0] - n[0]);
    if (s <= t[0][0]) return t[0][1];
    for (let e = 0; e < t.length - 1; e++) if (s <= t[e + 1][0]) return t[e][1] + ((t[e + 1][1] - t[e][1]) * (s - t[e][0])) / (t[e + 1][0] - t[e][0]);
    return t[t.length - 1][1];
  };
for (let s of CAMERA_KEYS) s.amb ?? (s.amb = +ambientAt(s.p).toFixed(3));
for (let s of CAMERA_KEYS) {
  if ((s.p >= 0.335 && s.p <= 0.484) || (s.p >= 0.588 && s.p <= 0.632)) s.exposure += 0.08;
}
var TIME_OF_DAY_KEYS = [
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
  timeOfDayAt = (s) => {
    for (let t = 0; t < TIME_OF_DAY_KEYS.length - 1; t++)
      if (s <= TIME_OF_DAY_KEYS[t + 1][0])
        return (
          TIME_OF_DAY_KEYS[t][1] +
          ((TIME_OF_DAY_KEYS[t + 1][1] - TIME_OF_DAY_KEYS[t][1]) * (s - TIME_OF_DAY_KEYS[t][0])) / (TIME_OF_DAY_KEYS[t + 1][0] - TIME_OF_DAY_KEYS[t][0])
        );
    return TIME_OF_DAY_KEYS[TIME_OF_DAY_KEYS.length - 1][1];
  };
for (let s of CAMERA_KEYS) s.tod ?? (s.tod = +timeOfDayAt(s.p).toFixed(3));
for (let s of CAMERA_KEYS) s.pull ?? (s.pull = 1);
/* `tilt` (degrees) aims the camera up on upright phones only, where the header covers the top of
   the picture; 0 everywhere else. */
for (let s of CAMERA_KEYS) s.tilt ?? (s.tilt = 0);
/* `pan` (degrees) turns the camera right on upright phones only, to bring something at the edge of a
   wide shot into the narrow picture; 0 everywhere else. */
for (let s of CAMERA_KEYS) s.pan ?? (s.pan = 0);
var PARAM_CHANNELS = ["exposure", "key", "aperture", "rim", "trace", "shift", "keyY", "amb", "pull", "tod", "tilt", "pan"];
function monotoneSlope(s, t, e, n) {
  let o = s / e,
    r = t / n;
  if (o * r <= 0) return 0;
  let a = (o * n + r * e) / (e + n),
    i = 3 * Math.min(Math.abs(o), Math.abs(r));
  return Math.sign(a) * Math.min(Math.abs(a), i);
}
var MonotoneCurve = class {
    constructor(t, e, n = 0, o = true, r = null) {
      this.xs = t;
      this.ys = e;
      this.wrap = n;
      this.n = t.length;
      this.m = new Float64Array(this.n);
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
        this.m[a] = o ? monotoneSlope(c - h, d - c, p, f) : (((d - c) / f) * p + ((c - h) / p) * f) / (p + f);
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
      if (e < 0) l = t;
      let c = r - n,
        u = (l - n) / c,
        d = u * u,
        p = d * u;
      return (2 * p - 3 * d + 1) * o + (p - 2 * d + u) * c * i + (-2 * p + 3 * d) * a + (p - d) * c * h;
    }
  },
  CameraFilm = class {
    constructor(t, e = []) {
      t = [...t].sort((r, a) => r.p - a.p);
      this.keys = t;
      let n = t.map((r) => r.p),
        o = (r, a) => new MonotoneCurve(n, t.map(r), 0, true, t.some((i) => i.tangent?.[a] !== void 0) ? t.map((i) => i.tangent?.[a]) : null);
      this.ch = {
        px: o((r) => r.pos[0], "px"),
        py: o((r) => r.pos[1], "py"),
        pz: o((r) => r.pos[2], "pz"),
        tx: o((r) => r.look[0], "tx"),
        ty: o((r) => r.look[1], "ty"),
        tz: o((r) => r.look[2], "tz"),
        fov: o((r) => r.fov ?? 35, "fov"),
      };
      this.params = {};
      for (let r of e) this.params[r] = o((a) => a[r] ?? 0, r);
    }
    sample(
      t,
      e = {
        pos: [0, 0, 0],
        look: [0, 0, 0],
        fov: 35,
        r: 1,
        params: {},
      },
    ) {
      let n = this.ch;
      e.look[0] = n.tx.sample(t);
      e.look[1] = n.ty.sample(t);
      e.look[2] = n.tz.sample(t);
      e.pos[0] = n.px.sample(t);
      e.pos[1] = n.py.sample(t);
      e.pos[2] = n.pz.sample(t);
      e.fov = n.fov.sample(t);
      e.r = Math.max(0.5, Math.hypot(e.look[0] - e.pos[0], e.look[1] - e.pos[1], e.look[2] - e.pos[2]));
      for (let o in this.params) e.params[o] = this.params[o].sample(t);
      return e;
    }
  };
function loopWindow(s, t, e, n, o) {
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
var Pacing = class {
  constructor(t, { samples: e = 4e3, floor: n = 0.45, blur: o = 0.012, holds: r = [], regions: a = [], plateaus: i = [] } = {}) {
    let h = e,
      l = {
        pos: [0, 0, 0],
        look: [0, 0, 0],
        fov: 35,
        r: 1,
        params: {},
      },
      c = new Float64Array(h * 3),
      u = new Float64Array(h * 3),
      d = new Float64Array(h);
    for (let g = 0; g < h; g++) {
      t.sample(g / h, l);
      for (let T = 0; T < 3; T++) {
        c[g * 3 + T] = l.pos[T];
        u[g * 3 + T] = l.look[T] - l.pos[T];
      }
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
        for (let E = 0; E < h; E++) {
          R[E] = v / (2 * T + 1);
          v += g[(E + T + 1) % h] - g[(E - T + h) % h];
        }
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
        if (k <= A) T = Math.max(T, E);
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
    this.n = h;
    this.U = new Float64Array(h + 1);
    for (let g = 0; g < h; g++) this.U[g + 1] = this.U[g] + S[g];
    let M = this.U[h];
    for (let g = 0; g <= h; g++) this.U[g] /= M;
    this.density = S;
    this.mean = b;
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
      if (o[h] <= n) r = h;
      else a = h;
    }
    let i = (n - o[r]) / Math.max(1e-12, o[r + 1] - o[r]);
    return e + (r + i) / this.n;
  }
};
function makeShotRate(s, t, { shotsPerSec: e = 3, free: n = 0.3, n: o = 3e3, look: r = 0.004, slow: a = [] } = {}) {
  let i = {
      pos: [0, 0, 0],
      look: [0, 0, 0],
      params: {},
    },
    h = {
      pos: [0, 0, 0],
      look: [0, 0, 0],
      params: {},
    },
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
      if (v <= E) S *= R;
    }
    p[m] = Math.min(n, S / Math.max(b, 1e-6));
  }
  let f = (m) => {
    let b = l(m) * o,
      S = Math.floor(b) % o,
      M = b - Math.floor(b);
    return p[S] + (p[(S + 1) % o] - p[S]) * M;
  };
  f.table = p;
  f.rate = u;
  return f;
}
function makeMoveFor(
  s,
  t,
  { maxTurn: e = 60, maxTravel: n = 1.6, minDur: o = 3, maxDur: r = 8, turnLimit: a = 1 / 0, scale: i = null, weight: h = null, n: l = 600 } = {},
) {
  let c = (f) => f - Math.floor(f),
    u = {
      pos: [0, 0, 0],
      look: [0, 0, 0],
      params: {},
    },
    d = {
      pos: [0, 0, 0],
      look: [0, 0, 0],
      params: {},
    },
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
      S[L] = S[L - 1] + (O * 180) / Math.PI;
      b[L] = b[L - 1] + ((O * 180) / Math.PI / e + j / n + 1e-5) * (h ? h(z) : 1);
      M = G;
      g = d.pos.slice();
      T = d.look.slice();
      R = d.r;
    }
    let v = b[l],
      w = 0;
    for (let L = 1; L <= l; L++) {
      let z = b[L] - b[L - 1];
      if (z > 0) w = Math.max(w, (S[L] - S[L - 1]) / z);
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
function makeDurFor(s, t, e, { maxTurn: n = 120, limitScale: o = 0.55, minDur: r = 1.1, maxDur: a = 4.4, n: i = 120 } = {}) {
  let h = (d) => d - Math.floor(d),
    l = {
      pos: [0, 0, 0],
      look: [0, 0, 0],
      params: {},
    },
    c = {
      pos: [0, 0, 0],
      look: [0, 0, 0],
      params: {},
    },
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
      f += Math.abs(p - d) / i / e(M);
      s.sample(h(t.toFilm(d + (p - d) * b(S / i))), l);
      s.sample(h(t.toFilm(d + (p - d) * b((S + 1) / i))), c);
      let g = u(l),
        T = u(c),
        R = (Math.acos(Math.min(1, g[0] * T[0] + g[1] * T[1] + g[2] * T[2])) * 180) / Math.PI;
      m = Math.max(m, R * i);
    }
    return Math.min(a, Math.max(r, f * 1.5 * o, m / n));
  };
}
/* The operator's hand on the film camera. The film gives the keyed frame; this adds what a person
   adds: a slow float and breath at rest, a lean toward the pointer (or with a dragging finger), a
   last slow push-in and a focus pull after each move. Inputs are set once a frame from onFrame;
   aim() is the one call in World.update. Nothing here allocates. */
var CameraFeel = class {
    constructor() {
      this.live = false;
      this.moving = false;
      this.touch = 0;
      this.pull = 0;
      this.rangeMul = 1;
      this.t = 0;
      this.rest = 0;
      // springs as [value, speed] pairs: pointer x, pointer y, touch, settle, focus
      this.s = new Float64Array(10);
    }
    // critically damped: eases out of rest and into the target, never overshoots
    spring(t, e, n, o) {
      let r = this.s,
        a = r[t] - e,
        i = r[t + 1] + n * a,
        h = Math.exp(-n * o);
      r[t + 1] = (r[t + 1] - n * i * o) * h;
      return (r[t] = e + (a + i * o) * h);
    }
    wave(t, e, n) {
      let o = this.t * 6.2832;
      return (Math.sin(o * t[0] + n) + 0.5 * Math.sin(o * t[1] + n * 2.3 + 1.3) + (t[2] ? 0.25 * Math.sin(o * t[2] + n * 3.1 + 4.1) : 0)) * e;
    }
    aim(t, e, n, o, r, a, i, h, l, c) {
      if (!a || !this.live) {
        this.s.fill(0);
        this.rest = this.pull = 0;
        this.rangeMul = 1;
        return;
      }
      let u = FEEL,
        d = this.moving;
      this.t += o;
      this.rest = dampTo(this.rest, d ? 0 : 1, d ? u.restOut : u.restIn, o);
      let p = this.spring(0, r.x, u.pointerRate, o),
        f = this.spring(2, r.y, u.pointerRate, o),
        m = this.spring(4, this.touch, u.touchRate, o),
        b = this.spring(6, d ? 1 : 0, d ? u.settleIn : u.settleOut, o),
        S = this.rest,
        M = S * (l ? u.phone : 1),
        g = u.floatRates,
        T = this.t,
        R = (t.fov * Math.PI) / 180;
      this.pull = u.focusPull * this.spring(8, d ? 1 : 0, d ? u.focusIn : u.focusOut, o);
      this.rangeMul = 1 - u.inspectTighten * c;
      t.position
        .addScaledVector(i, n * (p * u.pointerX - m * u.touchX + S * u.floatX * (Math.sin(T * g[0]) + 0.3 * Math.sin(T * g[1] + 2))))
        .addScaledVector(h, n * (f * u.pointerY + S * u.floatY * Math.sin(T * g[2] + 1) + M * u.breath * Math.sin(T * 6.2832 * u.breathHz + 0.6 * Math.sin(T * 0.83))));
      t.lookAt(e);
      t.translateZ(n * u.settle * b);
      t.rotateY(this.wave(u.wanderHz, M * u.wander * R, 0.4));
      t.rotateX(this.wave(u.wanderHz, M * u.wander * R * 0.8, 2.9));
      t.rotateZ(this.wave(u.rollHz, M * u.roll, 5.2));
    }
  },
  cameraFeel = new CameraFeel();
var SUN_AZIMUTH = new THREE.Vector3(0.47, 0, -0.88).normalize();
function todMix(s, t, e, n) {
  return n < 0.45 ? s + (t - s) * (n / 0.45) : t + (e - t) * ((n - 0.45) / 0.55);
}
var todColor = (s, t, e, n, o) => o.setRGB(todMix(s[0], t[0], e[0], n), todMix(s[1], t[1], e[1], n), todMix(s[2], t[2], e[2], n));
function sunDirection(s, t = new THREE.Vector3()) {
  let e = THREE.MathUtils.degToRad(todMix(7, 0.4, -6, s));
  return t.set(SUN_AZIMUTH.x * Math.cos(e), Math.sin(e), SUN_AZIMUTH.z * Math.cos(e));
}
var atmosphere = {
  sun: {
    x: SUN_AZIMUTH.x,
    y: 0.1,
    z: SUN_AZIMUTH.z,
  },
  sunCol: {
    x: 1,
    y: 0.8,
    z: 0.5,
  },
  params: {
    x: 0,
    y: 0.0015,
    z: 6,
    w: 0,
  },
  /* ground mist: x density, y 1 / depth of the layer, z slow drift of its patches */
  mist: {
    x: 0,
    y: 1 / 80,
    z: 0,
    w: 0,
  },
};
THREE.ShaderChunk.fog_pars_vertex = `
#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogRay;
#endif`;
THREE.ShaderChunk.fog_vertex = `
#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;   // world-space offset from the camera
#endif`;
THREE.ShaderChunk.fog_pars_fragment = `
#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	varying vec3 vFogRay;
	uniform vec3 hazeSun;
	uniform vec3 hazeSunCol;
	uniform vec4 hazeParams;
	uniform vec4 hazeMist;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`;
THREE.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
	float fogFactor;
	vec3 fogCol = fogColor;
	if ( hazeParams.w > 0.5 ) {
		float fogL = length( vFogRay );
		vec3 fogD = vFogRay / max( fogL, 1e-3 );
		// optical depth of exponential height fog along the ray from the camera to this point
		float fb = hazeParams.y, fdy = fogD.y * fogL * fb;
		float fogOD = hazeParams.x * exp( - max( cameraPosition.y, 0.0 ) * fb ) * fogL * ( abs( fdy ) > 1e-4 ? ( 1.0 - exp( - fdy ) ) / fdy : 1.0 - 0.5 * fdy );
		if ( hazeMist.x > 0.0 ) {
			// a knee-high layer of mist lying on the ground, in soft patches; the same integral
			// written from the two heights the ray runs between, so it can never overflow
			vec3 fogW = cameraPosition + vFogRay;
			float mb = hazeMist.y, my0 = max( cameraPosition.y, 0.0 ) * mb, my1 = max( fogW.y, 0.0 ) * mb, mdy = my1 - my0;
			float mp = 0.62 + 0.38 * sin( fogW.x * 0.0019 + hazeMist.z ) * sin( fogW.z * 0.0023 - hazeMist.z * 0.7 + 1.3 );
			fogOD += hazeMist.x * mp * fogL * ( abs( mdy ) > 1e-3 ? ( exp( - my0 ) - exp( - my1 ) ) / mdy : exp( - my0 ) );
		}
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
for (let s of Object.keys(THREE.ShaderLib)) {
  let t = THREE.ShaderLib[s].uniforms;
  if (!(!t || !t.fogColor)) {
    t.hazeSun = {
      value: atmosphere.sun,
    };
    t.hazeSunCol = {
      value: atmosphere.sunCol,
    };
    t.hazeParams = {
      value: atmosphere.params,
    };
    t.hazeMist = {
      value: atmosphere.mist,
    };
  }
}
function skyState(s, t = {}) {
  let e = Math.min(1, Math.max(0, s));
  t.tod = e;
  t.sunDir = sunDirection(e, t.sunDir || new THREE.Vector3());
  t.sunCol = todColor([1, 0.74, 0.5], [1, 0.5, 0.25], [1, 0.627, 0.44], e, t.sunCol || new THREE.Color());
  t.sunI = todMix(4.6, 2.5, 1.3, e);
  t.hemiSky = todColor([0.66, 0.76, 1], [0.56, 0.6, 0.86], [0.659, 0.698, 0.824], e, t.hemiSky || new THREE.Color());
  t.hemiGround = todColor([0.5, 0.4, 0.26], [0.38, 0.28, 0.2], [0.29, 0.227, 0.17], e, t.hemiGround || new THREE.Color());
  t.hemiI = todMix(1.05, 1.25, 1.7, e);
  t.envI = todMix(0.62, 0.58, 0.85, e);
  t.fogCol = todColor([0.5, 0.56, 0.68], [0.36, 0.33, 0.44], [0.17, 0.18, 0.28], e, t.fogCol || new THREE.Color());
  t.hazeSunCol = todColor([1.55, 1.05, 0.56], [1.35, 0.64, 0.3], [0.5, 0.3, 0.25], e, t.hazeSunCol || new THREE.Color());
  t.hazeDensity = todMix(13e-6, 2e-5, 4e-5, e);
  t.mist = 3e-4 * smoothstep(0.08, 0.3, e) * (1 - 0.2 * smoothstep(0.6, 1, e));
  t.hazeFalloff = 1 / todMix(650, 550, 450, e);
  t.hazeLobe = todMix(9, 10, 5, e);
  t.exposure = todMix(0.74, 0.86, 1, e);
  t.lights = smoothstep(0.42, 0.82, e);
  t.stars = smoothstep(0.62, 1, e);
  t.keyCol = todColor([1, 0.9, 0.78], [1, 0.88, 0.78], [1, 0.94, 0.88], e, t.keyCol || new THREE.Color());
  t.shafts = smoothstep(0.62, 0, e);
  t.gradeWarm = todMix(1, 0.8, 0.25, e);
  return t;
}
var skyChunk = `
  uniform vec3 sunDir; uniform float tod; uniform float time; uniform float stars; uniform float drift;
  varying vec3 vDir;
  float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float a = 0.5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s; }
  // value noise that repeats every 'per' cells across, so it can wrap right round the horizon
  float vnp(vec2 p, float per){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    float x0 = mod(i.x, per), x1 = mod(i.x + 1., per);
    return mix(mix(h2(vec2(x0, i.y)), h2(vec2(x1, i.y)), f.x), mix(h2(vec2(x0, i.y + 1.)), h2(vec2(x1, i.y + 1.)), f.x), f.y); }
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
    // dusk: a band of green-blue between the afterglow and the deep blue on the sun's side; on the
    // far side the earth's shadow, slate blue along the horizon, under a pink band
    float sc = dot(normalize(vec3(d.x, 0., d.z) + vec3(1e-5)), sh), dusk = smoothstep(0.45, 1., t), eu = max(el, 0.);
    col = mix(col, vec3(0.15, 0.25, 0.29), dusk * s * s * smoothstep(0.03, 0.13, eu) * (1. - smoothstep(0.13, 0.42, eu)) * 0.5);
    float anti = (1. - smoothstep(-0.75, 0.25, sc)) * dusk;
    col = mix(col, vec3(0.12, 0.14, 0.24), anti * (1. - smoothstep(0.0, 0.07, eu)) * 0.75);
    float pk = (eu - 0.1) / 0.05; // squared by hand: pow() of a negative is undefined on some phones
    col += vec3(0.26, 0.11, 0.15) * anti * exp(-pk * pk) * 0.55;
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
      // far cloud along the horizon: long thin bars, dark against the glow with their thin edges
      // catching the last light; they wrap right round and drift very slowly
      float per = 14., amp = 0.5, bars = 0.;
      vec2 bp = vec2((atan(d.x, d.z) / 6.2831853 + 0.5) * per + drift * 0.0009, el * 30.);
      for (int i = 0; i < 4; i++) { bars += amp * vnp(bp, per); bp = bp * 2. + vec2(0., 7.3); per *= 2.; amp *= 0.5; }
      bars /= 0.9375;
      float bc = smoothstep(0.5, 0.66, bars) * smoothstep(0.012, 0.045, el) * (1. - smoothstep(0.15, 0.3, el));
      float edge = bc * (1. - bc) * 4.;
      vec3 bcol = tri3(vec3(0.6, 0.58, 0.64), vec3(0.3, 0.25, 0.36), vec3(0.11, 0.11, 0.19), t);
      bcol += tri3(vec3(1.3, 0.95, 0.6), vec3(1.5, 0.6, 0.32), vec3(1.05, 0.42, 0.3), t) * (0.1 + 0.9 * s * s) * (0.25 + 0.75 * edge) * 0.55;
      col = mix(col, bcol, bc * 0.8);
      CLOUD = max(CLOUD, bc);
    }
    // below the horizon: the land (only reflections and the environment see it)
    col = mix(col, tri3(vec3(0.3, 0.27, 0.2), vec3(0.17, 0.13, 0.12), vec3(0.07, 0.065, 0.08), t), 1. - smoothstep(-0.06, 0.0, el));
    return col;
  }
`;
function makeSky(s = 4e4) {
  let t = new THREE.ShaderMaterial({
      uniforms: {
        sunDir: {
          value: sunDirection(0),
        },
        tod: {
          value: 0,
        },
        time: {
          value: 0,
        },
        stars: {
          value: 0,
        },
        drift: {
          value: 0,
        },
      },
      vertexShader:
        "varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }",
      fragmentShader:
        skyChunk +
        `
      void main(){
        vec3 d = normalize(vDir);
        vec3 col = sky(d, 1.);
        // the first stars: soft points of mixed brightness, out first on the dark side of the sky and
        // high up, hidden by cloud and by the afterglow
        {
          vec3 sp = d * 260., cell = floor(sp);
          float hs = h(cell);
          if (hs > 0.992 && stars > 0.) {
            vec3 o = (vec3(h(cell + 1.7), h(cell + 5.3), h(cell + 9.1)) - 0.5) * 0.5;
            float pt = 1. - smoothstep(0.03, 0.26, length(fract(sp) - 0.5 - o));
            float mag = (hs - 0.992) / 0.008;
            float sunSide = pow(max(dot(normalize(vec3(d.x, 0., d.z) + vec3(1e-5)), normalize(vec3(sunDir.x, 0., sunDir.z))), 0.), 1.5);
            float seen = smoothstep(0.03, 0.2, d.y) * (1. - 0.9 * sunSide * (1. - smoothstep(0.25, 0.7, d.y))) * (1. - CLOUD);
            col += mix(vec3(0.75, 0.83, 1.0), vec3(1.0, 0.9, 0.78), h(cell + 2.3)) * pt * (0.18 + 1.5 * mag * mag * mag) * stars * seen
                 * (0.75 + 0.25 * sin(drift * 1.1 + hs * 4000.));
          }
        }
        // a thin new moon low in the afterglow, its lit edge toward the sun that has just set and
        // the rest of the disc faintly shown by earthshine
        {
          vec3 M = normalize(vec3(-0.372, 0.108, -0.922));
          float R = 0.0105;
          vec3 mx = normalize(cross(M, vec3(0., 1., 0.))), my = cross(mx, M);
          vec2 q = vec2(dot(d - M, mx), dot(d - M, my)) / R;
          float rr = length(q);
          if (rr < 7.) {
            vec3 sp = sunDir - M * dot(sunDir, M);
            vec2 sv = normalize(vec2(dot(sp, mx), dot(sp, my)));
            float u = dot(q, sv), v = dot(q, vec2(-sv.y, sv.x));
            float limb = 1. - smoothstep(0.94, 1.02, rr);
            float lit = smoothstep(-0.07, 0.07, u - 0.62 * sqrt(max(0., 1. - v * v)));
            float show = smoothstep(0.4, 0.9, tod) * (1. - CLOUD * 0.85);
            col += vec3(0.045, 0.055, 0.085) * limb * show;
            col = mix(col, vec3(1.0, 0.93, 0.8) * 2.6 * (0.8 + 0.2 * vn(q * 2.6 + 4.)), limb * lit * show);
            col += vec3(0.5, 0.46, 0.5) * exp(-rr * rr * 0.12) * 0.05 * show;
          }
        }
        // the evening star, lower and nearer the glow
        {
          vec3 dv = d - normalize(vec3(-0.207, 0.07, -0.976));
          float a2 = dot(dv, dv);
          col += vec3(1.0, 0.95, 0.85) * (exp(-a2 / 1.6e-6) * 3. + exp(-a2 / 6e-5) * 0.12) * smoothstep(0.55, 0.95, tod) * (1. - CLOUD);
        }
        // a jet's trail high enough to still be in sunlight: a short bright line that widens and
        // fades behind it
        {
          vec3 C = normalize(vec3(-0.54, 0.105, -0.835));
          if (dot(d, C) > 0.9) {
            vec3 cx = normalize(cross(C, vec3(0., 1., 0.))), cy = cross(cx, C);
            vec2 q = vec2(dot(d - C, cx), dot(d - C, cy)), dir = vec2(0.94, 0.342);
            float lap = fract(drift / 500. + 0.45);
            float back = lap * 0.3 - 0.12 - dot(q, dir), across = dot(q, vec2(-dir.y, dir.x));
            float w = 0.0007 + max(back, 0.) * 0.02;
            float a = exp(-across * across / (w * w)) * smoothstep(0., 0.003, back) * pow(1. - smoothstep(0., 0.075, back), 1.6) * (0.0007 / w + 0.25);
            col += tri3(vec3(1.2, 1.0, 0.8), vec3(1.5, 0.8, 0.5), vec3(1.5, 0.62, 0.45), tod) * a * 0.8
                 * smoothstep(0.3, 0.75, tod) * smoothstep(0., 0.1, lap) * (1. - smoothstep(0.85, 1., lap)) * (1. - CLOUD);
          }
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    }),
    e = new THREE.Mesh(new THREE.SphereGeometry(s, 48, 24), t);
  e.frustumCulled = false;
  e.renderOrder = -10;
  return e;
}
var SkyEnvironment = class {
  constructor(t, e, n = 128) {
    this.renderer = t;
    this.scene = new THREE.Scene();
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        sunDir: e.sunDir,
        tod: e.tod,
        time: {
          value: 0,
        },
        stars: {
          value: 0,
        },
        drift: {
          value: 0,
        },
      },
      vertexShader: "varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: skyChunk + "void main(){ gl_FragColor = vec4(sky(normalize(vDir), 0.), 1.0); }",
      side: THREE.BackSide,
      depthWrite: false,
    });
    this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), this.mat));
    this.cube = new THREE.WebGLCubeRenderTarget(n, {
      type: THREE.HalfFloatType,
      generateMipmaps: false,
    });
    this.cubeCam = new THREE.CubeCamera(0.1, 100, this.cube);
    this.pmrem = new THREE.PMREMGenerator(t);
    this.target = null;
    this.last = -1;
  }
  update(t, { force: e = false, step: n = 0.012 } = {}) {
    return !e && this.target && Math.abs(t - this.last) < n
      ? this.target.texture
      : ((this.last = t),
        this.cubeCam.update(this.renderer, this.scene),
        (this.target = this.pmrem.fromCubemap(this.cube.texture, this.target)),
        this.target.texture);
  }
};
function fogColor() {
  return new THREE.Color(0.15, 0.14, 0.2);
}
/* Light in the air and life in the sky. Glow: one draw call of soft additive cards, a halo round
   each porch light and a faint spill in front of each lit window, coming up with the lights at
   dusk (every tier; phones without bloom gain the most). Geese: one draw call, a far skein
   crossing the afterglow about every two and a half minutes (mid and high tiers only: the thin
   wings need anti-aliasing). Also keeps the slow clock that the sky's drifting things and the
   ground mist run on, which stands still when motion is reduced. */
var DuskAir = class {
  constructor(t, e) {
    this.sky = t.sky.material.uniforms;
    this.clock = 0;
    let n = [],
      o = [],
      r = [],
      a = [],
      i = [],
      h = [-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1],
      l = (d, p, f, m, b) => {
        for (let S = 0; S < 12; S += 2) {
          n.push(h[S], h[S + 1], 0);
          o.push(d.x, d.y, d.z);
          r.push(p.x, p.y, p.z);
          a.push(f.x, f.y, f.z);
          i.push(m, b);
        }
      },
      c = new THREE.Vector3(),
      u = new THREE.Vector3();
    for (let d of [t.house.lights.front, t.house.lights.back]) l(d, c.set(95, 105, 24), u.set(0, 0, 0), 1, 0.34);
    t.house.group.updateMatrixWorld(true);
    t.house.group.traverse((d) => {
      let p = d.material?.uniforms;
      if (!d.isMesh || !p?.lit || !p.win || p.lit.value < 0.5) return;
      let f = new THREE.Vector3().setFromMatrixPosition(d.matrixWorld),
        m = new THREE.Vector3().setFromMatrixColumn(d.matrixWorld, 2).normalize();
      if (m.x * f.x + m.z * f.z < 0) m.negate();
      l(
        f.addScaledVector(m, 12),
        new THREE.Vector3().setFromMatrixColumn(d.matrixWorld, 0).normalize().multiplyScalar(p.win.value.x * 2.1),
        new THREE.Vector3().setFromMatrixColumn(d.matrixWorld, 1).normalize().multiplyScalar(p.win.value.y * 1.9),
        0,
        0.11,
      );
    });
    let g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(n, 3));
    g.setAttribute("aC", new THREE.Float32BufferAttribute(o, 3));
    g.setAttribute("aU", new THREE.Float32BufferAttribute(r, 3));
    g.setAttribute("aV", new THREE.Float32BufferAttribute(a, 3));
    g.setAttribute("aK", new THREE.Float32BufferAttribute(i, 2));
    this.glow = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        uniforms: {
          lights: {
            value: 0,
          },
        },
        vertexShader: `
        attribute vec3 aC, aU, aV; attribute vec2 aK; varying vec2 vQ; varying vec2 vK;
        void main(){
          vQ = position.xy; vK = aK;
          vec3 wp = aC + aU * position.x + aV * position.y;
          if (aK.x > 0.5) {
            // a halo faces the lens and sits a little toward it, clear of the wall behind the lamp
            vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
            wp = aC + normalize(cameraPosition - aC) * aU.z + r * position.x * aU.x + up * (position.y - 0.25) * aU.y;
            // the glow is light scattered in the air between, so it builds with distance; close by
            // the lantern itself is there to look at
            vK.y *= mix(0.3, 1., smoothstep(800., 2200., length(cameraPosition - aC)));
          }
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.);
        }`,
        fragmentShader: `
        uniform float lights; varying vec2 vQ; varying vec2 vK;
        void main(){
          float r2 = dot(vQ, vQ);
          float a = max(0., exp(-r2 * 4.) - 0.0183);
          gl_FragColor = vec4(vec3(1.0, 0.66, 0.36) * a * vK.y * lights, 1.);
        }`,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        fog: false,
      }),
    );
    this.glow.frustumCulled = false;
    this.glow.renderOrder = 6;
    t.scene.add(this.glow);
    this.geese = null;
    if (!e.low) {
      let d = [],
        p = [],
        f = seededRandom(77);
      for (let m = 0; m < 11; m++) {
        let b = m === 0 ? 0 : m % 2 ? 1 : -1,
          S = Math.ceil(m / 2),
          M = b * S * 95 + (f() - 0.5) * 30,
          T = -S * 120 + (f() - 0.5) * 40,
          R = (f() - 0.5) * 30,
          v = f() * 6.28;
        // seen from far off and side on, a goose is a dash (the body and neck) with wings beating above and below it
        for (let E of [-1, 1]) {
          d.push(M, R, T + 34, M, R + E * 5, T - 6, M, R, T - 30);
          p.push(0, v, 0, v, 0, v);
          d.push(M, R + 2, T + 14, M + E * 50, R + 2, T - 6, M, R + 2, T - 16);
          p.push(0, v, 1, v, 0, v);
        }
      }
      let m = new THREE.BufferGeometry();
      m.setAttribute("position", new THREE.Float32BufferAttribute(d, 3));
      m.setAttribute("aFlap", new THREE.Float32BufferAttribute(p, 2));
      this.geese = new THREE.Mesh(
        m,
        new THREE.ShaderMaterial({
          uniforms: {
            at: {
              value: new THREE.Vector3(),
            },
            flap: {
              value: 0,
            },
            color: {
              value: new THREE.Color(),
            },
            opacity: {
              value: 0,
            },
          },
          vertexShader: `
          attribute vec2 aFlap; uniform vec3 at; uniform float flap;
          void main(){
            // the skein flies along +x of its own frame, turned to its heading; wing tips beat
            vec3 p = position; p.y += aFlap.x * sin(flap + aFlap.y) * 26.;
            vec3 w = at + vec3(p.z * 0.992 - p.x * 0.125, p.y, -p.z * 0.125 - p.x * 0.992);
            gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
          }`,
          fragmentShader: "uniform vec3 color; uniform float opacity; void main(){ gl_FragColor = vec4(color, opacity); }",
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          fog: false,
        }),
      );
      this.geese.frustumCulled = false;
      this.geese.renderOrder = -5;
      t.scene.add(this.geese);
    }
  }
  /* dt is 0 while motion is reduced, so everything here then holds where it is */
  update(t, e) {
    this.clock += t;
    this.sky.drift.value = this.clock;
    atmosphere.mist.x = e.mist;
    atmosphere.mist.z = this.clock * 0.012;
    this.glow.material.uniforms.lights.value = e.lights;
    houseGlow.on.value = smoothstep(0.34, 0.8, e.tod);
    houseGlow.blue.value = smoothstep(0.72, 0.96, e.tod);
    this.glow.visible = e.lights > 0.01;
    if (this.geese) {
      let n = this.geese.material.uniforms,
        o = (this.clock / 150 + 0.42) % 1,
        r = smoothstep(0.62, 0.86, e.tod) * smoothstep(0, 0.08, o) * (1 - smoothstep(0.92, 1, o));
      this.geese.visible = r > 0.01;
      n.at.value.set(-9e3 + 16e3 * o, 1150 + 150 * o, -7e3 - 2e3 * o);
      n.flap.value = this.clock * 9;
      n.color.value.setRGB(0.02, 0.02, 0.035).lerp(e.fogCol, 0.4);
      n.opacity.value = r * 0.9;
    }
  }
};
var webLighting = {
    keyDir: {
      value: new THREE.Vector3(0, 1, 0),
    },
    keyColor: {
      value: new THREE.Color(1, 0.94, 0.86),
    },
    glowDir: {
      value: new THREE.Vector3(-0.28, 0.2, -1).normalize(),
    },
    glowColor: {
      value: new THREE.Color(1, 0.6, 0.42),
    },
    ambient: {
      value: new THREE.Color(0.1, 0.105, 0.13),
    },
    viewH: {
      value: 900,
    },
  },
  webVertexShader = `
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
  webFragmentShader = `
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
function webMaterial({ opacity: s = 0.6, glint: t = 1 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...webLighting,
      opacity: {
        value: s,
      },
      glint: {
        value: t,
      },
    },
    vertexShader: webVertexShader,
    fragmentShader: webFragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}
function webStrands(s, t = {}) {
  let e = 0,
    n = 0;
  for (let m of s) {
    e += m.pts.length * 2;
    n += (m.pts.length - 1) * 6;
  }
  let o = new Float32Array(e * 3),
    r = new Float32Array(e * 3),
    a = new Float32Array(e),
    i = new Float32Array(e),
    h = new Float32Array(e),
    l = new Uint32Array(n),
    c = 0,
    u = 0,
    d = new THREE.Vector3();
  for (let m of s) {
    let b = m.pts.length,
      S = c;
    for (let M = 0; M < b; M++) {
      let g = m.pts[Math.max(0, M - 1)],
        T = m.pts[Math.min(b - 1, M + 1)];
      d.subVectors(T, g).normalize();
      for (let R of [-1, 1]) {
        o.set([m.pts[M].x, m.pts[M].y, m.pts[M].z], c * 3);
        r.set([d.x, d.y, d.z], c * 3);
        a[c] = R;
        i[c] = m.r * (M === 0 || M === b - 1 ? 0.6 : 1);
        h[c] = m.v ?? 1;
        c++;
      }
      if (M < b - 1) {
        let R = S + M * 2;
        l.set([R, R + 1, R + 2, R + 1, R + 3, R + 2], u);
        u += 6;
      }
    }
  }
  let p = new THREE.BufferGeometry();
  p.setAttribute("position", new THREE.BufferAttribute(o, 3));
  p.setAttribute("aT", new THREE.BufferAttribute(r, 3));
  p.setAttribute("aSide", new THREE.BufferAttribute(a, 1));
  p.setAttribute("aRad", new THREE.BufferAttribute(i, 1));
  p.setAttribute("aVar", new THREE.BufferAttribute(h, 1));
  p.setIndex(new THREE.BufferAttribute(l, 1));
  p.computeBoundingSphere();
  let f = new THREE.Mesh(p, webMaterial(t));
  if (((f.renderOrder = 3), (f.frustumCulled = true), (f.userData.noOcclude = true), t.dew !== 0)) {
    let m = 1 + s.length * 7919,
      b = () => (m = (m * 16807) % 2147483647) / 2147483647,
      S = [];
    for (let M of s)
      for (let g = 1; g < M.pts.length - 1; g++) {
        if (b() < (t.dew ?? 0.03)) S.push([M.pts[g], Math.max(0.025, M.r * (1.4 + b() * 2.2))]);
      }
    if (S.length) {
      let M = Math.min(S.length, 60),
        g = new THREE.InstancedMesh(dewGeometry, dewMaterial, M),
        T = new THREE.Matrix4();
      for (let R = 0; R < M; R++) {
        let [v, E] = S[R];
        T.makeScale(E, E * 0.92, E).setPosition(v.x, v.y - E * 0.5, v.z);
        g.setMatrixAt(R, T);
      }
      g.userData.noOcclude = true;
      g.userData.noBake = true;
      g.computeBoundingSphere();
      f.add(g);
    }
  }
  return f;
}
var dewGeometry = new THREE.IcosahedronGeometry(1, 0),
  dewMaterial = new THREE.MeshStandardMaterial({
    color: 14673642,
    roughness: 0.04,
    metalness: 0,
    envMapIntensity: 2.2,
    emissive: 1711394,
  });
function sagCurve(s, t, e, n = 14) {
  let o = [],
    r = s.distanceTo(t);
  for (let a = 0; a <= n; a++) {
    let i = a / n,
      h = s.clone().lerp(t, i);
    h.y -= r * e * 4 * i * (1 - i);
    o.push(h);
  }
  return o;
}
function webSheetStrands(s, t, e, { count: n = 160, seed: o = 1, r = 0.006, droop: a = 0.25 } = {}) {
  let i = seededRandom(o),
    h = [],
    l = new THREE.Vector3().crossVectors(t, e).normalize(),
    c = (u, d) => {
      let p = (1 - u * u) * (1 - d * d) * a * Math.min(t.length(), e.length());
      return s
        .clone()
        .addScaledVector(t, u)
        .addScaledVector(e, d)
        .addScaledVector(l, -p)
        .add(new THREE.Vector3(0, -p * 0.5, 0));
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
    h.push({
      pts: g,
      r: r * (0.4 + i() * 0.8),
      v: 0.45 + i() * 0.55,
    });
  }
  return h;
}
var webSheetTextureCache = null;
function webSheetTexture() {
  if (webSheetTextureCache) return webSheetTextureCache;
  let s = 512,
    t = document.createElement("canvas");
  t.width = t.height = s;
  let e = t.getContext("2d"),
    n = seededRandom(77);
  e.lineCap = "round";
  for (let o = 0; o < 2600; o++) {
    let r = s / 2 + (n() - 0.5) * s * 0.8 * Math.sqrt(n()),
      a = s / 2 + (n() - 0.5) * s * 0.8 * Math.sqrt(n()),
      i = 20 + n() * 90,
      h = n() * Math.PI * 2,
      l = (n() - 0.5) * 40,
      c = Math.max(0, 1 - Math.hypot(r - s / 2, a - s / 2) / (s * 0.45));
    e.strokeStyle = `rgba(225,228,236,${(0.02 + n() * 0.07) * c})`;
    e.lineWidth = 0.4 + n() * 0.6;
    e.beginPath();
    e.moveTo(r - (Math.cos(h) * i) / 2, a - (Math.sin(h) * i) / 2);
    e.quadraticCurveTo(r + l, a - l, r + (Math.cos(h) * i) / 2, a + (Math.sin(h) * i) / 2);
    e.stroke();
  }
  webSheetTextureCache = new THREE.CanvasTexture(t);
  webSheetTextureCache.colorSpace = THREE.SRGBColorSpace;
  webSheetTextureCache.anisotropy = 4;
  return webSheetTextureCache;
}
function webSheet(s, t, e, { opacity: n = 0.32, droop: o = 0.25 } = {}) {
  let r = new THREE.PlaneGeometry(2, 2, 8, 8),
    a = r.attributes.position,
    i = new THREE.Vector3().crossVectors(t, e).normalize(),
    h = new THREE.Vector3();
  for (let c = 0; c < a.count; c++) {
    let u = (a.getX(c) / 2) * 2,
      d = (a.getY(c) / 2) * 2,
      p = (1 - u * u) * (1 - d * d) * o * Math.min(t.length(), e.length());
    h.copy(s).addScaledVector(t, u).addScaledVector(e, d).addScaledVector(i, -p);
    h.y -= p * 0.5;
    a.setXYZ(c, h.x, h.y, h.z);
  }
  r.computeVertexNormals();
  let l = new THREE.Mesh(
    r,
    new THREE.MeshStandardMaterial({
      map: webSheetTexture(),
      transparent: true,
      opacity: n,
      depthWrite: false,
      side: THREE.DoubleSide,
      roughness: 0.8,
      color: 13224914,
      emissive: 789776,
    }),
  );
  l.renderOrder = 2;
  l.userData.noOcclude = true;
  return l;
}
var roomVertexShader = `
  varying vec3 vP; varying vec3 vCam;
  void main() {
    vP = position;
    vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,
  roomFragmentShader = `
  uniform vec3 room;      // half width, depth, x offset of the room centre from the window centre
  uniform vec2 yr;        // floor and ceiling height relative to the window centre
  uniform vec2 win;       // half size of the opening
  uniform float lit;      // 1 = lamp on, 0 = dark room
  uniform vec3 lamp;      // lamp position in room space
  uniform vec3 wallCol, floorCol, sofaCol, artCol;
  uniform float curtain;  // curtain width as a fraction of the half opening
  uniform float dusk;     // light coming in from outside
  uniform vec3 tv;        // light off a television on the right-hand wall (0 = no set in this room)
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

    // a television on the right-hand wall, facing across the room: its light on everything it
    // faces, and the screen itself when the wall is in view
    if (tv.r + tv.g + tv.b > 0.) {
      vec3 tp = vec3(hw - 4., yr.x + 92., -D * 0.42);
      vec3 TL = tp - h; float td = length(TL); TL /= td;
      float tf = clamp(TL.x * 1.4 + 0.15, 0., 1.) / (1. + td * td * 0.00006);
      col += base * ao * tv * (max(dot(n, TL), 0.) * 0.75 + 0.25) * tf;
      vec2 sq = abs(vec2(h.z - tp.z, h.y - tp.y));
      if (surf == 1 && rd.x > 0. && sq.x < 46. && sq.y < 27.) col = (sq.x < 43. && sq.y < 24.) ? tv * 1.9 : vec3(0.004);
    }

    // the lamp itself: a drum shade, brightest in the middle, on a thin dark stand
    float s = (lamp.z - ro.z) / rd.z;
    if (s > 0. && s < t) {
      vec2 q = (ro + rd * s).xy - lamp.xy;
      float shade = (1. - smoothstep(11., 12.5, abs(q.y))) * (1. - smoothstep(13., 14.5, abs(q.x) + q.y * 0.3));
      float stand = (1. - smoothstep(0.9, 1.7, abs(q.x))) * step(q.y, -12.) * step(-58., q.y);
      col = mix(col, vec3(0.03, 0.022, 0.016), stand);
      col = mix(col, warm * (0.35 + lit * (2.3 - 0.09 * abs(q.x))), shade);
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

    // the sky in the glass: faint seen square on, strong at a glancing angle, cut off below by
    // the dark line of the trees across the yard
    float day = clamp((dusk - 1.) / 2.2, 0., 1.);
    float az = rd.x / max(-rd.z, 0.08) * 5. + room.z;
    float crowns = 0.05 + 0.05 * sin(az * 1.3) * sin(az * 0.71 + 1.) + 0.018 * sin(az * 4.7);
    vec3 sky = mix(mix(vec3(0.3, 0.23, 0.32), vec3(0.08, 0.1, 0.2), smoothstep(0., 0.5, rd.y)),
                   mix(vec3(0.75, 0.66, 0.6), vec3(0.3, 0.42, 0.66), smoothstep(0., 0.6, rd.y)), day);
    sky = mix(vec3(0.012, 0.014, 0.014), sky, smoothstep(crowns - 0.012, crowns + 0.012, rd.y));
    float f1 = 1. - min(-rd.z, 1.);
    float glance = f1 * f1 * f1;
    col = mix(col, sky, 0.09 + 0.7 * glance);
    gl_FragColor = vec4(col, 1.);
  }`,
  ROOM_PALETTES = [
    {
      wall: [0.78, 0.7, 0.6],
      floor: [0.42, 0.27, 0.16],
      sofa: [0.25, 0.3, 0.34],
      art: [0.3, 0.42, 0.45],
    },
    {
      wall: [0.72, 0.73, 0.68],
      floor: [0.5, 0.36, 0.22],
      sofa: [0.42, 0.3, 0.22],
      art: [0.6, 0.4, 0.25],
    },
    {
      wall: [0.8, 0.74, 0.66],
      floor: [0.36, 0.24, 0.15],
      sofa: [0.32, 0.26, 0.3],
      art: [0.25, 0.35, 0.28],
    },
  ];
function windowRoom({ w: s, h: t, sill: e, lit: n, seed: o = 1 }) {
  let r = ROOM_PALETTES[o % ROOM_PALETTES.length],
    a = (u) => {
      let d = Math.sin(o * 91.7 + u * 13.1) * 43758.5453;
      return d - Math.floor(d);
    },
    i = -(e + t / 2),
    h = 244 - e - t / 2,
    l = 170 + a(1) * 70,
    c = (a(2) - 0.5) * 90;
  return new THREE.ShaderMaterial({
    vertexShader: roomVertexShader,
    fragmentShader: roomFragmentShader,
    uniforms: {
      room: {
        value: new THREE.Vector3(l, 360 + a(3) * 120, c),
      },
      yr: {
        value: new THREE.Vector2(i, h),
      },
      win: {
        value: new THREE.Vector2(s / 2, t / 2),
      },
      lit: {
        value: n ? 1 : 0.06,
      },
      lamp: {
        value: new THREE.Vector3((a(4) > 0.5 ? 1 : -1) * (l - 45), i + 135, -(220 + a(5) * 100)),
      },
      wallCol: {
        value: new THREE.Color(...r.wall),
      },
      floorCol: {
        value: new THREE.Color(...r.floor),
      },
      sofaCol: {
        value: new THREE.Color(...r.sofa),
      },
      artCol: {
        value: new THREE.Color(...r.art),
      },
      curtain: {
        value: 0.22 + a(6) * 0.14,
      },
      dusk: {
        value: 1,
      },
      tv: {
        value: new THREE.Vector3(),
      },
    },
  });
}
var houseWidth = HOUSE.x1 - HOUSE.x0,
  houseDepth = HOUSE.z1 - HOUSE.z0;
function repeatTextures(s, t, e) {
  let n = {};
  for (let [o, r] of Object.entries(s)) {
    let a = r.clone();
    a.needsUpdate = true;
    a.repeat.set(t, e);
    n[o] = a;
  }
  return n;
}
var traceShader = {
    uniforms: {
      reveal: {
        value: 0,
      },
      time: {
        value: 0,
      },
      color: {
        value: new THREE.Color(0.85, 0.05, 0.07),
      },
      intensity: {
        value: 1.1,
      },
      hover: {
        value: 0,
      },
      fade: {
        value: 1,
      },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `
    uniform float reveal, time, intensity, hover, fade; uniform vec3 color; varying vec2 vUv;
    void main(){
      float along = vUv.x;
      float on = 1. - smoothstep(reveal - 0.05, reveal, along);
      float head = (1. - smoothstep(0., 0.04, abs(along - reveal))) * step(0.001, reveal) * (1. - step(0.999, reveal));
      float pulse = smoothstep(0.94, 1., fract(along * 5. - time * 0.25)) * 0.5;
      float a = (on * (0.6 + pulse) + head * 1.2) * fade;
      gl_FragColor = vec4(color * intensity * (1. + hover * 1.2), a);
    }`,
  },
  traceFillShader = {
    uniforms: {
      reveal: {
        value: 0,
      },
      time: {
        value: 0,
      },
      color: {
        value: new THREE.Color(0.75, 0.04, 0.06),
      },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: `
    uniform float reveal, time; uniform vec3 color; varying vec2 vUv;
    void main(){
      float fade = (1. - vUv.y) * (1. - vUv.y);
      float a = fade * 0.13 * reveal;
      gl_FragColor = vec4(color, a);
    }`,
  };
function traceTube(s, t) {
  let e = new THREE.CatmullRomCurve3(s, false, "catmullrom", 0),
    n = Math.max(16, Math.floor(e.getLength() / 8)),
    o = new THREE.TubeGeometry(e, n, t, 5, false),
    r = new THREE.ShaderMaterial({
      ...traceShader,
      uniforms: THREE.UniformsUtils.clone(traceShader.uniforms),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
    a = new THREE.Mesh(o, r);
  a.renderOrder = 5;
  return a;
}
function openingOutline(s, t, e, n, o, r) {
  return [
    [-e / 2, -n / 2],
    [e / 2, -n / 2],
    [e / 2, n / 2],
    [-e / 2, n / 2],
    [-e / 2, -n / 2 + 0.01],
  ].map(([i, h]) => (o === "z" ? new THREE.Vector3(s + i, t + h, r) : new THREE.Vector3(r, t + h, s + i)));
}
function wallWithOpenings(s, t, e, n, o = null) {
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
  let c = new THREE.BufferGeometry();
  c.setAttribute("position", new THREE.Float32BufferAttribute(i, 3));
  let u = [];
  for (let d = 0; d < i.length; d += 3) u.push(i[d] / 90, (i[d + 1] - t) / 90);
  c.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2));
  c.setIndex(h);
  c.computeVertexNormals();
  return c;
}
/* What the door glass shows from outside: the warm room behind a sheer curtain, brighter
   at the top where the ceiling light is, with soft vertical folds. */
var doorGlowTex = null;
function doorGlowMap() {
  if (doorGlowTex) return doorGlowTex;
  let c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  let x = c.getContext("2d"),
    im = x.createImageData(128, 128);
  for (let j = 0; j < 128; j++)
    for (let i = 0; i < 128; i++) {
      let v = 0.55 + 0.45 * (j / 127),
        fold = 0.82 + 0.18 * Math.sin(i * 0.55 + Math.sin(j * 0.05) * 0.8) * Math.sin(i * 0.13 + 1.1);
      let o = ((127 - j) * 128 + i) * 4,
        b = Math.round(255 * Math.min(1, v * fold));
      im.data[o] = b;
      im.data[o + 1] = b;
      im.data[o + 2] = b;
      im.data[o + 3] = 255;
    }
  x.putImageData(im, 0, 0);
  doorGlowTex = new THREE.CanvasTexture(c);
  doorGlowTex.colorSpace = THREE.SRGBColorSpace;
  return doorGlowTex;
}
/* Painted dead leaves for the slab, four to a texture: oak (lobed), elm (toothed oval),
   maple (five points) and willow (narrow). Each has a midrib and side veins, blotches,
   darker curled edges and the odd hole; transparent outside the leaf. */
var deadLeafTex = null;
function deadLeafAtlas() {
  if (deadLeafTex) return deadLeafTex;
  let S = 512,
    H = 256,
    cv = document.createElement("canvas");
  cv.width = cv.height = S;
  let x = cv.getContext("2d"),
    rnd = seededRandom(404),
    /* half-width of each leaf at s (0 = stem end, 1 = tip), as a fraction of the cell */
    half = [
      (s) => {
        let lobe = Math.pow(0.5 + 0.5 * Math.cos(Math.PI * 2 * (s * 3.6 - 0.15)), 0.55);
        return 0.3 * Math.pow(Math.sin(Math.PI * Math.min(1, s * 1.02)), 0.75) * (0.5 + 0.5 * lobe) * (s > 0.86 ? 1 - (s - 0.86) * 2.4 : 1);
      },
      (s, sd) => 0.25 * Math.pow(Math.sin(Math.PI * s), 0.85) * (1 - 0.3 * s) * (sd > 0 && s < 0.25 ? 0.85 : 1) * (1 + 0.035 * Math.abs(Math.sin(s * 95))),
      null,
      (s) => 0.075 * Math.pow(Math.sin(Math.PI * s), 0.6) * (1 - 0.35 * s),
    ],
    palette = [
      ["#64483a", "#3a2a20", "#7a5c48"],
      ["#665642", "#3f3528", "#7c6b55"],
      ["#4f3a2e", "#2f231b", "#62493a"],
      ["#5c5442", "#383328", "#706752"],
    ];
  for (let k = 0; k < 4; k++) {
    let ox = (k % 2) * H,
      oy = Math.floor(k / 2) * H,
      cx = ox + H / 2,
      L = H * 0.84,
      baseY = oy + H * 0.92,
      tipY = baseY - L,
      [base, dark, light] = palette[k],
      path = new Path2D(),
      pts = [];
    if (k === 2) {
      /* maple: five pointed, toothed lobes round the stem */
      let cy = oy + H * 0.54;
      for (let i = 0; i <= 240; i++) {
        let t = (i / 240) * Math.PI * 2,
          a = Math.abs(((t + Math.PI) % (Math.PI * 2)) - Math.PI),
          f = (a * 5) / (Math.PI * 2),
          lobe = Math.pow(1 - 2 * Math.abs(f - Math.round(f)), 1.25),
          r = H * (0.16 + 0.29 * lobe + 0.022 * Math.abs(Math.sin(t * 27)) * lobe) * (a > 2.75 ? 0.6 + (Math.PI - a) * 1.2 : 1);
        pts.push([cx + Math.sin(t) * r, cy - Math.cos(t) * r]);
      }
      baseY = cy + H * 0.06;
      tipY = cy - H * 0.44;
    } else {
      for (let i = 0; i <= 120; i++) {
        let s = i / 120;
        pts.push([cx + half[k](s, 1) * H, baseY - s * L]);
      }
      for (let i = 120; i >= 0; i--) {
        let s = i / 120;
        pts.push([cx - half[k](s, -1) * H, baseY - s * L]);
      }
    }
    pts.forEach(([px, py], i) => (i ? path.lineTo(px, py) : path.moveTo(px, py)));
    path.closePath();
    x.save();
    x.clip(path);
    let g = x.createLinearGradient(cx - H * 0.3, 0, cx + H * 0.3, 0);
    g.addColorStop(0, dark);
    g.addColorStop(0.35, base);
    g.addColorStop(0.5, light);
    g.addColorStop(0.65, base);
    g.addColorStop(1, dark);
    x.fillStyle = g;
    x.fillRect(ox, oy, H, H);
    for (let i = 0; i < 60; i++) {
      x.fillStyle = `rgba(${rnd() < 0.6 ? "40,24,12" : "150,115,70"},${0.05 + rnd() * 0.13})`;
      x.beginPath();
      x.ellipse(ox + rnd() * H, oy + rnd() * H, 3 + rnd() * 14, 2 + rnd() * 8, rnd() * 3, 0, Math.PI * 2);
      x.fill();
    }
    for (let i = 0; i < 1400; i++) {
      x.fillStyle = `rgba(25,14,6,${rnd() * 0.14})`;
      x.fillRect(ox + rnd() * H, oy + rnd() * H, 1, 1);
    }
    x.strokeStyle = "rgba(190,155,105,0.5)";
    x.lineWidth = k === 3 ? 1.4 : 2.4;
    x.beginPath();
    x.moveTo(cx, baseY);
    x.lineTo(cx, tipY + 4);
    x.stroke();
    x.lineWidth = 1;
    x.strokeStyle = "rgba(180,145,95,0.3)";
    if (k === 2)
      for (let a of [-2.1, -1.05, 0, 1.05, 2.1]) {
        x.beginPath();
        x.moveTo(cx, baseY);
        x.lineTo(cx + Math.sin(a) * H * 0.42, baseY - Math.cos(a) * H * 0.42 - H * 0.06);
        x.stroke();
      }
    else {
      let nv = k === 3 ? 14 : 9;
      for (let i = 1; i <= nv; i++) {
        let s = i / (nv + 1),
          fy = baseY - s * L;
        for (let sd of [-1, 1]) {
          let w = half[k](Math.min(1, s + 0.08), sd) * H * 0.95;
          x.beginPath();
          x.moveTo(cx, fy);
          x.quadraticCurveTo(cx + sd * w * 0.5, fy - w * 0.25, cx + sd * w, fy - w * 0.62);
          x.stroke();
        }
      }
    }
    x.lineWidth = 10;
    x.strokeStyle = "rgba(30,17,8,0.4)";
    x.stroke(path);
    x.lineWidth = 3.5;
    x.strokeStyle = "rgba(25,14,6,0.55)";
    x.stroke(path);
    x.restore();
    if (k !== 3) {
      x.save();
      x.globalCompositeOperation = "destination-out";
      for (let i = 0; i < 2; i++) {
        x.beginPath();
        x.arc(cx + (rnd() - 0.5) * H * 0.25, baseY - L * (0.3 + rnd() * 0.4), 1.5 + rnd() * 3.5, 0, Math.PI * 2);
        x.fill();
      }
      x.restore();
    }
    x.strokeStyle = "rgba(55,35,18,1)";
    x.lineWidth = k === 3 ? 2 : 3.5;
    x.beginPath();
    x.moveTo(cx, baseY - 3);
    x.lineTo(cx + 1.5, Math.min(oy + H - 2, baseY + 16));
    x.stroke();
  }
  deadLeafTex = new THREE.CanvasTexture(cv);
  deadLeafTex.colorSpace = THREE.SRGBColorSpace;
  deadLeafTex.anisotropy = 4;
  return deadLeafTex;
}
/* A K-style gutter run of length L along x from x0, its back at z, bottom at y, facing
   out toward side (+1: +z, -1: -z). Thin-walled profile, capped at both ends. */
function gutterMesh(L, side, mat, x0, y, z) {
  let out = [
      [0, 12.4], [0, 0.4], [0.4, 0], [9, 0], [9.7, 0.9], [10.3, 2.6], [10.5, 5.6], [10.1, 7.2], [10.5, 8.4],
      [11.6, 10.2], [12.3, 11.6], [12.5, 12.4], [12.1, 12.9], [11.6, 12.6],
    ],
    th = 0.28,
    inner = out.map(([x, yy], i) => {
      let a = out[Math.max(0, i - 1)],
        b = out[Math.min(out.length - 1, i + 1)],
        tx = b[0] - a[0],
        ty = b[1] - a[1],
        l = Math.hypot(tx, ty) || 1;
      return [x - (ty / l) * th, yy + (tx / l) * th];
    }),
    sh = new THREE.Shape();
  let pts = [...out, ...inner.reverse()];
  sh.moveTo(-side * pts[0][0], pts[0][1]);
  for (let [x, yy] of pts.slice(1)) sh.lineTo(-side * x, yy);
  sh.closePath();
  let g = new THREE.ExtrudeGeometry(sh, { depth: L, bevelEnabled: false });
  if (side < 0) g.scale(1, 1, 1);
  let cap = new THREE.Shape();
  cap.moveTo(-side * out[0][0], out[0][1]);
  for (let [x, yy] of out.slice(1, 12)) cap.lineTo(-side * x, yy);
  cap.closePath();
  let parts = [g];
  for (let at of [0.15, L - 0.15]) {
    let cg = new THREE.ShapeGeometry(cap);
    cg.translate(0, 0, at);
    parts.push(cg.toNonIndexed());
  }
  for (let q of parts) for (let k of Object.keys(q.attributes)) if (k !== "position" && k !== "normal") q.deleteAttribute(k);
  let m = mergeGeometries(parts);
  m.rotateY(Math.PI / 2);
  m.translate(x0, y, z);
  m.computeVertexNormals();
  let mesh = new THREE.Mesh(m, mat);
  mesh.castShadow = true;
  return mesh;
}
/* Real lap siding over the flat wall: every course is its own board, its face tipped out
   toward the bottom and a square butt edge underneath that throws the shadow line, so the
   wall has true relief at corners, trim and in raking light instead of a painted texture.
   Courses follow the texture's own board spacing (15 cm, butt edges at b - 1 + 15k) and
   are cut round the openings (local [x0, y0, x1, y1]) and under the gable slope. */
function lapSiding(J, b, top, holes, ridge = null, thick = 1.35) {
  let pos = [],
    uv = [],
    idx = [],
    quad = (p) => {
      let n = pos.length / 3;
      for (let v of p) pos.push(...v), uv.push(v[0] / 90, (v[1] - b) / 90);
      idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    };
  for (let k = 0; ; k++) {
    let ya = Math.max(b, b - 1 + 15 * k),
      yb = b - 1 + 15 * (k + 1);
    if (yb > (ridge ?? top)) break;
    let lim = ridge === null ? (yb <= top ? J : -1) : yb <= top ? J : (J * (ridge - yb)) / (ridge - top);
    if (lim <= 0) continue;
    let spans = [[-Math.min(J, lim), Math.min(J, lim)]];
    for (let [x0, y0, x1, y1] of holes) {
      if (!(ya < y1 && yb > y0)) continue;
      spans = spans.flatMap(([a, c]) =>
        c <= x0 || a >= x1
          ? [[a, c]]
          : [
              [a, Math.min(c, x0)],
              [Math.max(a, x1), c],
            ].filter(([u, w]) => w - u > 0.5),
      );
    }
    for (let [xa, xb] of spans) {
      quad([
        [xa, ya, thick],
        [xb, ya, thick],
        [xb, yb, 0.2],
        [xa, yb, 0.2],
      ]);
      quad([
        [xa, ya, 0],
        [xb, ya, 0],
        [xb, ya, thick],
        [xa, ya, thick],
      ]);
      for (let [x, sg] of [
        [xa, -1],
        [xb, 1],
      ])
        quad(
          sg < 0
            ? [
                [x, ya, 0],
                [x, ya, thick],
                [x, yb, 0.2],
                [x, yb, 0],
              ]
            : [
                [x, ya, thick],
                [x, ya, 0],
                [x, yb, 0],
                [x, yb, 0.2],
              ],
        );
    }
  }
  let g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
/* The house's own light. What the porch lanterns and the lit windows throw on the walls is worked
   out once, while the house is built, into one small light map (four strips, one per wall): the
   lantern's pool with its cap cutting the light off above, the halo round each lit window, and the
   direction it all comes from, so boards and trim still show their relief in it. Walls, trim and
   foundation read it with one texture lookup instead of working out every lamp in the scene.
   on: the lamps coming up at dusk. blue: the last cool light of the sky after sundown. */
var houseGlow = {
    map: { value: null },
    on: { value: 0 },
    blue: { value: 0 },
  },
  LAMP_FALLOFF = "light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );",
  /* which wall a point is on: x along it, y how far it is from the corner board */
  wallChunk = `
vec2 hgWall(vec3 p) {
  vec2 e = abs(p.xz) - vec2(600., 400.);
  return e.y > e.x ? vec2(p.x, -2. - e.x) : vec2(p.z, -2. - e.y);
}
float hgH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float hgN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hgH(i), hgH(i + vec2(1, 0)), f.x), mix(hgH(i + vec2(0, 1)), hgH(i + vec2(1, 1)), f.x), f.y); }`;
function houseGlowMap(windows, sill, low) {
  let w = low ? 128 : 256,
    h = low ? 32 : 64,
    px = new Uint16Array(w * h * 4 * 4),
    walls = ["front", "back", "right", "left"],
    half = THREE.DataUtils.toHalfFloat,
    ease = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b);
  walls.forEach((side, k) => {
    let out = k % 2 ? -1 : 1,
      panes = windows.filter((d) => d[1] === side && d[2]).map(([x, , , , pw = 100, ph = 132]) => [x, HOUSE.floor + sill + ph / 2, pw / 2, ph / 2, 1]),
      lamp = side === "front" ? FRONT_DOOR.x + 78 : side === "back" ? BACK_DOOR.x - 78 : null;
    if (lamp !== null) panes.push([side === "front" ? FRONT_DOOR.x : BACK_DOOR.x, HOUSE.floor + 152, 30, 35, 0.3]);
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        let x = ((i + 0.5) / w - 0.5) * 1240,
          y = ((j + 0.5) / h) * 300,
          fx = 0,
          fy = 0,
          fz = 0,
          amb = 0;
        if (lamp !== null) {
          let dx = lamp - x,
            dy = HOUSE.floor + 193 - y,
            d2 = dx * dx + dy * dy + 676,
            d = Math.sqrt(d2),
            m = (66e3 / (d2 + 1800)) * (1 - 0.8 * ease(0.55, 0.85, -dy / d));
          fx += (m * dx) / d;
          fy += (m * dy) / d;
          fz += (m * 26) / d;
          amb += 74e3 / (d2 + 18e3);
        }
        for (let [px0, py, hx, hy, g] of panes) {
          let dx = px0 - x,
            dy = py - y,
            r = Math.hypot(Math.max(Math.abs(dx) - hx, 0), Math.max(Math.abs(dy) - hy, 0)),
            a = 3.4 * g * Math.exp(-r / 28),
            l = Math.hypot(dx, dy) + 1;
          fx += (a * 0.6 * dx) / l;
          fy += (a * 0.6 * dy) / l;
          fz += a * 0.8;
          // the sill and the ground outside throw some back up onto the wall below
          amb += 1.6 * g * Math.exp(-r / 78) * (1 + 0.9 * ease(0, hy + 40, dy));
        }
        let q = ((k * h + j) * w + i) * 4;
        px[q] = half(k < 2 ? fx : fz * out);
        px[q + 1] = half(fy);
        px[q + 2] = half(k < 2 ? fz * out : fx);
        px[q + 3] = half(amb);
      }
  });
  let t = new THREE.DataTexture(px, w, h * 4, THREE.RGBAFormat, THREE.HalfFloatType);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}
/* Light a wall material from the map above. lamp and sky scale how strongly it takes the warm and
   the cool light: dark paint is let up and white trim held back, the way a photographer would
   expose for both at once. */
function addHouseGlow(s, { lamp: t = 1, sky: e = 1 } = {}) {
  let n = s.onBeforeCompile;
  s.userData.houseGlow = true;
  s.onBeforeCompile = (o, r) => {
    n?.call(s, o, r);
    o.uniforms.hgMap = houseGlow.map;
    o.uniforms.hgOn = houseGlow.on;
    o.uniforms.hgBlue = houseGlow.blue;
    o.fragmentShader = o.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform sampler2D hgMap; uniform float hgOn, hgBlue;
float hgShade = 0.;   // how deep in the shadow under a board this point is
${wallChunk}
vec4 hgRead(vec3 p) {
  vec2 e = abs(p.xz) - vec2(600., 400.);
  bool lng = e.y > e.x;
  float strip = lng ? (p.z > 0. ? 0. : 1.) : (p.x > 0. ? 2. : 3.);
  vec4 g = texture2D(hgMap, vec2((lng ? p.x : p.z) / 1240. + 0.5, (strip + clamp(p.y / 300., 0.02, 0.98)) * 0.25));
  return g * (1. - smoothstep(9., 26., max(e.x, e.y)));
}`,
      )
      // the map already holds the lamps by the house, so those cost nothing more here
      .replace("#include <lights_pars_begin>", () =>
        THREE.ShaderChunk.lights_pars_begin.replace(LAMP_FALLOFF, (c) => `${c}\n\t\tif ( pointLight.distance > 500. ) light.color = vec3( 0. );`),
      )
      .replace("#include <lights_physical_pars_fragment>", () =>
        THREE.ShaderChunk.lights_physical_pars_fragment.replace(/void RE_Direct_Physical\([^{]*\{/, (c) => `${c}\n\tif ( directLight.color.g <= 0. ) return;`),
      )
      .replace(
        "#include <lights_fragment_end>",
        `#include <lights_fragment_end>
        #ifdef USE_FOG
        { vec3 n = inverseTransformDirection(normal, viewMatrix);
          vec4 g = hgRead(cameraPosition + vFogRay);
          float above = clamp(0.3 + g.y / (length(g.xyz) + 1e-3), 0., 1.);
          float e = max(dot(g.xyz, n), 0.) * (1. - 0.9 * hgShade * above) + g.w * (1. - 0.6 * hgShade);
          reflectedLight.directDiffuse += material.diffuseColor * RECIPROCAL_PI * e * hgOn * ${t.toFixed(2)} * mix(vec3(1., 0.44, 0.16), vec3(1., 0.61, 0.31), hgOn);
          reflectedLight.indirectDiffuse += material.diffuseColor * RECIPROCAL_PI * hgBlue * ${(e * 2.6).toFixed(2)} * vec3(0.64, 0.72, 0.92) * (0.75 + 0.5 * n.y) * (1. - 0.8 * hgShade); }
        #endif`,
      );
  };
  let a = s.customProgramCacheKey?.() || "";
  s.customProgramCacheKey = () => `${a}|hg${t}${e}`;
  return s;
}
/* Painted lap siding, on top of the photo: the soft shadow each board throws on the one below and
   the light on its lower edge (both averaged over the pixel, so they hold as clean lines close up
   and fade instead of shimmering far off), boards that differ a little in tone, butt joints every
   12 feet, a bead of caulk at the corner boards, and, up close, set nails and brush marks. */
function addLapFinish(s) {
  let t = s.onBeforeCompile;
  s.onBeforeCompile = (e, n) => {
    t?.call(s, e, n);
    e.fragmentShader = e.fragmentShader.replace(
      "#include <map_fragment>",
      `#include <map_fragment>
        #ifdef USE_FOG
        { vec3 p = cameraPosition + vFogRay;
          vec2 wl = hgWall(p);
          float al = wl.x, c = (p.y - 45.5) / 15.;
          float w = max(fwidth(c), 1e-3), wa = max(fwidth(al), 1e-3), f = fract(c), id = floor(c);
          float a = c - w * 0.5, b = c + w * 0.5, st = floor(b) - floor(a), fa = fract(a), fb = fract(b);
          float under = step(inverseTransformDirection(normalize(vNormal), viewMatrix).y, -0.5);
          float cov = clamp(0.085 * (st + exp((fb - 1.) / 0.085) - exp((fa - 1.) / 0.085)) / w, 0., 1.);
          float lip = clamp(0.035 * (st + exp(-fa / 0.035) - exp(-fb / 0.035)) / w, 0., 1.) * (1. - under);
          float seg = al / 366. + hgH(vec2(id, 3.));
          diffuseColor.rgb *= 1. + (hgH(vec2(id + 7., floor(seg))) - 0.5) * 0.24 * (1. - smoothstep(0.35, 1., w));
          float joint = (1. - smoothstep(0.1, 0.16 + wa, (0.5 - abs(fract(seg) - 0.5)) * 366.)) * min(1., 0.35 / wa);
          diffuseColor.rgb *= 1. - 0.5 * joint;
          float near = 1. - smoothstep(0.03, 0.09, w);
          if (near > 0.) {
            float nail = 1. - smoothstep(0.24, 0.36 + wa, length(vec2((fract(al / 40.6) - 0.5) * 40.6, f * 15. - 2.6)));
            float brush = hgN(vec2(al * 0.5, p.y * 6.)) * 0.6 + hgN(vec2(al * 1.9, p.y * 17.)) * 0.4;
            diffuseColor.rgb *= 1. + near * ((brush - 0.5) * 0.36 - 0.3 * nail);
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.195, 0.185), (1. - smoothstep(0.3, 0.4 + wa, abs(wl.y))) * min(1., 0.6 / wa));
          hgShade = max(cov, under);
          diffuseColor.rgb *= (1. - 0.62 * cov) * (1. + 0.34 * lip) * (1. - 0.6 * under); }
        #endif`,
    );
  };
  let o = s.customProgramCacheKey?.() || "";
  s.customProgramCacheKey = () => `${o}|lap`;
  return s;
}
/* The gap under the siding, where the ants go in: the chipped top edge of the foundation, a ledge
   that falls away into the dark, and one spot where light from inside the house shows through.
   That is how a tech finds a way in: if light gets out, bugs get in. */
function addSillGap(s) {
  s.onBeforeCompile = (t) => {
    t.uniforms.hgOn = houseGlow.on;
    t.fragmentShader = t.fragmentShader
      .replace("#include <common>", `#include <common>\nuniform float hgOn; float gapLeak = 0.;${wallChunk}`)
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        #ifdef USE_FOG
        { vec3 p = cameraPosition + vFogRay;
          float al = hgWall(p).x, wy = fwidth(p.y);
          float top = 42.4 + 0.3 * hgN(vec2(al * 0.16, 1.)) + 1.5 * max(hgN(vec2(al * 0.33, 3.)) - 0.62, 0.) + 0.16 * hgN(vec2(al * 2.1, 5.));
          float edge = 1. - smoothstep(top - 0.08, top + 0.08 + wy, p.y);
          float grit = 0.75 + 0.5 * hgN(vec2(al, p.y) * 4.);
          vec3 ledge = vec3(0.1, 0.088, 0.074) * grit * exp(-max(p.y - top, 0.) * 2.6);
          float board = smoothstep(43.9, 44.1, p.y) * (1. - smoothstep(44.9, 45.6, p.y));
          ledge += vec3(0.02, 0.013, 0.008) * board * (0.4 + 1.2 * hgN(vec2(al * 0.3, p.y * 9.)));
          diffuseColor.rgb = mix(ledge, vec3(0.14, 0.122, 0.098) * grit, edge);
          if (p.z < 0.) {
            vec2 q = vec2(al - 174.2 + 0.9 * (hgN(vec2(p.y * 2.3, 2.)) - 0.5), p.y - 44.1);
            gapLeak = (exp(-q.x * q.x * 0.55 - q.y * q.y * 6.) + 0.22 * exp(-q.x * q.x * 0.05 - q.y * q.y * 0.9)) * (1. - edge) * hgOn;
          } }
        #endif`,
      )
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1., 0.56, 0.24) * gapLeak;");
  };
  s.customProgramCacheKey = () => "sillgap";
  return s;
}
/* Architectural shingles: 14 cm courses of laminated tabs of uneven width, each its own shade,
   the cut-outs between them a layer down and darker, a shadow under every course. The pattern is
   averaged away with distance like the siding. After sundown the roof takes the cool light of the
   whole sky, and the last of the horizon at a glancing angle and along the ridge. */
function addShingles(s) {
  s.onBeforeCompile = (t) => {
    t.uniforms.hgBlue = houseGlow.blue;
    t.fragmentShader = t.fragmentShader
      .replace("#include <common>", `#include <common>\nuniform float hgBlue;${wallChunk}`)
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        #ifdef USE_FOG
        { vec3 p = cameraPosition + vFogRay;
          float up = (450. - abs(p.z)) * 1.0846, c = up / 14.3, w = max(fwidth(c), 1e-3), id = floor(c);
          float a = c - w * 0.5, b = c + w * 0.5, st = floor(b) - floor(a), fa = fract(a), fb = fract(b);
          float cov = clamp(0.13 * (st + exp((fb - 1.) / 0.13) - exp((fa - 1.) / 0.13)) / w, 0., 1.);
          float u = (p.x + hgH(vec2(id, 1.)) * 97.) / 21., wu = max(fwidth(u), 1e-3), cell = floor(u), fu = fract(u);
          float cut = 0.35 + 0.4 * hgH(vec2(cell, id));
          float tab = 1. - smoothstep(cut - wu, cut + wu, fu);
          float shade = mix(0.62 + 0.2 * hgH(vec2(cell + 3., id)), 0.86 + 0.5 * hgH(vec2(cell, id + 9.)), tab);
          shade = mix(0.93, shade, 1. - smoothstep(0.45, 1.3, max(w, wu)));
          float drift = hgN(vec2(p.x, up) / 74.) * 0.6 + hgN(vec2(p.x, up) / 29. + 4.) * 0.4;
          vec3 grit = mix(vec3(1.), min(sampledDiffuseColor.rgb / max(texture2D(map, vMapUv, 12.).rgb, vec3(0.01)), vec3(2.5)), 0.4);
          diffuseColor.rgb = vec3(0.054, 0.053, 0.055) * grit * shade * (0.84 + 0.32 * drift) * (1. - 0.6 * cov)
            * mix(vec3(1.05, 1., 0.94), vec3(0.95, 1., 1.06), hgH(vec2(cell + 11., id))); }
        #endif`,
      )
      .replace(
        "#include <lights_fragment_end>",
        `#include <lights_fragment_end>
        #ifdef USE_FOG
        { float glance = 1. - clamp(abs(dot(normal, geometryViewDir)), 0., 1.);
          float ridge = exp(-abs(cameraPosition.z + vFogRay.z) / 42.);
          reflectedLight.indirectDiffuse += material.diffuseColor * RECIPROCAL_PI * hgBlue * (vec3(1., 1.18, 1.66) + vec3(1.7, 1.4, 1.7) * (glance * glance * glance + 0.6 * ridge)); }
        #endif`,
      );
  };
  s.customProgramCacheKey = () => "shingles";
  return s;
}
/* Everything else on the house keeps the real lamps, but as lanterns with size, not points: they
   level off close by instead of burning out, and the lantern's cap keeps its light off the soffit
   straight above. */
function softenLamps(s) {
  let done = new Set();
  s.traverse((t) => {
    for (let e of Array.isArray(t.material) ? t.material : [t.material]) {
      if (!e?.isMeshStandardMaterial || e.userData.houseGlow || done.has(e)) continue;
      done.add(e);
      let n = e.onBeforeCompile,
        o = e.customProgramCacheKey?.() || "";
      e.onBeforeCompile = (r, a) => {
        n?.call(e, r, a);
        r.fragmentShader = r.fragmentShader.replace("#include <lights_pars_begin>", () =>
          THREE.ShaderChunk.lights_pars_begin.replace(
            LAMP_FALLOFF,
            (c) => `${c}
		if ( pointLight.distance > 500. ) {
			float d2 = lightDistance * lightDistance;
			light.color *= d2 / ( d2 + ( pointLight.distance > 700. ? 1800. : 16000. ) );
			if ( pointLight.distance < 1200. ) light.color *= 1. - 0.75 * smoothstep( 0.5, 0.85, - dot( viewMatrix[ 1 ].xyz, light.direction ) );
		}`,
          ),
        );
      };
      e.customProgramCacheKey = () => `${o}|lamps`;
    }
  });
}
/* Light from the entry hall falling out through the six panes of each door: a faint, soft-edged
   grid of it stretched down the steps and over the slab. Worked out in the concrete's shader from
   where the hall light and the glass really are. */
function addDoorLight(s) {
  let t = s.onBeforeCompile;
  s.onBeforeCompile = (e, n) => {
    t?.call(s, e, n);
    e.uniforms.hgOn = houseGlow.on;
    e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nuniform float hgOn;").replace(
      "#include <lights_fragment_end>",
      `#include <lights_fragment_end>
        { vec3 p = vec3(vCfW.x - (vCfW.z > 0. ? ${FRONT_DOOR.x.toFixed(1)} : ${BACK_DOOR.x.toFixed(1)}), vCfW.y, abs(vCfW.z));
          if (p.z > 404. && abs(p.x) < 180.) {
            float k = (p.z - 402.) / (p.z - 318.);
            vec2 q = vec2(p.x * (1. - k), mix(p.y, 285., k) - 197.);
            float soft = 2. + 0.018 * (p.z - 402.);
            vec2 m = 1. - smoothstep(vec2(30., 35.) - soft, vec2(30., 35.) + soft, abs(q));
            float bars = max(1. - smoothstep(0.4, 1. + soft, abs(abs(q.x) - 10.)), 1. - smoothstep(0.4, 1. + soft, abs(q.y)));
            reflectedLight.directDiffuse += material.diffuseColor * RECIPROCAL_PI * hgOn * vec3(1., 0.62, 0.32) * 1.5 * m.x * m.y * (1. - 0.6 * bars);
          } }`,
    );
  };
  let o = s.customProgramCacheKey?.() || "";
  s.customProgramCacheKey = () => `${o}|panes`;
  return s;
}
/* The drip edge under the siding, along x, its back at the wall: a thin lip folded out and down. */
function dripEdge(L) {
  let p = new THREE.Shape();
  for (let [k, [z, y]] of [[1.1, 0.02], [1.6, 0.02], [1.84, -0.78], [1.7, -0.86], [1.46, -0.12], [1.1, -0.12]].entries()) k ? p.lineTo(-z, y) : p.moveTo(-z, y);
  p.closePath();
  let g = new THREE.ExtrudeGeometry(p, { depth: L, bevelEnabled: false });
  g.rotateY(Math.PI / 2);
  g.translate(-L / 2, 0, 0);
  return g;
}
/* An internet line on the back wall: up out of the ground past the end of the patio, clipped along
   the first board, and in through a drilled hole just above where the ants go in. */
function wallCable(mat, b) {
  let z = HOUSE.z0 - 3.5,
    y = b + 4.4,
    x0 = PATIO.x0 - 9,
    clips = [146, 110, 74, 38, 2, -34, -70, -106, -142],
    pts = [
      [x0, -2, z - 1.6],
      [x0 - 0.4, 24, z - 1.8],
      [x0 + 0.2, b - 3, z - 1.6],
      [x0 + 1.6, y - 1.2, z - 0.5],
      [x0 + 5, y, z],
    ];
  for (let x of clips.slice().reverse()) pts.push([x, y, z], [x + 18, y - 0.35, z]);
  pts.push([178.4, y + 0.1, z - 0.1], [180.6, y + 0.4, z - 0.2], [181.3, y + 0.6, z + 1], [181.4, y + 0.6, z + 3]);
  let curve = new THREE.CatmullRomCurve3(
      pts.map((p) => new THREE.Vector3(...p)),
      false,
      "centripetal",
    ),
    add = (g, x, yy, zz) => {
      let o = new THREE.Mesh(g, mat);
      o.position.set(x, yy, zz);
      return o;
    };
  return [
    add(new THREE.TubeGeometry(curve, 190, 0.33, 6), 0, 0, 0),
    add(new THREE.CylinderGeometry(0.62, 0.8, 0.5, 12).rotateX(-Math.PI / 2), 181.4, y + 0.6, z + 0.5),
    ...clips.map((x) => add(softBox(0.9, 1.5, 0.8, 0.25, 1), x, y + 0.2, z + 0.1)),
  ];
}
/* The porch light: a black carriage lantern on a backplate. A bent arm holds a hipped cap over
   four panes of seeded glass in a tapered frame, open to the bulb inside. The glass is drawn from
   the bulb's real place in it, so it moves as the camera passes, and shows the far posts and the
   lit wall behind. The same draw call holds the lit ring of the doorbell beside the door. */
var lanternGlass = null;
function porchLantern(blk) {
  let g = new THREE.Group(),
    add = (geo, x, y, z) => {
      let o = new THREE.Mesh(geo, blk);
      o.position.set(x, y, z);
      g.add(o);
      return o;
    },
    bar = (a, b, w) => {
      let p = new THREE.Vector3(...a),
        q = new THREE.Vector3(...b),
        o = add(new THREE.BoxGeometry(w, w, p.distanceTo(q) + w * 0.6), 0, 0, 0);
      o.position.copy(p).lerp(q, 0.5);
      o.lookAt(q);
    },
    cz = 10,
    top = 5.6,
    bot = 4.2,
    y1 = 6,
    y0 = -10;
  add(softBox(9, 21, 1.4, 0.6), 0, 2, 0.7);
  add(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 6, 1),
        new THREE.Vector3(0, 12.5, 3),
        new THREE.Vector3(0, 16.4, 7),
        new THREE.Vector3(0, 15.4, cz),
        new THREE.Vector3(0, 12.5, cz),
      ]),
      16,
      0.65,
      6,
    ),
    0,
    0,
    0,
  );
  add(new THREE.CylinderGeometry(3, 10.6, 4.6, 4, 1).rotateY(Math.PI / 4), 0, y1 + 2.7, cz);
  add(new THREE.CylinderGeometry(1, 3.6, 2.4, 4, 1).rotateY(Math.PI / 4), 0, y1 + 6, cz);
  for (let [sx, sz] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]) {
    let nx = sx === sz ? -sx : sx,
      nz = sx === sz ? sz : -sz;
    bar([sx * bot, y0, cz + sz * bot], [sx * top, y1, cz + sz * top], 0.95);
    bar([sx * bot, y0, cz + sz * bot], [nx * bot, y0, cz + nz * bot], 1.1);
    bar([sx * top, y1, cz + sz * top], [nx * top, y1, cz + nz * top], 1);
  }
  add(new THREE.CylinderGeometry(0.5, 1.3, 1.6, 8), 0, y0 - 0.9, cz);
  add(softBox(3.4, 7.2, 1.3, 0.5), -16.5, -87, 0.9);
  lanternGlass ||= new THREE.ShaderMaterial({
    uniforms: {
      lights: houseGlow.on,
    },
    vertexShader: `
    varying vec3 vP; varying vec3 vCam;
    void main(){
      vP = position; vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,
    fragmentShader: `
    uniform float lights; varying vec3 vP; varying vec3 vCam;
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main(){
      vec3 warm = mix(vec3(1., 0.42, 0.14), vec3(1., 0.6, 0.3), lights);
      float on = 0.12 + 0.88 * lights;
      if (vP.y < -40.) { gl_FragColor = vec4(vec3(1., 0.93, 0.82) * on, 1.); return; }
      vec3 rd = normalize(vP - vCam);
      vec2 q = abs(vP.x) > abs(vP.z) ? vP.zy : vP.xy;
      // seeds: small bubbles in the glass that bend what is behind them
      vec2 cell = floor(q * 0.9), b = fract(q * 0.9) - 0.5 - (vec2(h(cell), h(cell + 7.)) - 0.5) * 0.5;
      float seed = (1. - smoothstep(0.06, 0.24, length(b))) * step(0.55, h(cell + 3.));
      rd += vec3(b.x, b.y, b.x) * seed * 0.6;
      rd += step(abs(rd), vec3(1e-3)) * 2e-3;
      // how near this line of sight passes the bulb
      vec3 c = vP + rd * max(-dot(vP.xz, rd.xz) / max(dot(rd.xz, rd.xz), 1e-4), 0.);
      float d = length(vec2(length(c.xz), max(abs(c.y + 0.6) - 1.9, 0.)));
      float bulb = 1. - smoothstep(0.7, 2.1, d);
      // what it meets at the far side of the lantern: a post, the lit wall, or the evening
      vec3 t = (sign(rd) * vec3(4.7, 9., 4.7) - vP) / rd;
      vec3 far = vP + rd * max(min(t.x, min(t.y, t.z)), 0.);
      float post = smoothstep(3.7, 4.2, abs(far.x)) * smoothstep(3.7, 4.2, abs(far.z));
      float wall = 1. - smoothstep(-4.6, -3.6, far.z);
      float lum = (0.1 + 0.2 * wall) * (1. - 0.8 * post) + 0.62 * exp(-d * 0.36) + seed * 0.08;
      lum *= 1. - 0.35 * smoothstep(3.2, 5.2, abs(q.x));
      vec3 col = warm * lum + vec3(1., 0.76, 0.48) * bulb * 1.9;
      float f = 1. - min(abs(dot(normalize(vP - vCam), abs(vP.x) > abs(vP.z) ? vec3(1., 0., 0.) : vec3(0., 0., 1.))), 1.);
      gl_FragColor = vec4(col * on + vec3(0.05, 0.055, 0.08) * (0.3 + f * f), 1.);
    }`,
  });
  let ring = new THREE.RingGeometry(0.7, 1.25, 18).translate(-16.5, -84.5, 1.62 - cz);
  let glass = new THREE.Mesh(
    mergeGeometries([new THREE.CylinderGeometry(top * Math.SQRT2, bot * Math.SQRT2, y1 - y0, 4, 1).rotateY(Math.PI / 4).translate(0, (y1 + y0) / 2 + 2, 0), ring]),
    lanternGlass,
  );
  glass.position.set(0, -2, cz);
  g.add(glass);
  return g;
}
function buildHouse(s) {
  let t = new THREE.Group();
  t.name = "house";
  let e = s.texSize,
    n = concreteMaps(e, 17, [0.5, 0.49, 0.47]),
    o = {
      found: getSurface("concrete"),
      siding: getSurface("siding"),
      roof: getSurface("roof"),
      concrete: getSurface("concrete"),
    },
    foundMats = {},
    r = (W) =>
      foundMats[W] ||= addHouseGlow(addConcreteFinish(addGrime(
        o.found
          ? addFineDetail(
              addDetailNormal(
                new THREE.MeshStandardMaterial({
                  ...surfaceMaps(
                    {
                      ...o.found,
                      size: [110, 110],
                    },
                    {
                      w: W,
                      h: HOUSE.floor,
                    },
                  ),
                  color: 13223357,
                  normalScale: new THREE.Vector2(0.8, 0.8),
                }),
                n.normalMap,
                {
                  scale: 110 / 12,
                  strength: 0.45,
                },
              ),
              {
                mean: [0.1469, 0.1271, 0.0992],
                scale: 6.1,
              },
            )
          : new THREE.MeshStandardMaterial({
              ...repeatTextures(n, W / 36, HOUSE.floor / 36),
              roughness: 0.95,
              normalScale: new THREE.Vector2(0.45, 0.45),
            }),
        {
          splash: [0, 14],
          dust: [0.3, 0.26, 0.21],
          amount: 0.15,
          streaks: 0,
          damp: 0.18,
        },
      ), { broom: null, ties: true, wall: true, contrast: 0.55, lift: 1.05, stain: 0.12, key: "found" }), { lamp: 0.9, sky: 0.35 }),
    a = sidingMaps(e, 41, [0.2, 0.205, 0.215], 6),
    i = addHouseGlow(
      new THREE.MeshStandardMaterial({
        color: 14276303,
        roughness: 0.55,
      }),
      { lamp: 0.5, sky: 0.22 },
    ),
    h = sidingMaps(512, 53, [0.85, 0.84, 0.8], 24),
    l = shingleMaps(e, 11),
    c = new THREE.MeshStandardMaterial({
      color: 3879467,
      roughness: 0.34,
      metalness: 0.25,
      envMapIntensity: 1.5,
      side: THREE.DoubleSide,
    });
  for (let [W, Y, J, dt] of [
    [houseWidth, 0, HOUSE.z1, 0],
    [houseWidth, 0, HOUSE.z0, Math.PI],
    [houseDepth, HOUSE.x1, 0, Math.PI / 2],
    [houseDepth, HOUSE.x0, 0, -Math.PI / 2],
  ]) {
    let ct = new THREE.Mesh(new THREE.PlaneGeometry(W, HOUSE.floor), r(W));
    ct.position.set(Y, HOUSE.floor / 2, J);
    ct.rotation.y = dt;
    ct.receiveShadow = true;
    t.add(ct);
  }
  let u = new THREE.Mesh(new THREE.BoxGeometry(houseWidth, 2, houseDepth), r(houseWidth));
  u.position.y = HOUSE.floor - 1;
  t.add(u);
  let d = [
      [-420, "front", true, 3],
      [-200, "front", true, 5],
      [400, "front", false, 11, 150, 132],
      [-330, "back", true, 7],
      [30, "back", false, 13],
      [160, "left", false, 17],
      [-120, "right", true, 9],
    ],
    p = 92,
    f = 2.2,
    m = 1.5,
    b = HOUSE.floor + m,
    S = HOUSE.soffit - b,
    M = b + S / 2,
    g = (W) => HOUSE.ridge - Math.abs(W) * HOUSE.pitch,
    T = addHouseGlow(addLapFinish(addGrime(
      o.siding
        ? new THREE.MeshStandardMaterial({
            ...surfaceMaps(o.siding, {
              perUnit: 90,
            }),
            color: 3816513,
            normalScale: new THREE.Vector2(0.38, 0.38),
          })
        : new THREE.MeshStandardMaterial({
            ...repeatTextures(a, 1, 1),
            roughness: 0.74,
            normalScale: new THREE.Vector2(0.5, 0.5),
          }),
      {
        splash: [HOUSE.floor, HOUSE.floor + 45],
        dust: [0.2, 0.17, 0.13],
        amount: 0.2,
        streaks: 0.12,
      },
    )), { lamp: 2.2, sky: 2 }),
    gapBar = new THREE.MeshStandardMaterial({
      color: 1710877,
      roughness: 0.7,
    }),
    gapMat = addSillGap(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 })),
    R = {
      front: {
        len: houseWidth + 2 * f,
        x: 0,
        z: HOUSE.z1 + f,
        ry: 0,
        local: (W) => W,
        gable: false,
      },
      back: {
        len: houseWidth + 2 * f,
        x: 0,
        z: HOUSE.z0 - f,
        ry: Math.PI,
        local: (W) => -W,
        gable: false,
      },
      left: {
        len: houseDepth + 2 * f,
        x: HOUSE.x0 - f,
        z: 0,
        ry: -Math.PI / 2,
        local: (W) => W,
        gable: true,
      },
      right: {
        len: houseDepth + 2 * f,
        x: HOUSE.x1 + f,
        z: 0,
        ry: Math.PI / 2,
        local: (W) => -W,
        gable: true,
      },
    };
  for (let [W, Y] of Object.entries(R)) {
    let J = Y.len / 2,
      dt = d
        .filter((se) => se[1] === W)
        .map(([se, , , , oe = 100, Xt = 132]) => {
          let ae = Y.local(se),
            He = HOUSE.floor + p;
          return [ae - oe / 2, He, ae + oe / 2, He + Xt];
        }),
      ct = wallWithOpenings(J, b, g(houseDepth / 2 + f), dt, Y.gable ? HOUSE.ridge : null),
      tt = new THREE.Mesh(ct, T);
    tt.position.set(Y.x, 0, Y.z);
    tt.rotation.y = Y.ry;
    tt.castShadow = tt.receiveShadow = true;
    t.add(tt);
    {
      let doors = [
          [FRONT_DOOR.x, "front"],
          [BACK_DOOR.x, "back"],
        ]
          .filter(([, w]) => w === W)
          .map(([x]) => {
            let lx = Y.local(x);
            return [lx - 58, 0, lx + 58, HOUSE.floor + 218];
          }),
        lap = new THREE.Mesh(lapSiding(J, b, g(houseDepth / 2 + f), [...dt, ...doors], Y.gable ? HOUSE.ridge : null), T);
      lap.position.copy(tt.position);
      lap.rotation.y = Y.ry;
      lap.castShadow = lap.receiveShadow = true;
      t.add(lap);
    }
    let wt = Y.x,
      vt = Y.z,
      Pt = Y.ry,
      Dt = Y.len,
      qt = new THREE.Mesh(
        new THREE.BoxGeometry(Dt, 1.2, f),
        gapBar,
      );
    qt.position.set(0, HOUSE.floor + m + 0.6, -f / 2 - 0.2);
    qt.applyMatrix4(new THREE.Matrix4().makeRotationY(Pt));
    qt.position.add(new THREE.Vector3(wt, 0, vt));
    t.add(qt);
    let te = new THREE.Mesh(
      new THREE.PlaneGeometry(Dt, m + 3.2),
      gapMat,
    );
    te.position.set(0, HOUSE.floor + m / 2 - 1.5, -f + 0.25);
    te.applyMatrix4(new THREE.Matrix4().makeRotationY(Pt));
    te.position.add(new THREE.Vector3(wt, 0, vt));
    t.add(te);
    /* The flashing under the first board: a folded metal strip whose lip kicks out over the
       foundation, the bright line every lap wall has along its bottom edge. */
    let fl = new THREE.Mesh(dripEdge(Dt + 2.6), c);
    fl.position.copy(new THREE.Vector3(wt, b, vt));
    fl.rotation.y = Pt;
    t.add(fl);
  }
  for (let [W, Y] of [
    [HOUSE.x0, HOUSE.z0],
    [HOUSE.x1, HOUSE.z0],
    [HOUSE.x0, HOUSE.z1],
    [HOUSE.x1, HOUSE.z1],
  ]) {
    let J = new THREE.Mesh(new THREE.BoxGeometry(11, S, 11), i);
    J.position.set(W + Math.sign(W) * 3.5, M, Y + Math.sign(Y) * 3.5);
    J.castShadow = true;
    t.add(J);
  }
  let louvre = new THREE.MeshStandardMaterial({
    color: 1118481,
    roughness: 0.8,
  });
  for (let W of [1, -1]) {
    let Y = new THREE.Mesh(new THREE.BoxGeometry(4, 50, 40), i);
    Y.position.set(W * (houseWidth / 2 + 3), HOUSE.wallTop + 70, 0);
    t.add(Y);
    let J = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 42),
      louvre,
    );
    J.position.set(W * (houseWidth / 2 + 5.1), HOUSE.wallTop + 70, 0);
    J.rotation.y = (W * Math.PI) / 2;
    t.add(J);
  }
  {
    let Y = houseDepth / 2 - 8,
      J = new THREE.Shape();
    J.moveTo(-Y, 1);
    J.lineTo(Y, 1);
    J.lineTo(Y, g(Y) - 8);
    J.lineTo(0, HOUSE.ridge - 8);
    J.lineTo(-Y, g(Y) - 8);
    J.closePath();
    let dt = new THREE.ExtrudeGeometry(J, {
      depth: houseWidth - 16,
      bevelEnabled: false,
    });
    dt.rotateY(Math.PI / 2);
    dt.translate(HOUSE.x0 + 8, 0, 0);
    let ct = new THREE.MeshBasicMaterial({
      color: 328708,
    });
    ct.userData.blocker = true;
    t.add(new THREE.Mesh(dt, ct));
  }
  let v = 35,
    E = HOUSE.x0 - v,
    w = HOUSE.x1 + v,
    k = Math.hypot(houseDepth / 2 + HOUSE.overhang, HOUSE.ridge - HOUSE.eaveY),
    A = addShingles(
      new THREE.MeshStandardMaterial({
        ...(o.roof ? surfaceMaps(o.roof, { perUnit: 140 }) : repeatTextures(l, 1, 1)),
        roughness: o.roof ? 1 : 0.92,
        normalScale: new THREE.Vector2(0.35, 0.35),
        side: THREE.DoubleSide,
      }),
    ),
    soffitMat = new THREE.MeshStandardMaterial({
      ...repeatTextures(h, (w - E) / 90, HOUSE.overhang / 90),
      roughness: 0.75,
      side: THREE.DoubleSide,
    }),
    ventStrip = new THREE.MeshStandardMaterial({
      color: 2894633,
      roughness: 0.8,
    });
  for (let W of [1, -1]) {
    let Y = W * (houseDepth / 2 + HOUSE.overhang),
      J = new THREE.BufferGeometry();
    J.setAttribute("position", new THREE.Float32BufferAttribute([E, HOUSE.eaveY, Y, w, HOUSE.eaveY, Y, w, HOUSE.ridge, 0, E, HOUSE.ridge, 0], 3));
    let dt = (w - E) / 140,
      ct = k / 140;
    J.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, dt, 0, dt, ct, 0, ct], 2));
    J.setIndex(W > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]);
    J.computeVertexNormals();
    let tt = new THREE.Mesh(J, A);
    tt.castShadow = tt.receiveShadow = true;
    t.add(tt);
    let wt = new THREE.Mesh(new THREE.BoxGeometry(w - E, 20, 3), i);
    wt.position.set(0, HOUSE.eaveY - 8, Y);
    wt.castShadow = true;
    t.add(wt);
    let vt = new THREE.Mesh(
      new THREE.PlaneGeometry(w - E + 3, HOUSE.overhang),
      soffitMat,
    );
    vt.rotation.x = Math.PI / 2;
    vt.position.set(0, HOUSE.soffit, W * (houseDepth / 2 + HOUSE.overhang / 2));
    vt.receiveShadow = true;
    t.add(vt);
    let Pt = new THREE.Mesh(
      new THREE.PlaneGeometry(w - E - 40, 6),
      ventStrip,
    );
    Pt.rotation.x = Math.PI / 2;
    Pt.position.set(0, HOUSE.soffit - 0.2, W * (houseDepth / 2 + HOUSE.overhang * 0.62));
    t.add(Pt);
    let Dt = new THREE.Mesh(new THREE.BoxGeometry(houseWidth + 6, 14, 2.5), i);
    Dt.position.set(0, HOUSE.soffit - 7, W * (houseDepth / 2 + f + 1));
    t.add(Dt);
    /* K-style gutter: flat back against the fascia, flat bottom, the ogee front with a
       rolled lip, thin walls, capped ends and a hanger across the top every 60 cm. */
    {
      let L = w - E,
        gy = HOUSE.eaveY - 13.6,
        gz = Y + W * 1.6;
      t.add(gutterMesh(L, W, c, E, gy, gz));
      for (let x = E + 25; x < w - 10; x += 60) {
        let h = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.35, 12.2), c);
        h.position.set(x, gy + 11.9, gz + W * 6.1);
        t.add(h);
      }
    }
  }
  for (let W of [1, -1])
    for (let Y of [1, -1]) {
      let J = new THREE.Vector3(W * (houseWidth / 2 + v), HOUSE.eaveY - 8, Y * (houseDepth / 2 + HOUSE.overhang)),
        dt = new THREE.Vector3(W * (houseWidth / 2 + v), HOUSE.ridge - 8, 0),
        ct = J.distanceTo(dt),
        tt = new THREE.Mesh(new THREE.BoxGeometry(3, 20, ct), i);
      tt.position.copy(J).lerp(dt, 0.5);
      tt.lookAt(dt);
      t.add(tt);
    }
  for (let W of [1, -1])
    for (let Y of [1, -1]) {
      let J = houseDepth / 2 + f,
        dt = new THREE.Vector3(W * (houseWidth / 2 + f), HOUSE.ridge - J * HOUSE.pitch, Y * J),
        ct = new THREE.Vector3(W * (houseWidth / 2 + f), HOUSE.ridge, 0),
        tt = new THREE.Mesh(new THREE.BoxGeometry(7, 14, dt.distanceTo(ct) + 6), i);
      tt.position.copy(dt).lerp(ct, 0.5);
      tt.lookAt(ct);
      tt.translateY(-7.3);
      t.add(tt);
    }
  {
    let W = new THREE.MeshStandardMaterial({
      ...repeatTextures(h, 1, 1),
      roughness: 0.75,
      side: THREE.DoubleSide,
    });
    for (let Y of [1, -1])
      for (let J of [1, -1]) {
        let dt = Y * (houseWidth / 2 + f),
          ct = Y * (houseWidth / 2 + v - 1.5),
          tt = J * (houseDepth / 2 + HOUSE.overhang),
          wt = (Dt) => HOUSE.ridge - Math.abs(Dt) * HOUSE.pitch - 1.2,
          vt = new THREE.BufferGeometry();
        vt.setAttribute("position", new THREE.Float32BufferAttribute([dt, wt(tt), tt, ct, wt(tt), tt, ct, wt(0), 0, dt, wt(0), 0], 3));
        let Pt = Math.hypot(houseDepth / 2 + HOUSE.overhang, (houseDepth / 2 + HOUSE.overhang) * HOUSE.pitch);
        vt.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, (ct - dt) / 90, 0, (ct - dt) / 90, Pt / 90, 0, Pt / 90], 2));
        vt.setIndex([0, 1, 2, 0, 2, 3]);
        vt.computeVertexNormals();
        t.add(new THREE.Mesh(vt, W));
      }
  }
  let _ = new THREE.MeshStandardMaterial({
    color: 14276303,
    roughness: 0.55,
    side: THREE.DoubleSide,
  });
  for (let W of [1, -1])
    for (let Y of [1, -1]) {
      let J = W * (houseWidth / 2 + v),
        dt = Y * (houseDepth / 2),
        ct = Y * (houseDepth / 2 + HOUSE.overhang + 1.5),
        tt = new THREE.BufferGeometry();
      tt.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
          [J, HOUSE.soffit - 0.5, dt, J, HOUSE.soffit - 0.5, ct, J, HOUSE.eaveY, ct, J, HOUSE.ridge - Math.abs(dt) * HOUSE.pitch, dt],
          3,
        ),
      );
      tt.setIndex([0, 1, 2, 0, 2, 3]);
      tt.computeVertexNormals();
      t.add(new THREE.Mesh(tt, _));
    }
  let q = new THREE.Mesh(
    new THREE.BoxGeometry(w - E, 6, 30),
    o.roof
      ? new THREE.MeshStandardMaterial({
          ...surfaceMaps(o.roof, {
            w: w - E,
            h: 30,
          }),
          color: 8026748,
        })
      : new THREE.MeshStandardMaterial({
          ...repeatTextures(l, (w - E) / 140, 0.2),
          roughness: 0.92,
        }),
  );
  q.position.set(0, HOUSE.ridge - 1.5, 0);
  q.scale.set(1, 0.5, 0.6);
  t.add(q);
  /* Roof finish: overlapping cap shingles along the ridge (each bent over it at the roof
     pitch, a little uneven), a drip edge and the shingles' own thickness along the eaves
     and rakes, and the things every real roof has on it: box vents near the ridge and a
     plumbing stack in its rubber boot. */
  {
    let pa = Math.atan(HOUSE.pitch),
      capMat = addCuticle(
        new THREE.MeshStandardMaterial({
          color: 4144959,
          roughness: 0.95,
        }),
        { scale: 1.6, bump: 0.25, tone: 0.5, key: "ridgecap" },
      ),
      half = (sd) => {
        let g = softBox(15, 0.7, 31, 0.3, 1);
        g.translate(0, 0, sd * 8.2);
        g.rotateX(sd * pa);
        return g;
      },
      cg = mergeGeometries([half(1), half(-1)]),
      span = w - E,
      n = Math.ceil(span / 13.5),
      caps = new THREE.InstancedMesh(cg, capMat, n),
      M = new THREE.Matrix4(),
      Q = new THREE.Quaternion(),
      e3 = new THREE.Euler(),
      cc = new THREE.Color(),
      rr = seededRandom(91);
    cg.rotateY(Math.PI / 2);
    for (let k = 0; k < n; k++) {
      e3.set((rr() - 0.5) * 0.01, 0, -0.045 + (rr() - 0.5) * 0.012);
      M.compose(new THREE.Vector3(E + 7 + k * 13.5, HOUSE.ridge + 0.9, 0), Q.setFromEuler(e3), new THREE.Vector3(1, 1, 1));
      caps.setMatrixAt(k, M);
      caps.setColorAt(k, cc.setScalar(0.85 + rr() * 0.3));
    }
    caps.castShadow = true;
    caps.receiveShadow = true;
    t.add(caps);
    let drip = new THREE.MeshStandardMaterial({ color: 3879467, roughness: 0.4, metalness: 0.3 }),
      edge = new THREE.MeshStandardMaterial({ color: 1907997, roughness: 0.95 });
    for (let W of [1, -1]) {
      let Y = W * (houseDepth / 2 + HOUSE.overhang),
        d1 = new THREE.Mesh(new THREE.BoxGeometry(span + 2, 2.2, 0.5), drip);
      d1.position.set(0, HOUSE.eaveY - 0.9, Y + W * 0.4);
      t.add(d1);
      let e1 = new THREE.Mesh(new THREE.BoxGeometry(span, 1.1, 3.2), edge);
      e1.position.set(0, HOUSE.eaveY + 0.35, Y - W * 1.2);
      t.add(e1);
      for (let X of [E, w]) {
        let a = new THREE.Vector3(X, HOUSE.eaveY + 0.3, Y),
          b = new THREE.Vector3(X, HOUSE.ridge + 0.3, 0),
          r1 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, a.distanceTo(b)), edge);
        r1.position.copy(a).lerp(b, 0.5);
        r1.lookAt(b);
        r1.translateX(Math.sign(X) * -0.6);
        t.add(r1);
      }
    }
    let onRoof = (x, zz) => new THREE.Vector3(x, HOUSE.ridge - Math.abs(zz) * HOUSE.pitch, zz),
      ventMat = new THREE.MeshStandardMaterial({ color: 2368548, roughness: 0.55, metalness: 0.35 });
    for (let [x, zz] of [
      [-190, -95],
      [-60, -95],
      [240, 95],
    ]) {
      let v0 = new THREE.Group(),
        base = new THREE.Mesh(softBox(46, 1.2, 46, 0.4), ventMat),
        hood = new THREE.Mesh(softBox(30, 13, 26, 2), ventMat);
      hood.position.set(0, 6.5, -4);
      hood.rotation.x = -0.32;
      v0.add(base, hood);
      v0.position.copy(onRoof(x, zz));
      v0.rotation.set(Math.sign(zz) * pa, zz > 0 ? 0 : Math.PI, 0, "YXZ");
      v0.traverse((o) => o.isMesh && (o.castShadow = true));
      t.add(v0);
    }
    {
      let at = onRoof(130, -150),
        boot = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 9, 4, 16), new THREE.MeshStandardMaterial({ color: 1316371, roughness: 0.8 })),
        pipe = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.4, 28, 16), new THREE.MeshStandardMaterial({ color: 3355441, roughness: 0.6 }));
      boot.position.copy(at).add(new THREE.Vector3(0, 1.5, 0));
      pipe.position.copy(at).add(new THREE.Vector3(0, 12, 0));
      pipe.castShadow = true;
      t.add(boot, pipe);
    }
  }
  let L = {
      w: 7,
      d: 5,
      top: 246,
      outletY: 272,
    },
    splashMat = addConcreteFinish(
      new THREE.MeshStandardMaterial({
        color: 7896177,
        roughness: 0.92,
      }),
      { broom: null, stain: 0.2, key: "splash" },
    );
  for (let [W, Y] of DOWNSPOUTS) {
    let J = Math.sign(Y),
      dt = Y + J * (f + L.d / 2 + 0.6),
      ct = J * (houseDepth / 2 + HOUSE.overhang + 7.5),
      tt = L.top - 16,
      wt = new THREE.Mesh(softBox(L.w, tt, L.d, 0.9), c);
    wt.position.set(W, 16 + tt / 2, dt);
    wt.castShadow = true;
    t.add(wt);
    for (let oe of [-1.9, 1.9]) {
      let Xt = new THREE.Mesh(new THREE.BoxGeometry(0.45, tt, 0.35), c);
      Xt.position.set(W + oe, 16 + tt / 2, dt + J * (L.d / 2 + 0.1));
      t.add(Xt);
    }
    for (let oe of [55, 135, 215]) {
      let Xt = new THREE.Mesh(new THREE.BoxGeometry(L.w + 0.8, 1.8, L.d + 0.8), c);
      Xt.position.set(W, oe, dt);
      t.add(Xt);
      for (let ae of [-1, 1]) {
        let He = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.8, 0.5), c);
        He.position.set(W + ae * (L.w / 2 + 1.4), oe, Y + J * (f + 0.3));
        t.add(He);
      }
    }
    let vt = new THREE.Vector3(W, L.top - 2, dt),
      Pt = new THREE.Vector3(W, L.outletY, ct),
      Dt = new THREE.Mesh(softBox(L.w, L.d, vt.distanceTo(Pt) + L.d, 0.9), c);
    Dt.position.copy(vt).lerp(Pt, 0.5);
    Dt.lookAt(Pt);
    Dt.castShadow = true;
    t.add(Dt);
    let qt = new THREE.Mesh(softBox(L.w, HOUSE.eaveY - 9 - L.outletY + 2, L.d, 0.9), c);
    qt.position.set(W, (L.outletY + HOUSE.eaveY - 9) / 2, ct);
    t.add(qt);
    /* At the foot: a curved kick-out elbow turns the downspout out from the wall into a
       short extension that empties onto a concrete splash block. */
    {
      let el = new THREE.CatmullRomCurve3([
        new THREE.Vector3(W, 18, dt),
        new THREE.Vector3(W, 12.5, dt + J * 0.6),
        new THREE.Vector3(W, 8.6, dt + J * 5),
        new THREE.Vector3(W, 7.6, dt + J * 11),
      ]);
      for (let k = 0; k < 8; k++) {
        let a = el.getPointAt(k / 8),
          b = el.getPointAt((k + 1) / 8),
          seg = new THREE.Mesh(softBox(L.w, a.distanceTo(b) + 0.9, L.d, 0.9), c);
        seg.position.copy(a).lerp(b, 0.5);
        seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
        t.add(seg);
      }
      let ex = new THREE.Mesh(softBox(L.w, 26, L.d, 0.9), c);
      ex.rotation.x = Math.PI / 2 - J * 0.05;
      ex.position.set(W, 7, dt + J * 23);
      ex.castShadow = true;
      t.add(ex);
      let sb = new THREE.Shape();
      sb.moveTo(-13, 0);
      sb.lineTo(13, 0);
      sb.lineTo(13, 4.2);
      sb.lineTo(9.5, 4.2);
      sb.quadraticCurveTo(0, -0.6, -9.5, 4.2);
      sb.lineTo(-13, 4.2);
      sb.closePath();
      let sg = new THREE.ExtrudeGeometry(sb, { depth: 52, bevelEnabled: true, bevelThickness: 0.5, bevelSize: 0.5, bevelSegments: 2, curveSegments: 8 }),
        sp = sg.attributes.position;
      for (let k = 0; k < sp.count; k++) {
        let zz = sp.getZ(k),
          yy = sp.getY(k);
        if (yy > 1) sp.setY(k, yy - (zz / 52) * 1.6);
      }
      sg.computeVertexNormals();
      let se = new THREE.Mesh(sg, splashMat);
      se.rotation.y = J > 0 ? 0 : Math.PI;
      se.position.set(W, 0.2, Y + J * 30);
      se.castShadow = se.receiveShadow = true;
      t.add(se);
    }
  }
  let z = [],
    tvRoom = null,
    G = new THREE.MeshStandardMaterial({
      color: 1776670,
      roughness: 0.5,
    }),
    O = new THREE.MeshPhysicalMaterial({
      color: 0,
      transparent: true,
      opacity: 0.2,
      roughness: 0.04,
      clearcoat: 1,
      envMapIntensity: 1.1,
      depthWrite: false,
    }),
    U = new THREE.MeshPhysicalMaterial({
      color: 329482,
      transparent: true,
      opacity: 0.55,
      roughness: 0.04,
      clearcoat: 1,
      envMapIntensity: 1.5,
      depthWrite: false,
    }),
    screenMat = new THREE.MeshStandardMaterial({
      color: 1118481,
      transparent: true,
      opacity: 0.32,
      roughness: 0.8,
      depthWrite: false,
    }),
    screenFrame = new THREE.MeshStandardMaterial({
      color: 9211020,
      metalness: 0.6,
      roughness: 0.5,
    }),
    curtainLit = new THREE.MeshStandardMaterial({
      color: 15523532,
      roughness: 0.9,
      emissive: new THREE.Color(1, 0.78, 0.55),
      emissiveIntensity: 0.32,
      side: THREE.DoubleSide,
    }),
    curtainDim = new THREE.MeshStandardMaterial({
      color: 11908533,
      roughness: 0.9,
      side: THREE.DoubleSide,
    }),
    N = (W, Y, J, dt, ct, tt = 100, wt = 132) => {
      let vt = new THREE.Group(),
        Pt = HOUSE.floor + p + wt / 2,
        Dt = new THREE.Mesh(
          new THREE.PlaneGeometry(tt, wt),
          windowRoom({
            w: tt,
            h: wt,
            sill: p,
            lit: dt,
            seed: ct,
          }),
        );
      /* A double-hung window set into the wall: the room sits back behind white jamb
         liners, the upper sash on the outside track and the lower sash a step in behind it
         (each with its own glass and a six-light grid), a half screen over the lower sash,
         curtains drawn to the sides, and outside a wide head casing with a drip cap and a
         sloped sill on an apron. */
      Dt.position.z = -7;
      vt.add(Dt);
      /* the front room behind the wide window has the television on */
      if (ct === 11) tvRoom = Dt.material.uniforms.tv;
      let bx = (w, h, d, x, y, z, m = i, sh = false) => {
          let o = new THREE.Mesh(softBox(w, h, d, Math.min(0.45, w / 3, h / 3, d / 3), 1), m);
          o.position.set(x, y, z);
          o.castShadow = sh;
          vt.add(o);
          return o;
        },
        hw = tt / 2,
        hh = wt / 2;
      for (let [w, h, x, y] of [
        [tt, 1.4, 0, hh - 0.7],
        [tt, 1.4, 0, -hh + 0.7],
        [1.4, wt, hw - 0.7, 0],
        [1.4, wt, -hw + 0.7, 0],
      ])
        bx(w, h, 7, x, y, -3.6);
      let sash = (yc, h, z, glassMat, bottomRail) => {
        let w = tt - 2.8;
        bx(4.6, h, 2.6, -w / 2 + 2.3, yc, z, G);
        bx(4.6, h, 2.6, w / 2 - 2.3, yc, z, G);
        bx(w, bottomRail, 2.6, 0, yc - h / 2 + bottomRail / 2, z, G);
        bx(w, 4.2, 2.6, 0, yc + h / 2 - 2.1, z, G);
        let gw = w - 9.2,
          gh = h - bottomRail - 4.2,
          gy = yc - h / 2 + bottomRail + gh / 2;
        for (let x of [-gw / 6, gw / 6]) bx(1.5, gh, 1.3, x, gy, z + 0.4, G);
        bx(gw, 1.5, 1.3, 0, gy, z + 0.4, G);
        let gl = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), glassMat);
        gl.position.set(0, gy, z - 0.2);
        gl.renderOrder = 2;
        vt.add(gl);
      };
      sash(hh / 2 - 0.4, hh - 0.6, -1.9, dt ? O : U, 3.2);
      sash(-hh / 2 + 0.4, hh - 0.6, -4.6, dt ? O : U, 6.4);
      {
        let sc = new THREE.Mesh(new THREE.PlaneGeometry(tt - 3.4, hh - 1.2), screenMat);
        sc.position.set(0, -hh / 2 + 0.2, -0.75);
        sc.renderOrder = 3;
        vt.add(sc);
        for (let [w, h, x, y] of [
          [tt - 3, 1, 0, -0.4],
          [tt - 3, 1, 0, -hh + 0.9],
          [1, hh - 1, hw - 2, -hh / 2 + 0.2],
          [1, hh - 1, -hw + 2, -hh / 2 + 0.2],
        ])
          bx(w, h, 0.8, x, y, -0.75, screenFrame);
      }
      for (let side of [-1, 1]) {
        let cw = tt * 0.2,
          cg = new THREE.PlaneGeometry(cw, wt - 8, 14, 1),
          P = cg.attributes.position;
        for (let k = 0; k < P.count; k++) {
          let x = P.getX(k);
          P.setZ(k, Math.sin((x / cw) * Math.PI * 5 + side) * 1.1);
        }
        cg.computeVertexNormals();
        let c = new THREE.Mesh(cg, dt ? curtainLit : curtainDim);
        c.position.set(side * (hw - cw / 2 - 1.5), 1, -6.4);
        vt.add(c);
      }
      for (let [He, to, fs, $o] of [
        [9, wt + 20, tt / 2 + 4.5, -1],
        [9, wt + 20, -tt / 2 - 4.5, -1],
      ])
        bx(He, to, 3, fs, $o, 1.2, i, true);
      bx(tt + 22, 12, 3.2, 0, wt / 2 + 6, 1.3, i, true);
      bx(tt + 26, 2.2, 5.2, 0, wt / 2 + 13, 2.2, i, true);
      bx(tt + 26, 1, 5.6, 0, wt / 2 + 14.4, 2.3, i);
      bx(tt + 12, 7, 2.2, 0, -wt / 2 - 16, 0.9, i);
      let te = bx(tt + 24, 3.6, 8, 0, -wt / 2 - 10.8, 3.4, i, true);
      te.rotation.x = 0.08;
      let se = f + 0.5;
      if (J === "front") vt.position.set(W, Pt, HOUSE.z1 + se);
      if (J === "back") {
        vt.position.set(W, Pt, HOUSE.z0 - se);
        vt.rotation.y = Math.PI;
      }
      if (J === "left") {
        vt.position.set(HOUSE.x0 - se, Pt, Y);
        vt.rotation.y = -Math.PI / 2;
      }
      if (J === "right") {
        vt.position.set(HOUSE.x1 + se, Pt, Y);
        vt.rotation.y = Math.PI / 2;
      }
      t.add(vt);
      let oe = tt + 30,
        Xt = wt + 32,
        ae = se + 6;
      if (J === "front") z.push(openingOutline(W, Pt, oe, Xt, "z", HOUSE.z1 + ae));
      if (J === "back") z.push(openingOutline(W, Pt, oe, Xt, "z", HOUSE.z0 - ae));
      if (J === "left") z.push(openingOutline(Y, Pt, oe, Xt, "x", HOUSE.x0 - ae));
      if (J === "right") z.push(openingOutline(Y, Pt, oe, Xt, "x", HOUSE.x1 + ae));
      return vt;
    };
  for (let [W, Y, J, dt, ct, tt] of d) {
    let wt = Y === "left" || Y === "right";
    N(wt ? 0 : W, wt ? W : 0, Y, J, dt, ct, tt);
  }
  let blk = new THREE.MeshStandardMaterial({ color: 1315860, roughness: 0.42, metalness: 0.5, envMapIntensity: 1.6 }),
    brass = new THREE.MeshStandardMaterial({
      color: 11901798,
      metalness: 0.85,
      roughness: 0.36,
    }),
    knobMat = new THREE.MeshStandardMaterial({
      color: 12162907,
      metalness: 0.9,
      roughness: 0.3,
    }),
    threshold = new THREE.MeshStandardMaterial({
      color: 9211020,
      metalness: 0.7,
      roughness: 0.45,
    }),
    doorSill = new THREE.MeshStandardMaterial({
      color: 8487039,
      roughness: 0.9,
    }),
    glass = new THREE.MeshPhysicalMaterial({
      color: 1708040,
      roughness: 0.06,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      emissive: new THREE.Color(1, 0.7, 0.42),
      emissiveIntensity: 0.42,
      emissiveMap: doorGlowMap(),
      envMapIntensity: 1.4,
    }),
    j = (W, Y, J) => {
      let dt = new THREE.Group(),
        ct = 92,
        tt = 205,
        wt = new THREE.Mesh(
          new THREE.BoxGeometry(ct, tt, 5),
          new THREE.MeshStandardMaterial({
            color: J,
            roughness: 0.45,
          }),
        );
      wt.position.y = tt / 2;
      dt.add(wt);
      {
        /* A real door: two raised panels below (a groove round each, the field proud of it), a
           six-pane window above with the lit room behind it, a kick plate, a deadbolt and an
           aluminium threshold. */
        let dk = new THREE.MeshStandardMaterial({
            color: new THREE.Color(J).multiplyScalar(0.55),
            roughness: 0.55,
          }),
          fld = new THREE.MeshStandardMaterial({
            color: new THREE.Color(J).multiplyScalar(1.12),
            roughness: 0.42,
          }),
          bar = new THREE.MeshStandardMaterial({
            color: J,
            roughness: 0.45,
          }),
          add = (g, m, x, yy, z) => {
            let o = new THREE.Mesh(g, m);
            o.position.set(x, yy, z);
            dt.add(o);
            return o;
          };
        for (let oe of [-21, 21]) {
          add(new THREE.BoxGeometry(31, 78, 0.6), dk, oe, 58, 2.5);
          add(new THREE.BoxGeometry(25, 72, 1.6), fld, oe, 58, 2.7);
          add(new THREE.BoxGeometry(19, 66, 2.2), bar, oe, 58, 2.7);
        }
        add(new THREE.BoxGeometry(66, 76, 0.8), dk, 0, 152, 2.5);
        add(new THREE.BoxGeometry(60, 70, 0.5), glass, 0, 152, 2.9);
        for (let oe of [-10, 10]) add(new THREE.BoxGeometry(1.8, 70, 1.6), bar, oe, 152, 3);
        add(new THREE.BoxGeometry(60, 1.8, 1.6), bar, 0, 152, 3);
        add(new THREE.CylinderGeometry(3.6, 3.6, 0.8, 16).rotateX(Math.PI / 2), brass, ct / 2 - 12, 98, 2.9);
        add(new THREE.CylinderGeometry(2.6, 2.6, 1.6, 16).rotateX(Math.PI / 2), brass, ct / 2 - 12, 116, 3.2);
        /* The threshold sits on a solid sill that runs down to the step below, so nothing hangs
           in the air: the house floor is higher than the step (4.5 cm at the back, 15 at the
           front), and the wall face is 2.7 cm behind the door. */
        let drop = Y === "back" ? 4.5 : 15;
        add(
          new THREE.BoxGeometry(ct + 12, 2.4, 9),
          threshold,
          0,
          1.2,
          2,
        );
        add(
          new THREE.BoxGeometry(ct + 22, drop, 9.4),
          doorSill,
          0,
          -drop / 2,
          2,
        ).receiveShadow = true;
      }
      for (let [te, se, oe, Xt] of [
        [ct + 22, 11, 0, tt + 5.5],
        [11, tt + 11, ct / 2 + 5.5, tt / 2],
        [11, tt + 11, -ct / 2 - 5.5, tt / 2],
      ]) {
        let ae = new THREE.Mesh(new THREE.BoxGeometry(te, se, 4), i);
        ae.position.set(oe, Xt, 1.5);
        ae.castShadow = true;
        dt.add(ae);
      }
      let vt = new THREE.Mesh(new THREE.SphereGeometry(3, 12, 8), knobMat);
      vt.position.set(ct / 2 - 12, 98, 5);
      dt.add(vt);
      {
        let Pt = porchLantern(blk);
        Pt.position.set(ct / 2 + 32, tt - 10, 0.5);
        dt.add(Pt);
      }
      dt.position.set(W, HOUSE.floor, Y === "front" ? HOUSE.z1 + f + 0.5 : HOUSE.z0 - f - 0.5);
      if (Y === "back") dt.rotation.y = Math.PI;
      t.add(dt);
      let Dt = Y === "front" ? HOUSE.z1 + 10 : HOUSE.z0 - 10;
      z.push([
        new THREE.Vector3(W - ct / 2 - 14, HOUSE.floor - 2, Dt),
        new THREE.Vector3(W - ct / 2 - 14, HOUSE.floor + tt + 14, Dt),
        new THREE.Vector3(W + ct / 2 + 14, HOUSE.floor + tt + 14, Dt),
        new THREE.Vector3(W + ct / 2 + 14, HOUSE.floor - 2, Dt),
      ]);
      return new THREE.Vector3(Y === "front" ? W + ct / 2 + 32 : W - ct / 2 - 32, HOUSE.floor + tt - 10, Y === "front" ? HOUSE.z1 + 30 : HOUSE.z0 - 30);
    },
    P = j(FRONT_DOOR.x, "front", 4853010),
    V = j(BACK_DOOR.x, "back", 2763566),
    Z = concreteMaps(512, 25, [0.46, 0.45, 0.43]),
    st = o.concrete
      ? new THREE.MeshStandardMaterial({
          ...surfaceMaps(o.concrete, {
            w: 180,
            h: 120,
          }),
          color: 15262940,
        })
      : new THREE.MeshStandardMaterial({
          ...repeatTextures(Z, 2, 1.2),
          roughness: 0.92,
        }),
    cMat = (w, d) =>
      o.concrete
        ? addConcreteFinish(
            new THREE.MeshStandardMaterial({
              ...surfaceMaps(o.concrete, { w, h: d }),
              color: 15262940,
            }),
            { broom: "x", key: "stoop" },
          )
        : st,
    at = slabBox(FRONT_DOOR.x - 90, FRONT_DOOR.x + 90, HOUSE.z1, HOUSE.z1 + 120, HOUSE.floor - 15, cMat(180, 120), 1.1);
  at.castShadow = true;
  t.add(at);
  let Tt = slabBox(FRONT_DOOR.x - 90, FRONT_DOOR.x + 90, HOUSE.z1 + 119.5, HOUSE.z1 + 154.5, (HOUSE.floor - 15) / 2, cMat(180, 35), 1.1);
  t.add(Tt);
  /* The back stoop: two poured steps with eased edges, each mapped at true scale. */
  for (let [W, Y, J] of [
    [HOUSE.floor - 4.5, 36, 18],
    [(HOUSE.floor - 4) * 0.5 + 2, 34, 53],
  ]) {
    let sm = o.concrete
        ? addGrime(
            addConcreteFinish(
              new THREE.MeshStandardMaterial({
                ...surfaceMaps(o.concrete, { w: 128, h: Y }),
                color: 15262940,
              }),
              { broom: "x", lift: 1.4, key: "step" },
            ),
            { splash: [0, 10], dust: [0.3, 0.26, 0.21], amount: 0.12, streaks: 0, damp: 0.12 },
          )
        : st,
      dt = slabBox(BACK_DOOR.x - 64, BACK_DOOR.x + 64, HOUSE.z0 - J - Y / 2, HOUSE.z0 - J + Y / 2, W, sm, 1.1);
    dt.castShadow = true;
    /* The yard's baked sky light was captured with the old, boxier steps and chairs and reads
       their sides as boxed in; the stoop takes plain sky light instead. */
    dt.userData.noBake = true;
    t.add(dt);
  }
  {
    /* A coir doormat on the top step: bristly fiber with a darker woven border. */
    let mat = addCuticle(
        new THREE.MeshStandardMaterial({ color: 7623224, roughness: 1 }),
        { scale: 9, bump: 0.05, tone: 0.55, key: "coir" },
      ),
      bd = new THREE.MeshStandardMaterial({ color: 3484191, roughness: 1 }),
      m1 = new THREE.Mesh(softBox(74, 1.3, 26, 0.5), bd),
      m2 = new THREE.Mesh(softBox(68, 1.4, 21, 0.4), mat);
    m1.position.set(BACK_DOOR.x, HOUSE.floor - 4.5 + 0.6, HOUSE.z0 - 17);
    m2.position.set(BACK_DOOR.x, HOUSE.floor - 4.5 + 0.7, HOUSE.z0 - 17);
    m1.receiveShadow = m2.receiveShadow = true;
    t.add(m1, m2);
  }
  let Ct = -220,
    ht = new THREE.Group(),
    At = new THREE.Mesh(
      new THREE.BoxGeometry(76, 72, 76),
      new THREE.MeshStandardMaterial({
        color: 9211794,
        roughness: 0.45,
        metalness: 0.35,
      }),
    );
  At.position.y = 40;
  ht.add(At);
  let Yt = new THREE.Mesh(
    new THREE.CylinderGeometry(30, 30, 2, 24),
    new THREE.MeshStandardMaterial({
      color: 1710618,
      roughness: 0.6,
    }),
  );
  Yt.position.y = 77;
  ht.add(Yt);
  let Ge = new THREE.Mesh(new THREE.BoxGeometry(90, 5, 90), st);
  Ge.position.y = 2.5;
  ht.add(Ge);
  ht.position.set(HOUSE.x1 + 90, 0, Ct);
  ht.traverse((W) => {
    if (W.isMesh) {
      W.castShadow = true;
      W.receiveShadow = true;
    }
  });
  t.add(ht);
  let we = new THREE.MeshStandardMaterial({
      color: 1381653,
      roughness: 0.7,
    }),
    De = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(HOUSE.x1 + 50, 30, Ct + 20),
          new THREE.Vector3(HOUSE.x1 + 20, 32, Ct + 20),
          new THREE.Vector3(HOUSE.x1 + 6, 70, Ct + 20),
          new THREE.Vector3(HOUSE.x1 + 3, 78, Ct + 20),
        ]),
        30,
        1.6,
        6,
      ),
      we,
    );
  t.add(De);
  t.add(...wallCable(we, b));
  let ge = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.5, 8, 8),
    new THREE.MeshStandardMaterial({
      color: 9071162,
      metalness: 0.8,
      roughness: 0.35,
    }),
  );
  ge.rotation.z = Math.PI / 2;
  ge.position.set(HOUSE.x1 + 6, 60, 120);
  t.add(ge);
  {
    /* A garden hose on the spigot: a short lead that droops and climbs to a hanger on the siding,
       five loops hung over it (sagging, no two the same size), and the last length hanging down
       to a brass nozzle. */
    let wx = HOUSE.x1 + f + 1.6,
      hz = 168,
      pts = [
        [HOUSE.x1 + 10.5, 60, 120],
        [HOUSE.x1 + 12, 57, 122],
        [wx + 3, 48, 131],
        [wx + 2.6, 50, 143],
      ];
    for (let k = 0; k <= 60; k++) {
      let a = -2.25 + (k / 60) * (Math.PI * 9 + 2.25),
        lp = k / 12,
        ry = 23 + 2.2 * Math.sin(lp * 2.3),
        rz = 18 + 1.6 * Math.sin(lp * 1.7 + 1);
      pts.push([wx + 2.4 + lp * 1.5 + 0.5 * Math.sin(a * 0.5), 103.3 - (ry + 1.2) * (1 - Math.sin(a)), hz + rz * Math.cos(a)]);
    }
    pts.push([wx + 10.3, 62, hz - 18.6], [wx + 10, 46, hz - 18], [wx + 9, 33, hz - 17.4]);
    let hc = new THREE.CatmullRomCurve3(
        pts.map((v) => new THREE.Vector3(...v)),
        false,
        "centripetal",
      ),
      hose = new THREE.Mesh(
        new THREE.TubeGeometry(hc, s.low ? 150 : 300, 1.15, s.low ? 5 : 7),
        new THREE.MeshStandardMaterial({
          color: 1915174,
          roughness: 0.62,
        }),
      ),
      brass = new THREE.MeshStandardMaterial({
        color: 11901798,
        metalness: 0.85,
        roughness: 0.4,
      }),
      nz = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.05, 9, 10), brass),
      cp = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 2.6, 10), brass),
      hk = new THREE.Mesh(softBox(4, 3, 13, 0.8), G),
      lipk = new THREE.Mesh(softBox(4, 6, 2, 0.8), G);
    nz.position.set(wx + 8.7, 28, hz - 17.2);
    nz.rotation.z = -0.07;
    cp.rotation.z = Math.PI / 2;
    cp.position.set(HOUSE.x1 + 10.6, 60, 120);
    hk.position.set(wx + 5.5, 100.5, hz);
    hk.rotation.y = Math.PI / 2;
    lipk.position.set(wx + 11.5, 102.5, hz);
    hose.castShadow = hose.receiveShadow = true;
    t.add(hose, nz, cp, hk, lipk);
  }
  let Nt = 7,
    wo = 1.2,
    Tn = [
      new THREE.Vector3(HOUSE.x0 - Nt, wo, HOUSE.z1 + Nt),
      new THREE.Vector3(HOUSE.x1 + Nt, wo, HOUSE.z1 + Nt),
      new THREE.Vector3(HOUSE.x1 + Nt, wo, HOUSE.z0 - Nt),
      new THREE.Vector3(HOUSE.x0 - Nt, wo, HOUSE.z0 - Nt),
      new THREE.Vector3(HOUSE.x0 - Nt, wo, HOUSE.z1 + Nt - 0.1),
    ],
    Uo = (W) => [
      new THREE.Vector3(E + 10, HOUSE.soffit - 1, W * (houseDepth / 2 + HOUSE.overhang - 6)),
      new THREE.Vector3(w - 10, HOUSE.soffit - 1, W * (houseDepth / 2 + HOUSE.overhang - 6)),
    ],
    bn = [
      new THREE.Vector3(HOUSE.x1 + 8, 64, Ct + 10),
      new THREE.Vector3(HOUSE.x1 + 8, 92, Ct + 10),
      new THREE.Vector3(HOUSE.x1 + 8, 92, Ct + 30),
      new THREE.Vector3(HOUSE.x1 + 8, 64, Ct + 30),
      new THREE.Vector3(HOUSE.x1 + 8, 64, Ct + 10.1),
    ],
    ps = {
      foundation: [traceTube(Tn, 1.8)],
      openings: z.map((W) => traceTube(W, 0.9)),
      eaves: [traceTube(Uo(1), 1.1), traceTube(Uo(-1), 1.1)],
      utility: [traceTube(bn, 1.4)],
    };
  for (let W of Object.values(ps)) for (let Y of W) t.add(Y);
  let qo = [
      [HOUSE.x0 - Nt, HOUSE.z1 + Nt],
      [HOUSE.x1 + Nt, HOUSE.z1 + Nt],
      [HOUSE.x1 + Nt, HOUSE.z0 - Nt],
      [HOUSE.x0 - Nt, HOUSE.z0 - Nt],
    ],
    Je = 90,
    Wo = [
      [HOUSE.x0 - Nt - Je, HOUSE.z1 + Nt + Je],
      [HOUSE.x1 + Nt + Je, HOUSE.z1 + Nt + Je],
      [HOUSE.x1 + Nt + Je, HOUSE.z0 - Nt - Je],
      [HOUSE.x0 - Nt - Je, HOUSE.z0 - Nt - Je],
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
    ]) {
      zo.push(dt[0], 5.5, dt[1]);
      Ps.push(0, ct);
    }
    Gs.push(J, J + 2, J + 1, J, J + 3, J + 2);
  }
  let Oo = new THREE.BufferGeometry();
  Oo.setAttribute("position", new THREE.Float32BufferAttribute(zo, 3));
  Oo.setAttribute("uv", new THREE.Float32BufferAttribute(Ps, 2));
  Oo.setIndex(Gs);
  let We = new THREE.Mesh(
    Oo,
    new THREE.ShaderMaterial({
      ...traceFillShader,
      uniforms: THREE.UniformsUtils.clone(traceFillShader.uniforms),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
  );
  We.renderOrder = 4;
  t.add(We);
  let go = [
    {
      id: "foundation",
      pos: new THREE.Vector3(HOUSE.x1 + 8, 6, HOUSE.z1 + 8),
      normal: new THREE.Vector3(1, 0, 1).normalize(),
      group: "foundation",
    },
    {
      id: "door",
      pos: new THREE.Vector3(FRONT_DOOR.x, HOUSE.floor + 215, HOUSE.z1 + 12),
      normal: new THREE.Vector3(0, 0, 1),
      group: "openings",
    },
    {
      id: "window",
      pos: new THREE.Vector3(-200, HOUSE.floor + 92 + 132 + 20, HOUSE.z1 + 10),
      normal: new THREE.Vector3(0, 0, 1),
      group: "openings",
    },
    {
      id: "eaves",
      pos: new THREE.Vector3(-420, HOUSE.soffit - 2, HOUSE.z1 + HOUSE.overhang - 6),
      normal: new THREE.Vector3(0, -0.3, 1).normalize(),
      group: "eaves",
    },
    {
      id: "utility",
      pos: new THREE.Vector3(HOUSE.x1 + 10, 92, Ct + 20),
      normal: new THREE.Vector3(1, 0, 0),
      group: "utility",
    },
  ];
  softenLamps(t);
  houseGlow.map.value = houseGlowMap(d, p, s.low);
  return {
    group: t,
    traces: ps,
    band: We,
    hotspots: go,
    lights: {
      front: P,
      back: V,
    },
    tv: tvRoom,
  };
}
var DELTA = {
  edgeZ: -2290,
  farZ: -5e4,
  x0: -8e4,
  x1: 8e4,
  water: -9,
};
function strokeTexture() {
  let e = document.createElement("canvas");
  e.width = 512;
  e.height = 128;
  let n = e.getContext("2d"),
    o = seededRandom(5);
  n.lineCap = "round";
  for (let a = 0; a < 230; a++) {
    let i = o() * 512,
      h = 128 * (0.45 + o() * 0.52),
      l = (o() - 0.5) * 60,
      c = 0.55 + o() * 0.45;
    n.strokeStyle = `rgb(${Math.round(60 * c + o() * 25)},${Math.round(150 * c)},${Math.round(40 * c)})`;
    n.lineWidth = 1.2 + o() * 1.8;
    n.beginPath();
    n.moveTo(i, 128);
    n.quadraticCurveTo(i + l * 0.3, 128 - h * 0.6, i + l, 128 - h);
    n.stroke();
  }
  let r = new THREE.CanvasTexture(e);
  r.colorSpace = THREE.SRGBColorSpace;
  r.wrapS = THREE.RepeatWrapping;
  r.anisotropy = 4;
  return r;
}
function rippleNormal() {
  let t = document.createElement("canvas");
  t.width = 64;
  t.height = 4;
  let e = t.getContext("2d"),
    n = e.createImageData(64, 4);
  for (let r = 0; r < 64; r++) {
    let a = Math.cos((r / 64) * Math.PI * 2 * 4) * 0.6;
    for (let i = 0; i < 4; i++) {
      let h = (i * 64 + r) * 4;
      n.data[h] = 128 + a * 127;
      n.data[h + 1] = 128;
      n.data[h + 2] = 255;
      n.data[h + 3] = 255;
    }
  }
  e.putImageData(n, 0, 0);
  let o = new THREE.CanvasTexture(t);
  o.wrapS = o.wrapT = THREE.RepeatWrapping;
  return o;
}
function stoneTexture() {
  let t = document.createElement("canvas");
  t.width = t.height = 256;
  let e = t.getContext("2d"),
    n = seededRandom(9);
  e.fillStyle = "#8a8276";
  e.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 2600; r++) {
    let a = 90 + n() * 110,
      i = 0.8 + n() * 2.6;
    e.fillStyle = `rgb(${a + 12},${a + 6},${a - 6})`;
    e.beginPath();
    e.ellipse(n() * 256, n() * 256, i, i * (0.6 + n() * 0.4), n() * 3, 0, Math.PI * 2);
    e.fill();
  }
  for (let r = 0; r < 900; r++) {
    e.fillStyle = `rgba(30,26,20,${0.2 + n() * 0.3})`;
    e.fillRect(n() * 256, n() * 256, 1.5, 1.5);
  }
  let o = new THREE.CanvasTexture(t);
  o.colorSpace = THREE.SRGBColorSpace;
  o.wrapS = o.wrapT = THREE.RepeatWrapping;
  o.anisotropy = 4;
  return o;
}
var HILLS = [
    [-4200, 260, 4e3, 0.4],
    [-9e3, 520, 6500, 2.1],
    [-16e3, 900, 9e3, 4],
    [-26e3, 1300, 13e3, 1.2],
    [-4e4, 1800, 17e3, 2.7],
  ],
  hillHeight = (s, t) => s[0] + s[1] * Math.sin(t / s[2] + s[3]);
function waterMaterial(s) {
  let t = new THREE.MeshStandardMaterial({
    color: 16777215,
    roughness: 0.06,
    metalness: 0,
  });
  t.onBeforeCompile = (e) => {
    e.uniforms.time = s;
    e.vertexShader = e.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vFW;`,
      )
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
vFW = (modelMatrix * vec4(transformed, 1.)).xyz;`,
      );
    e.fragmentShader = e.fragmentShader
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
      );
  };
  t.customProgramCacheKey = () => "ricefield";
  return t;
}
function foliageCardMaterial(s) {
  let t = new THREE.MeshStandardMaterial({
    alphaTest: 0.45,
    side: THREE.DoubleSide,
    roughness: 0.8,
    ...s,
  });
  t.onBeforeCompile = (e) => {
    e.vertexShader = e.vertexShader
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
      );
    e.fragmentShader = e.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vLW;`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * hazeSunCol * pow(max(dot(normalize(vLW - cameraPosition), hazeSun), 0.), 4.) * 0.55;`,
      );
  };
  t.customProgramCacheKey = () => "leafy" + (s.map ? "M" : "");
  return t;
}
/* Several shapes, each its own flat color, as one mesh: [geometry, color] pairs. */
function paintedParts(parts) {
  return mergeGeometries(
    parts.map(([g, hex]) => {
      let c = new THREE.Color(hex),
        n = g.attributes.position.count,
        a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) c.toArray(a, i * 3);
      return g.setAttribute("color", new THREE.BufferAttribute(a, 3));
    }),
  );
}
function buildDelta(s) {
  let t = new THREE.Group();
  t.name = "delta";
  let e = seededRandom(404),
    n = {
      value: 0,
    },
    o = DELTA,
    r = new THREE.Matrix4(),
    a = new THREE.Quaternion(),
    i = new THREE.Euler(),
    h = new THREE.Vector3(),
    l = new THREE.Vector3(),
    c = stoneTexture();
  c.repeat.set(16e4 / 220, 260 / 220);
  let u = new THREE.Mesh(
    new THREE.PlaneGeometry(16e4, 260, 64, 1),
    new THREE.MeshStandardMaterial({
      map: c,
      roughness: 0.95,
    }),
  );
  u.rotation.x = -Math.PI / 2;
  u.position.set(0, 0.6, -2090);
  u.receiveShadow = true;
  t.add(u);
  let d = new THREE.Mesh(
    new THREE.PlaneGeometry(16e4, 90, 64, 1),
    new THREE.MeshStandardMaterial({
      color: 3885602,
      roughness: 1,
    }),
  );
  d.rotation.x = -Math.PI / 2 + Math.atan2(-o.water, 70);
  d.position.set(0, o.water / 2, -2255);
  t.add(d);
  let p = new THREE.Mesh(new THREE.PlaneGeometry(o.x1 - o.x0, o.edgeZ - o.farZ, 64, 20), waterMaterial(n));
  p.rotation.x = -Math.PI / 2;
  p.position.set((o.x0 + o.x1) / 2, o.water, (o.edgeZ + o.farZ) / 2);
  t.add(p);
  let f = foliageCardMaterial({
      map: strokeTexture(),
      color: 12109722,
    }),
    m = new THREE.PlaneGeometry(400, 62);
  m.translate(0, 31, 0);
  let b = [];
  for (let v = o.edgeZ - 25; v > o.edgeZ - 1500; v -= 60)
    for (let E = -9e3; E < 9e3; E += 400) {
      if (!(Math.abs(E - 3540) < 380 || e() < 0.04 || e() < Math.max(0, (Math.abs(E - 600) - 5e3) / 4e3) || e() < Math.max(0, (o.edgeZ - 1100 - v) / 400)))
        b.push([E + (e() - 0.5) * 80, v + (e() - 0.5) * 6, 0.8 + e() * 0.35, (e() - 0.5) * 0.06]);
    }
  let S = Math.max(0.5, s.density),
    M = new THREE.InstancedMesh(m, f, b.length),
    g = 0;
  for (let [v, E, w, k] of b) {
    if (!(e() > S || Math.abs(E - hillHeight(HILLS[0], v)) < 90)) {
      i.set(0, k, 0);
      a.setFromEuler(i);
      M.setMatrixAt(g++, r.compose(h.set(v, o.water, E), a, l.set(1, w, 1)));
    }
  }
  M.count = g;
  t.add(M);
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
    for (let q of HILLS) {
      let L = E.length / 3;
      for (let z = 0; z <= A; z++) {
        let G = o.x0 + (o.x1 - o.x0) * (z / A),
          O = hillHeight(q, G),
          N = -((hillHeight(q, G + 10) - O) / 10),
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
    let _ = new THREE.BufferGeometry();
    _.setAttribute("position", new THREE.Float32BufferAttribute(E, 3));
    _.setAttribute("color", new THREE.Float32BufferAttribute(k, 3));
    _.setIndex(w);
    _.computeVertexNormals();
    t.add(
      new THREE.Mesh(
        _,
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.95,
          side: THREE.DoubleSide,
        }),
      ),
    );
  }
  {
    let v = new THREE.MeshStandardMaterial({
        color: 5062449,
        roughness: 0.9,
      }),
      E = new THREE.MeshStandardMaterial({
        color: 10466472,
        roughness: 0.3,
      }),
      w = 3800,
      k = [];
    for (let j = -2600; j > -48e3; j -= 4600) k.push(j + (e() - 0.5) * 300);
    let A = new THREE.CylinderGeometry(10, 14, 900, 8);
    A.translate(0, 450, 0);
    let _ = new THREE.BoxGeometry(220, 12, 14);
    _.translate(0, 840, 0);
    let q = new THREE.CylinderGeometry(3, 4, 16, 6),
      L = new THREE.InstancedMesh(A, v, k.length),
      z = new THREE.InstancedMesh(_, v, k.length),
      G = new THREE.InstancedMesh(q, E, k.length * 3);
    k.forEach((j, P) => {
      i.set((e() - 0.5) * 0.03, 0, (e() - 0.5) * 0.03);
      a.setFromEuler(i);
      L.setMatrixAt(P, r.compose(h.set(w, 0, j), a, l.set(1, 1, 1)));
      z.setMatrixAt(P, r.compose(h.set(w, 0, j), a, l.set(1, 1, 1)));
      for (let V = 0; V < 3; V++) G.setMatrixAt(P * 3 + V, r.compose(h.set(w - 90 + V * 90, 854, j), new THREE.Quaternion(), l.set(1, 1, 1)));
    });
    t.add(L, z, G);
    let O = new THREE.LineBasicMaterial({
      color: 1381135,
    });
    for (let j = 0; j < 3; j++) {
      let P = [];
      for (let V = 0; V < k.length - 1; V++) {
        let Z = k[V],
          st = k[V + 1];
        for (let at = 0; at <= 12; at++) {
          let Tt = at / 12;
          P.push(new THREE.Vector3(w - 90 + j * 90, 862 - Math.sin(Tt * Math.PI) * 60, Z + (st - Z) * Tt));
        }
      }
      t.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(P), O));
    }
    let U = stoneTexture();
    U.repeat.set(300 / 220, 46e3 / 220);
    let N = new THREE.Mesh(
      new THREE.BoxGeometry(300, 60, 46e3),
      new THREE.MeshStandardMaterial({
        map: U,
        roughness: 0.95,
      }),
    );
    N.position.set(w - 260, 8, -25240);
    t.add(N);
  }
  /* four egrets out in the rice, each looking about now and then: one mesh drawn four times */
  let egrets = [
      [300, -3080, 2.4, 1],
      [820, -3260, -0.6, 0.95],
      [-650, -3400, 1.2, 1.05],
      [1900, -4300, 0.4, 1],
    ],
    T = new THREE.InstancedMesh(
      paintedParts([
        [new THREE.SphereGeometry(1, 12, 8).scale(9, 11, 22).rotateX(-0.35).translate(0, 62, 0), 16052972],
        [
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3([
              new THREE.Vector3(0, 66, 14),
              new THREE.Vector3(0, 84, 22),
              new THREE.Vector3(0, 92, 14),
              new THREE.Vector3(0, 104, 22),
            ]),
            12,
            2.6,
            6,
          ),
          16052972,
        ],
        [new THREE.SphereGeometry(4, 10, 8).translate(0, 106, 24), 16052972],
        [new THREE.ConeGeometry(1.3, 14, 6).rotateX(Math.PI / 2 + 0.15).translate(0, 105, 34), 14264618],
        ...[-3, 3].map((v) => [new THREE.CylinderGeometry(0.9, 0.9, 60, 5).translate(v, 30, -2), 1709586]),
      ]),
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.6,
      }),
      egrets.length,
    );
  egrets.forEach(([v, E, w, k], A) => T.setMatrixAt(A, r.compose(h.set(v, o.water, E), a.setFromEuler(i.set(0, w, 0)), l.setScalar(k))));
  T.computeBoundingSphere();
  t.add(T);

  {
    let v = new THREE.MeshStandardMaterial({
        color: 1845782,
        roughness: 1,
        side: THREE.DoubleSide,
      }),
      E = (k, A, _, q, L) => {
        let z = seededRandom(L),
          G = [];
        for (let Z = 0; Z < k; Z += 450 + z() * 700) G.push([Z, 380 + z() * 700, _ + q * (0.45 + z() * 0.55)]);
        let O = s.low ? 170 : 110,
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
              we = Math.abs(st - At) / Yt;
            /* each crown its own outline: some flat-topped, some pointed */
            if (we < 1) at = Math.max(at, Ge * (1 - Math.pow(we, 1.5 + 1.7 * ((At * 0.0137) % 1))));
          }
          at *= 0.93 + 0.14 * z();
          let [Tt, Ct] = A(st);
          if ((N.push(Tt, -60, Ct, Tt, at, Ct), Z < U - 1)) {
            let ht = Z * 2;
            j.push(ht, ht + 2, ht + 1, ht + 1, ht + 2, ht + 3);
          }
        }
        let V = new THREE.BufferGeometry();
        V.setAttribute("position", new THREE.Float32BufferAttribute(N, 3));
        V.setIndex(j);
        V.computeVertexNormals();
        return new THREE.Mesh(V, v);
      },
      w = 32e4;
    t.add(E(w, (k) => [k - w / 2, o.farZ - 600], 900, 1300, 61));
    t.add(E(w, (k) => [k - w / 2, o.farZ - 2600], 1200, 1200, 62));
    t.add(E(4e4, (k) => [26500, -9e3 - k], 800, 1e3, 63));
  }
  {
    let v = new THREE.MeshStandardMaterial({
      color: 13224388,
      metalness: 0.75,
      roughness: 0.38,
      normalMap: rippleNormal(),
      normalScale: new THREE.Vector2(0.6, 0.6),
    });
    v.normalMap.repeat.set(24, 1);
    let E = new THREE.MeshStandardMaterial({
        color: 12105906,
        metalness: 0.7,
        roughness: 0.42,
      }),
      w = new THREE.Group();
    for (let [_, q, L, z] of [
      [0, 0, 460, 980],
      [1060, 120, 460, 980],
      [2120, 40, 460, 980],
      [520, 1050, 320, 720],
      [1580, 1060, 320, 720],
    ]) {
      let G = new THREE.Mesh(new THREE.CylinderGeometry(L, L, z, 28, 1, true), v);
      G.position.set(_, z / 2, q);
      w.add(G);
      let O = new THREE.Mesh(new THREE.ConeGeometry(L * 1.02, L * 0.55, 28), E);
      O.position.set(_, z + L * 0.275, q);
      w.add(O);
    }
    let k = new THREE.Mesh(new THREE.BoxGeometry(160, 3600, 160), E);
    k.position.set(1060, 1800, 620);
    w.add(k);
    let A = new THREE.Mesh(new THREE.BoxGeometry(300, 260, 260), E);
    A.position.set(1060, 3650, 620);
    w.add(A);
    for (let [_, q] of [
      [0, 0],
      [2120, 40],
      [520, 1050],
      [1580, 1060],
    ]) {
      let L = new THREE.Vector3(1060, 3500, 620),
        z = new THREE.Vector3(_, 1150, q),
        G = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, L.distanceTo(z), 6), E);
      G.position.copy(L).lerp(z, 0.5);
      G.lookAt(z);
      G.rotateX(Math.PI / 2);
      w.add(G);
    }
    w.position.set(-21e3, 0, -36e3);
    w.rotation.y = 0.3;
    w.scale.setScalar(1.15);
    t.add(w);
  }
  {
    let v = new THREE.MeshStandardMaterial({
        color: 12897488,
        roughness: 0.5,
        metalness: 0.2,
      }),
      E = new THREE.Group(),
      w = 4200;
    for (let _ = 0; _ < 4; _++) {
      let q = (_ / 4) * Math.PI * 2 + Math.PI / 4,
        L = new THREE.Mesh(new THREE.CylinderGeometry(22, 30, w, 6), v);
      L.position.set(Math.cos(q) * 320, w / 2, Math.sin(q) * 320);
      L.rotation.set(Math.sin(q) * 0.06, 0, -Math.cos(q) * 0.06);
      E.add(L);
    }
    let k = new THREE.Mesh(new THREE.SphereGeometry(560, 24, 16), v);
    k.scale.y = 0.72;
    k.position.y = w + 330;
    E.add(k);
    let A = new THREE.Mesh(new THREE.ConeGeometry(260, 160, 16), v);
    A.position.y = w + 780;
    E.add(A);
    E.position.set(32e3, 0, -82e3);
    t.add(E);
  }
  let R = new THREE.Group();
  {
    let v = 15250716;
    R.add(
      new THREE.Mesh(
        paintedParts([
          [new THREE.CylinderGeometry(55, 30, 900, 10).rotateZ(Math.PI / 2), v],
          [new THREE.BoxGeometry(260, 14, 1600).translate(120, -20, 0), v],
          [new THREE.BoxGeometry(140, 10, 520).translate(-400, 10, 0), v],
          [new THREE.BoxGeometry(150, 190, 10).translate(-410, 100, 0), v],
          [new THREE.SphereGeometry(55, 10, 8).scale(1.4, 0.9, 0.8).translate(40, 60, 0), 2236962],
        ]),
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.45,
          metalness: 0.1,
        }),
      ),
    );
    let L = new THREE.Mesh(
      new THREE.CircleGeometry(130, 16),
      new THREE.MeshBasicMaterial({
        color: 3355443,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    L.rotation.y = Math.PI / 2;
    L.position.x = 460;
    R.add(L);
  }
  R.visible = false;
  t.add(R);
  for (let v of [t])
    v.traverse((E) => {
      if (E.isMesh) E.userData.noOcclude = true;
    });
  for (let v of [T, R])
    v.traverse((E) => {
      if (E.isMesh) E.userData.dynamic = true;
    });
  return {
    group: t,
    time: n,
    update(v, E) {
      n.value = E;
      let w = (v - 0.33) / 0.15;
      if (((R.visible = w > 0 && w < 1), R.visible)) {
        let k = 6e4 - w * 12e4;
        R.position.set(k, 1700 - Math.sin(w * Math.PI) * 900, -12e3 - Math.sin(w * Math.PI) * 2500);
        R.rotation.set(0, Math.PI, 0.18 * Math.sin(w * Math.PI * 2));
      }
      for (let k = 0; k < egrets.length; k++) {
        let [A, _, q, L] = egrets[k];
        i.set(0, q + Math.sin(E * 0.3 + A) * 0.15, 0);
        T.setMatrixAt(k, r.compose(h.set(A, o.water, _), a.setFromEuler(i), l.setScalar(L)));
      }
      T.instanceMatrix.needsUpdate = true;
    },
  };
}
/* ---------- Trees, shrubs and the street ----------
   Every leaf in the yard comes from one small picture painted here (nothing is downloaded): sprays
   of leaves on their twigs, sixteen to the sheet, growing up from the bottom edge of their square.
   Trees are grown limb by limb and their sprays hang where the twigs end, so the crowns have real
   gaps in them. Everything is merged: the trees are two meshes a side, the shrubs one. */
var LEAVES = {
  willow: [0, 1, 13],
  broad: [2, 3, 15],
  pine: [4, 5],
  box: [6, 7],
  myrtle: [8],
  bloom: 9,
  shoot: 10,
  drey: 11,
  solid: 12,
  fallen: 14,
};
function foliageAtlas(size) {
  let cv = document.createElement("canvas");
  cv.width = cv.height = size;
  let g = cv.getContext("2d"),
    c = size / 4,
    r = seededRandom(77),
    ink = (rgb, k) => `rgb(${rgb.map((v) => Math.min(255, Math.round(v * k))).join()})`,
    /* one leaf, stem end at x, y, pointing along a */
    leaf = (x, y, a, len, wid, fill, star) => {
      g.save();
      g.translate(x, y);
      g.rotate(a);
      g.fillStyle = fill;
      g.beginPath();
      g.moveTo(0, 0);
      if (star)
        for (let k = 0; k < 9; k++) {
          let d = len * (k % 2 ? 0.27 : 0.66 - 0.05 * Math.abs(k - 4));
          g.lineTo(len * 0.34 + Math.cos((k - 4) * 0.52) * d, Math.sin((k - 4) * 0.52) * d);
        }
      else {
        g.quadraticCurveTo(len * 0.42, wid, len, 0);
        g.quadraticCurveTo(len * 0.42, -wid, 0, 0);
      }
      g.fill();
      g.restore();
    },
    /* draw in one square of the sheet, in units of its side */
    cell = (i, draw) => {
      g.save();
      g.beginPath();
      g.rect((i % 4) * c + 2, Math.floor(i / 4) * c + 2, c - 4, c - 4);
      g.clip();
      g.translate((i % 4) * c, Math.floor(i / 4) * c);
      g.scale(c, c);
      g.lineCap = "round";
      draw();
      g.restore();
    },
    /* a main stem with side twigs on alternate sides, leaves along each: a darker layer first,
       then the lit one over it */
    spray = (i, { rgb, twigs = 10, leaves = 8, len, wid, star = false, spread = 0.95, reach = 0.44, height = 0.6, droop = 0 }) =>
      cell(i, () => {
        let bend = (r() - 0.5) * 0.16;
        g.strokeStyle = "#372d21";
        for (let layer = 0; layer < 2; layer++) {
          g.lineWidth = 0.012;
          g.beginPath();
          g.moveTo(0.5, 0.99);
          g.quadraticCurveTo(0.5, 0.6, 0.5 + bend, 0.98 - height);
          g.stroke();
          for (let k = 0; k < twigs; k++) {
            let t = 0.06 + (0.94 * (k + r() * 0.5)) / twigs,
              side = (k + layer) % 2 ? 1 : -1,
              x = 0.5 + bend * t * t,
              y = 0.98 - height * t,
              a = -Math.PI / 2 + side * (spread * (1 - 0.45 * t) + (r() - 0.5) * 0.35),
              L = reach * (1 - 0.5 * t) * (0.7 + r() * 0.5),
              ex = x + Math.cos(a) * L,
              ey = y + Math.sin(a) * L + droop * L;
            g.lineWidth = 0.007;
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(ex, ey);
            g.stroke();
            for (let n = 0; n <= leaves; n++) {
              let s = 0.12 + (0.88 * n) / leaves,
                turn = n === leaves ? 0 : (n % 2 ? 1 : -1) * (0.55 + r() * 0.5),
                size = len * (0.75 + r() * 0.45),
                k2 = layer ? 0.84 + r() * 0.34 : 0.5 + r() * 0.26;
              leaf(x + (ex - x) * s, y + (ey - y) * s, a + turn + droop * 0.6 * side, size, (wid * size) / len, ink(rgb, k2), star);
            }
          }
        }
      });
  let willow = { rgb: [88, 112, 54], twigs: 11, leaves: 9, len: 0.135, wid: 0.036, reach: 0.42 },
    broad = { rgb: [84, 114, 52], twigs: 9, leaves: 6, len: 0.128, wid: 0, star: true, reach: 0.42 },
    box = { rgb: [62, 92, 44], twigs: 12, leaves: 9, len: 0.082, wid: 0.064, reach: 0.4 };
  spray(0, willow);
  spray(1, willow);
  spray(13, { ...willow, spread: 0.7, droop: 0.35 });
  spray(2, broad);
  spray(3, broad);
  spray(15, { ...broad, twigs: 7, spread: 1.15 });
  spray(6, box);
  spray(7, box);
  spray(8, { rgb: [82, 110, 56], twigs: 9, leaves: 7, len: 0.13, wid: 0.09, reach: 0.4 });
  spray(LEAVES.shoot, { rgb: [106, 134, 64], twigs: 5, leaves: 5, len: 0.13, wid: 0.095, reach: 0.24, spread: 0.7, height: 0.72 });
  /* loblolly pine: long needles in brushes along the last foot of each branch */
  for (let i of LEAVES.pine)
    cell(i, () => {
      let brush = (x, y, a) => {
        for (let n = 0; n < 46; n++) {
          let b = a + (r() - 0.5) * 2.7,
            L = 0.17 + r() * 0.11;
          g.strokeStyle = ink([74, 98, 58], 0.5 + r() * 0.65);
          g.lineWidth = 0.0085;
          g.beginPath();
          g.moveTo(x, y);
          g.quadraticCurveTo(x + Math.cos(b) * L * 0.6, y + Math.sin(b) * L * 0.6, x + Math.cos(b) * L, y + Math.sin(b) * L + 0.02);
          g.stroke();
        }
      };
      g.strokeStyle = "#3c2c20";
      g.lineWidth = 0.022;
      g.beginPath();
      g.moveTo(0.5, 0.99);
      g.lineTo(0.5, 0.3);
      g.stroke();
      for (let k = 0; k < 7; k++) {
        let t = k / 6,
          side = k % 2 ? 1 : -1;
        brush(0.5 + side * (0.24 - 0.17 * t) * (0.7 + r() * 0.5), 0.76 - t * 0.5, -Math.PI / 2 + side * (0.8 - t * 0.6));
      }
    });
  /* a crape myrtle bloom: a loose cone of crinkled petals over a few leaves */
  cell(LEAVES.bloom, () => {
    for (let n = 0; n < 16; n++) leaf(0.5, 0.9 - r() * 0.2, -Math.PI / 2 + (r() - 0.5) * 2.8, 0.2 + r() * 0.1, 0.11, ink([82, 110, 56], 0.6 + r() * 0.5));
    for (let n = 0; n < 210; n++) {
      let t = Math.pow(r(), 0.8),
        w = 0.3 * (1 - t * 0.85) * Math.min(1, 0.4 + t * 5),
        q = 0.017 + r() * 0.02;
      g.fillStyle = ink([200, 88, 122], 0.6 + 0.35 * (n / 210) + r() * 0.2);
      g.beginPath();
      g.arc(0.5 + (r() + r() - 1) * w, 0.78 - t * 0.68, q, 0, 6.3);
      g.fill();
    }
  });
  /* a squirrel's nest: last year's leaves wedged in a fork */
  cell(LEAVES.drey, () => {
    for (let n = 0; n < 150; n++) {
      let a = r() * 6.28,
        d = r() * 0.33;
      leaf(0.5 + Math.cos(a) * d, 0.52 + Math.sin(a) * d * 0.8, a + (r() - 0.5) * 2, 0.16, 0.075, ink([88, 68, 46], 0.45 + r() * 0.65));
    }
  });
  /* the inside of a clipped shrub: leaves all the way across, no gaps */
  cell(LEAVES.solid, () => {
    g.fillStyle = ink([40, 58, 30], 0.6);
    g.fillRect(0, 0, 1, 1);
    for (let n = 0; n < 520; n++) leaf(r(), r(), r() * 6.28, 0.085, 0.068, ink([60, 88, 43], 0.32 + 0.62 * (n / 520) + r() * 0.14));
  });
  /* one fallen leaf */
  cell(LEAVES.fallen, () => {
    leaf(0.5, 0.96, -Math.PI / 2, 0.9, 0.62, "rgb(122,86,46)");
    leaf(0.52, 0.9, -Math.PI / 2, 0.78, 0.3, "rgb(142,104,58)");
    g.strokeStyle = "rgb(84,56,30)";
    g.lineWidth = 0.018;
    g.beginPath();
    g.moveTo(0.5, 0.99);
    g.lineTo(0.5, 0.12);
    for (let k = 0; k < 5; k++) {
      let y = 0.8 - k * 0.13;
      g.moveTo(0.36, y - 0.1);
      g.lineTo(0.5, y);
      g.lineTo(0.64, y - 0.1);
    }
    g.stroke();
  });
  let t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
/* A growing pile of leaf sprays: one flat card each, packed small (24 bytes a corner). lit holds, per
   corner, tone, warmth, how much open sky the spray sees and how much of the low sun reaches it. */
var LeafPile = class {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.uv = [];
    this.lit = [];
    this.count = 0;
  }
  card(b, side, up, w, h, n, cell, tone, warm, sky = 1, sun = 1) {
    let cu = cell % 4,
      cv = 3 - Math.floor(cell / 4);
    for (let k = 0; k < 4; k++) {
      let a = (k & 1) - 0.5,
        v = k >> 1,
        nx = n.x + side.x * a * 0.8 + up.x * (v - 0.4) * 0.6,
        ny = n.y + side.y * a * 0.8 + up.y * (v - 0.4) * 0.6,
        nz = n.z + side.z * a * 0.8 + up.z * (v - 0.4) * 0.6,
        l = 127 / (Math.hypot(nx, ny, nz) || 1);
      this.pos.push(b.x + side.x * a * w + up.x * v * h, b.y + side.y * a * w + up.y * v * h, b.z + side.z * a * w + up.z * v * h);
      this.nor.push(nx * l, ny * l, nz * l, 0);
      this.uv.push(((cu + 0.02 + (a + 0.5) * 0.96) / 4) * 65535, ((cv + 0.02 + v * 0.96) / 4) * 65535);
      this.lit.push(tone * 255, warm * 255, sky * 255, sun * 255);
    }
    this.count++;
  }
  /* a piece of surface between four corners, each [place, normal, sky], filled from the middle of one square */
  patch(p, cell, tone) {
    for (let k = 0; k < 4; k++) {
      let [at, n, sky] = p[k];
      this.pos.push(at.x, at.y, at.z);
      this.nor.push(n.x * 127, n.y * 127, n.z * 127, 0);
      this.uv.push((((cell % 4) + 0.2 + (k & 1) * 0.6) / 4) * 65535, ((3 - Math.floor(cell / 4) + 0.2 + (k >> 1) * 0.6) / 4) * 65535);
      this.lit.push(tone * 255, 30, sky * 255, sky * 255);
    }
    this.count++;
  }
  /* What the leaves of one tree hide from each other: count the leaf area in a coarse grid, then walk
     out of it from every corner, up and to four sides for the sky and toward the low sun. */
  shade(from, cell) {
    let P = this.pos,
      lo = [1e9, 1e9, 1e9],
      hi = [-1e9, -1e9, -1e9];
    for (let i = from * 12; i < P.length; i++) {
      lo[i % 3] = Math.min(lo[i % 3], P[i]);
      hi[i % 3] = Math.max(hi[i % 3], P[i]);
    }
    let N = [0, 1, 2].map((k) => Math.ceil((hi[k] - lo[k]) / cell) + 1),
      grid = new Float32Array(N[0] * N[1] * N[2]),
      at = (x, y, z) => {
        let i = Math.floor((x - lo[0]) / cell),
          j = Math.floor((y - lo[1]) / cell),
          k = Math.floor((z - lo[2]) / cell);
        return i < 0 || j < 0 || k < 0 || i >= N[0] || j >= N[1] || k >= N[2] ? -1 : i + N[0] * (j + N[1] * k);
      },
      walk = (x, y, z, dx, dy, dz, steps) => {
        let sum = 0;
        for (let s = 1; s <= steps; s++) {
          let i = at(x + dx * cell * s, y + dy * cell * s, z + dz * cell * s);
          if (i < 0) break;
          sum += grid[i];
        }
        return sum;
      };
    for (let c = from; c < this.count; c++) {
      let i = c * 12,
        w = Math.hypot(P[i + 3] - P[i], P[i + 4] - P[i + 1], P[i + 5] - P[i + 2]),
        h = Math.hypot(P[i + 6] - P[i], P[i + 7] - P[i + 1], P[i + 8] - P[i + 2]),
        k = at((P[i] + P[i + 9]) / 2, (P[i + 1] + P[i + 10]) / 2, (P[i + 2] + P[i + 11]) / 2);
      if (k >= 0) grid[k] += (w * h * 0.5) / (cell * cell);
    }
    for (let i = from * 12, l = from * 16; i < P.length; i += 3, l += 4) {
      let x = P[i],
        y = P[i + 1],
        z = P[i + 2],
        open = Math.exp(-0.34 * walk(x, y, z, 0, 1, 0, 5)) * 0.4;
      for (let [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) open += Math.exp(-0.34 * walk(x, y, z, dx * 0.85, 0.35, dz * 0.85, 5)) * 0.15;
      this.lit[l + 2] = 255 * open;
      this.lit[l + 3] = 255 * Math.exp(-0.3 * walk(x, y, z, SUN_AZIMUTH.x, 0.04, SUN_AZIMUTH.z, 7));
    }
  }
  mesh(mat) {
    let g = new THREE.BufferGeometry(),
      n = this.count,
      ix = new (n * 4 > 65535 ? Uint32Array : Uint16Array)(n * 6);
    for (let c = 0; c < n; c++) ix.set([c * 4, c * 4 + 1, c * 4 + 2, c * 4 + 2, c * 4 + 1, c * 4 + 3], c * 6);
    g.setIndex(new THREE.BufferAttribute(ix, 1));
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.pos), 3));
    g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(this.nor), 4, true));
    g.setAttribute("uv", new THREE.BufferAttribute(new Uint16Array(this.uv), 2, true));
    g.setAttribute("aLit", new THREE.BufferAttribute(new Uint8Array(this.lit), 4, true));
    let m = new THREE.Mesh(g, mat);
    m.castShadow = true;
    return m;
  }
};
/* Trunks and limbs: tapered tubes through a list of points, all in one mesh. */
var WoodPile = class {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.uv = [];
    this.lit = [];
    this.idx = [];
  }
  /* lobes: how far the first rings swell into root buttresses. bark: how much of the bark photo shows */
  tube(pts, radii, sides, rgb, { lobes = 0, phase = 0, bark = 1 } = {}) {
    let first = this.pos.length / 3,
      T = new THREE.Vector3(),
      A = new THREE.Vector3(),
      B = new THREE.Vector3(),
      whole = new THREE.Vector3().subVectors(pts[pts.length - 1], pts[0]).normalize(),
      ref = Math.abs(whole.y) > 0.8 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0),
      v = 0,
      wraps = Math.max(1, Math.round((6.28 * radii[0]) / 70));
    for (let i = 0; i < pts.length; i++) {
      T.subVectors(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]).normalize();
      A.crossVectors(T, ref).normalize();
      B.crossVectors(T, A);
      if (i) v += pts[i].distanceTo(pts[i - 1]) / 70;
      let swell = lobes * Math.max(0, 1 - i / 3);
      for (let k = 0; k <= sides; k++) {
        let a = (k / sides) * Math.PI * 2,
          cs = Math.cos(a),
          sn = Math.sin(a),
          R = radii[i] * (1 + swell * Math.cos(a * 4 + phase));
        this.pos.push(pts[i].x + (A.x * cs + B.x * sn) * R, pts[i].y + (A.y * cs + B.y * sn) * R, pts[i].z + (A.z * cs + B.z * sn) * R);
        this.nor.push((A.x * cs + B.x * sn) * 127, (A.y * cs + B.y * sn) * 127, (A.z * cs + B.z * sn) * 127, 0);
        this.uv.push((k / sides) * wraps, v);
        for (let c of rgb) this.lit.push(Math.sqrt(c) * 255);
        this.lit.push(255 * bark);
        if (i && k < sides) {
          let q = first + i * (sides + 1) + k,
            p = q - sides - 1;
          this.idx.push(p, q, p + 1, p + 1, q, q + 1);
        }
      }
    }
  }
  mesh(mat) {
    let g = new THREE.BufferGeometry();
    g.setIndex(this.idx);
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.pos), 3));
    g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(this.nor), 4, true));
    g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(this.uv), 2));
    g.setAttribute("aLit", new THREE.BufferAttribute(new Uint8Array(this.lit), 4, true));
    let m = new THREE.Mesh(g, mat);
    m.castShadow = true;
    return m;
  }
};
/* How each kind of tree grows, in centimeters at scale 1. top: height; clear: bare trunk below the
   first limb; lead: how far up the trunk runs before it breaks into limbs; wide: longest reach;
   env: reach by height; rise: how steeply limbs climb; bow: 0 out then up, 1 up then out. */
var SPECIES = {
    /* willow oak: the tall, fine-leaved shade tree of the older streets here */
    willow: { cells: LEAVES.willow, bark: [0.105, 0.09, 0.076], top: 800, clear: 225, lead: 0.8, girth: 22, wide: 300, limbs: 24, sub: 5, leafs: 6, card: 96, bow: 0.72, droop: 0.24, twig: 0.12, bare: 0.24, env: (u) => Math.pow(Math.sin(Math.PI * (0.2 + 0.72 * u)), 0.75), rise: (u) => 0.02 + 0.85 * u + 0.6 * u * u },
    /* white or post oak: low, heavy limbs, broad and open */
    oak: { cells: LEAVES.broad, bark: [0.12, 0.105, 0.088], top: 780, clear: 240, lead: 0.62, girth: 26, wide: 345, limbs: 18, sub: 5, leafs: 6, card: 104, bow: 0.3, droop: 0, twig: 0.3, bare: 0.28, env: (u) => (0.78 + 0.22 * Math.sin(Math.PI * Math.min(1, u * 1.6))) * (1 - 0.55 * u * u), rise: (u) => 0.14 + 0.7 * u + 1.2 * u * u },
    /* sweetgum: one straight leader, a tall cone */
    gum: { cells: LEAVES.broad, bark: [0.1, 0.086, 0.074], top: 830, clear: 210, lead: 0.97, girth: 18, wide: 205, limbs: 28, sub: 4, leafs: 5, card: 90, bow: 0.4, droop: 0.05, twig: 0.15, bare: 0.25, env: (u) => (1 - 0.84 * u) * (0.72 + 0.28 * Math.min(1, u * 5)), rise: (u) => 0.28 + 0.3 * u },
    /* loblolly pine: a long bare pole, needles in clumps at the ends of the limbs */
    pine: { cells: LEAVES.pine, bark: [0.13, 0.08, 0.055], top: 960, clear: 500, lead: 0.98, girth: 16, wide: 185, limbs: 24, sub: 4, leafs: 4, card: 100, bow: 0.15, droop: 0, twig: 0.35, bare: 0.5, env: (u) => (0.8 + 0.2 * Math.sin(u * 9)) * (1 - 0.68 * u), rise: (u) => 0.05 + 0.45 * u },
  },
  /* the kind of each of the yard's TREES, in their order; the two by the road are limbed up high */
  TREE_KINDS = [
    SPECIES.willow,
    SPECIES.gum,
    SPECIES.oak,
    SPECIES.gum,
    SPECIES.pine,
    SPECIES.pine,
    SPECIES.oak,
    SPECIES.willow,
    { ...SPECIES.gum, clear: 420, wide: 215 },
    { ...SPECIES.oak, clear: 400, wide: 270, rise: (u) => 0.4 + 0.5 * u + 0.8 * u * u },
  ];
/* detail 0 (low tier) to 2 (computers); far: a street tree nobody gets near, a fraction of the leaves */
function growTree(wood, leaves, [x, z, B], sp, seed, detail, far = false) {
  let r = seededRandom(seed),
    V = (a, b, c) => new THREE.Vector3(a, b, c),
    Y = V(0, 1, 0),
    from = leaves.count,
    H = sp.top * B,
    clear = sp.clear * B,
    lead = H * sp.lead,
    ph = r() * 6.28,
    lx = (r() - 0.5) * 0.07 * H,
    lz = (r() - 0.5) * 0.07 * H,
    axis = (y) => {
      let t = y / H;
      return V(x + lx * t * t + Math.sin(t * 5 + ph) * 0.011 * H * Math.min(1, t * 4), y, z + lz * t * t + Math.cos(t * 4.3 + ph) * 0.011 * H * Math.min(1, t * 4));
    },
    girth = (y) => sp.girth * B * Math.pow(Math.max(0.02, 1 - y / (lead * 1.03)), 0.62),
    spare = far ? 0.45 : [0.75, 0.9, 1][detail],
    limbs = Math.round(sp.limbs * spare),
    subs = far ? 2 : detail ? sp.sub : sp.sub - 1,
    leafs = far ? 3 : [sp.leafs - 2, sp.leafs - 1, sp.leafs][detail],
    size = sp.card * Math.pow(B, 0.7) * (far ? 1.7 : [1.22, 1.06, 0.94][detail]),
    C = V(x, (clear + H) / 2, z),
    n = V(0, 0, 0),
    side = V(0, 0, 0),
    up = V(0, 0, 0),
    b = V(0, 0, 0),
    spray = (p, dir, k = 1) => {
      let s = size * k * (0.78 + r() * 0.44);
      up.set(dir.x * 0.85 + (r() - 0.5) * 0.9, dir.y * 0.85 + 0.1 - sp.droop + (r() - 0.5) * 0.7, dir.z * 0.85 + (r() - 0.5) * 0.9).normalize();
      side.set(r() - 0.5, r() - 0.5, r() - 0.5).cross(up).normalize();
      n.set((p.x - C.x) / (sp.wide * B), (p.y - C.y) / ((H - clear) * 0.55) + 0.2, (p.z - C.z) / (sp.wide * B)).normalize().multiplyScalar(0.8).addScaledVector(dir, 0.35);
      b.copy(p).addScaledVector(up, -s * 0.42);
      leaves.card(b, side, up, s, s, n, sp.cells[Math.floor(r() * sp.cells.length)], 0.32 + r() * 0.4, r() * r() * 0.5);
    };
  {
    let hs = [0, 0.012, 0.035, 0.09],
      flare = [1.75, 1.36, 1.12, 1],
      steps = far ? 3 : 6;
    for (let k = 1; k <= steps; k++) hs.push(0.09 + ((sp.lead - 0.09) * k) / steps);
    wood.tube(
      hs.map((h) => axis(h * H)),
      hs.map((h, i) => girth(h * H) * (flare[i] ?? 1)),
      far ? 5 : detail ? 10 : 7,
      sp.bark,
      { lobes: far ? 0 : 0.16, phase: ph },
    );
  }
  for (let i = 0; i < limbs; i++) {
    let u = Math.pow((i + r() * 0.8) / limbs, 0.9),
      a = i * 2.39996 + ph + (r() - 0.5) * 0.8,
      y0 = lerp(clear, lead * 0.98, u),
      /* one side always gets more light than the other, and now and then a limb came down in a storm */
      reach = sp.env(u) * sp.wide * B * (0.78 + r() * 0.38) * (1 + 0.16 * Math.cos(a - ph)) * (r() < 0.12 ? 0.5 : 1),
      y1 = Math.min(H, y0 + reach * sp.rise(u)) + (r() - 0.5) * 0.05 * H,
      ca = Math.cos(a),
      sa = Math.sin(a),
      p0 = axis(y0),
      p1 = V(p0.x + ca * reach * 0.45, lerp(y0, y1, sp.bow), p0.z + sa * reach * 0.45),
      p2 = V(p0.x + ca * reach, y1, p0.z + sa * reach),
      along = (t) => p0.clone().multiplyScalar((1 - t) * (1 - t)).addScaledVector(p1, 2 * t * (1 - t)).addScaledVector(p2, t * t),
      R = Math.max(2.6 * B, girth(y0) * (0.62 - 0.12 * u)),
      segs = far ? 2 : detail ? 4 : 3,
      pts = [],
      radii = [];
    for (let k = 0; k <= segs; k++) {
      let t = k / segs,
        p = along(t);
      if (k && k < segs) p.add(V((r() - 0.5) * 0.09 * reach, (r() - 0.5) * 0.07 * reach, (r() - 0.5) * 0.09 * reach));
      pts.push(p);
      radii.push(R * (1 - 0.82 * t) + 0.5 * B);
    }
    wood.tube(pts, radii, far || !detail ? 4 : 6, sp.bark.map((c) => c * 0.7));
    let point = (t) => {
      let k = Math.min(segs - 1, Math.floor(t * segs));
      return pts[k].clone().lerp(pts[k + 1], t * segs - k);
    };
    for (let j = 0; j < subs; j++) {
      let t = sp.bare + (0.97 - sp.bare) * ((j + r() * 0.7) / subs),
        p = point(t),
        T = point(Math.min(1, t + 0.12)).sub(point(Math.max(0, t - 0.12))).normalize(),
        lat = T.clone().cross(Y).normalize().multiplyScalar(j % 2 ? 1 : -1),
        dir = T.clone().multiplyScalar(0.6).addScaledVector(lat, 0.6 + r() * 0.35).addScaledVector(Y, sp.twig + (r() - 0.5) * 1.1).normalize(),
        L = Math.max(48 * B, reach * (0.52 - 0.26 * t) * (0.75 + r() * 0.5)),
        end = p.clone().addScaledVector(dir, L);
      end.y -= sp.droop * L * 0.35;
      if (!far && (detail || j < 1)) wood.tube([p, p.clone().lerp(end, 0.55).addScaledVector(Y, L * 0.05), end], [radii[segs] + (R - radii[segs]) * (1 - t) * 0.55, 1.5 * B, 0.6 * B], detail > 1 ? 4 : 3, sp.bark.map((c) => c * 0.55));
      for (let k = 0; k < leafs; k++) spray(p.clone().lerp(end, 0.3 + (0.78 * (k + r() * 0.8)) / leafs), dir);
    }
    let tip = point(1),
      T = tip.clone().sub(point(0.7)).normalize();
    for (let k = 0; k < (far ? 2 : 3); k++) spray(tip.clone().addScaledVector(T, (k - 1) * size * 0.3), T);
  }
  if (!far && sp === SPECIES.willow) {
    /* a squirrel's nest, wedged where two high limbs leave the trunk */
    let p = axis(lead * 0.9);
    for (let k = 0; k < 3; k++) {
      let a = (k / 3) * Math.PI;
      leaves.card(V(p.x + 16 * B, p.y - 24 * B, p.z), V(Math.cos(a), 0, Math.sin(a)), Y, 64 * B, 52 * B, V(0, 0.6, 0), LEAVES.drey, 0.25, 0.2);
    }
  }
  leaves.shade(from, 62 * B);
}
/* Crape myrtle: a vase of smooth, bare trunks from one root, leafing out and blooming at the top. */
function growMyrtle(wood, leaves, [x, z, B], seed, detail) {
  let r = seededRandom(seed),
    V = (a, b, c) => new THREE.Vector3(x + a * B, b * B, z + c * B),
    from = leaves.count,
    Y = new THREE.Vector3(0, 1, 0),
    n = new THREE.Vector3(),
    side = new THREE.Vector3(),
    up = new THREE.Vector3(),
    size = (detail ? 46 : 60) * B,
    tan = [0.2, 0.135, 0.085];
  for (let T = 0; T < 7; T++) {
    let a = (T / 7) * 6.28 + r() * 0.5,
      out = 24 + r() * 12,
      w = 62 + r() * 30,
      ring = (d, y, o = 0) => V(Math.cos(a + o) * d, y, Math.sin(a + o) * d),
      fork = ring(w, 215 + r() * 30, 0.15);
    wood.tube([ring(6 + r() * 6, -4), ring(out * 0.7, 60), ring(out, 120), fork], [5.4 * B, 4.6 * B, 4 * B, 3.2 * B], detail ? 7 : 5, tan, { bark: 0 });
    for (let o of [-0.42, 0.02, 0.4]) {
      let end = ring(w + 30 + r() * 62, 318 + r() * 78, o + (r() - 0.5) * 0.2),
        mid = fork.clone().lerp(end, 0.5).addScaledVector(Y, 14 * B);
      wood.tube([fork, mid, end], [2.7 * B, 1.9 * B, 1 * B], detail ? 5 : 4, tan, { bark: 0 });
      let cards = detail ? 13 : 8;
      for (let k = 0; k <= cards; k++) {
        let bloom = k === cards || (k === cards - 1 && r() < 0.5),
          p = bloom ? end.clone() : mid.clone().lerp(end, 0.25 + 0.8 * r()),
          s = size * (bloom ? 0.85 : 0.8 + r() * 0.5);
        up.subVectors(end, fork).normalize().multiplyScalar(0.7).add(n.set((r() - 0.5) * 1.1, bloom ? 0.7 : (r() - 0.35) * 0.9, (r() - 0.5) * 1.1)).normalize();
        side.set(r() - 0.5, r() - 0.5, r() - 0.5).cross(up).normalize();
        n.set((p.x - x) / (150 * B), (p.y - 300 * B) / (90 * B), (p.z - z) / (150 * B)).normalize();
        if (!bloom) p.add(side.clone().multiplyScalar((r() - 0.5) * 60 * B));
        leaves.card(p, side, up, s * (bloom ? 0.8 : 1), s, n, bloom ? LEAVES.bloom : LEAVES.myrtle[0], 0.4 + r() * 0.35, bloom ? 0 : r() * 0.3);
      }
    }
  }
  leaves.shade(from, 38 * B);
}
/* Wind in the leaves: the gust fronts that bend the grass and cross the lawn (grassPatch, lawnMaterial)
   reach the shrubs and crowns too, on the same clock, which stops under reduced motion. */
var leafWind = `
uniform float lawnWind;
float leafGust(vec2 p) { return pow(max(sin(p.y * 0.0042 - p.x * 0.0013 + lawnWind * 0.85), 0.), 5.) * (0.6 + 0.4 * sin(lawnWind * 0.31 + p.x * 0.003)); }
vec3 leafLean(vec3 p, float gust) {
  float flex = clamp((p.y - 60.) / 1000., 0., 1.);
  float sway = 0.45 * sin(lawnWind * 0.9 + p.x * 0.0021 + p.z * 0.0017) + 0.25 * sin(lawnWind * 1.7 + p.x * 0.005) + 1.3 * gust;
  return vec3(sway * 3., 0., -sway * 11.) * flex;
}`,
  /* Only the lights that reach a tree out in the yard: the low sun and the sky. The porch lamps and
     the film light stop short of them, so far foliage skips those sums. */
  farLights = `
vec3 geometryPosition = - vViewPosition, geometryNormal = normal, geometryViewDir = normalize( vViewPosition ), geometryClearcoatNormal = vec3( 0. );
IncidentLight directLight;
#if NUM_DIR_LIGHTS > 0
  directLight.direction = directionalLights[ 0 ].direction;
  directLight.color = directionalLights[ 0 ].color;
  directLight.visible = true;
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
vec3 iblIrradiance = vec3( 0. ), irradiance = getAmbientLightIrradiance( ambientLightColor );
#if NUM_HEMI_LIGHTS > 0
  irradiance += getHemisphereLightIrradiance( hemisphereLights[ 0 ], geometryNormal );
#endif`;
/* far: the trees (cheap light, big sway). Otherwise the shrubs: full light, baked ambient, small sway. */
function leafMaterial(atlas, q, far) {
  let m = new (far ? THREE.MeshLambertMaterial : THREE.MeshStandardMaterial)({
    map: atlas,
    alphaTest: 0.42,
    alphaToCoverage: q.samples > 0,
    side: THREE.DoubleSide,
  });
  if (!far) m.roughness = 0.62;
  m.onBeforeCompile = (s) => {
    s.uniforms.lawnWind = lawnWind;
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>\nattribute vec4 aLit; varying vec4 vLit; varying vec3 vLeafW; varying float vGust;${leafWind}`)
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vLit = aLit; vLeafW = position; vGust = leafGust(position.xz);
        { float fl = lawnWind * 3.1 + dot(position, vec3(0.05, 0.031, 0.067));
          transformed += leafLean(position, vGust) ${far ? "+ vec3(sin(fl), sin(fl * 1.3 + 1.), 0.) * (0.8 + 2.4 * vGust)" : "* 2.2 + vec3(sin(fl), 0., cos(fl * 0.9)) * (0.12 + 0.5 * vGust) * smoothstep(8., 70., position.y)"}; }`,
      );
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec4 vLit; varying vec3 vLeafW; varying float vGust;")
      .replace(
        "#include <map_fragment>",
        `{ // the sheet is clear between the leaves, so its average colour is already weighted by cover: divide
          // that out. Farther mips thin the leaves; give the cover back so crowns do not go bald with distance
          vec4 lf = texture2D(map, vMapUv);
          vec2 lx = dFdx(vMapUv) * ${atlas.image.width.toFixed(1)}, ly = dFdy(vMapUv) * ${atlas.image.width.toFixed(1)};
          float lod = max(0., 0.5 * log2(max(dot(lx, lx), dot(ly, ly)) + 1e-6));
          diffuseColor.rgb = min(lf.rgb / max(lf.a, 0.05), vec3(1.)) * (0.55 + 0.9 * vLit.x) * ${far ? "vec3(0.46, 0.48, 0.52)" : "vec3(0.62, 0.64, 0.7)"};
          diffuseColor.rgb *= mix(vec3(0.94, 1., 0.98), vec3(1.3, 1.1, 0.62), vLit.y);
          diffuseColor.a = lf.a * (1. + 0.12 * lod); }
        // a gust turns the leaves over and shows their paler undersides
        diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)) * vec3(1.45, 1.6, 1.2), vGust * ${far ? "0.5" : "0.28"} * vLit.z);`,
      )
      .replace("#include <normal_fragment_begin>", "float faceDirection = 1.; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;")
      .replace(
        "#include <aomap_fragment>",
        `#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= ${far ? "0.1 + 1.25 * vLit.z" : "0.06 + 0.94 * vLit.z"};
        reflectedLight.directDiffuse *= ${far ? "vLit.w" : "0.15 + 0.85 * vLit.z"};
        ${far ? "" : "reflectedLight.indirectSpecular *= 0.4 * vLit.z; reflectedLight.directSpecular *= vLit.z * vLit.z;"}
        { // the afterglow coming through the thin edge of the leaves
          float thru = pow(max(dot(normalize(vLeafW - cameraPosition), hazeSun), 0.), 4.) * vLit.w * vLit.w;
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1.2, 1.1, 0.55) * hazeSunCol * thru * ${far ? "0.95" : "0.3"}; }`,
      );
    if (far) s.fragmentShader = s.fragmentShader.replace("#include <lights_fragment_begin>", farLights);
  };
  m.customProgramCacheKey = () => (far ? "treeleaf" : "shrubleaf");
  return m;
}
function barkMaterial(q) {
  let bark = getSurface("bark"),
    m = new THREE.MeshLambertMaterial({ map: bark ? bark.map : null, normalMap: bark && !q.low ? bark.normalMap : null });
  m.onBeforeCompile = (s) => {
    s.uniforms.lawnWind = lawnWind;
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>\nattribute vec4 aLit; varying vec4 vLit;${leafWind}`)
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLit = aLit; transformed += leafLean(position, leafGust(position.xz));");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec4 vLit;")
      .replace(
        "#include <map_fragment>",
        `#ifdef USE_MAP
          // the bark photo as light and dark only; its colour comes from the kind of tree
          float bk = dot(texture2D(map, vMapUv).rgb, vec3(0.3, 0.6, 0.1)) / 0.21;
          diffuseColor.rgb = vLit.rgb * vLit.rgb * mix(1., clamp(bk, 0.3, 2.2), vLit.a * 0.85);
        #else
          diffuseColor.rgb = vLit.rgb * vLit.rgb;
        #endif`,
      )
      .replace("#include <lights_fragment_begin>", farLights);
  };
  m.customProgramCacheKey = () => "treebark";
  return m;
}
/* All the trees, in an east and a west half so the half behind the lens can be skipped (one mesh of
   each on the low tier, where every draw counts). */
function buildTrees(q, atlas) {
  let out = new THREE.Group(),
    detail = q.low ? 0 : q.mobile ? 1 : 2,
    leafMat = leafMaterial(atlas, q, true),
    woodMat = barkMaterial(q),
    halves = (q.low ? [0] : [0, 1]).map(() => [new WoodPile(), new LeafPile()]),
    half = (x) => halves[x < 0 ? 0 : halves.length - 1];
  TREES.forEach((t, i) => growTree(...half(t[0]), t, TREE_KINDS[i], 500 + i, detail));
  STREET_TREES.forEach(([x, z, B, kind], i) => growTree(...half(x), [x, z, B], SPECIES[kind], 600 + i, detail, true));
  PROPS.myrtles.forEach((t, i) => growMyrtle(...half(t[0]), t, 700 + i, detail));
  for (let [wood, leaves] of halves) out.add(wood.mesh(woodMat), leaves.mesh(leafMat));
  /* leave them out of mergeStatic, which would drop what the shaders need */
  for (let m of out.children) {
    m.userData.dynamic = true;
    /* the film light reaches the trees only in the wide shots, and their shadows fall out of the
       picture: the low tier does without them */
    m.castShadow = !q.low;
  }
  return out;
}
/* Foundation shrubs: clipped boxwood that has had a few weeks to grow out. lobes are [x, y, z, size], three
   to a bush. Sprays of small leaves lie over a dark, solid middle; the clipped top is flatter than the
   sides, and new shoots stand up through it, longer and yellower than the rest. */
function buildShrubs(lobes, atlas, q) {
  let r = seededRandom(211),
    detail = q.low ? 0 : q.mobile ? 1 : 2,
    leaves = new LeafPile(),
    per = [104, 140, 210][detail],
    size = [18.5, 17.5, 16.5][detail],
    dir = new THREE.Vector3(),
    p = new THREE.Vector3(),
    n = new THREE.Vector3(),
    up = new THREE.Vector3(),
    side = new THREE.Vector3(),
    /* how far the clipped surface stands from the middle of a lobe in one direction: a ball with
       its top and sides squared off a little, and uneven */
    skin = (d, i) => (1.12 / Math.pow(Math.pow(Math.abs(d.x), 2.5) + Math.pow(Math.abs(d.y) * 1.16, 2.5) + Math.pow(Math.abs(d.z), 2.5), 0.4)) * (1 + 0.09 * fbm3(d.x * 2.2 + i, d.y * 2.2, d.z * 2.2, 2, 5)),
    /* how deep a point is inside the other two lobes of the same bush (1: on their surface) */
    depth = (v, i) => {
      let best = 9;
      for (let k = Math.floor(i / 3) * 3; k < Math.floor(i / 3) * 3 + 3; k++) {
        if (k === i) continue;
        let [x, y, z, s] = lobes[k];
        n.set((v.x - x) / s, (v.y - y) / (s * 0.85), (v.z - z) / s);
        best = Math.min(best, n.length() / skin(up.copy(n).normalize(), k));
      }
      return best;
    };
  lobes.forEach(([x, y, z, s], i) => {
    for (let k = 0; k < per; k++) {
      let cy = 1 - r() * 1.62,
        a = r() * 6.28,
        sr = Math.sqrt(Math.max(0, 1 - cy * cy));
      dir.set(sr * Math.cos(a), cy, sr * Math.sin(a));
      let R = skin(dir, i),
        shoot = cy > 0.1 && r() < 0.07,
        lie = shoot ? 1 : 0.9 + r() * 0.12;
      p.set(x + dir.x * s * R * lie, y + dir.y * s * 0.85 * R * lie, z + dir.z * s * R * lie);
      if (p.y < 5) p.y = 5 + r() * 7;
      let inner = depth(p, i);
      if (inner < 0.86) continue;
      /* sky each spray sees: open on top, close and dark at the skirt and in the folds between lobes */
      let sky = (0.3 + 0.7 * smoothstep(-0.7, 0.75, cy)) * smoothstep(-6, 34, p.y) * (0.4 + 0.6 * smoothstep(0.84, 1.18, inner)) * (0.55 + 0.45 * smoothstep(0.88, 1, lie)),
        w = size * (shoot ? 0.8 : 0.8 + r() * 0.45);
      if (shoot) up.set(dir.x * 0.5 + (r() - 0.5) * 0.5, 1, dir.z * 0.5 + (r() - 0.5) * 0.5).normalize();
      else {
        /* half the sprays lie along the clipped face, the rest poke out of it */
        let out = r() < 0.5 ? 0.25 : 0.95;
        up.set(dir.x * out + (r() - 0.5) * 1.3, dir.y * out + (r() - 0.35) * 1.1, dir.z * out + (r() - 0.5) * 1.3).normalize();
      }
      side.set(r() - 0.5, r() - 0.5, r() - 0.5).addScaledVector(dir, -0.4).cross(up).normalize();
      n.copy(dir).addScaledVector(up, 0.2);
      p.addScaledVector(up, -w * (shoot ? 0.25 : 0.45));
      leaves.card(p, side, up, w * (shoot ? 0.75 : 1), w * (shoot ? 1.15 : 1), n, shoot ? LEAVES.shoot : LEAVES.box[k % 2], 0.28 + r() * 0.42, shoot ? 0.25 : r() * r() * 0.35, sky);
    }
    /* the body: a ball of the same small leaves with no gaps in it, lit like the sprays */
    let rings = detail ? 8 : 6,
      segs = detail ? 14 : 10,
      ball = (j, k) => {
        let th = 0.05 + (j / rings) * 2.25,
          a = (k / segs) * 6.2832,
          v = new THREE.Vector3(Math.sin(th) * Math.cos(a), Math.cos(th), Math.sin(th) * Math.sin(a)),
          R = skin(v, i) * 0.93,
          at = new THREE.Vector3(x + v.x * s * R, Math.max(3.2, y + v.y * s * 0.85 * R), z + v.z * s * R),
          sky = (0.2 + 0.62 * smoothstep(-0.7, 0.75, v.y)) * smoothstep(-6, 38, at.y) * (0.25 + 0.75 * smoothstep(0.86, 1.16, depth(at, i)));
        return [at, v, sky];
      };
    for (let j = 0; j < rings; j++) for (let k = 0; k < segs; k++) leaves.patch([ball(j, k + 1), ball(j, k), ball(j + 1, k + 1), ball(j + 1, k)], LEAVES.solid, 0.4);
  });
  return leaves;
}
/* ---------- the neighborhood ----------
   The street in front, the houses either side and across it, the pole line and the trees along the
   edge of town: one mesh for everything solid, one for lit windows and lamps, one for the glow round
   the lamps, one for the wires (not on the low tier). The road bends gently round the lot; streetZ is its middle. */
var streetZ = (x) => 2380 + (x > 900 ? 0.05 * (x - 900) : x > -1900 ? -170 * ((x - 900) / 2800) ** 2 : -170 + 0.12 * (x + 1900)),
  STREET_HALF = 265,
  /* trees along the street that nobody gets near: x, z, scale, kind */
  STREET_TREES = [
    [-5000, -900, 1.5, "oak"],
    [-6900, 1000, 1.35, "willow"],
    [-6500, 2500, 1.5, "oak"],
    [-9300, 1900, 1.4, "willow"],
    [-10400, -500, 1.6, "pine"],
    [-10900, -900, 1.75, "pine"],
    [-12500, 1500, 1.7, "oak"],
    [-2500, 4700, 1.6, "oak"],
    [500, 5300, 1.7, "pine"],
    [900, 5000, 1.5, "pine"],
    [3000, 5200, 1.7, "willow"],
    [5600, 900, 1.6, "oak"],
  ],
  POLES = [-3800, -7600, -11600].map((x) => [x, streetZ(x) + STREET_HALF + 75]);
/* Boxes, slopes and round things with a flat color each, gathered into one mesh. gr: how uneven the
   surface is; add 0.5 for lapped siding. Every quad can be darker at some corners (under an eave). */
var Solids = class {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.idx = [];
    this.m = new THREE.Matrix4();
    this.v = [0, 1, 2, 3].map(() => new THREE.Vector3());
    this.a = new THREE.Vector3();
    this.b = new THREE.Vector3();
  }
  at(x, z, ry = 0) {
    this.m.makeRotationY(ry).setPosition(x, 0, z);
    return this;
  }
  /* corners counterclockwise as seen from the front */
  quad(p, rgb, gr = 0.2, dim = null) {
    let f = this.pos.length / 3,
      n = p.length;
    for (let i = 0; i < n; i++) this.v[i].set(p[i][0], p[i][1], p[i][2]).applyMatrix4(this.m);
    this.a.subVectors(this.v[1], this.v[0]);
    this.b.subVectors(this.v[n - 1], this.v[0]);
    this.a.cross(this.b).normalize().multiplyScalar(127);
    for (let i = 0; i < n; i++) {
      this.pos.push(this.v[i].x, this.v[i].y, this.v[i].z);
      this.nor.push(this.a.x, this.a.y, this.a.z, 0);
      for (let c of rgb) this.col.push(255 * Math.sqrt(c * (dim ? dim[i] : 1)));
      this.col.push(255 * gr);
    }
    this.idx.push(f, f + 1, f + 2);
    if (n === 4) this.idx.push(f, f + 2, f + 3);
  }
  box(x0, x1, y0, y1, z0, z1, rgb, gr = 0.2) {
    this.quad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], rgb, gr);
    this.quad([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], rgb, gr);
    this.quad([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], rgb, gr);
    this.quad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], rgb, gr);
    this.quad([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], rgb, gr);
    if (y0 > 40) this.quad([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], rgb, gr, [0.4, 0.4, 0.4, 0.4]);
  }
  /* a round bar from a to b */
  bar(a, b, ra, rb, sides, rgb, caps = false) {
    let d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(),
      s = new THREE.Vector3(Math.abs(d.y) > 0.8 ? 1 : 0, Math.abs(d.y) > 0.8 ? 0 : 1, 0).cross(d).normalize(),
      t = d.clone().cross(s),
      ring = (c, r, k) => {
        let w = (k / sides) * Math.PI * 2;
        return [0, 1, 2].map((i) => c[i] + (s.getComponent(i) * Math.cos(w) + t.getComponent(i) * Math.sin(w)) * r);
      };
    for (let k = 0; k < sides; k++) {
      this.quad([ring(a, ra, k), ring(a, ra, k + 1), ring(b, rb, k + 1), ring(b, rb, k)], rgb, 0.2);
      if (caps) {
        this.quad([b, ring(b, rb, k), ring(b, rb, k + 1)], rgb, 0.2);
        this.quad([a, ring(a, ra, k + 1), ring(a, ra, k)], rgb, 0.2);
      }
    }
  }
  mesh(mat) {
    let g = new THREE.BufferGeometry();
    g.setIndex(this.idx);
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.pos), 3));
    g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(this.nor), 4, true));
    g.setAttribute("aCol", new THREE.BufferAttribute(new Uint8Array(this.col), 4, true));
    return new THREE.Mesh(g, mat);
  }
};
/* Lit windows, from one small picture: lace curtains with a lamp behind, drapes half drawn, blinds, and
   a plain bright square for lamps and bulbs. */
function windowSheet() {
  let cv = document.createElement("canvas");
  cv.width = 256;
  cv.height = 128;
  let g = cv.getContext("2d"),
    r = seededRandom(19);
  for (let i = 0; i < 4; i++) {
    let x = i * 64;
    g.save();
    g.beginPath();
    g.rect(x, 0, 64, 128);
    g.clip();
    if (i === 3) {
      g.fillStyle = "#fff";
      g.fillRect(x, 0, 64, 128);
      g.restore();
      continue;
    }
    let l = g.createRadialGradient(x + 22 + i * 12, 74, 4, x + 32, 70, 86);
    l.addColorStop(0, i === 2 ? "#cfc3b4" : "#fff4e0");
    l.addColorStop(0.45, "#a8937c");
    l.addColorStop(1, "#4a3c30");
    g.fillStyle = l;
    g.fillRect(x, 0, 64, 128);
    if (i === 2) {
      g.fillStyle = "rgba(40,30,22,0.45)";
      for (let y = 0; y < 128; y += 7) g.fillRect(x, y, 64, 3);
    } else {
      let gap = i ? 17 : 0;
      for (let s = 0; s < 64; s += 4) {
        if (Math.abs(s - 30) < gap) continue;
        g.fillStyle = `rgba(${i ? "70,40,30" : "120,96,72"},${(i ? 0.5 : 0.18) + r() * 0.3})`;
        g.fillRect(x + s, 0, 2 + r() * 3, 128);
      }
      if (i) {
        /* a lampshade in the gap, and the edge of a chair */
        g.fillStyle = "#fffaf0";
        g.beginPath();
        g.moveTo(x + 26, 62);
        g.lineTo(x + 36, 62);
        g.lineTo(x + 41, 80);
        g.lineTo(x + 21, 80);
        g.fill();
        g.fillStyle = "rgba(20,12,8,0.75)";
        g.fillRect(x + 14, 104, 36, 24);
      }
    }
    g.fillStyle = "rgba(10,8,8,0.92)";
    g.fillRect(x, 61, 64, 5);
    g.fillRect(x + 30, 0, 3, 128);
    g.fillRect(x, 0, 64, 3);
    g.fillRect(x, 125, 64, 3);
    g.fillRect(x, 0, 3, 128);
    g.fillRect(x + 61, 0, 3, 128);
    g.restore();
  }
  let t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
/* One of the older houses on the street, front toward +z before it is turned: a ranch or a bungalow on
   a low foundation, gable ends left and right, deep eaves, trim, a porch, sometimes a carport. */
function neighborHouse(S, lit, { x, z, ry, w = 1300, d = 880, h = 290, rise = 190, wall, trim = [0.34, 0.33, 0.31], roof = [0.07, 0.067, 0.07], windows = [], door = 60, porch = null, carport = 0, chimney = null }) {
  let X = w / 2,
    Z = d / 2,
    k = rise / Z,
    ov = 42,
    eave = h - ov * k + 10,
    ridge = h + rise + 10,
    gx = X + 34,
    ez = Z + ov,
    /* a flat panel on one wall: f front, r right, l left; u along the wall, off out from it */
    spot = (side, u, y, off) => (side === "f" ? [u, y, Z + off] : side === "r" ? [X + off, y, -u] : [-X - off, y, u]),
    panel = (side, u, y, pw, ph, off) => [spot(side, u - pw / 2, y - ph / 2, off), spot(side, u + pw / 2, y - ph / 2, off), spot(side, u + pw / 2, y + ph / 2, off), spot(side, u - pw / 2, y + ph / 2, off)];
  S.at(x, z, ry);
  S.box(-X - 2, X + 2, 0, 42, -Z - 2, Z + 2, [0.12, 0.115, 0.11], 0.3);
  /* walls, darker up under the eaves; the gable ends run on up to the ridge */
  let up = [1, 1, 0.45, 0.45];
  S.quad([[-X, 42, Z], [X, 42, Z], [X, h, Z], [-X, h, Z]], wall, 0.7, up);
  S.quad([[X, 42, -Z], [-X, 42, -Z], [-X, h, -Z], [X, h, -Z]], wall, 0.7, up);
  S.quad([[X, 42, Z], [X, 42, -Z], [X, h, -Z], [X, h, Z]], wall, 0.7);
  S.quad([[-X, 42, -Z], [-X, 42, Z], [-X, h, Z], [-X, h, -Z]], wall, 0.7);
  S.quad([[X, h, Z], [X, h, -Z], [X, h + rise, 0]], wall, 0.7, [0.8, 0.8, 0.5]);
  S.quad([[-X, h, -Z], [-X, h, Z], [-X, h + rise, 0]], wall, 0.7, [0.8, 0.8, 0.5]);
  for (let s of [1, -1]) {
    let e = (px, py, pz) => [px * s, py, pz * s];
    S.quad([e(-gx, eave, ez), e(gx, eave, ez), e(gx, ridge, 0), e(-gx, ridge, 0)], roof, 0.35);
    S.quad([e(gx, eave - 13, ez), e(-gx, eave - 13, ez), e(-gx, ridge - 13, 0), e(gx, ridge - 13, 0)], trim, 0.1, [0.4, 0.4, 0.4, 0.4]);
    S.quad([e(-gx, eave - 14, ez), e(gx, eave - 14, ez), e(gx, eave, ez), e(-gx, eave, ez)], trim, 0.1);
    /* rake boards up both sides of the gables */
    S.quad([e(gx, eave - 14, ez), e(gx, ridge - 16, 0), e(gx, ridge, 0), e(gx, eave, ez)], trim, 0.1);
    S.quad([e(-gx, eave, ez), e(-gx, ridge, 0), e(-gx, ridge - 16, 0), e(-gx, eave - 14, ez)], trim, 0.1);
    /* the louvered attic vent, and corner boards */
    S.quad(panel(s > 0 ? "r" : "l", 0, h + rise * 0.42, 62, 46, 3), trim, 0.1);
    S.quad(panel(s > 0 ? "r" : "l", 0, h + rise * 0.42, 46, 32, 5), [0.02, 0.02, 0.02], 0.1);
    for (let u of [-Z + 6, Z - 6]) S.quad(panel(s > 0 ? "r" : "l", u, (h + 42) / 2, 12, h - 42, 2), trim, 0.1);
    S.quad(panel("f", s * (X - 6), (h + 42) / 2, 12, h - 42, 2), trim, 0.1, up);
  }
  /* side, place along the wall, width, height, picture (or -1: dark glass), brightness */
  for (let [side, u, ww, wh, pic, lum] of windows) {
    let y = 200;
    S.quad(panel(side, u, y, ww + 20, wh + 20, 2), trim, 0.1);
    S.quad(panel(side, u, y - wh / 2 - 13, ww + 32, 7, 6), trim, 0.1);
    if (pic < 0) {
      S.quad(panel(side, u, y, ww, wh, 3), [0.016, 0.02, 0.03], 0);
      S.quad(panel(side, u, y, ww, 5, 4), trim, 0.1);
    } else lit.pane(S, panel(side, u, y, ww, wh, 4), pic, lum);
  }
  S.quad(panel("f", door, 148, 118, 226, 2), trim, 0.1);
  S.quad(panel("f", door, 144, 92, 208, 4), [0.09, 0.03, 0.022], 0.1);
  S.box(door - 90, door + 90, 0, 24, Z, Z + 130, [0.16, 0.155, 0.145], 0.3);
  if (porch) {
    /* a gabled porch on turned posts, or a plain flat hood on two */
    let [pw, pd] = porch,
      a = door - pw / 2,
      b = door + pw / 2,
      f = Z + pd,
      top = h - 34;
    S.box(a, b, 0, 36, Z, f, [0.16, 0.155, 0.145], 0.3);
    for (let px of [a + 12, b - 12]) S.box(px - 8, px + 8, 36, top, f - 22, f - 6, trim, 0.1);
    S.box(a - 14, b + 14, top, top + 20, f - 26, f, trim, 0.1);
    let py = top + 20,
      pr = pw * 0.24,
      back = -Z * 0.2;
    S.quad([[a - 14, py, f], [b + 14, py, f], [door, py + pr, f]], wall, 0.7, [0.8, 0.8, 0.6]);
    for (let s of [1, -1]) {
      let o = [[door + s * (pw / 2 + 34), py - 10, f + 22], [door + s * (pw / 2 + 34), py - 10, back], [door, py + pr + 8, back], [door, py + pr + 8, f + 22]];
      S.quad(s > 0 ? o : o.reverse(), roof, 0.35);
      let t = [[door + s * (pw / 2 + 34), py - 24, f + 23], [door, py + pr - 8, f + 23], [door, py + pr + 8, f + 23], [door + s * (pw / 2 + 34), py - 10, f + 23]];
      S.quad(s > 0 ? t.reverse() : t, trim, 0.1);
    }
  }
  if (chimney) {
    let [cx, cz] = chimney;
    S.box(cx - 34, cx + 34, 0, ridge + 55, cz - 26, cz + 26, [0.13, 0.062, 0.045], 0.45);
    S.box(cx - 40, cx + 40, ridge + 45, ridge + 60, cz - 32, cz + 32, [0.2, 0.19, 0.18], 0.2);
  }
  if (carport) {
    /* a flat roof on steel posts off the right end, open front and back */
    let cx = X + carport;
    S.box(X, cx + 20, 244, 262, -Z + 150, Z + 20, trim, 0.1);
    S.box(X, cx, 0, 5, -Z + 150, Z + 60, [0.17, 0.165, 0.155], 0.35);
    for (let pz of [-Z + 170, Z - 220, Z]) S.box(cx - 4, cx + 4, 5, 244, pz - 4, pz + 4, trim, 0.1);
  }
}
/* A pickup, nose toward -z, built where the current house's ground plan puts it. */
function pickup(S, ox, oz, rgb) {
  let at = (p) => p.map(([a, b, c]) => [a + ox, b, c + oz]),
    glass = [0.012, 0.015, 0.02],
    dark = [0.012, 0.012, 0.012],
    chrome = [0.3, 0.3, 0.31],
    side = (s, p, c, g = 0.05, dim = null) => {
      let o = at(p.map(([y, zz, inset = 0]) => [s * (96 - inset), y, zz]));
      S.quad(s > 0 ? o : o.reverse(), c, g, dim);
    };
  S.box(ox - 96, ox + 96, 42, 104, oz - 268, oz - 110, rgb, 0.05);
  S.box(ox - 96, ox + 96, 42, 112, oz - 110, oz + 62, rgb, 0.05);
  S.box(ox - 96, ox + 96, 42, 124, oz + 62, oz + 268, rgb, 0.05);
  S.quad(at([[-86, 125, 254], [86, 125, 254], [86, 125, 76], [-86, 125, 76]]), dark, 0);
  /* the cab, narrower at the roof, glass all round */
  for (let s of [1, -1]) {
    side(s, [[112, 62], [112, -110], [182, -52, 16], [182, 50, 16]], rgb);
    side(s, [[118, 50, 0], [118, -92, 0], [174, -48, 13], [174, 42, 13]].map(([y, zz, i]) => [y, zz, i - 1.5]), glass, 0);
  }
  S.quad(at([[-96, 112, 62], [96, 112, 62], [80, 182, 50], [-80, 182, 50]]), rgb, 0.05);
  S.quad(at([[-80, 122, 62], [80, 122, 62], [70, 174, 53], [-70, 174, 53]]), glass, 0);
  S.quad(at([[96, 112, -110], [-96, 112, -110], [-80, 182, -52], [80, 182, -52]]), glass, 0);
  S.quad(at([[-80, 182, 50], [80, 182, 50], [80, 182, -52], [-80, 182, -52]]), rgb, 0.05);
  for (let zz of [-178, 172])
    for (let s of [-1, 1]) {
      S.bar([ox + s * 98, 37, oz + zz], [ox + s * 74, 37, oz + zz], 37, 37, 10, dark, true);
      S.bar([ox + s * 99, 37, oz + zz], [ox + s * 97, 37, oz + zz], 19, 19, 8, chrome, true);
    }
  S.box(ox - 97, ox + 97, 44, 62, oz + 268, oz + 282, chrome, 0.05);
  for (let s of [-1, 1]) S.quad(at([[s * 86 - 8, 78, 269], [s * 86 + 8, 78, 269], [s * 86 + 8, 114, 269], [s * 86 - 8, 114, 269]]), [0.16, 0.008, 0.006], 0);
  S.quad(at([[-24, 84, 269], [24, 84, 269], [24, 100, 269], [-24, 100, 269]]), [0.2, 0.2, 0.2], 0);
}
function buildNeighborhood(q) {
  let S = new Solids(),
    out = new THREE.Group(),
    r = seededRandom(83),
    lamps = [],
    halos = [],
    strike = { value: 0 },
    lit = {
      pos: [],
      uv: [],
      col: [],
      pane(solid, p, pic, lum) {
        let v = new THREE.Vector3(),
          c = [lum, lum * 1.15, lum * 1.35];
        for (let i of [0, 1, 2, 0, 2, 3]) {
          v.set(p[i][0], p[i][1], p[i][2]).applyMatrix4(solid.m);
          this.pos.push(v.x, v.y, v.z);
          this.uv.push((pic + (i === 1 || i === 2 ? 0.985 : 0.015)) / 4, i > 1 ? 1 : 0);
          this.col.push(...c);
        }
      },
    },
    world = (p) => new THREE.Vector3(...p).applyMatrix4(S.m),
    /* a lamp: a small bright face, light on the walls round it, a halo in the air and a pool below */
    lamp = (p, size, reach, k, pool = 0) => {
      let [a, b, c] = p,
        w = world(p);
      lit.pane(S, [[a - size, b - size, c], [a + size, b - size, c], [a + size, b + size, c], [a - size, b + size, c]], 3, 2.6 * k);
      lamps.push([w, reach, k]);
      halos.push([w, 105 * k, 0, [1, 1, 1].map((n) => n * 0.5 * k)]);
      if (pool) halos.push([new THREE.Vector3(w.x, 6, w.z), pool, 1, [0.05 * k, 0.052 * k, 0.036 * k]]);
    };
  /* next door to the west: a green ranch with a carport and the truck home for the night. Its front
     is dark, because the story text sits over it at the booking stop; the light is out at the carport */
  neighborHouse(S, lit, {
    x: -3600, z: -1200, ry: 0.3, wall: [0.075, 0.095, 0.075], carport: 350, chimney: [-420, -120], porch: [330, 170], door: -40,
    trim: [0.17, 0.17, 0.16],
    windows: [["f", -430, 120, 120, -1, 0], ["f", 250, 170, 120, -1, 0], ["f", 500, 90, 110, -1, 0], ["r", 150, 90, 110, -1, 0], ["r", -230, 90, 110, 0, 0.7]],
  });
  pickup(S, 830, 60, [0.05, 0.012, 0.012]);
  lamp([830, 236, -60], 9, 520, 0.6, 300);
  /* a basketball goal at the end of the slab, and the trash cart */
  S.bar([1040, 0, 470], [1040, 330, 470], 5, 5, 6, [0.1, 0.1, 0.1]);
  S.box(975, 1095, 290, 370, 492, 496, [0.2, 0.2, 0.2], 0.1);
  for (let k = 0; k < 8; k++) {
    let a = (k / 8) * 6.2832,
      b = ((k + 1) / 8) * 6.2832;
    S.bar([1035 + Math.cos(a) * 23, 305, 520 + Math.sin(a) * 23], [1035 + Math.cos(b) * 23, 305, 520 + Math.sin(b) * 23], 1.4, 1.4, 3, [0.3, 0.07, 0.02]);
  }
  S.box(690, 750, 8, 100, 350, 415, [0.02, 0.045, 0.03], 0.1);
  S.box(686, 754, 100, 110, 344, 421, [0.016, 0.035, 0.024], 0.1);
  /* farther down the same side: a bungalow with its porch light on, then a small gable */
  neighborHouse(S, lit, {
    x: -5400, z: 560, ry: 0.14, w: 1080, d: 940, rise: 260, wall: [0.2, 0.18, 0.15], porch: [520, 230], door: 90, chimney: [-300, 90],
    windows: [["f", -330, 150, 130, 1, 0.8], ["r", 230, 95, 130, 0, 0.75], ["r", -210, 95, 130, -1, 0], ["r", 20, 60, 90, 2, 0.4]],
  });
  lamp([90 + 100, 226, 482], 7, 430, 0.8, 260);
  neighborHouse(S, lit, {
    x: -8400, z: 280, ry: 0.12, w: 1150, d: 800, rise: 170, wall: [0.11, 0.115, 0.14], door: 0, porch: [300, 150],
    windows: [["f", -340, 130, 120, 0, 0.7], ["f", 320, 130, 120, -1, 0], ["r", 100, 95, 120, 1, 0.8]],
  });
  neighborHouse(S, lit, { x: -12800, z: -200, ry: 0.12, w: 1200, d: 800, rise: 200, wall: [0.2, 0.19, 0.17], windows: [["f", 300, 130, 120, 0, 0.8], ["r", 0, 95, 120, 0, 0.7]] });
  /* east */
  neighborHouse(S, lit, {
    x: 3500, z: -1500, ry: -0.2, wall: [0.13, 0.065, 0.05], chimney: [380, -100], porch: [300, 150], door: 40,
    windows: [["f", -380, 160, 120, 0, 0.8], ["f", 360, 110, 120, 1, 0.7], ["l", 60, 95, 120, 0, 0.6]],
  });
  neighborHouse(S, lit, { x: 4300, z: 1150, ry: -0.05, wall: [0.19, 0.18, 0.16], porch: [360, 170], windows: [["f", -380, 150, 120, 1, 0.8], ["f", 380, 110, 120, -1, 0], ["l", 80, 95, 120, 0, 0.6]] });
  /* across the street, fronts to us */
  neighborHouse(S, lit, {
    x: -1000, z: 4350, ry: 3.2, wall: [0.13, 0.12, 0.1], porch: [460, 220], door: 120, chimney: [360, 60], rise: 230,
    windows: [["f", -340, 170, 125, 1, 0.9], ["f", 440, 95, 120, 0, 0.6]],
  });
  lamp([215, 226, 452], 7, 430, 0.8, 260);
  neighborHouse(S, lit, { x: 1700, z: 4500, ry: 3.12, wall: [0.08, 0.1, 0.12], carport: 330, porch: [280, 140], windows: [["f", -380, 140, 120, 0, 0.7], ["f", 330, 160, 120, -1, 0]] });
  pickup(S, 815, 40, [0.12, 0.12, 0.125]);
  /* the street: worn asphalt between a gutter and a rolled curb, dropped at each drive */
  S.at(0, 0);
  {
    let drives = [[600, 1350], [-2900, -2450], [-4700, -4300], [2300, 2750]],
      asphalt = [0.05, 0.05, 0.053],
      curb = [0.1, 0.097, 0.092],
      grade = [[-1, 0.5], [-0.95, 0.5], [-0.93, 9], [-0.87, 8.5], [-0.85, 1.2], [-0.77, 1.5], [0, 5], [0.77, 1.5], [0.85, 1.2], [0.87, 8.5], [0.93, 9], [0.95, 0.5], [1, 0.5]],
      row = (x) => {
        let near = drives.some(([a, b]) => x > a - 1 && x < b + 1),
          h = STREET_HALF / 0.85,
          z = streetZ(x);
        return grade.map(([t, y]) => [x, y > 6 && t < 0 && near ? 2.4 : y, z + t * h]);
      },
      xs = [],
      x = -15000;
    while (x < 9000) {
      xs.push(x);
      x += x < -6000 || x > 3500 ? 900 : 300;
    }
    for (let [a, b] of drives) xs.push(a - 60, a, b, b + 60);
    xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i++) {
      let a = row(xs[i]),
        b = row(xs[i + 1]);
      if (xs[i + 1] - xs[i] < 5) continue;
      for (let k = 1; k < grade.length - 2; k++) {
        let road = k > 4 && k < 7;
        S.quad([a[k + 1], b[k + 1], b[k], a[k]], road ? asphalt : curb, road ? 0.34 : 0.28);
      }
    }
    /* the apron where the gravel drive meets the gutter, two patched trenches and a manhole */
    let z = streetZ(975) - STREET_HALF;
    S.quad([[640, 2.2, z + 2], [1310, 2.2, z + 2], [1262, 2, z - 120], [688, 2, z - 120]], [0.19, 0.185, 0.175], 0.35);
    for (let [px, w] of [[-420, 130], [-3300, 160], [1900, 110]]) S.quad([[px, 5.4, streetZ(px) + 200], [px + w, 5.4, streetZ(px) + 200], [px + w, 5.4, streetZ(px) - 60], [px, 5.4, streetZ(px) - 60]], [0.028, 0.028, 0.03], 0.2);
    /* gravel drives to the houses west */
    for (let [x0, z0, x1] of [[-2670, -900, -2670], [-4780, 700, -4500]]) {
      let z1 = streetZ(x1) - STREET_HALF - 20;
      S.quad([[x1 - 130, 1.6, z1], [x1 + 130, 1.6, z1], [x0 + 130, 1.6, z0], [x0 - 130, 1.6, z0]], [0.085, 0.08, 0.066], 0.4);
    }
  }
  /* our own mailbox at the end of the drive: a post with an arm, the box, its flag down */
  {
    let [mx, mz] = PROPS.mailbox,
      wood = [0.11, 0.08, 0.055],
      tin = [0.05, 0.052, 0.056];
    S.at(mx, mz);
    S.box(-5, 5, 0, 128, -30, -20, wood, 0.3);
    S.box(-4, 4, 92, 100, -44, 30, wood, 0.3);
    S.box(-11, 11, 101, 114, -24, 28, tin, 0.08);
    for (let k = 0; k < 6; k++) {
      let a = (k / 6) * Math.PI,
        b = ((k + 1) / 6) * Math.PI,
        A = [Math.cos(a) * 11, 114 + Math.sin(a) * 10],
        B = [Math.cos(b) * 11, 114 + Math.sin(b) * 10];
      S.quad([[A[0], A[1], 28], [A[0], A[1], -24], [B[0], B[1], -24], [B[0], B[1], 28]], tin, 0.08);
      S.quad([[0, 114, 28], [A[0], A[1], 28], [B[0], B[1], 28]], tin, 0.08);
      S.quad([[0, 114, -24], [B[0], B[1], -24], [A[0], A[1], -24]], tin, 0.08);
    }
    S.box(11, 12, 110, 113, -14, 4, [0.2, 0.02, 0.016], 0.05);
    S.box(11, 12, 108, 116, 2, 9, [0.2, 0.02, 0.016], 0.05);
  }
  /* the pole line down the street, a street lamp on the nearest pole */
  let cable = [],
    strand = (a, b, sag) => {
      for (let k = 0; k < 14; k++)
        for (let t of [k / 14, (k + 1) / 14]) cable.push(lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * 4 * t * (1 - t), lerp(a[2], b[2], t));
    },
    pine = [0.1, 0.078, 0.058];
  S.at(0, 0);
  POLES.forEach(([px, pz], i) => {
    S.bar([px, 0, pz], [px, 930, pz], 17, 10, 8, pine);
    S.box(px - 5, px + 5, 868, 880, pz - 110, pz + 110, pine, 0.3);
    for (let o of [-96, 40, 96]) S.bar([px, 880, pz + o], [px, 896, pz + o], 4, 3, 5, [0.22, 0.2, 0.18]);
    if (i === 0) {
      /* the transformer, the lamp on its curved arm, and the guy wire that holds the end of the line */
      S.bar([px + 34, 742, pz + 6], [px + 34, 828, pz + 6], 23, 23, 10, [0.2, 0.2, 0.2], true);
      let last = [px, 742, pz];
      for (let k = 1; k <= 5; k++) {
        let next = [px, 742 + 66 * Math.sin((k / 5) * 1.5), pz - 200 * (k / 5)];
        S.bar(last, next, 3, 3, 5, [0.2, 0.2, 0.2]);
        last = next;
      }
      S.box(px - 13, px + 13, 800, 815, pz - 262, pz - 194, [0.24, 0.24, 0.24], 0.05);
      halos.push([new THREE.Vector3(px + 14, 794, pz - 230), 210, 2, [1.5, 1.5, 1.45]], [new THREE.Vector3(px, 7, pz - 230), 900, 3, [0.075, 0.08, 0.075]]);
      strand([px, 850, pz], [px + 520, 0, pz + 60], 0);
    } else {
      let [ox, oz] = POLES[i - 1];
      for (let o of [-96, 40, 96]) strand([ox, 898, oz + o], [px, 898, pz + o], 75);
      strand([ox, 660, oz - 14], [px, 660, pz - 14], 95);
      strand([ox, 640, oz - 14], [px, 640, pz - 14], 100);
      if (i === 1 && !q.low)
        /* birds settling on the phone line for the night, in twos and threes */
        for (let t of [0.05, 0.056, 0.071, 0.105, 0.112, 0.118, 0.124, 0.152, 0.19, 0.196, 0.24]) {
          let b = [lerp(ox, px, t), 661 - 95 * 4 * t * (1 - t), lerp(oz, pz, t) - 14],
            f = r() < 0.5 ? 1 : -1;
          S.bar([b[0], b[1] + 3, b[2] - f * 7], [b[0], b[1] + 16, b[2] + f * 3], 2.5, 5.5, 5, [0.012, 0.012, 0.014], true);
          S.bar([b[0], b[1] + 16, b[2] + f * 3], [b[0], b[1] + 21, b[2] + f * 8], 4.4, 1, 5, [0.012, 0.012, 0.014]);
        }
    }
  });
  /* the edge of town: a far line of trees from the west round by the south to the east */
  {
    let last = null,
      n = q.low ? 620 : 1000,
      crown = { at: 0, half: 1, top: 1 };
    for (let i = 0; i <= n; i++) {
      let t = lerp(Math.PI + 0.06, -0.06, i / n),
        R = 33000 + 2500 * Math.sin(t * 3.1),
        a = t * R;
      if (Math.abs(a - crown.at) > crown.half) {
        let half = 190 + r() * 260;
        crown = { at: a - half * 0.85, half, top: 0.72 + r() * 0.34 };
      }
      let u = Math.abs(a - crown.at) / crown.half,
        y = (760 + 260 * fbm3(t * 7, 0.5, 0.5, 3, 9)) * Math.max(0.68, crown.top * (1 - 0.4 * u * u * u)) * (0.95 + r() * 0.1),
        p = [Math.cos(t) * R, y, Math.sin(t) * R];
      if (last) S.quad([[p[0], -40, p[2]], [last[0], -40, last[2]], last, p], [0.03, 0.042, 0.026], 0.3, [0.5, 0.5, 1, 1]);
      last = p;
    }
  }
  /* lit panes and lamp faces */
  let glass = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1, 0.6, 0.32).multiplyScalar(1.4),
      map: windowSheet(),
      vertexColors: true,
      side: THREE.DoubleSide,
    }),
    pane = new THREE.BufferGeometry();
  pane.setAttribute("position", new THREE.Float32BufferAttribute(lit.pos, 3));
  pane.setAttribute("uv", new THREE.Float32BufferAttribute(lit.uv, 2));
  pane.setAttribute("color", new THREE.Float32BufferAttribute(lit.col, 3));
  /* everything solid. The four porch and carport lamps light the walls near them in the shader; their
     strength is the window color itself, which the film turns up at dusk (World.applyTimeOfDay) */
  let paint = new THREE.MeshLambertMaterial(),
    N = lamps.length;
  paint.onBeforeCompile = (s) => {
    s.uniforms.lampAt = { value: lamps.map(([p, reach]) => new THREE.Vector4(p.x, p.y, p.z, reach)) };
    s.uniforms.lampK = { value: lamps.map((l) => l[2]) };
    s.uniforms.lampCol = { value: glass.color };
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec4 aCol; varying vec4 vCol; varying vec3 vNbW; varying vec3 vNbN;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvCol = aCol; vNbW = position; vNbN = normal;");
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec4 vCol; varying vec3 vNbW; varying vec3 vNbN;
uniform vec4 lampAt[${N}]; uniform float lampK[${N}]; uniform vec3 lampCol;
float nbH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float nbN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(nbH(i), nbH(i + vec2(1, 0)), f.x), mix(nbH(i + vec2(0, 1)), nbH(i + vec2(1, 1)), f.x), f.y); }`,
      )
      .replace(
        "#include <color_fragment>",
        `diffuseColor.rgb = vCol.rgb * vCol.rgb;
        { // stains and wear, broad and fine; above 0.5 the wall is lapped boards, a shadow under each
          float lap = step(0.5, vCol.a), gr = vCol.a - 0.5 * lap;
          vec2 q = vNbW.xz + vNbW.y * vec2(0.7, 0.4);
          float fine = 1. - smoothstep(0.3, 1.2, fwidth(q.x) * 0.09 + fwidth(q.y) * 0.09);
          diffuseColor.rgb *= 1. + gr * ((nbN(q * 0.011) - 0.5) * 1.2 + (nbN(q * 0.09) - 0.5) * 1.1 * fine);
          float by = vNbW.y / 17., bw = fwidth(by);
          diffuseColor.rgb *= 1. - lap * 0.4 * (1. - smoothstep(0.08, 0.2 + bw, fract(by))) * (1. - smoothstep(0.25, 0.7, bw));
        }`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        for (int i = 0; i < ${N}; i++) {
          vec3 L = lampAt[i].xyz - vNbW;
          float d = length(L), near = max(0., 1. - d / lampAt[i].w);
          totalEmissiveRadiance += diffuseColor.rgb * lampCol * lampK[i] * near * near * (0.25 + 0.75 * max(dot(L / max(d, 1.), vNbN), 0.)) * 3. / (1. + d * d / 16000.);
        }`,
      )
      .replace("#include <lights_fragment_begin>", farLights);
  };
  paint.customProgramCacheKey = () => "street";
  out.add(S.mesh(paint), new THREE.Mesh(pane, glass), lampGlow(halos, glass.color, strike));
  if (!q.low) {
    /* no wires (or birds on them) on the low tier: without multisampling, hairlines crawl as the film moves */
    let wires = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x0c0c0e }));
    wires.geometry.setAttribute("position", new THREE.Float32BufferAttribute(cable, 3));
    out.add(wires);
  }
  return { group: out, glass, strike };
}
/* The light a lamp puts in the air and on the ground: one additive mesh. kind 0: a halo facing the
   lens; 1: a pool on the ground; 2 and 3: the same for the street lamp, which has its own switch
   (strike, 0 to 1): it comes on after the porch lights, violet and unsteady, then warms to amber. */
function lampGlow(spots, lampCol, strike) {
  let pos = [],
    corner = [],
    hue = [],
    idx = [];
  spots.forEach(([p, size, kind, rgb], i) => {
    for (let [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      pos.push(p.x, p.y, p.z);
      corner.push(a, b, size, kind);
      hue.push(...rgb);
    }
    idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
  });
  let g = new THREE.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("corner", new THREE.Float32BufferAttribute(corner, 4));
  g.setAttribute("hue", new THREE.Float32BufferAttribute(hue, 3));
  let m = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      uniforms: { lampCol: { value: lampCol }, strike, lawnWind },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec4 corner; attribute vec3 hue;
        uniform vec3 lampCol; uniform float strike, lawnWind;
        varying vec2 vQ; varying vec3 vC; varying float vPool;
        void main() {
          float street = step(1.5, corner.w), pool = mod(corner.w, 2.);
          vec4 mv = viewMatrix * vec4(position + pool * vec3(corner.x, 0., -corner.y) * corner.z, 1.);
          mv.xy += (1. - pool) * corner.xy * corner.z;
          float warm = smoothstep(0.35, 1., strike);
          float hunt = 1. - 0.5 * (1. - warm) * step(0.55, fract(sin(floor(lawnWind * 5.) * 12.9898) * 43758.5453));
          vec3 lamp = mix(vec3(0.5, 0.34, 0.72), vec3(1.4, 0.86, 0.45), warm) * smoothstep(0., 0.6, strike) * hunt;
          vC = hue * mix(lampCol, lamp, street) * exp(-length(mv.xyz) * 5e-5);
          vQ = corner.xy; vPool = pool;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec2 vQ; varying vec3 vC; varying float vPool;
        void main() {
          float r = length(vQ), edge = 1. - smoothstep(0.4, 1., r);
          float halo = exp(-r * r * 90.) + 0.16 * exp(-r * r * 9.) + 0.035 * edge;
          gl_FragColor = vec4(vC * mix(halo, exp(-r * r * 4.5), vPool) * edge, 1.);
        }`,
    }),
  );
  m.renderOrder = 2;
  return m;
}
/* Soft dark footings under things that stand on the ground: one quad each, one draw. */
function footShadows(spots) {
  let pos = [],
    dark = [],
    idx = [];
  spots.forEach(([x, z, r, y, k], i) => {
    for (let [a, b] of [[-1, -1], [-1, 1], [1, 1], [1, -1]]) {
      pos.push(x + a * r, y, z + b * r);
      dark.push(a, b, k);
    }
    idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
  });
  let g = new THREE.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("dark", new THREE.Float32BufferAttribute(dark, 3));
  let m = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      vertexShader: `attribute vec3 dark; varying vec3 vD; varying float vFar;
        void main() { vD = dark; vec4 mv = modelViewMatrix * vec4(position, 1.); vFar = exp(-length(mv.xyz) * 7e-5); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vD; varying float vFar;
        void main() { float r = length(vD.xy), e = max(0., 1. - r); gl_FragColor = vec4(0., 0., 0., e * e * (3. - 2. * e) * vD.z * vFar); }`,
    }),
  );
  m.renderOrder = 1;
  m.userData.noOcclude = true;
  return m;
}
/* Wood parts for the porch furniture. softBox: a board with every edge rounded over (the
   way a sanded, painted or stained part catches light). grainify: records each part's own
   long axis before it is moved into place, so the grain shader runs along every board,
   rail and spindle instead of across them. */
function softBox(w, h, d, r = 0.6, seg = 2) {
  r = Math.min(r, w / 2.4, h / 2.4, d / 2.4);
  let x = w / 2 - r,
    y = h / 2 - r,
    c = Math.min(r * 0.9, x * 0.9, y * 0.9),
    sh = new THREE.Shape();
  sh.moveTo(-x + c, -y);
  sh.lineTo(x - c, -y);
  sh.absarc(x - c, -y + c, c, -Math.PI / 2, 0);
  sh.lineTo(x, y - c);
  sh.absarc(x - c, y - c, c, 0, Math.PI / 2);
  sh.lineTo(-x + c, y);
  sh.absarc(-x + c, y - c, c, Math.PI / 2, Math.PI);
  sh.lineTo(-x, -y + c);
  sh.absarc(-x + c, -y + c, c, Math.PI, Math.PI * 1.5);
  let g = new THREE.ExtrudeGeometry(sh, {
    depth: Math.max(0.01, d - 2 * r),
    bevelEnabled: true,
    bevelThickness: r,
    bevelSize: r,
    bevelSegments: seg,
    curveSegments: seg + 1,
  });
  g.translate(0, 0, -Math.max(0.01, d - 2 * r) / 2);
  return g;
}
function grainify(g, seed = 0) {
  g = g.index ? g.toNonIndexed() : g;
  g.computeBoundingBox();
  let b = g.boundingBox,
    sz = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z],
    ax = sz.indexOf(Math.max(...sz)),
    P = g.attributes.position,
    A = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i++) {
    let v = [P.getX(i), P.getY(i), P.getZ(i)];
    A[i * 3] = v[ax] + seed * 37.1;
    A[i * 3 + 1] = v[(ax + 1) % 3] + seed * 11.3;
    A[i * 3 + 2] = v[(ax + 2) % 3] + seed * 5.7;
  }
  g.setAttribute("aGrain", new THREE.BufferAttribute(A, 3));
  g.deleteAttribute("uv");
  return g;
}
function addWoodGrain(s, { tone = 0.32, key = "" } = {}) {
  let o = s.onBeforeCompile;
  s.onBeforeCompile = (h, l) => {
    o?.call(s, h, l);
    h.vertexShader = h.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec3 aGrain;\nvarying vec3 vGrain;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGrain = aGrain;");
    h.fragmentShader = h.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vGrain;
float wgH(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float wgN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(wgH(i), wgH(i + vec3(1, 0, 0)), f.x), mix(wgH(i + vec3(0, 1, 0)), wgH(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(wgH(i + vec3(0, 0, 1)), wgH(i + vec3(1, 0, 1)), f.x), mix(wgH(i + vec3(0, 1, 1)), wgH(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float wgG = 0.5;`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
{ vec3 q = vGrain;
  float warp = wgN(q * vec3(0.04, 0.5, 0.5)) * 3.;
  float ring = fract((q.y + q.z * 0.6) * 0.9 + warp);
  float fib = wgN(q * vec3(0.08, 6., 6.));
  wgG = smoothstep(0.0, 0.35, ring) * (1. - smoothstep(0.55, 1.0, ring));
  diffuseColor.rgb *= 1. - ${tone.toFixed(2)} * (0.55 * (1. - wgG) + 0.45 * fib);
}`,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (1. - wgG) * 0.12, 0.05, 1.);`,
      );
  };
  let a = s.customProgramCacheKey?.() || "";
  s.customProgramCacheKey = () => `${a}|wg${tone}${key}`;
  return s;
}
/* A porch rocker: curved runners, turned front legs, raked back posts, a slatted seat that
   drops toward the back, five curved back slats under an arched crest rail, wide flat arms
   and turned stretchers. One merged mesh per chair. Front is +z. */
function rockerGeometry() {
  let parts = [],
    seed = 0,
    up = new THREE.Vector3(0, 1, 0),
    put = (g, a, b) => {
      let d = new THREE.Vector3().subVectors(b, a);
      g = grainify(g, ++seed);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.normalize()));
      g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      parts.push(g);
    },
    V = (x, y, z) => new THREE.Vector3(x, y, z),
    beam = (a, b, w, d, r = 0.6) => put(softBox(w, a.distanceTo(b), d, r, 1), a, b),
    rod = (a, b, r) => put(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 10, 1), a, b),
    turned = (a, b, r) => {
      let L = a.distanceTo(b),
        pr = [
          [0, 1.05], [0.05, 1.2], [0.09, 1.0], [0.28, 0.92], [0.31, 1.25], [0.335, 0.95], [0.5, 1.08],
          [0.7, 0.95], [0.84, 0.9], [0.87, 1.22], [0.9, 0.95], [0.985, 0.95], [1, 0.6],
        ].map(([t, k]) => new THREE.Vector2(r * k, (t - 0.5) * L)),
        g = new THREE.LatheGeometry(pr, 12);
      put(g, a, b);
    },
    rake = (y) => -17 - ((y - 44) * 13) / 66,
    bend = (x) => -2.2 * (1 - (x / 23) ** 2),
    yb = (z) => 0.0075 * z * z;
  for (let x of [-23, 23]) {
    let sh = new THREE.Shape(),
      z0 = -46,
      z1 = 42;
    sh.moveTo(z0, yb(z0) + 1.5);
    for (let k = 0; k <= 24; k++) {
      let z = z0 + ((z1 - z0) * k) / 24;
      sh.lineTo(z, yb(z));
    }
    for (let k = 24; k >= 0; k--) {
      let z = z0 + ((z1 - z0) * k) / 24,
        t = 1 - Math.abs(z) / 46;
      sh.lineTo(z, yb(z) + 3.4 + 1.8 * t);
    }
    let g = new THREE.ExtrudeGeometry(sh, { depth: 2.6, bevelEnabled: true, bevelThickness: 0.4, bevelSize: 0.4, bevelSegments: 2, curveSegments: 2 });
    g.translate(0, 0, -1.3);
    g = grainify(g, ++seed);
    g.rotateY(-Math.PI / 2);
    g.translate(x, 0, 0);
    parts.push(g);
  }
  for (let x of [-21, 21]) {
    turned(V(x, 6.2, 17), V(x, 63, 17), 1.75);
    beam(V(x, 6.2, -17), V(x, 44, -17), 3.6, 3.6, 0.7);
    beam(V(x, 43.5, -17), V(x * 1.04, 111, -30), 3.4, 3.4, 0.8);
    beam(V(x, 42, -18.5), V(x, 42, 18.5), 2.4, 6, 0.6);
    rod(V(x, 21, 17), V(x, 21, -17), 1.05);
    beam(V(x * 1.08, 64.5, rake(64) - 1), V(x * 1.2, 64.5, 25), 7.5, 2.2, 0.9);
  }
  beam(V(-21, 42, 18), V(21, 42, 18), 6, 2.4, 0.6);
  beam(V(-21, 42, -17), V(21, 42, -17), 6, 2.4, 0.6);
  rod(V(-21, 24, 17), V(21, 24, 17), 1.05);
  rod(V(-21, 24, -17), V(21, 24, -17), 1.05);
  for (let k = 0; k < 7; k++) {
    let z = 16.5 - k * 5.3,
      y = 46.2 - (16.5 - z) * 0.06;
    beam(V(-22.8, y, z), V(22.8, y, z), 1.8, 4.6, k === 0 ? 0.85 : 0.55);
  }
  beam(V(-21, 55, rake(55) - 0.3), V(21, 55, rake(55) - 0.3), 5, 2, 0.6);
  for (let x of [-14, -7, 0, 7, 14]) beam(V(x, 56, rake(56) + bend(x)), V(x, 101, rake(101) + bend(x)), 4.4, 1.4, 0.5);
  {
    let sh = new THREE.Shape();
    sh.moveTo(-23, 0);
    for (let k = 0; k <= 16; k++) {
      let x = -23 + (46 * k) / 16;
      sh.lineTo(x, 7.5 + 3.2 * (1 - (x / 23) ** 2));
    }
    sh.lineTo(23, 0);
    sh.closePath();
    let g = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: true, bevelThickness: 0.5, bevelSize: 0.5, bevelSegments: 2, curveSegments: 2 });
    g.translate(0, 0, -0.8);
    g = grainify(g, ++seed);
    let P = g.attributes.position;
    for (let i = 0; i < P.count; i++) P.setZ(i, P.getZ(i) + bend(P.getX(i)));
    g.rotateX(-Math.atan2(13, 66));
    g.translate(0, 100, rake(100));
    parts.push(g);
  }
  let m = mergeGeometries(parts.map((g) => {
    for (let k of Object.keys(g.attributes)) if (!["position", "normal", "aGrain"].includes(k)) g.deleteAttribute(k);
    return g.index ? g.toNonIndexed() : g;
  }));
  m.computeVertexNormals();
  return m;
}
var rockerGeo = null;
function buildRocker(s, t, e, n, o, r) {
  rockerGeo ||= rockerGeometry();
  let a = new THREE.Mesh(rockerGeo, r);
  a.castShadow = a.receiveShadow = true;
  a.position.set(t, o, e);
  a.rotation.y = n;
  s.add(a);
}
function buildProps(s, t) {
  let n = addWoodGrain(
    new THREE.MeshPhysicalMaterial({
      color: 6834735,
      roughness: 0.42,
      clearcoat: 0.35,
      clearcoatRoughness: 0.4,
    }),
    { tone: 0.5, key: "rocker" },
  );
  for (let [o, r, a] of PROPS.rockers) buildRocker(s, o, r, Math.PI + a, t, n);
}
var DustMotes = class {
  constructor({
    count: t = 400,
    box: e = [10, 4, 10],
    center: n = [0, 1.5, 0],
    color: o = 16770764,
    size: r = 0.035,
    opacity: a = 0.55,
    seed: i = 1,
    drift: h = 0.08,
    firefly: fy = false,
  } = {}) {
    let l = seededRandom(i),
      c = new Float32Array(t * 3),
      u = new Float32Array(t);
    for (let f = 0; f < t; f++) {
      c[f * 3] = n[0] + (l() - 0.5) * e[0];
      c[f * 3 + 1] = n[1] + (l() - 0.5) * e[1];
      c[f * 3 + 2] = n[2] + (l() - 0.5) * e[2];
      u[f] = l() * 100;
    }
    let d = new THREE.BufferGeometry();
    d.setAttribute("position", new THREE.BufferAttribute(c, 3));
    d.setAttribute("phase", new THREE.BufferAttribute(u, 1));
    this.uniforms = {
      time: {
        value: 0,
      },
      map: {
        value: dotTexture(),
      },
      color: {
        value: new THREE.Color(o),
      },
      size: {
        value: r,
      },
      opacity: {
        value: a,
      },
      drift: {
        value: h,
      },
      box: {
        value: new THREE.Vector3(...e),
      },
      center: {
        value: new THREE.Vector3(...n),
      },
      pixelRatio: {
        value: 1,
      },
      awake: {
        value: 1,
      },
    };
    let p = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float time, size, drift, pixelRatio, awake; uniform vec3 box, center; attribute float phase; varying float vA;
        void main(){
          vec3 p = position;
          p.x += sin(time*0.13 + phase) * drift * 3.;
          p.z += cos(time*0.11 + phase*1.3) * drift * 3.;
          #ifdef FIREFLY
          // the common eastern firefly cruises low and dark, and every six seconds or so lights up
          // for most of a second while it dips and climbs, drawing a J in the air; then it sinks back
          float per = 5.2 + fract(phase * 7.31) * 2.6;
          float cyc = time / per + phase * 0.37;
          float k = fract(cyc) * per / 0.75, fl = min(k, 1.);
          float rest = 1. - smoothstep(1., per / 0.75, k);
          float head = phase * 2.4 + floor(cyc) * 1.9, swoop = 9. + 7. * fract(phase * 3.17);
          p.y += sin(time*0.17 + phase*2.) * drift * 2. + swoop * (fl * fl * 1.25 - 0.25 * sin(fl * 3.14159)) * rest;
          p.xz += vec2(cos(head), sin(head)) * swoop * 0.8 * smoothstep(0., 1., fl) * rest;
          #else
          p.y = center.y + mod(position.y - center.y + time * drift * 0.4 + box.y*0.5, box.y) - box.y*0.5;
          #endif
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          float ps = size * 600. * pixelRatio / max(-mv.z, 0.01);
          #ifdef FIREFLY
          // dark between flashes; the first ones are out before sunset, the rest wake as it gets darker
          vA = smoothstep(0., 0.14, fl) * (1. - smoothstep(0.6, 1., k)) * step(fract(phase * 0.613), awake);
          float lo = 1.7 * pixelRatio;
          vA *= clamp(ps / lo, 0.45, 1.);
          gl_PointSize = clamp(ps, lo, 64. * pixelRatio);
          #else
          gl_PointSize = min(ps, 64. * pixelRatio);
          vA = 0.4 + 0.6 * abs(sin(time*0.7 + phase*3.));
          #endif
          // a mote drifting right past the lens would be a huge soft blob: fade it out instead
          vA *= 1. - smoothstep(22. * pixelRatio, 56. * pixelRatio, ps);
        }`,
      fragmentShader: `
        uniform sampler2D map; uniform vec3 color; uniform float opacity; varying float vA;
        void main(){ vec4 t = texture2D(map, gl_PointCoord);
          #ifdef FIREFLY
          t.rgb *= 1. + 1.6 * t.a;
          #endif
          gl_FragColor = vec4(color * t.rgb, t.a * opacity * vA); }`,
    });
    this.points = new THREE.Points(d, p);
    this.points.frustumCulled = false;
    this.clock = null;
    if (fy) this.asFireflies();
  }
  /* Fireflies run on the yard's own clock (see buildYardLife), which stops under reduced motion. */
  asFireflies() {
    this.points.material.defines.FIREFLY = "";
    this.points.material.needsUpdate = true;
    this.clock = 0;
    return this;
  }
  update(t, e = 1) {
    this.uniforms.time.value = this.clock ?? t;
    this.uniforms.pixelRatio.value = e;
  }
};
/* Moths at the porch lights: a few pale moths circling each lantern once it is on, bumping back
   off the wall, their wings catching the light as they beat. One draw call of a few points. */
function porchMoths(lamps, per) {
  let n = lamps.length * per,
    pos = new Float32Array(n * 3),
    wall = new Float32Array(n * 3),
    ph = new Float32Array(n),
    rnd = seededRandom(57);
  lamps.forEach(([p, out], li) => {
    for (let k = 0; k < per; k++) {
      let i = li * per + k;
      pos.set(p, i * 3);
      wall.set(out, i * 3);
      ph[i] = rnd() * 40;
    }
  });
  let g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("wall", new THREE.BufferAttribute(wall, 3));
  g.setAttribute("phase", new THREE.BufferAttribute(ph, 1));
  let uniforms = {
      time: { value: 0 },
      lights: { value: 0 },
      viewH: webLighting.viewH,
    },
    m = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        vertexShader: `
        uniform float time, lights, viewH; attribute vec3 wall; attribute float phase; varying float vFlap; varying float vL; varying float vA;
        void main(){
          float t = time * (0.75 + 0.45 * fract(phase * 3.7)) + phase * 10.;
          float th = t * 2.3 + 1.3 * sin(t * 0.83 + phase) + 0.6 * sin(t * 2.9);
          float R = 12. + 7. * sin(t * 0.61 + phase * 2.) + 3. * sin(t * 3.3);
          vec3 off = vec3(wall.z, 0., -wall.x) * cos(th) * R + wall * (3. + abs(sin(th)) * R * 0.8);
          off.y = 5. * sin(t * 1.7 + phase * 5.) + 2. * sin(t * 4.1) - 3.;
          vec4 mv = modelViewMatrix * vec4(position + off, 1.);
          gl_Position = projectionMatrix * mv;
          float px = 3.2 * projectionMatrix[1][1] * viewH * 0.5 / max(-mv.z, 1.), lo = viewH / 500.;
          gl_PointSize = max(px, lo);
          vA = min(1., px / lo) * step(0.01, lights);
          vFlap = abs(sin(time * 34. + phase * 20.));
          vL = lights * (0.2 + 1.5 / (1. + dot(off, off) / 140.));
        }`,
        fragmentShader: `
        varying float vFlap; varying float vL; varying float vA;
        void main(){
          vec2 q = gl_PointCoord * 2. - 1.;
          q.x /= 0.3 + 0.7 * vFlap;
          float a = (1. - smoothstep(0.55, 1., length(q))) * vA;
          if (a < 0.02) discard;
          // pale wings, but darker than the lit siding behind them: they read as flickering specks
          gl_FragColor = vec4(vec3(0.5, 0.39, 0.27) * vL * (0.25 + 0.65 * vFlap), a);
        }`,
      }),
    );
  m.frustumCulled = false;
  return { points: m, uniforms };
}
/* The small life of the yard that runs on its own clock: fireflies over the back lawn (and the
   front and side ones switched to the same flashing), moths at both porch lights, the television
   in the front room and the gusts crossing the lawn. The clock follows the film's time and stops
   under reduced motion, so all of it holds still then. */
function buildYardLife(s) {
  let q = s.engine.quality,
    back = new DustMotes({
      count: q.low ? 36 : q.mobile ? 56 : 84,
      box: [1500, 110, 1000],
      center: [-120, 72, -1280],
      color: 14086778,
      size: 2.2,
      opacity: 0.8,
      drift: 1.2,
      seed: 12,
      firefly: true,
    }),
    flies = [back, ...s.fireflies.map((f) => f.asFireflies())],
    L = s.house.lights,
    moths = porchMoths(
      [
        [[L.front.x, L.front.y - 1, HOUSE.z1 + 16], [0, 0, 1]],
        [[L.back.x, L.back.y - 1, HOUSE.z0 - 16], [0, 0, -1]],
      ],
      q.low ? 3 : q.mobile ? 4 : 6,
    ),
    tv = s.house.tv,
    rnd = seededRandom(73),
    now = [0.3, 0.34, 0.42],
    aim = [0.3, 0.34, 0.42],
    cut = 0,
    clock = 0;
  s.scene.add(back.points, moths.points);
  return {
    update(time, dt, sky, motion) {
      if (motion) {
        clock = time;
        /* television: a new picture every cut, each with its own brightness and cast */
        if (clock > cut) {
          let b = 0.22 + rnd() * 0.85;
          aim[0] = b * (0.7 + 0.3 * rnd());
          aim[1] = b * (0.8 + 0.2 * rnd());
          aim[2] = b * (0.9 + 0.3 * rnd());
          cut = clock + 0.35 + rnd() * rnd() * 3.6;
        }
        let e = Math.min(1, dt * 14);
        for (let k = 0; k < 3; k++) now[k] += (aim[k] - now[k]) * e;
      }
      let w = 1.25 * (1 + 0.05 * Math.sin(clock * 5.3));
      tv.value.set(now[0] * w, now[1] * w, now[2] * w);
      for (let f of flies) f.clock = clock;
      back.uniforms.awake.value = smoothstep(0.24, 0.62, sky.tod);
      back.points.visible = sky.tod > 0.24;
      back.update(clock, s.engine.pixelRatio);
      moths.points.visible = sky.lights > 0.01;
      moths.uniforms.time.value = clock;
      moths.uniforms.lights.value = sky.lights;
      lawnWind.value = clock;
    },
  };
}
function strandWeb(s, { seed: t = 2, sag: n = 0.25 } = {}) {
  let o = new THREE.Group(),
    r = seededRandom(t),
    a = s.map(([i, h]) => ({
      pts: sagCurve(new THREE.Vector3(...i), new THREE.Vector3(...h), n * 0.25 * (0.6 + r() * 0.6), 24),
      r: 0.0012,
      v: 0.8 + r() * 0.2,
    }));
  if (a.length)
    o.add(
      webStrands(a, {
        opacity: 0.85,
        glint: 1.2,
      }),
    );
  return o;
}
function woodpileWebs({ wall: s, logEndZ: t, slabY: e, x1: n, zFront: o, seed: r = 31 }) {
  let a = new THREE.Group(),
    i = seededRandom(r),
    h = () => [s - 0.05, e + 0.5 + Math.pow(i(), 1.4) * 38, t + i() * (o - t) * 0.8],
    l = () => [s - 3 - i() * (s - n), e + 1 + Math.pow(i(), 1.2) * 46, t + 0.15],
    c = () => [s - 0.5 - Math.pow(i(), 1.5) * (s - n) * 0.9, e + 0.04, t + 1 + Math.pow(i(), 1.3) * (o - t)],
    u = [h, l, c],
    d = [];
  for (let f = 0; f < 160; f++) {
    let m = Math.floor(i() * 3),
      b = Math.floor(i() * 3);
    if (b === m) b = (m + 1 + Math.floor(i() * 2)) % 3;
    let S = new THREE.Vector3(...u[m]()),
      M = new THREE.Vector3(...u[b]());
    if (!(S.distanceTo(M) > 28))
      d.push({
        pts: sagCurve(S, M, 0.03 + i() * 0.07),
        r: 7e-4 + i() * 6e-4,
        v: 0.6 + i() * 0.4,
      });
  }
  for (let f = 0; f < 8; f++) {
    let m = new THREE.Vector3(...l()),
      b = new THREE.Vector3(...c());
    if (!(m.distanceTo(b) > 30))
      d.push({
        pts: sagCurve(m, b, 0.01),
        r: 0.0016,
        v: 1,
      });
  }
  [
    {
      p: [s - 7, e + 6, t + 4],
      s: [16, 12],
      r: [-1.1, 0.35, 0.1],
    },
    {
      p: [s - 2.5, e + 9, t + 7],
      s: [12, 16],
      r: [0, Math.PI / 2 + 0.15, 0.1],
    },
    {
      p: [s - 11, e + 14, t + 1.5],
      s: [18, 14],
      r: [-0.25, 0.1, 0.3],
    },
    {
      p: [s - 5, e + 2.2, t + 11],
      s: [14, 10],
      r: [-1.45, 0.4, 0],
    },
  ].forEach((f, m) => {
    d.push(...sheetStrandsForPlane(f, r + m, 0.9));
    a.add(sheetVeilForPlane(f, 0.45));
  });
  a.add(
    webStrands(d, {
      opacity: 1,
      glint: 1,
    }),
  );
  return a;
}
function webClusters({ sets: s, count: t = 60, maxLen: e = 40, sheets: o = [], seed: r = 7, opacity: a = 0.45, sag: i = [0.03, 0.07] }) {
  let h = new THREE.Group(),
    l = seededRandom(r),
    c = [],
    u = 0,
    d = 0,
    p = Math.round(t * 1.8);
  for (; d < p && u++ < p * 20; ) {
    let f = Math.floor(l() * s.length),
      m = Math.floor(l() * s.length);
    if (m === f) m = (f + 1) % s.length;
    let b = new THREE.Vector3(...s[f](l)),
      S = new THREE.Vector3(...s[m](l)),
      M = b.distanceTo(S);
    if (M > e || M < 2) continue;
    let g = l() < 0.12;
    c.push({
      pts: sagCurve(b, S, (i[0] + l() * i[1]) * (g ? 0.4 : 1)),
      r: g ? 0.0018 : 6e-4 + l() * 7e-4,
      v: g ? 1 : 0.55 + l() * 0.45,
    });
    d++;
  }
  o.forEach((f, m) => {
    c.push(...sheetStrandsForPlane(f, r * 31 + m, 0.6));
    h.add(sheetVeilForPlane(f, 0.3 + a * 0.2));
  });
  if (c.length)
    h.add(
      webStrands(c, {
        opacity: 1,
        glint: 1,
      }),
    );
  return h;
}
function sheetStrandsForPlane(s, t, e = 1) {
  let n = new THREE.Quaternion().setFromEuler(new THREE.Euler(...s.r)),
    o = new THREE.Vector3(s.s[0] / 2, 0, 0).applyQuaternion(n),
    r = new THREE.Vector3(0, s.s[1] / 2, 0).applyQuaternion(n),
    a = Math.round(Math.min(320, Math.max(40, s.s[0] * s.s[1] * 0.9)) * e);
  return webSheetStrands(new THREE.Vector3(...s.p), o, r, {
    count: a,
    seed: t,
    r: 8e-4,
  });
}
function sheetVeilForPlane(s, t) {
  let e = new THREE.Quaternion().setFromEuler(new THREE.Euler(...s.r));
  return webSheet(new THREE.Vector3(...s.p), new THREE.Vector3(s.s[0] / 2, 0, 0).applyQuaternion(e), new THREE.Vector3(0, s.s[1] / 2, 0).applyQuaternion(e), {
    opacity: t,
  });
}
var WEB_SPIDERS = {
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
    bands: false,
    /* a cellar spider's joints: a dark ring with a pale band either side of it */
    kneeDark: 0x2e2218,
    kneePale: 0xd6cbb6,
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
    bands: true,
  },
};
function paintVertices(s, t) {
  let e = s.attributes.position,
    n = new Float32Array(e.count * 3),
    o = new THREE.Color();
  for (let r = 0; r < e.count; r++) {
    t(o, e.getX(r), e.getY(r), e.getZ(r), r);
    n.set([o.r, o.g, o.b], r * 3);
  }
  s.setAttribute("color", new THREE.BufferAttribute(n, 3));
  s.deleteAttribute("uv");
  return s;
}
function buildWebSpider(s = "cellar", { seed: t = 5, scale: e = 1, rig: n = false } = {}) {
  let o = WEB_SPIDERS[s],
    r = seededRandom(t),
    a = [],
    i = [],
    h = [],
    l = (g) =>
      i.push({
        g,
        fn: () => [0, 0, 1, 0],
      }),
    c = (g) => new THREE.Color(g),
    u = new THREE.SphereGeometry(1, 14, 10);
  u.scale(...o.ceph);
  u.translate(0, o.ceph[1] * 0.6, o.ceph[2] * 0.55);
  a.push(paintVertices(u, (g, T, R) => g.copy(c(o.body)).lerp(c(o.bodyDark), Math.max(0, Math.min(1, 0.6 - R * 2 + (Math.abs(T) < 0.04 ? 0.5 : 0))))));
  l(u);
  let d = new THREE.SphereGeometry(1, 16, 12);
  d.scale(...o.abd);
  d.translate(0, o.abd[1] * 0.85, -o.abd[2] * 0.95);
  a.push(
    paintVertices(d, (g, T, R, v) => {
      let E = Math.abs(Math.sin((v + Math.abs(T) * 1.6) * 14)) > 0.7 && R > o.abd[1] * 0.9 ? 1 : 0;
      g.copy(c(o.body)).lerp(c(o.bodyDark), 0.25 + E * 0.5 + (r() - 0.5) * 0.15);
    }),
  );
  l(d);
  let p = [32, 68, 112, 150].map((g) => (g * Math.PI) / 180);
  for (let g of [-1, 1])
    for (let T = 0; T < 4; T++) {
      let R = p[T] + (r() - 0.5) * 0.12,
        v = o.legLen[T] * (0.95 + r() * 0.1),
        E = new THREE.Vector3(g * Math.sin(R), 0, Math.cos(R)),
        w = new THREE.Vector3(g * o.ceph[0] * 0.8 * Math.sin(R), o.ceph[1] * 0.5, o.ceph[2] * 0.55 + o.ceph[2] * 0.7 * Math.cos(R)),
        k = v * 0.3,
        A = v * 0.32,
        _ = v * 0.3,
        q = v * 0.08,
        L = w
          .clone()
          .addScaledVector(E, k * 0.55)
          .add(new THREE.Vector3(0, k * o.knee, 0)),
        z = L.clone()
          .addScaledVector(E, A * 0.85)
          .add(new THREE.Vector3(0, -A * 0.35, 0)),
        G = z.clone().addScaledVector(E, _ * 0.9);
      G.y = 0.02;
      let O = G.clone().addScaledVector(E, q);
      O.y = 0;
      let U = new THREE.CatmullRomCurve3([w, L, z, G, O], false, "catmullrom", 0.2),
        N = 20,
        j = creatureSense.detail() < 1 ? 4 : 6,
        P = new THREE.TubeGeometry(U, N, o.legR * (T === 0 || T === 3 ? 1 : 0.92), j, false),
        V = P.attributes.position,
        Z = j + 1;
      for (let ht = 0; ht <= N; ht++) {
        let At = ht / N,
          Yt = U.getPoint(At),
          Ge = 1 - At * 0.55;
        for (let we = 0; we < Z; we++) {
          let De = ht * Z + we,
            ge = new THREE.Vector3().fromBufferAttribute(V, De).sub(Yt).multiplyScalar(Ge).add(Yt);
          V.setXYZ(De, ge.x, ge.y, ge.z);
        }
      }
      paintVertices(P, (ht, At, Yt, Ge, we) => {
        let De = Math.floor(we / Z) / N,
          ge = o.bands && (Math.abs(De - 0.3) < 0.05 || Math.abs(De - 0.62) < 0.05 || Math.abs(De - 0.88) < 0.04);
        ht.copy(c(ge ? o.band : o.leg)).lerp(c(o.bodyDark), De > 0.93 ? 0.6 : 0);
        if (o.kneePale) {
          let jt = Math.min(Math.abs(De - 0.25), Math.abs(De - 0.5));
          if (jt < 0.034) ht.lerp(c(jt < 0.014 ? o.kneeDark : o.kneePale), jt < 0.014 ? 0.85 : 0.55);
        }
      });
      a.push(P);
      let st = 0,
        at = 1 / 0,
        Tt = new THREE.Vector3();
      for (let ht = 0; ht <= 100; ht++) {
        U.getPointAt(ht / 100, Tt);
        let At = Tt.distanceToSquared(L);
        if (At < at) {
          at = At;
          st = ht / 100;
        }
      }
      let Ct = h.length;
      h.push({
        hip: w.clone(),
        knee: L.clone(),
        dir: E.clone(),
        front: T === 0,
        rear: T === 3,
        len: v * e,
      });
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
    let T = new THREE.CapsuleGeometry(o.legR * 0.9, o.ceph[2] * 0.5, 3, 5);
    T.rotateX(Math.PI / 2 - 0.4);
    T.translate(g * o.ceph[0] * 0.35, o.ceph[1] * 0.4, o.ceph[2] * 1.3);
    a.push(paintVertices(T, (R) => R.copy(c(o.bodyDark))));
    l(T);
  }
  if (n)
    for (let { g, fn: T } of i) {
      let R = g.attributes.position.count,
        v = new Uint16Array(R * 4),
        E = new Float32Array(R * 4);
      for (let w = 0; w < R; w++) {
        let [k, A, _, q] = T(w);
        v[w * 4] = k;
        v[w * 4 + 1] = A;
        E[w * 4] = _;
        E[w * 4 + 1] = q;
      }
      g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(v, 4));
      g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(E, 4));
    }
  let f = mergeGeometries(a);
  f.computeVertexNormals();
  f.scale(e, e, e);
  let m = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.55,
    metalness: 0,
  });
  /* the cellar spider is pale and half clear: light comes through its body and legs */
  if (s === "cellar") addTranslucence(m, { tint: 0xffe6c4, amount: 0.8 });
  if (!n) {
    let g = new THREE.Mesh(f, m);
    g.userData.noOcclude = true;
    return g;
  }
  let b = new THREE.Bone(),
    S = [b];
  for (let g of h) {
    let T = new THREE.Bone(),
      R = new THREE.Bone();
    T.position.copy(g.hip).multiplyScalar(e);
    R.position.copy(g.knee).sub(g.hip).multiplyScalar(e);
    b.add(T);
    T.add(R);
    S.push(T, R);
    g.lift = new THREE.Vector3().crossVectors(g.dir, new THREE.Vector3(0, 1, 0)).normalize();
  }
  let M = new THREE.SkinnedMesh(f, m);
  M.add(b);
  M.bind(new THREE.Skeleton(S));
  M.userData.noOcclude = true;
  M.userData.dynamic = true;
  M.userData.legs = h;
  M.userData.reach = o.abd[2] * e;
  return M;
}
var UP = new THREE.Vector3(0, 1, 0),
  tmpQuatA = new THREE.Quaternion(),
  tmpQuatB = new THREE.Quaternion(),
  DEG = Math.PI / 180;
function animateCellarSpider(s, t) {
  let e = s.userData.legs;
  if (!e) return;
  let n = s.userData.idle;
  if (!n) {
    let h = seededRandom(911 + e.length);
    n = s.userData.idle = {
      rnd: h,
      last: t,
      at: s.getWorldPosition(new THREE.Vector3()),
      whirl: 0,
      spin: 0,
      calm: 0,
      next: t + 1.5 + h() * 3,
      body: 0,
      bodyFrom: 0,
      bodyTo: 0,
      bodyT0: 0,
      bodyDur: 0,
      leg: e.map(() => ({
        swing: 0,
        from: 0,
        to: 0,
        lift: 0,
        amp: 0,
        t0: -1,
        dur: 0,
      })),
    };
  }
  let o = n.rnd,
    dt = Math.min(0.05, Math.max(0, t - n.last));
  if (t - n.last > 1) n.next = Math.max(n.next, t + 0.8 + o() * 2.5);
  n.last = t;
  /* Disturbed (the pointer or a tap close by), a cellar spider whirls: it swings its body round
     and round in the web, feet holding on, too fast to see clearly, then winds down. */
  if (n.whirl < 0.02 && t > n.calm && creatureSense.near(n.at) < 7) {
    n.whirl = 1;
    n.calm = t + 7;
  }
  n.whirl = Math.max(0, n.whirl - dt / 2.8);
  n.spin += dt * (8 + 26 * n.whirl);
  let wr = s.userData.reach * 0.42 * n.whirl * n.whirl * (3 - 2 * n.whirl),
    wx = Math.cos(n.spin) * wr,
    wz = Math.sin(n.spin) * wr;
  let r = (h, l) => {
    let c = n.leg[h],
      u = e[h].front;
    c.from = c.swing;
    c.to = Math.max(-4.5, Math.min(4.5, c.swing + (o() - 0.5) * (u ? 7 : 5)));
    c.amp = (u ? 7 : 4.5) + o() * (u ? 5 : 3);
    c.t0 = l;
    c.dur = (u ? 0.55 : 0.45) + o() * 0.45;
  };
  if (t >= n.next) {
    let h = o(),
      l = e.length,
      c = o() < 0.5 ? 0 : l / 2,
      u = () => (o() < 0.45 ? c : c + 1 + Math.floor(o() * 3)) % l;
    if (h < 0.55) r(u(), t);
    else if (h < 0.8) {
      let d = u();
      r(d, t);
      r((d + l / 2) % l, t + 0.15 + o() * 0.3);
    } else {
      n.bodyFrom = n.body;
      n.bodyTo = Math.max(-1.4, Math.min(1.4, n.body + (o() - 0.5) * 1.6));
      n.bodyT0 = t;
      n.bodyDur = 0.7 + o() * 0.4;
      let d = 2 + Math.floor(o() * 2);
      for (let p = 0; p < d; p++) r(Math.floor(o() * l), t + 0.1 + p * (0.2 + o() * 0.2));
    }
    n.next = t + 2.5 + o() * 4.5;
  }
  let a = (h) => h * h * (3 - 2 * h);
  if (n.bodyDur > 0) {
    let h = Math.min(1, Math.max(0, (t - n.bodyT0) / n.bodyDur));
    n.body = n.bodyFrom + (n.bodyTo - n.bodyFrom) * a(h);
    if (h >= 1) n.bodyDur = 0;
  }
  let i = s.skeleton.bones;
  i[0].quaternion.setFromAxisAngle(UP, n.body * DEG);
  i[0].position.set(wx, Math.sin(n.spin * 2) * wr * 0.2, wz);
  for (let h = 0; h < e.length; h++) {
    let l = n.leg[h];
    if (l.t0 >= 0 && t >= l.t0) {
      let c = Math.min(1, (t - l.t0) / l.dur);
      l.lift = Math.sin(Math.PI * c) * l.amp;
      l.swing = l.from + (l.to - l.from) * a(Math.min(1, c * 1.15));
      if (c >= 1) {
        l.t0 = -1;
        l.lift = 0;
        l.swing = l.to;
      }
    }
    /* each leg turns at the hip against the body's swing, so its foot stays on its thread */
    tmpQuatA.setFromAxisAngle(UP, l.swing * DEG + (wx * e[h].lift.x + wz * e[h].lift.z) / (e[h].len * 0.85));
    tmpQuatB.setFromAxisAngle(e[h].lift, l.lift * DEG);
    i[1 + 2 * h].quaternion.multiplyQuaternions(tmpQuatA, tmpQuatB);
    i[2 + 2 * h].quaternion.setFromAxisAngle(e[h].lift, -0.55 * l.lift * DEG);
  }
}
function orientTo(s, t, e, n) {
  let o = new THREE.Vector3(...e).normalize(),
    r = new THREE.Vector3(...n);
  r.addScaledVector(o, -r.dot(o)).normalize();
  let a = new THREE.Vector3().crossVectors(o, r);
  s.matrixAutoUpdate = false;
  s.matrix.makeBasis(a, o, r).setPosition(new THREE.Vector3(...t).addScaledVector(o, 0.15));
  s.matrixWorldNeedsUpdate = true;
  return s;
}
/* A poured slab from x s..t, z e..n with its top at o: the edges are eased (a finished
   concrete edge catches a line of light instead of a knife-sharp box corner), and every face
   is mapped at the same scale as the top, so the sides read as the same concrete instead of
   the texture stretched into streaks. The material's repeat covers the top once (w by d). */
function slabBox(s, t, e, n, o, r, bev = 0.9) {
  let w = t - s,
    d = n - e,
    b = Math.min(bev, w / 4, d / 4, (o + 2) / 3),
    sh = new THREE.Shape();
  sh.moveTo(s + b, e + b);
  sh.lineTo(t - b, e + b);
  sh.lineTo(t - b, n - b);
  sh.lineTo(s + b, n - b);
  sh.closePath();
  let g = new THREE.ExtrudeGeometry(sh, {
    depth: o + 2 - 2 * b,
    bevelEnabled: b > 0.01,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 2,
    curveSegments: 1,
  });
  g.rotateX(Math.PI / 2);
  g.translate(0, o - b, 0);
  g.computeVertexNormals();
  let P = g.attributes.position,
    N = g.attributes.normal,
    U = new Float32Array(P.count * 2);
  for (let i = 0; i < P.count; i++) {
    let x = P.getX(i),
      y = P.getY(i),
      z = P.getZ(i),
      ax = Math.abs(N.getX(i)),
      ay = Math.abs(N.getY(i)),
      az = Math.abs(N.getZ(i));
    /* Each face's u runs along up x outward normal and v runs up, so every face maps
       right-handed: a mirrored map would tip the normal map the wrong way and shade
       that side as if it faced away from the light. */
    if (ay >= ax && ay >= az) (U[i * 2] = (x - s) / w), (U[i * 2 + 1] = (n - z) / d);
    else if (ax >= az) (U[i * 2] = (N.getX(i) > 0 ? z - e : n - z) / w), (U[i * 2 + 1] = (y + 2) / d);
    else (U[i * 2] = (N.getZ(i) > 0 ? x - s : t - x) / w), (U[i * 2 + 1] = (y + 2) / d);
  }
  g.setAttribute("uv", new THREE.BufferAttribute(U, 2));
  g.setAttribute("uv1", new THREE.BufferAttribute(U, 2));
  let a = new THREE.Mesh(g, r);
  a.receiveShadow = true;
  return a;
}
var ANTHILL_POS = [ANT_TRAIL[0][0] - 2.5, 0, ANT_TRAIL[0][2] - 7];
/* The mound's shape, in centimetres: radius, height, how far its crumb skirt spreads, and
   the entrance on top (hole radius, the rim heaped round it). */
var ANTHILL = { R: 10.5, H: 4.6, spread: 1.38, hole: 1.45, rim: 2.5, top: 0 };
function anthillRadius(a) {
  return ANTHILL.R * (1 + 0.1 * Math.sin(3 * a + 1.3) + 0.06 * Math.sin(5 * a + 0.4) + 0.035 * Math.sin(9 * a + 2.1));
}
/* Height of the mound at a point on the ground, or null off it (unless `edge`, which returns
   the ground there instead). Used for the mesh, its pellets and the ants' feet. */
function anthillHeight(x, z, edge = false) {
  let dx = x - ANTHILL_POS[0],
    dz = z - ANTHILL_POS[2],
    r = Math.hypot(dx, dz),
    R = anthillRadius(Math.atan2(dz, dx)),
    rn = r / R;
  if (rn > ANTHILL.spread) return edge ? 0.02 : null;
  let dome = ANTHILL.H * Math.pow(Math.max(0, 1 - rn * rn), 1.2),
    skirt = 0.7 * smoothstep(ANTHILL.spread, 0.9, rn),
    fade = smoothstep(ANTHILL.spread, 1.05, rn),
    w = fade * Math.min(1, dome / 1.6 + 0.35),
    y =
      dome +
      skirt +
      (fbm3(x * 0.26, 3.1, z * 0.26, 3, 5) - 0.5) * 1.7 * w +
      (fbm3(x * 1.05, 7.7, z * 1.05, 2, 9) - 0.5) * 0.75 * w +
      (fbm3(x * 3.2, 1.3, z * 3.2, 1, 13) - 0.5) * 0.22 * fade;
  y += 1.15 * Math.exp(-(((r - ANTHILL.rim) / 0.8) ** 2)) * (0.75 + 0.5 * fbm3(x * 0.8, 5.5, z * 0.8, 2, 17));
  /* The entrance: a rounded lip, then walls that fall almost straight down. */
  let lip = smoothstep(ANTHILL.hole * 1.45, ANTHILL.hole * 1.02, r),
    drop = smoothstep(ANTHILL.hole * 1.04, ANTHILL.hole * 0.72, r);
  y -= 0.35 * lip;
  y = y + (0.45 - y) * Math.pow(drop, 0.8);
  return y - 0.04;
}
ANTHILL.top = anthillHeight(ANTHILL_POS[0] + ANTHILL.rim, ANTHILL_POS[2]);
/* The mound mesh, kept so the ant path can be laid over its surface. */
function nearAntTrail(s, t, hw = 1.8) {
  for (let e = 0; e < ANT_TRAIL.length - 1; e++) {
    let [n, , o] = ANT_TRAIL[e],
      [r, , a] = ANT_TRAIL[e + 1],
      i = r - n,
      h = a - o,
      l = Math.max(0, Math.min(1, ((s - n) * i + (t - o) * h) / (i * i + h * h)));
    if (Math.hypot(s - n - i * l, t - o - h * l) < hw) return true;
  }
  return Math.hypot(s - ANTHILL_POS[0], t - ANTHILL_POS[2]) < 12;
}
function grassPatch({ cx: s, cz: t, w: e, d: n, count: o, seed: r = 3, height: a = [4, 10], avoid: i = null, segs: sg = 4, wide = 1 }) {
  let h = seededRandom(r),
    l = new THREE.PlaneGeometry(1, 1, 1, sg);
  l.translate(0, 0.5, 0);
  let c = l.attributes.position;
  for (let v = 0; v < c.count; v++) {
    let E = c.getY(v);
    c.setX(v, c.getX(v) * Math.min(1, 0.55 + E * 1.8) * Math.min(1, (1 - E) * 2.2 + 0.07));
    c.setZ(v, E * E * 0.3);
  }
  l.computeVertexNormals();
  let u = new THREE.MeshStandardMaterial({
      color: 16777215,
      roughness: 0.56,
      side: THREE.DoubleSide,
    }),
    d = {
      time: {
        value: 0,
      },
    };
  u.onBeforeCompile = (v) => {
    v.uniforms.time = d.time;
    v.vertexShader = v.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float time;
varying float vGH, vBX, vBH, vCut, vFar;`,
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
        transformed.y -= bow * 0.3;
        // two in five were cut by the mower and end square, the rest taper to a point
        vCut = step(0.6, fract(vBH * 13.7));
        transformed.x *= 1. + 6. * vCut * step(0.99, position.y);
        // seen from across the yard they sink into the lawn they grow out of
        vFar = smoothstep(400., 1150., distance(ip.xyz, cameraPosition));
        transformed *= 1. - vFar;`,
      );
    let E = u.userData.baked ? "bakeGlowVis" : "1.";
    v.fragmentShader = v.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying float vGH, vBX, vBH, vCut, vFar;`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        // dark down among the stems, lighter and a little dry toward the tip; a midrib and fine veins
        diffuseColor.rgb *= mix(mix(0.2, 1., smoothstep(0., 0.75, vGH)), 0.8, vFar);
        diffuseColor.rgb *= (0.8 + 0.2 * smoothstep(0.03, 0.2, abs(vBX))) * (1. + 0.05 * sin(vBX * 44.));
        diffuseColor.rgb *= mix(vec3(1.), vec3(1.22, 1.1, 0.72), smoothstep(0.72, 1., vGH) * 0.4);
        // the end the mower tore dries to tan
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.19, 0.145, 0.085), smoothstep(0.88, 0.97, vGH + 0.03 * sin(vBX * 31. + vBH * 40.)) * (0.35 + 0.5 * vCut));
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
  };
  u.customProgramCacheKey = () => "grass5";
  let p = new THREE.InstancedMesh(l, u, o),
    f = new THREE.Matrix4(),
    m = new THREE.Quaternion(),
    b = new THREE.Euler(),
    S = new THREE.Vector3(),
    M = new THREE.Vector3(),
    g = new THREE.Color(),
    T = [];
  for (let v = 0; v < o / 40; v++) T.push([s + (h() - 0.5) * e, t + (h() - 0.5) * n]);
  let R = 0;
  for (let v = 0; v < o; v++) {
    /* seven in ten grow in a tuft and arch out of the middle of it */
    let fan = null;
    if (h() < 0.7) {
      let q = T[Math.floor(h() * T.length)],
        L = h() * 6.283,
        z = Math.pow(h(), 0.7) * 3.6;
      M.set(q[0] + Math.cos(L) * z, 0, q[1] + Math.sin(L) * z);
      fan = 1.571 - L;
    } else M.set(s + (h() - 0.5) * e, 0, t + (h() - 0.5) * n);
    if (Math.abs(M.x - s) > e / 2 || Math.abs(M.z - t) > n / 2 || (i && i(M.x, M.z))) continue;
    let E = Math.min(1 - Math.abs(M.x - s) / (e / 2), 1 - Math.abs(M.z - t) / (n / 2));
    if (E < 0.4 && h() > Math.pow(E / 0.4, 1.5)) continue;
    let tiltX = (h() - 0.5) * 0.35,
      turn = h();
    b.set(tiltX, fan === null ? turn * Math.PI * 2 : fan + (turn - 0.5) * 1.8, (h() - 0.5) * 0.35);
    m.setFromEuler(b);
    let w = fbm3(M.x / 140, 0.5, M.z / 140, 3, 21),
      k = (a[0] + h() * (a[1] - a[0])) * (0.55 + 0.45 * Math.min(1, E / 0.4)) * (1 + w * 0.25);
    S.set((0.21 + h() * 0.21) * wide, k, 1);
    p.setMatrixAt(R, f.compose(M, m, S));
    let A = h() < 0.08 + Math.max(0, -w) * 0.2 ? 1 : 0,
      _ = Math.max(0, fbm3(M.x / 60 + 9, 1.5, M.z / 60, 2, 5)) * 0.6;
    g.setRGB(0.062 + h() * 0.036 + A * 0.075 + _ * 0.035, 0.092 + h() * 0.05 + A * 0.04 + w * 0.02 + _ * 0.02, 0.029 + h() * 0.018 + A * 0.012 - _ * 0.008);
    p.setColorAt(R, g);
    R++;
  }
  p.count = R;
  p.receiveShadow = true;
  p.userData.noOcclude = true;
  p.computeBoundingSphere();
  return {
    mesh: p,
    uniforms: d,
  };
}
/* A paper wasp nest, seen from below: one open comb of six-sided cells hung from a short stalk.
   Each cell is a mouth with a rounded lip, a wall going up into the dark (the darkness is painted
   into the vertices, so it costs nothing) and a short skirt outside, so cells of different depth
   leave no gaps; the cells round the edge carry their full outer wall. The paper is chewed wood,
   laid down in strips from whatever wood was handy, so it runs in grey and brown bands and one
   patch of comb differs from the next. In the middle the cells are capped with silk (pupae),
   beside them grubs sit head down inside open cells, and the newest cells are empty. */
function buildNest({ cellR: s = 0.3, radius: t = 5.3, seed: e = 7 } = {}) {
  let n = seededRandom(e),
    o = new THREE.Group(),
    detail = creatureSense.detail(),
    maps = paperMaps(),
    at = new THREE.Vector3(),
    size = new THREE.Vector3(),
    turn = new THREE.Quaternion(),
    pitch = Math.sqrt(3) * s,
    reach = Math.ceil(t / pitch) + 1,
    cells = new Map(),
    paper = (options) =>
      new THREE.MeshStandardMaterial({
        map: maps.map,
        normalMap: detail > 0 ? maps.normalMap : null,
        vertexColors: true,
        roughness: 0.95,
        ...options,
      }),
    /* rings of [radius, height, shade] round a six-sided axis, joined into a skin */
    hexSkin = (rings, corners = 6) => {
      let g = new THREE.BufferGeometry(),
        across = corners + 1,
        pos = [],
        uv = [],
        col = [],
        index = [];
      rings.forEach(([radius, y, shade], row) => {
        for (let i = 0; i < across; i++) {
          let a = (i / corners) * Math.PI * 2,
            hex = lerp(0.95, Math.cos(Math.PI / 6) / Math.cos(((a + 1e-6) % (Math.PI / 3)) - Math.PI / 6), Math.min(1, (radius / s) ** 2));
          pos.push(Math.sin(a) * radius * hex, y, Math.cos(a) * radius * hex);
          uv.push(i / corners, y * 1.4 + radius);
          col.push(shade, shade, shade);
          if (row && i < corners) {
            let b = row * across + i,
              c = b - across;
            index.push(c, b, c + 1, c + 1, b, b + 1);
          }
        }
      });
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(index);
      return weldNormals(g);
    };
  for (let row = -reach; row <= reach; row++)
    for (let k = -reach; k <= reach; k++) {
      let x = pitch * (row + k / 2),
        z = s * 1.5 * k,
        d = Math.hypot(x * 0.9, z * 1.1);
      if (d <= t * (0.9 + n() * 0.12)) cells.set(row + "," + k, { row, k, x, z, d, depth: 1.1 + (1 - d / t) + n() * 0.15 });
    }
  let list = [...cells.values()],
    edge = list.filter(({ row, k }) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]].some(([a, b]) => !cells.has(row + a + "," + (k + b)))),
    capped = [],
    grubs = [];
  for (let c of list) {
    let brood = c.d / t + 0.16 * fbm3(c.x * 0.5, 3.1, c.z * 0.5, 2, 13);
    if (brood > 0.14 && brood < 0.4 && n() < 0.55) capped.push(c);
    else if (brood < 0.66 && n() < 0.55) grubs.push(c);
  }
  let m = new THREE.Matrix4(),
    tint = new THREE.Color(),
    grey = new THREE.Color(0xb4aa9a),
    brown = new THREE.Color(0x8a6f52),
    /* one draw call for all the cells of a kind */
    scatter = (geometry, material, where, place, shade) => {
      let mesh = new THREE.InstancedMesh(geometry, material, where.length);
      where.forEach((c, i) => {
        place(c);
        mesh.setMatrixAt(i, m.compose(at, turn, size));
        mesh.setColorAt(i, shade(c));
      });
      mesh.receiveShadow = true;
      o.add(mesh);
      return mesh;
    },
    patch = (c) => tint.copy(grey).lerp(brown, smoothstep(-0.35, 0.45, fbm3(c.x * 0.45, 7.7, c.z * 0.45, 2, 29))).multiplyScalar(0.8 + 0.3 * hash3(c.row, c.k, 3)),
    hang = (c) => (at.set(c.x, 0, c.z), size.set(1, c.depth, 1)),
    comb = paper();
  scatter(
    hexSkin([
      [s, -0.74, 0.3],
      [s, -0.985, 0.7],
      ...(detail > 0 ? [[s * 0.94, -1.012, 1.05]] : []),
      [s * 0.86, -0.995, 0.95],
      [s * 0.83, -0.86, 0.4],
      [s * 0.8, -0.05, 0.02],
    ]),
    comb,
    list,
    hang,
    patch,
  );
  scatter(
    hexSkin([
      [s * 0.97, 0, 0.55],
      [s * 1.005, -0.5, 0.8],
      [s * 1.005, -0.985, 0.9],
    ]),
    comb,
    edge,
    hang,
    patch,
  ).castShadow = true;
  scatter(
    hexSkin(
      [
        [s * 0.96, 0.02, 0.5],
        [s * 0.8, -0.07, 0.85],
        [s * 0.45, -0.13, 1],
        [0.001, -0.15, 1],
      ],
      detail > 0 ? 12 : 6,
    ),
    paper({ map: null, normalMap: null }),
    capped,
    (c) => (at.set(c.x, -c.depth, c.z), size.set(1, 0.8 + 0.5 * n(), 1)),
    () => tint.set(0x71685a).multiplyScalar(0.72 + 0.4 * n()),
  );
  /* a grub: a dull cream body curled in its cell, ringed, the small tan head lying to one side */
  let grub = new THREE.SphereGeometry(s * 0.7, detail > 0 ? 14 : 9, detail > 0 ? 10 : 7);
  paintVertices(grub, (color, x, y) => {
    let down = -y / (s * 0.7);
    color.setRGB(0.36, 0.3, 0.2).multiplyScalar((0.1 + 0.9 * smoothstep(0, 0.85, down)) * (0.86 + 0.14 * Math.cos(down * 34)));
    if (down > 0.96) color.setRGB(0.2, 0.115, 0.05);
  });
  scatter(
    grub,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42 }),
    grubs,
    (c) => (at.set(c.x, -c.depth + 0.42 + n() * 0.3, c.z), size.set(1, 0.8, 1), turn.setFromEuler(new THREE.Euler((n() - 0.5) * 1.5, 0, (n() - 0.5) * 1.5))),
    () => tint.setScalar(0.8 + 0.2 * n()),
  );
  /* the paper roof over the comb, drawn up to the stalk it hangs by */
  let roof = new THREE.LatheGeometry(
    [
      [0.1, 1.9],
      [0.13, 1.1],
      [0.22, 0.72],
      [0.8, 0.5],
      [t * 0.55, 0.3],
      [t * 0.9, 0.08],
      [t * 0.93, -0.12],
      [0, -0.03],
    ]
      .map(([x, y]) => new THREE.Vector2(x, y))
      .reverse(),
    detail > 0 ? 36 : 22,
  );
  roof.scale(1 / 0.92, 1, 1 / 1.12);
  paintVertices(roof, (color, x, y) => color.copy(grey).lerp(brown, 0.45).multiplyScalar(y < 0.02 ? 0.12 : 0.8));
  let cover = new THREE.Mesh(roof, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }));
  cover.castShadow = true;
  o.add(cover);
  return o;
}
/* The drive: gravel packed dark and smooth where four sets of tires run, loose and paler between
   them, thinning to soil and creeping grass along both sides. */
function driveFinish(m, q) {
  let [x0, x1, z0, z1] = HARDSCAPE[5];
  m.onBeforeCompile = (a) => {
    a.uniforms.clumpTex = turfSet(q).clumpTex;
    a.vertexShader = a.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vDriveW;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvDriveW = position.xz;");
    a.fragmentShader = a.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vDriveW; uniform sampler2D clumpTex;")
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        { vec4 k = texture2D(clumpTex, vDriveW / 440.);
          float wheel = abs(abs(abs(vDriveW.x - ${((x0 + x1) / 2).toFixed(1)}) - 132.) - 72.) + (k.g - 0.5) * 22.;
          float packed = 1. - smoothstep(10., 34., wheel);
          diffuseColor.rgb *= mix(0.72 + 0.62 * k.r, 0.66 + 0.1 * k.g, packed);
          float side = min(min(vDriveW.x - ${x0.toFixed(1)}, ${x1.toFixed(1)} - vDriveW.x), min(vDriveW.y - ${z0.toFixed(1)}, ${z1.toFixed(1)} - vDriveW.y));
          float over = 1. - smoothstep(0., 0.34, side / 62. + (k.r - 0.42) * 0.9);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.062, 0.050, 0.034), vec3(0.050, 0.062, 0.022), smoothstep(0.45, 0.6, k.g)) * (0.5 + k.r), over * 0.85); }`,
      );
  };
  m.customProgramCacheKey = () => "drive";
  return m;
}
/* Grass standing up out of the lawn: small fans of blades, all in one draw. `spots` is a list of
   [x, z, turn, height, tone]. With `carpet` the spots are a square of lawn that wraps
   round to stay in front of the lens, so the nearest turf always has real blades on it.
   They grow in as the lens lifts off the ground; the macro shots have their own, finer grass. */
function standingTufts(q, spots, { blades = 6, wide = 0.2, carpet = 0, from = 45 } = {}) {
  let rnd = seededRandom(83),
    pos = [],
    blade = [],
    idx = [];
  for (let b = 0; b < blades; b++) {
    let a = (b / blades) * 6.283 + rnd() * 0.9,
      r = 0.05 + rnd() * 0.3,
      reach = 0.12 + rnd() * 0.5,
      top = 0.55 + rnd() * 0.45,
      turn = a + 1.57 + (rnd() - 0.5) * 1.6,
      hash = rnd(),
      n = pos.length / 3;
    for (let [t, w] of [
      [0, 0.8],
      [0.5, 1],
      [1, 0.12],
    ]) {
      let out = r + reach * t * t;
      for (let side of t < 1 ? [-1, 1] : [1]) {
        pos.push(Math.cos(a) * out, top * t * (1 - 0.12 * t), Math.sin(a) * out);
        blade.push(Math.cos(turn) * w * wide * side, Math.sin(turn) * w * wide * side, t, hash);
      }
    }
    idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2, n + 2, n + 3, n + 4);
  }
  let g = new THREE.InstancedBufferGeometry(),
    count = spots.length,
    root = new Float32Array(count * 4),
    tone = new Float32Array(count);
  spots.forEach((s, i) => {
    for (let k = 0; k < 4; k++) root[i * 4 + k] = s[k];
    tone[i] = s[4];
  });
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3));
  g.setAttribute("blade", new THREE.Float32BufferAttribute(blade, 4));
  g.setAttribute("root", new THREE.InstancedBufferAttribute(root, 4));
  g.setAttribute("tone", new THREE.InstancedBufferAttribute(tone, 1));
  g.setIndex(idx);
  let m = new THREE.MeshStandardMaterial({ roughness: 1, envMapIntensity: 0.35, side: THREE.DoubleSide }),
    time = { value: 0 },
    at = { value: new THREE.Vector2() };
  m.onBeforeCompile = (a) => {
    Object.assign(a.uniforms, turfSet(q), { time, tuftAt: at, viewH: webLighting.viewH });
    a.vertexShader = a.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        attribute vec4 blade, root; attribute float tone;
        uniform float time, viewH; uniform vec2 tuftAt;
        varying vec4 vTuft; varying float vTuftAlong;
        ${turfPars}`,
      )
      .replace(
        "#include <beginnormal_vertex>",
        `
        vec2 tw = root.xy; float th = root.w * smoothstep(${from.toFixed(1)}, ${(from * 1.8).toFixed(1)}, cameraPosition.y);
        ${
          carpet
            ? `tw = tuftAt + mod(root.xy - tuftAt + ${(carpet / 2).toFixed(1)}, ${carpet.toFixed(1)}) - ${(carpet / 2).toFixed(1)};
        { vec2 e = abs(tw - tuftAt) / ${(carpet / 2).toFixed(1)}; th *= 1. - smoothstep(0.6, 1., max(e.x, e.y)); }`
            : ""
        }
        vec4 yd = yardAt(tw), cl = texture2D(clumpTex, tw / 440.);
        float state = yd.a * 2. - 1.;
        ${carpet ? "th *= smoothstep(0.02, 0.06, yd.r) * (1. - 0.8 * clamp(state, 0., 1.)) * (0.62 + 0.75 * cl.r);" : ""}
        vec2 lean = yd.gb * 2. - 1.;
        float bt = blade.z, cy = cos(root.z), sy = sin(root.z);
        vec2 off = vec2(cy * position.x - sy * position.z, sy * position.x + cy * position.z);
        vec2 across = vec2(cy * blade.x - sy * blade.y, sy * blade.x + cy * blade.y);
        float sway = sin(time * 1.1 + tw.x * 0.021 + tw.y * 0.017) * 0.05 + turfGust(tw) * 0.22;
        off += (lean * 0.4 + vec2(0.25, 1.) * sway) * bt * bt;
        vec3 tuft = vec3(tw.x + off.x * th, position.y * th, tw.y + off.y * th);
        // never thinner than most of a pixel, so far blades stay grass instead of sparkle
        float far = distance(tuft, cameraPosition), wd = length(across);
        across *= max(1., 0.7 * far / (viewH * projectionMatrix[1][1] * wd)) * min(1., th);
        tuft.xz += across;
        vec3 objectNormal = normalize(vec3(off.x * 0.45, 1., off.y * 0.45));
        { float k = fract(blade.w * 7.3 + tone * 3.7);
          float worn = max(smoothstep(0.86, 0.9, k) * 0.9, clamp(state, 0., 1.) * 0.55);
          vec3 c = turfTint(worn, clamp(-state, 0., 1.), cl.r * 0.7 + cl.g * 0.5 - 0.1 + (k - 0.4) * 0.3);
          vTuftAlong = turfSheen(lean, tw);
          float lit = mix(0.6, 2.15, bt * bt) * (0.7 + 0.55 * tone);
          vTuft = vec4(c * mix(lit, 1.2, smoothstep(900., 3000., far) * 0.75) * (1. + 0.22 * vTuftAlong), bt); }`,
      )
      .replace("#include <begin_vertex>", "vec3 transformed = tuft;");
    a.fragmentShader = a.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec4 vTuft; varying float vTuftAlong;`,
      )
      .replace(
        "#include <color_fragment>",
        `diffuseColor.rgb = vTuft.rgb;
        turfAlong = vTuftAlong;
        turfOpen = 0.2 + 0.9 * vTuft.a;`,
      )
      // both faces of a blade are lit like the turf round it, not one light and one dark
      .replace("#include <normal_fragment_begin>", "vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;");
    turfLighting(a, m);
  };
  m.customProgramCacheKey = () => `tufts${carpet}|${from}`;
  let mesh = new THREE.Mesh(g, m),
    look = new THREE.Vector3();
  /* the same handle an instanced mesh has, so the scene can thin the grass on a slow machine */
  mesh.count = count;
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  mesh.userData.noOcclude = true;
  mesh.onBeforeRender = (r, s, cam) => {
    g.instanceCount = cam.position.y > from ? mesh.count : 0;
    if (!carpet) return;
    look.setFromMatrixColumn(cam.matrixWorld, 2);
    let k = (cam.position.y * 1.5 + carpet * 0.36) / (Math.hypot(look.x, look.z) || 1);
    at.value.set(cam.position.x - look.x * k, cam.position.z - look.z * k);
  };
  return { mesh, uniforms: { time } };
}
/* Where the trimmer misses: longer grass hugging the walk, the drive, the slabs, the beds and the
   trunks, leaning out over the edge so no lawn ends in a ruled line. */
function edgeTuftSpots(gap) {
  let rnd = seededRandom(91),
    out = [],
    put = (x, z, near) => {
      if (hardscapeDistance(x, z) < 0.2 || nearAntTrail(x, z, 7)) return;
      out.push([x, z, rnd() * 6.283, (4.5 + rnd() * rnd() * 6.5) * (0.7 + 0.3 * near), rnd()]);
    };
  for (let [x0, x1, z0, z1] of HARDSCAPE) {
    let w = x1 - x0,
      d = z1 - z0,
      round = 2 * (w + d);
    for (let s = rnd() * gap; s < round; s += gap * (0.45 + rnd() * 1.1)) {
      let near = Math.pow(rnd(), 1.7),
        o = 0.6 + (1 - near) * 13;
      if (rnd() < 0.12) continue;
      if (s < w) put(x0 + s, z0 - o, near);
      else if (s < w + d) put(x1 + o, z0 + s - w, near);
      else if (s < 2 * w + d) put(x0 + s - w - d, z1 + o, near);
      else put(x0 - o, z0 + s - 2 * w - d, near);
    }
  }
  for (let [x, z, b] of TREES)
    if (Math.hypot(x, z) < 3000)
      for (let i = 0, n = 260 / gap; i < n; i++) {
        let a = rnd() * 6.283,
          r = 24 * b + 1 + rnd() * rnd() * 26;
        put(x + Math.cos(a) * r, z + Math.sin(a) * r, 1);
      }
  return out;
}
/* A few leaves down early: most under the trees, some blown up against the paving. One draw. */
function fallenLeaves(count) {
  let rnd = seededRandom(97),
    g = new THREE.PlaneGeometry(1, 1, 2, 4),
    P = g.attributes.position,
    U = g.attributes.uv,
    cell = new Float32Array(count * 2),
    m = new THREE.MeshStandardMaterial({ map: deadLeafAtlas(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.85 }),
    leaves = new THREE.InstancedMesh(g, m, count),
    m4 = new THREE.Matrix4(),
    q = new THREE.Quaternion(),
    e = new THREE.Euler(),
    v = new THREE.Vector3(),
    s = new THREE.Vector3(),
    c = new THREE.Color(),
    shade = TREES.filter(([x, z]) => Math.hypot(x, z) < 2900);
  for (let i = 0; i < P.count; i++) {
    P.setZ(i, 0.5 * P.getX(i) ** 2 + 0.35 * P.getY(i) ** 2);
    U.setXY(i, U.getX(i) / 2, U.getY(i) / 2);
  }
  g.rotateX(-Math.PI / 2);
  g.computeVertexNormals();
  for (let n = 0, tries = 0; n < count && tries < count * 20; tries++) {
    let x,
      z,
      pick = rnd();
    if (pick < 0.45) {
      let t = shade[Math.floor(rnd() * shade.length)],
        a = rnd() * 6.283,
        r = 40 + Math.sqrt(rnd()) * 330;
      x = t[0] + Math.cos(a) * r;
      z = t[1] + Math.sin(a) * r;
    } else {
      x = -1500 + rnd() * 3000;
      z = -300 + rnd() * 2300;
      if (pick < 0.8 && Math.abs(hardscapeDistance(x, z) - 9) > 14) continue;
    }
    let top = 3;
    for (let [x0, x1, z0, z1, h] of HARDSCAPE) if (x > x0 && x < x1 && z > z0 && z < z1) top = h ? h + 0.5 : -1;
    if (top < 0) continue;
    let k = 6.5 + rnd() * 5;
    e.set((rnd() - 0.5) * 0.7, rnd() * 6.283, (rnd() - 0.5) * 0.7, "YXZ");
    leaves.setMatrixAt(n, m4.compose(v.set(x, top, z), q.setFromEuler(e), s.set(k, k * (rnd() < 0.3 ? -0.8 : 1), k)));
    leaves.setColorAt(n, c.setRGB(1, 0.92, 0.84).multiplyScalar(0.75 + rnd() * 0.6));
    cell[n * 2] = rnd() < 0.5 ? 0 : 0.5;
    cell[n * 2 + 1] = rnd() < 0.5 ? 0 : 0.5;
    n++;
  }
  g.setAttribute("leafCell", new THREE.InstancedBufferAttribute(cell, 2));
  m.onBeforeCompile = (a) => {
    a.vertexShader = a.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec2 leafCell;")
      .replace("#include <uv_vertex>", "#include <uv_vertex>\nvMapUv += leafCell;");
  };
  m.customProgramCacheKey = () => "fallen";
  leaves.receiveShadow = true;
  leaves.userData.noOcclude = true;
  return leaves;
}
function buildGrounds(s) {
  let t,
    e = new THREE.Group();
  e.name = "grounds";
  let n = s.texSize,
    o = seededRandom(21),
    r = -1962,
    a = 6e4 - r,
    i = 16e4,
    c = lawnMaterial(s),
    /* the low tier has two blades in five; each is wider, to stand in for the rest */
    bladeWide = s.low ? 1.5 : 1,
    u = new THREE.Mesh(new THREE.PlaneGeometry(i, a, 64, 24), c);
  u.rotation.x = -Math.PI / 2;
  u.position.z = r + a / 2;
  u.receiveShadow = true;
  e.add(u);
  let d = concreteMaps(n, 7, [0.52, 0.5, 0.47]),
    p = getSurface("concrete"),
    f = (D, F) =>
      p
        ? addMacroVariation(
            new THREE.MeshStandardMaterial({
              ...surfaceMaps(p, {
                w: D,
                h: F,
              }),
              color: 15526112,
            }),
            {
              period: 3,
              amount: 0.12,
            },
          )
        : new THREE.MeshStandardMaterial({
            ...repeatTextures(d, D / 70, F / 70),
            roughness: 0.94,
            normalScale: new THREE.Vector2(0.6, 0.6),
          }),
    m = SPIDER_SITE.slab,
    b = (D, F) =>
      p
        ? addConcreteFinish(addFineDetail(
            addDetailNormal(
              new THREE.MeshStandardMaterial({
                ...surfaceMaps(
                  {
                    ...p,
                    size: [90, 90],
                  },
                  {
                    w: D,
                    h: F,
                  },
                ),
                color: 15526112,
                normalScale: new THREE.Vector2(0.9, 0.9),
              }),
              d.normalMap,
              {
                scale: 5.5,
                strength: 0.3,
              },
            ),
            {
              mean: [0.1469, 0.1271, 0.0992],
            },
          ), { broom: D > F ? "z" : "x", pores: true })
        : new THREE.MeshStandardMaterial({
            ...repeatTextures(d, D / 36, F / 36),
            roughness: 0.94,
            normalScale: new THREE.Vector2(0.8, 0.8),
          });
  e.add(slabBox(m.x0, m.x1, m.z0, m.z1, m.top, b(m.x1 - m.x0, m.z1 - m.z0)));
  e.add(slabBox(PATIO.x0, PATIO.x1, PATIO.z0, PATIO.z1, PATIO.top, b(PATIO.x1 - PATIO.x0, PATIO.z1 - PATIO.z0)));
  e.add(slabBox(FRONT_DOOR.x - 60, FRONT_DOOR.x + 60, HOUSE.z1 + 150, HOUSE.z1 + 900, 3, f(120, 750)));
  {
    let D = stoneTexture();
    D.repeat.set(550 / 180, 2e3 / 180);
    e.add(
      slabBox(
        700,
        1250,
        HOUSE.z1 - 300,
        HOUSE.z1 + 1700,
        1.2,
        driveFinish(
          new THREE.MeshStandardMaterial({
            map: D,
            roughness: 0.95,
            color: 14209736,
          }),
          s,
        ),
      ),
    );
  }
  let S = new THREE.MeshStandardMaterial({
    color: 1907481,
    roughness: 1,
  });
  for (let D = PATIO.x0 + 150; D < PATIO.x1; D += 150) {
    let F = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, PATIO.z1 - PATIO.z0), S);
    F.position.set(D, PATIO.top + 0.01, (PATIO.z0 + PATIO.z1) / 2);
    e.add(F);
  }
  for (let D = HOUSE.z1 + 300; D < HOUSE.z1 + 900; D += 150) {
    let F = new THREE.Mesh(new THREE.BoxGeometry(118, 0.2, 1.1), S);
    F.position.set(FRONT_DOOR.x, 3.01, D);
    e.add(F);
  }
  let M = mulchMaps(512, 41),
    g = getSurface("mulch"),
    T = (D, F) =>
      g
        ? new THREE.MeshStandardMaterial({
            ...surfaceMaps(g, {
              w: D,
              h: F,
            }),
          })
        : new THREE.MeshStandardMaterial({
            ...repeatTextures(M, D / 60, F / 60),
            roughness: 0.95,
          }),
    R = [
      [HOUSE.x0, FRONT_DOOR.x - 110, HOUSE.z1, HOUSE.z1 + 110],
      [FRONT_DOOR.x + 110, HOUSE.x1, HOUSE.z1, HOUSE.z1 + 110],
      [HOUSE.x0 + 80, PATIO.x0 - 10, HOUSE.z0 - 100, HOUSE.z0],
    ];
  for (let [D, F, B, I] of R) {
    let ot = new THREE.Mesh(new THREE.BoxGeometry(F - D, 3, I - B), T(F - D, I - B));
    ot.position.set((D + F) / 2, 1.5, (B + I) / 2);
    ot.receiveShadow = true;
    e.add(ot);
    let pt = new THREE.Mesh(
      new THREE.BoxGeometry(F - D, 6, 3),
      new THREE.MeshStandardMaterial({
        color: 2828326,
        roughness: 0.8,
      }),
    );
    pt.position.set((D + F) / 2, 3, I > 0 ? I : B);
    e.add(pt);
  }
  let atlas = foliageAtlas(s.low ? 512 : 1024),
    w = [
      [-520, HOUSE.z1 + 55],
      [-310, HOUSE.z1 + 55],
      [-60, HOUSE.z1 + 60],
      [330, HOUSE.z1 + 58],
      [520, HOUSE.z1 + 55],
      [-420, HOUSE.z0 - 50],
      [-260, HOUSE.z0 - 52],
    ],
    lobes = [],
    _ = new THREE.Matrix4(),
    q = new THREE.Quaternion();
  for (let [D, F] of w)
    for (let B = 0; B < 3; B++) {
      let I = 34 + o() * 16;
      lobes.push([D + (o() - 0.5) * 40, I * 0.7, F + (o() - 0.5) * 20, I]);
      o(); // (one draw kept unused, so everything placed after this stays where it was)
    }
  {
    let leaves = buildShrubs(lobes, atlas, s),
      [D, , F] = YARD.bucket;
    /* three fallen leaves afloat in the plant saucer by the bucket */
    for (let [B, I, ot, pt] of [[62, 30, 9, 0.6], [75, 41, 8, 2.4], [70, 27, 7, 4.4]])
      leaves.card(new THREE.Vector3(D + B, 2.75, F + I), new THREE.Vector3(Math.cos(ot), 0, Math.sin(ot)), new THREE.Vector3(-Math.sin(ot), 0.02, Math.cos(ot)), ot * 0.7, ot, new THREE.Vector3(0, 1, 0), LEAVES.fallen, 0.25, pt * 0.1, 0.8);
    let B = leaves.mesh(leafMaterial(atlas, s, false));
    B.receiveShadow = true;
    e.add(B);
  }
  let L = YARD.fenceZ,
    z = woodMaps(512, 15, [0.3, 0.22, 0.16]),
    G = getSurface("fence"),
    O = G
      ? new THREE.MeshStandardMaterial({
          ...surfaceMaps(G, {
            w: 14,
            h: 182,
          }),
        })
      : new THREE.MeshStandardMaterial({
          ...repeatTextures(z, 1, 2),
          roughness: 0.9,
        }),
    U = new THREE.Matrix4(),
    N = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1, 0.66, 0.36).multiplyScalar(6),
      fog: false,
    }),
    j = new THREE.SphereGeometry(3.2, 10, 8),
    P = new THREE.LineBasicMaterial({
      color: 328965,
    }),
    V = [
      [-900, L + 30],
      [-250, L + 60],
      [450, L + 30],
    ],
    Z = [];
  for (let [D, F] of V) {
    let B = new THREE.Mesh(new THREE.BoxGeometry(10, 300, 10), O);
    B.position.set(D, 150, F);
    B.castShadow = true;
    e.add(B);
  }
  for (let D = 0; D < V.length - 1; D++) {
    let F = new THREE.Vector3(V[D][0], 290, V[D][1]),
      B = new THREE.Vector3(V[D + 1][0], 290, V[D + 1][1]),
      I = [];
    for (let ot = 0; ot <= 22; ot++) {
      let pt = ot / 22,
        bt = F.clone().lerp(B, pt);
      bt.y -= Math.sin(pt * Math.PI) * 45;
      I.push(bt);
      if (ot % 2 === 0 && ot > 0 && ot < 22) Z.push(bt.clone().setY(bt.y - 6));
    }
    e.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(I), P));
  }
  let st = new THREE.InstancedMesh(j, N, Z.length);
  Z.forEach((D, F) => {
    U.makeTranslation(D.x, D.y, D.z);
    st.setMatrixAt(F, U);
  });
  e.add(st);
  let Tt = getSurface("bark"),
    ht = Tt
      ? new THREE.MeshStandardMaterial({
          ...surfaceMaps(Tt, {
            w: 45,
            h: 66,
          }),
          color: 8747628,
        })
      : new THREE.MeshStandardMaterial({
          ...repeatTextures(barkMaps(512, 37), 2, 4),
          roughness: 1,
        });
  /* the old crowns drew this many random numbers; skip as many, so the logs, webs and grit that are
     placed after this stay exactly where the light was baked for them */
  for (let D = 0; D < TREES.length * 1218; D++) o();
  let street = buildNeighborhood(s);
  e.add(buildTrees(s, atlas), street.group);
  if (!s.low)
    e.add(
      footShadows([
        ...lobes.map(([D, , F, B]) => [D, F, B * 1.75, 3.25, 0.42]),
        ...TREES.map(([D, F, B]) => [D, F, 120 * B, 0.8, 0.6]),
        ...PROPS.myrtles.map(([D, F, B]) => [D, F, 90 * B, 0.8, 0.5]),
        [...PROPS.mailbox, 34, 0.8, 0.5],
      ]),
    );
  buildProps(e, PATIO.top);
  let Ps = new THREE.CylinderGeometry(1, 1, 1, 22, 1),
    Gs = (() => {
      let F = document.createElement("canvas");
      F.width = F.height = 256;
      let B = F.getContext("2d"),
        I = seededRandom(51),
        ot = B.createRadialGradient(256 / 2 + 6, 256 / 2 - 4, 4, 256 / 2, 256 / 2, 256 / 2);
      ot.addColorStop(0, "#96724a");
      ot.addColorStop(0.55, "#a88258");
      ot.addColorStop(0.86, "#8f6b44");
      ot.addColorStop(0.92, "#4a3320");
      ot.addColorStop(1, "#2a1c10");
      B.fillStyle = ot;
      B.fillRect(0, 0, 256, 256);
      for (let bt = 0; bt < 26; bt++) {
        let Mt = 6 + bt * 4.3 + I() * 2;
        B.strokeStyle = `rgba(60,38,20,${0.18 + I() * 0.25})`;
        B.lineWidth = 0.8 + I() * 1.4;
        B.beginPath();
        B.ellipse(256 / 2 + 6 - bt * 0.25, 256 / 2 - 4 + bt * 0.15, Mt, Mt * (0.96 + I() * 0.06), I(), 0, Math.PI * 2);
        B.stroke();
      }
      for (let bt = 0; bt < 7; bt++) {
        let Mt = I() * Math.PI * 2,
          Lt = 30 + I() * 70;
        B.strokeStyle = "rgba(25,15,8,0.8)";
        B.lineWidth = 1 + I() * 2;
        B.beginPath();
        B.moveTo(256 / 2 + Math.cos(Mt) * (256 / 2 - 14), 256 / 2 + Math.sin(Mt) * (256 / 2 - 14));
        B.lineTo(256 / 2 + Math.cos(Mt) * (256 / 2 - 14 - Lt), 256 / 2 + Math.sin(Mt) * (256 / 2 - 14 - Lt));
        B.stroke();
      }
      B.fillStyle = "rgba(120,115,105,0.18)";
      B.fillRect(0, 0, 256, 256);
      let pt = new THREE.CanvasTexture(F);
      pt.colorSpace = THREE.SRGBColorSpace;
      pt.anisotropy = 4;
      return pt;
    })(),
    Oo = new THREE.MeshStandardMaterial({
      map: Gs,
      roughness: 0.95,
    }),
    We = new THREE.InstancedMesh(Ps, ht, 26),
    go = 0,
    W = HOUSE.x0 - 4,
    Y = HOUSE.z0 + 4;
  for (let D = 0; D < 4; D++)
    for (let F = 0; F < 7 - D && !(go >= 26); F++) {
      let B = 6 + o() * 2.5,
        I = W - 9 - F * 15 - D * 7.5 + (o() - 0.5) * 2,
        ot = SPIDER_SITE.slab.top + B + D * 13;
      _.compose(
        new THREE.Vector3(I, ot, Y + 33),
        q.setFromEuler(new THREE.Euler(Math.PI / 2 + (o() - 0.5) * 0.08, 0, (o() - 0.5) * 0.1)),
        new THREE.Vector3(B, 64 + o() * 6, B),
      );
      We.setMatrixAt(go, _);
      let pt = new THREE.Color().setHSL(0.07 + (o() - 0.5) * 0.03, 0.06 + o() * 0.14, 0.45 + o() * 0.2);
      We.setColorAt(go++, pt.multiplyScalar(1.7));
    }
  We.count = go;
  We.castShadow = true;
  We.receiveShadow = true;
  e.add(We);
  let J = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 28), Oo, go),
    dt = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
  for (let D = 0; D < go; D++) {
    We.getMatrixAt(D, _);
    let F = new THREE.Vector3(),
      B = new THREE.Quaternion(),
      I = new THREE.Vector3();
    _.decompose(F, B, I);
    let ot = new THREE.Vector3(0, 1, 0).applyQuaternion(B),
      pt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), o() * Math.PI * 2);
    J.setMatrixAt(
      D,
      new THREE.Matrix4().compose(F.addScaledVector(ot, I.y / 2 + 0.15), B.clone().multiply(dt).multiply(pt), new THREE.Vector3(I.x * 1.002, I.x * 1.002, 1)),
    );
    J.setColorAt(D, new THREE.Color().setHSL(0.08 + (o() - 0.5) * 0.03, 0.08 + o() * 0.16, 0.6 + o() * 0.3).multiplyScalar(1.3));
  }
  e.add(J);
  let ct = SPIDER_SITE.anchor,
    tt = [];
  for (let D = 0; D < 16; D++) {
    let F = [HOUSE.x0 - 3 - o() * 22, SPIDER_SITE.slab.top + 3 + o() * 30, Y + 66 + o() * 3],
      B = [HOUSE.x0 - 2 - o() * 14, SPIDER_SITE.slab.top + 0.05, Y + 70 + o() * 12];
    tt.push([F, B]);
  }
  for (let D = 0; D < 10; D++)
    tt.push([
      [HOUSE.x0 - 2.3, SPIDER_SITE.slab.top + 2 + o() * 24, Y + 70 + o() * 14],
      [HOUSE.x0 - 6 - o() * 10, SPIDER_SITE.slab.top + 0.05, Y + 66 + o() * 18],
    ]);
  e.add(
    strandWeb(tt.slice(0, 8), {
      seed: 3,
      sag: 0.05,
      radius: 0.0035,
    }),
  );
  e.add(
    woodpileWebs({
      wall: HOUSE.x0 - 2.2,
      logEndZ: Y + 65.2,
      slabY: SPIDER_SITE.slab.top,
      x1: HOUSE.x0 - 34,
      zFront: Y + 92,
    }),
  );
  {
    let D = HOUSE.x0 - 2.35,
      F = HOUSE.z0;
    e.add(
      webClusters({
        seed: 12,
        count: 45,
        maxLen: 30,
        radius: 0.04,
        sets: [(I) => [D, 58 + I() * 34, F + 6 + I() * 60], (I) => [D - 6 - I() * 40, 56 + I() * 6, F + 8 + I() * 58]],
        sheets: [
          {
            p: [D - 9, 66, F + 30],
            s: [26, 18],
            r: [-0.9, 1.2, 0.2],
          },
          {
            p: [D - 4, 72, F + 52],
            s: [18, 16],
            r: [0, Math.PI / 2, 0.15],
          },
          {
            p: [D - 22, 30, Y + 65.6],
            s: [14, 11],
            r: [0, 0, 0.3],
          },
          {
            p: [D - 47, 18, Y + 65.6],
            s: [16, 12],
            r: [0.05, 0, -0.4],
          },
          {
            p: [D - 36, 44, Y + 65.6],
            s: [12, 10],
            r: [0, 0.05, 0.9],
          },
          {
            p: [D - 63, 31, Y + 65.6],
            s: [13, 10],
            r: [0, 0, 0.1],
          },
        ],
      }),
    );
    let B = (I) => HOUSE.ridge - Math.abs(I) * HOUSE.pitch;
    e.add(
      webClusters({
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
          (I) => [D - 2 - I() * 30, HOUSE.soffit - 0.3, F - 2 - I() * 46],
        ],
        sheets: [
          {
            p: [D - 10, 300, F + 14],
            s: [44, 34],
            r: [0.3, Math.PI / 2 + 0.7, 0.4],
          },
          {
            p: [D - 15, 287, F - 10],
            s: [40, 28],
            r: [-1.2, 0.5, 0.2],
          },
          {
            p: [D - 6, 314, F + 36],
            s: [34, 26],
            r: [0.2, Math.PI / 2 + 0.4, -0.3],
          },
        ],
      }),
    );
  }
  {
    let D = HOUSE.x0 - 2.3,
      F = (B) => {
        let I = B();
        return [-607 - I * 30, 21 + I * 37 + B() * 2, -362 + B() * 30];
      };
    e.add(
      webClusters({
        seed: 71,
        count: 70,
        maxLen: 26,
        radius: 0.04,
        opacity: 0.5,
        sag: [0.04, 0.12],
        sets: [(B) => [D, 22 + B() * 46, -362 + B() * 30], F, (B) => [D - 1 - B() * 6, 62 + B() * 8, -360 + B() * 28]],
        sheets: [
          {
            p: [-610, 33, -350],
            s: [12, 22],
            r: [-Math.PI / 2 + 0.1, 0, 0.75],
          },
          {
            p: [-613, 43, -340],
            s: [10, 12],
            r: [-Math.PI / 2 + 0.2, 0, 0.6],
          },
        ],
      }),
    );
    t = orientTo(
      buildWebSpider("cellar", {
        seed: 7,
        scale: 2.6,
        rig: true,
      }),
      [-611, 40.5, -338],
      [-0.4, 0.45, 0.8],
      [0.15, -1, 0.1],
    );
    e.add(t);
  }
  {
    let D = HOUSE.x0 + 6,
      F = HOUSE.z0 - 2.2,
      B = HOUSE.z0 - HOUSE.overhang - 7.5,
      I = HOUSE.soffit,
      ot = HOUSE.x0 + 2.5,
      pt = HOUSE.z0 - 9.5,
      bt = (lt, ye) => (ne) => lt + Math.pow(ne(), 1.1) * (ye - lt),
      Mt = (lt, ye, ne, oo, so = []) =>
        webClusters({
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
      Lt = (lt, ye, ne = 8) => ({
        p: [ot + 3, lt, (F + pt) / 2],
        s: [ne, ye],
        r: [0, 2.36, -0.1],
      }),
      Bt = new THREE.Group();
    Bt.add(Mt(41, 62, 100, 50, [Lt(76, 16), Lt(92, 9, 6)]));
    Bt.add(Mt(43, 118, 140, 22, [Lt(128, 8, 6)]));
    Bt.add(Mt(44, 160, 184, 26, [Lt(170, 12)]));
    Bt.add(Mt(47, 206, 224, 20, [Lt(214, 9)]));
    Bt.add(Mt(51, 236, 262, 26, [Lt(248, 12)]));
    let de = (lt) => [ot + 1 + lt() * 14, 262 + lt() * 20, F - 1 - lt() * 14];
    Bt.add(
      webClusters({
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
          {
            p: [D + 4, 268, -414],
            s: [15, 11],
            r: [0.15, -2.41, 0.12],
          },
          {
            p: [D + 9, 274, -424],
            s: [12, 9],
            r: [-1.1, -2.6, 0.1],
          },
        ],
      }),
    );
    Bt.add(
      webClusters({
        seed: 49,
        count: 9,
        maxLen: 70,
        radius: 0.07,
        opacity: 0.55,
        sets: [de, (lt) => [D - 40 + lt() * 80, I - 0.2, F - 2 - lt() * 44], (lt) => [D - 30 + lt() * 60, 225 + lt() * 50, F - 0.05]],
      }),
    );
    let xe = -(HOUSE.x1 + 36);
    Bt.add(
      webClusters({
        seed: 50,
        count: 40,
        maxLen: 34,
        radius: 0.06,
        opacity: 0.42,
        sets: [
          (lt) => [xe + lt() * 26, 289.5, B + (lt() - 0.5) * 8],
          (lt) => [HOUSE.x0 - 2.3 - lt() * 30, I - 0.2, F - 2 - lt() * 40],
          (lt) => [HOUSE.x0 - 2.3, 250 + lt() * 30, HOUSE.z0 + lt() * 28],
          (lt) => [HOUSE.x0 + lt() * 12, 250 + lt() * 30, F - 0.05],
        ],
        sheets: [
          {
            p: [HOUSE.x0 - 8, 274, F - 9],
            s: [22, 16],
            r: [0.4, -2.36, 0.2],
          },
        ],
      }),
    );
    Bt.traverse((lt) => {
      if (lt.isMesh) lt.userData.noOcclude = true;
    });
    e.add(Bt);
    {
      let lt = HOUSE.x0 - 9,
        ye = HOUSE.x0 - 2.2,
        ne = HOUSE.z0 + 2,
        oo = (Se, _t) => (Ft) => Se + Math.pow(Ft(), 1.15) * (_t - Se),
        so = (Se, _t, Ft, $e, jo = []) =>
          webClusters({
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
        Qt = (Se, _t, Ft = 10) => ({
          p: [(lt + ye) / 2 - 0.4, Se, ne + 3.6],
          s: [Ft, _t],
          r: [0.05, -0.79, 0.06],
        }),
        Oe = new THREE.Group();
      Oe.add(so(61, 62, 100, 70, [Qt(72, 18), Qt(90, 12, 8)]));
      Oe.add(so(62, 100, 135, 40, [Qt(118, 10, 8)]));
      Oe.add(so(63, 134, 172, 64, [Qt(152, 24), Qt(140, 10, 7)]));
      Oe.add(so(64, 172, 215, 30, [Qt(196, 9, 7)]));
      Oe.add(so(65, 215, 262, 36, [Qt(244, 14, 9)]));
      Oe.traverse((Se) => {
        if (Se.isMesh) Se.userData.noOcclude = true;
      });
      e.add(Oe);
    }
    e.add(
      orientTo(
        buildWebSpider("funnel", {
          seed: 9,
          scale: 1.9,
        }),
        [D + 5, 268.5, -414.3],
        [-0.64, -0.12, -0.76],
        [0.3, 1, -0.2],
      ),
    );
  }
  /* Grit on the slab: rounded, uneven pebbles and chips in greys and browns, mostly small,
     a few bigger, with a dusting of sand between them. */
  {
    let pg = new THREE.IcosahedronGeometry(1, 1),
      pp = pg.attributes.position;
    for (let D = 0; D < pp.count; D++) {
      let v = new THREE.Vector3().fromBufferAttribute(pp, D);
      v.multiplyScalar(0.78 + 0.45 * fbm3(v.x * 1.7 + 3, v.y * 1.7, v.z * 1.7, 2, 31));
      pp.setXYZ(D, v.x, v.y, v.z);
    }
    pg = mergeVertices(pg.deleteAttribute("normal").deleteAttribute("uv"));
    pg.computeVertexNormals();
    let wt = new THREE.InstancedMesh(
        pg,
        new THREE.MeshStandardMaterial({
          color: 16777215,
          roughness: 0.86,
        }),
        300,
      ),
      gc = new THREE.Color();
    for (let D = 0; D < 300; D++) {
      let F = 0.06 + Math.pow(o(), 3.2) * 0.42,
        tone = o();
      _.compose(
        new THREE.Vector3(ct[0] + (o() - 0.5) * 70, SPIDER_SITE.slab.top + F * 0.3, ct[2] + (o() - 0.5) * 90),
        q.setFromEuler(new THREE.Euler(o() * 6, o() * 6, o() * 6)),
        new THREE.Vector3(F * (0.8 + o() * 0.5), F * (0.45 + o() * 0.3), F * (0.8 + o() * 0.5)),
      );
      wt.setMatrixAt(D, _);
      gc.setRGB(0.34, 0.32, 0.3)
        .lerp(new THREE.Color(0.42, 0.33, 0.24), tone < 0.35 ? 0.8 : 0)
        .lerp(new THREE.Color(0.16, 0.15, 0.15), tone > 0.8 ? 0.7 : 0)
        .multiplyScalar(0.8 + o() * 0.45);
      wt.setColorAt(D, gc.convertSRGBToLinear());
    }
    wt.castShadow = true;
    wt.receiveShadow = true;
    wt.userData.noOcclude = true;
    e.add(wt);
    let sand = new THREE.InstancedMesh(
      new THREE.TetrahedronGeometry(1, 0),
      new THREE.MeshStandardMaterial({
        color: 16777215,
        roughness: 0.9,
      }),
      700,
    );
    for (let D = 0; D < 700; D++) {
      let F = 0.018 + o() * 0.035,
        a0 = o() * 6.28,
        r0 = Math.pow(o(), 0.7) * 48;
      _.compose(
        new THREE.Vector3(ct[0] + Math.cos(a0) * r0 * 0.8, SPIDER_SITE.slab.top + F * 0.25, ct[2] + Math.sin(a0) * r0),
        q.setFromEuler(new THREE.Euler(o() * 6, o() * 6, o() * 6)),
        new THREE.Vector3(F, F * 0.6, F),
      );
      sand.setMatrixAt(D, _);
      sand.setColorAt(D, gc.setScalar(0.25 + o() * 0.35).convertSRGBToLinear());
    }
    sand.receiveShadow = true;
    sand.userData.noOcclude = true;
    e.add(sand);
  }
  /* Dead leaves blown in against the slab: four kinds (oak, elm, maple, willow), each its
     own painted leaf with veins, mottling and darker, dried edges, cut out of the texture,
     then cupped across the midrib and curled up at the tip the way a dry leaf lies. */
  {
    let atlas = deadLeafAtlas(),
      lm = new THREE.MeshStandardMaterial({
        map: atlas,
        alphaTest: 0.5,
        side: THREE.DoubleSide,
        roughness: 0.82,
        color: 16777215,
      }),
      kinds = [
        { cell: 0, len: 15, wid: 15, cup: 0.035, curl: 0.3 },
        { cell: 1, len: 12, wid: 12, cup: 0.06, curl: 0.25 },
        { cell: 2, len: 14, wid: 14, cup: 0.025, curl: 0.3 },
        { cell: 3, len: 12, wid: 12, cup: 0.25, curl: 0.12 },
      ],
      counts = [9, 7, 5, 6],
      lc = new THREE.Color();
    kinds.forEach((k, ki) => {
      for (let variant = 0; variant < 2; variant++) {
        let g = new THREE.PlaneGeometry(1, 1, 10, 14),
          P = g.attributes.position,
          U = g.attributes.uv,
          cup = k.cup * (variant ? 1.6 : 0.8),
          curl = k.curl * (variant ? 1.3 : 0.6);
        for (let D = 0; D < P.count; D++) {
          let x = P.getX(D),
            y = P.getY(D),
            lift = cup * (2 * x) ** 2 * k.wid + curl * Math.max(0, Math.abs(y) - 0.25) ** 2 * k.len + 0.08 * Math.sin(x * 9 + y * 7) * (variant + 0.5);
          P.setXYZ(D, x * k.wid, y * k.len, lift);
        }
        /* atlas: cell 0 top-left, 1 top-right, 2 bottom-left, 3 bottom-right */
        for (let D = 0; D < U.count; D++) {
          let u = (P.getX(D) / k.wid + 0.5),
            v = (P.getY(D) / k.len + 0.5);
          U.setXY(D, ((k.cell % 2) + u) / 2, (1 - Math.floor(k.cell / 2)) / 2 + v / 2);
        }
        g.rotateX(-Math.PI / 2);
        g.computeVertexNormals();
        let n0 = Math.ceil(counts[ki] / 2),
          im = new THREE.InstancedMesh(g, lm, n0);
        for (let D = 0; D < n0; D++) {
          let F = o() * 6.28,
            B = 12 + Math.pow(o(), 0.8) * 46,
            sc = 0.75 + o() * 0.5;
          _.compose(
            new THREE.Vector3(ct[0] - 10 + Math.cos(F) * B, SPIDER_SITE.slab.top + 0.06, ct[2] + Math.sin(F) * B * 1.2),
            q.setFromEuler(new THREE.Euler((o() - 0.5) * 0.12, o() * 6.28, (o() - 0.5) * 0.12, "YXZ")),
            new THREE.Vector3(sc, sc * (o() < 0.2 ? -1 : 1), sc),
          );
          im.setMatrixAt(D, _);
          let t0 = o(),
            /* leaves inside the pool of light round the spider are toned down, so the brightest
               thing in the opening shot stays the spider */
            lit = Math.hypot(ct[0] - 10 + Math.cos(F) * B - ct[0], (ct[2] + Math.sin(F) * B * 1.2 - ct[2]) * 0.8) < 46 ? 0.62 : 1;
          im.setColorAt(D, lc.setRGB(0.6, 0.58, 0.56).lerp(new THREE.Color(0.42, 0.4, 0.38), t0).multiplyScalar((0.8 + o() * 0.3) * lit));
        }
        im.castShadow = true;
        im.receiveShadow = true;
        im.userData.noOcclude = true;
        e.add(im);
      }
    });
  }
  let [Dt, , qt] = YARD.bucket,
    te = (() => {
      let B = document.createElement("canvas");
      B.width = 512;
      B.height = 256;
      let I = B.getContext("2d"),
        ot = seededRandom(88);
      I.fillStyle = "#fff";
      I.fillRect(0, 0, 512, 256);
      let pt = I.createLinearGradient(0, 256, 0, 256 * 0.55);
      pt.addColorStop(0, "rgba(78,64,44,0.75)");
      pt.addColorStop(0.18, "rgba(96,92,60,0.42)");
      pt.addColorStop(0.55, "rgba(120,118,90,0.12)");
      pt.addColorStop(1, "rgba(120,118,90,0)");
      I.fillStyle = pt;
      I.fillRect(0, 0, 512, 256);
      for (let Mt = 0; Mt < 900; Mt++) {
        let Lt = ot() * 512,
          Bt = 256 - Math.pow(ot(), 2.2) * 256 * 0.4,
          de = 0.4 + ot() * 1.6;
        I.fillStyle = `rgba(70,56,38,${0.15 + ot() * 0.4})`;
        I.beginPath();
        I.arc(Lt, Bt, de, 0, Math.PI * 2);
        I.fill();
      }
      for (let Mt = 0; Mt < 70; Mt++) {
        let Lt = ot() * 512,
          Bt = 20 + ot() * 150,
          de = 0.6 + ot() * 2.5,
          xe = I.createLinearGradient(0, 4, 0, 4 + Bt);
        xe.addColorStop(0, `rgba(105,96,80,${0.08 + ot() * 0.14})`);
        xe.addColorStop(1, "rgba(105,96,80,0)");
        I.fillStyle = xe;
        I.fillRect(Lt, 4, de, Bt);
      }
      for (let Mt = 0; Mt < 40; Mt++) {
        let Lt = ot() * 512,
          Bt = 256 * (0.15 + ot() * 0.6);
        I.strokeStyle = `rgba(255,255,255,${0.12 + ot() * 0.2})`;
        I.lineWidth = 0.6 + ot();
        I.beginPath();
        I.moveTo(Lt, Bt);
        I.lineTo(Lt + 6 + ot() * 26, Bt + (ot() - 0.5) * 4);
        I.stroke();
      }
      I.fillStyle = "rgba(60,50,38,0.35)";
      I.fillRect(0, 0, 512, 3);
      let bt = new THREE.CanvasTexture(B);
      bt.colorSpace = THREE.SRGBColorSpace;
      bt.wrapS = THREE.RepeatWrapping;
      bt.anisotropy = 4;
      return bt;
    })(),
    se = new THREE.MeshPhysicalMaterial({
      color: 12367528,
      map: te,
      roughness: 0.66,
      clearcoat: 0.12,
      side: THREE.DoubleSide,
    }),
    oe = new THREE.MeshPhysicalMaterial({
      color: 11117461,
      roughness: 0.6,
      clearcoat: 0.15,
    }),
    Xt = new THREE.Mesh(new THREE.CylinderGeometry(YARD.bucketR, YARD.bucketR - 2.5, YARD.bucketH, 96, 1, true), se);
  Xt.position.set(Dt, YARD.bucketH / 2, qt);
  Xt.castShadow = true;
  Xt.receiveShadow = true;
  e.add(Xt);
  let ae = (D) => YARD.bucketR - 2.5 + 2.5 * (D / YARD.bucketH);
  for (let [D, F, B] of [
    [YARD.bucketH - 0.5, 0.6, 0.6],
    [YARD.bucketH - 3.4, 0.32, 1.05],
    [YARD.bucketH - 4.8, 0.32, 1.05],
  ]) {
    let I = new THREE.Mesh(new THREE.TorusGeometry(ae(D) + F * B, F, 8, 96), oe);
    I.rotation.x = Math.PI / 2;
    I.position.set(Dt, D, qt);
    e.add(I);
  }
  let He = new THREE.MeshStandardMaterial({
    color: 7039074,
    roughness: 0.45,
    metalness: 0.8,
  });
  for (let D of [-1, 1]) {
    let F = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.2, 2.4), oe);
    F.position.set(Dt + D * (ae(YARD.bucketH - 3) + 0.6), YARD.bucketH - 3, qt);
    e.add(F);
  }
  let to = new THREE.Mesh(new THREE.TorusGeometry(ae(YARD.bucketH - 3) + 1.3, 0.18, 6, 48, Math.PI), He);
  to.position.set(Dt, YARD.bucketH - 3, qt);
  to.rotation.set(Math.PI / 2 + 1.25, 0, 0);
  e.add(to);
  /* A clay plant saucer left out in the grass by the bucket, holding an inch of rain: thrown wall,
     rolled rim, a white mineral line, and water as brown as the bucket's (it used to mirror the blue
     overhead so hard that it read as a disc of blue paint). */
  {
    let D = new THREE.LatheGeometry(
        [[0, 0.4], [14.6, 0.4], [15.4, 1], [17.5, 4.3], [18.1, 4.6], [18.3, 5.1], [17.9, 5.5], [17.2, 5.4], [16.7, 4.8], [15.9, 3.1], [15.1, 1.6], [0, 1.4]].map((F) => new THREE.Vector2(...F)),
        s.low ? 28 : 48,
      ),
      F = D.attributes.position,
      B = [];
    for (let I = 0; I < F.count; I++) {
      let ot = Math.hypot(F.getX(I), F.getZ(I)),
        pt = F.getY(I),
        bt = ot > 15 && pt > 2.9 && pt < 5 && ot < 17 ? 1 : 0,
        Mt = 0.8 + 0.35 * fbm3(F.getX(I) * 0.2, pt * 0.4, F.getZ(I) * 0.2, 2, 3);
      B.push(lerp(0.15, 0.3, bt) * Mt, lerp(0.07, 0.24, bt) * Mt, lerp(0.045, 0.19, bt) * Mt);
    }
    D.setAttribute("color", new THREE.Float32BufferAttribute(B, 3));
    let I = new THREE.Mesh(D, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })),
      ot = new THREE.Mesh(
        new THREE.CircleGeometry(15.9, 32),
        new THREE.MeshPhongMaterial({
          color: 2759186,
          specular: 1973270,
          shininess: 70,
        }),
      );
    I.position.set(Dt + 70, 0, qt + 36);
    I.castShadow = !s.low;
    I.receiveShadow = true;
    ot.rotation.x = -Math.PI / 2;
    ot.position.set(Dt + 70, 2.7, qt + 36);
    e.add(I, ot);
  }
  let Ds = YARD.grass,
    rr = grassPatch({
      wide: bladeWide,
      cx: Ds.cx,
      cz: Ds.cz,
      w: Ds.w,
      d: Ds.d,
      count: Math.floor(62e3 * s.density),
      height: [4, 11],
      avoid: (D, F) =>
        Math.hypot(D - Dt, F - qt) < YARD.bucketR + 1 ||
        Math.hypot(D - Dt - 70, F - qt - 36) < 18 ||
        Math.hypot(D - TICK.pos[0] + 2, F - TICK.pos[2] - 3) < 10.5 ||
        Math.hypot(D + 213, F + 944.5) < 5 ||
        nearAntTrail(D, F),
    });
  e.add(rr.mesh);
  {
    let D = seededRandom(61);
    /* A fire ant mound: a lumpy dome of loose soil pellets pushed up out of the turf, the
       fresh, damp spoil heaped round the entrance on top, and the entrance itself a real hole:
       a crumbly rim, then a throat that drops away into the dark. The shape is the same
       function the ants walk on (anthillHeight), so they climb out of the hole and down the
       mound on its surface instead of through it. */
    let rings = s.low ? 34 : 52,
      segs = s.low ? 72 : 120,
      pos = [],
      col = [],
      idx = [],
      soil = new THREE.Color();
    for (let ri = 0; ri <= rings; ri++)
      for (let si = 0; si < segs; si++) {
        let a = (si / segs) * Math.PI * 2,
          r = Math.pow(ri / rings, 1.7) * ANTHILL.spread * anthillRadius(a),
          x = ANTHILL_POS[0] + Math.cos(a) * r,
          z = ANTHILL_POS[2] + Math.sin(a) * r,
          y = anthillHeight(x, z, true);
        pos.push(x, y, z);
        let rn = r / anthillRadius(a),
          grain = fbm3(x * 0.9, y * 0.9, z * 0.9, 2, 23),
          fresh = smoothstep(4.6, 1.6, r) * 0.75 + 0.35 * (fbm3(x * 0.35, 1.7, z * 0.35, 2, 41) > 0.56 ? 1 : 0) * smoothstep(1, 0.5, rn),
          foot = smoothstep(0.75, 1.3, rn);
        soil.setRGB(0.38, 0.275, 0.19).lerp(new THREE.Color(0.2, 0.135, 0.09), Math.min(1, fresh));
        soil.lerp(new THREE.Color(0.25, 0.19, 0.13), foot * 0.6);
        soil.multiplyScalar(0.82 + grain * 0.36);
        let inside = smoothstep(ANTHILL.hole * 1.12, ANTHILL.hole * 0.8, r),
          deep = smoothstep(ANTHILL.top - 1.5, 1.5, y);
        soil.multiplyScalar((1 - 0.7 * inside) * (1 - 0.92 * inside * deep));
        soil.convertSRGBToLinear();
        col.push(soil.r, soil.g, soil.b);
      }
    for (let ri = 0; ri < rings; ri++)
      for (let si = 0; si < segs; si++) {
        let a = ri * segs + si,
          b = ri * segs + ((si + 1) % segs),
          c = a + segs,
          d = b + segs;
        idx.push(a, b, c, b, d, c);
      }
    let B = new THREE.BufferGeometry();
    B.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    B.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    B.setIndex(idx);
    B.computeVertexNormals();
    let ot = addCuticle(
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 1,
        }),
        {
          scale: 3.4,
          bump: 0.13,
          tone: 0.6,
          key: "mound2",
        },
      ),
      pt = new THREE.Mesh(B, ot);
    pt.receiveShadow = pt.castShadow = true;
    e.add(pt);
    {
      /* Soil pellets: thick round the hole where the ants are dumping fresh spoil, scattered
         over the rest of the dome, and a few spilled into the turf by the trail. */
      let D = seededRandom(61),
        n = s.low ? 420 : s.mobile ? 700 : 1100,
        pg = new THREE.IcosahedronGeometry(1, s.low || s.mobile ? 0 : 1),
        pp = pg.attributes.position;
      for (let k = 0; k < pp.count; k++) {
        let v = new THREE.Vector3().fromBufferAttribute(pp, k);
        v.multiplyScalar(1 + (fbm3(v.x * 2, v.y * 2, v.z * 2, 2, 5) - 0.5) * 0.5);
        pp.setXYZ(k, v.x, v.y, v.z);
      }
      pg.computeVertexNormals();
      let cr = new THREE.InstancedMesh(
          pg,
          new THREE.MeshStandardMaterial({
            color: 16777215,
            roughness: 1,
          }),
          n,
        ),
        cm = new THREE.Matrix4(),
        cq = new THREE.Quaternion(),
        ce2 = new THREE.Euler(),
        cc = new THREE.Color();
      for (let k = 0; k < n; k++) {
        let a = D() * Math.PI * 2,
          band = D(),
          r =
            band < 0.45
              ? ANTHILL.hole * 1.05 + Math.pow(D(), 1.6) * 3.4
              : band < 0.9
                ? D() * anthillRadius(a) * 1.05
                : anthillRadius(a) * (1 + D() * 0.45),
          x = ANTHILL_POS[0] + Math.cos(a) * r,
          z = ANTHILL_POS[2] + Math.sin(a) * r,
          y = anthillHeight(x, z, true) ?? 0.1,
          sz = (band < 0.45 ? 0.08 : 0.06) + D() * D() * (band < 0.45 ? 0.2 : 0.14),
          fresh = band < 0.45 ? 1 : D() < 0.3 ? 0.6 : 0;
        ce2.set(D() * 6, D() * 6, D() * 6);
        cm.compose(new THREE.Vector3(x, Math.max(0.1, y) + sz * 0.3, z), cq.setFromEuler(ce2), new THREE.Vector3(sz, sz * (0.65 + D() * 0.3), sz));
        cr.setMatrixAt(k, cm);
        cc.setRGB(0.38, 0.275, 0.19).lerp(new THREE.Color(0.19, 0.13, 0.085), fresh).multiplyScalar(0.75 + D() * 0.45);
        cr.setColorAt(k, cc.convertSRGBToLinear());
      }
      cr.castShadow = !s.low;
      cr.receiveShadow = true;
      e.add(cr);
    }
    let Mt = [new THREE.Vector3(ANTHILL_POS[0], 0.12, ANTHILL_POS[2]), ...ANT_TRAIL.map(([_t, , Ft]) => new THREE.Vector3(_t, 0.12, Ft))],
      Lt = new THREE.CatmullRomCurve3(Mt),
      Bt = 80,
      de = 1.9,
      xe = [],
      lt = [],
      ye = [];
    for (let _t = 0; _t <= Bt; _t++) {
      let Ft = _t / Bt,
        $e = Lt.getPointAt(Ft),
        jo = Lt.getTangentAt(Ft),
        ke = new THREE.Vector3(-jo.z, 0, jo.x).normalize(),
        Co = de * (0.8 + 0.4 * Math.sin(Ft * 17.3) * Math.sin(Ft * 5.1));
      for (let ve of [-1, 1]) {
        xe.push($e.x + ke.x * Co * ve, $e.y, $e.z + ke.z * Co * ve);
        lt.push((ve + 1) / 2, Ft * 26);
      }
      if (_t < Bt) {
        let ve = _t * 2;
        ye.push(ve, ve + 1, ve + 2, ve + 1, ve + 3, ve + 2);
      }
    }
    let ne = new THREE.BufferGeometry();
    ne.setAttribute("position", new THREE.Float32BufferAttribute(xe, 3));
    ne.setAttribute("uv", new THREE.Float32BufferAttribute(lt, 2));
    ne.setIndex(ye);
    ne.computeVertexNormals();
    /* The path itself: soil trodden clean of thatch, crumbly, with ragged edges the thatch
       closes in on. */
    let px = 256,
      grain = addNoiseTile(addNoiseTile(addNoiseTile(new Float32Array(px * px), px, 64, 71, 0.38), px, 31, 72, 0.34), px, 11, 75, 0.28),
      ragged = addNoiseTile(addNoiseTile(new Float32Array(px * px), px, 9, 73, 0.6), px, 26, 74, 0.4),
      Qt = new Uint8Array(px * px * 4);
    for (let _t = 0; _t < px; _t++)
      for (let Ft = 0; Ft < px; Ft++) {
        let $e = _t * px + Ft,
          mid = 1 - Math.abs((Ft / (px - 1)) * 2 - 1),
          ve = 0.5 + 0.62 * grain[$e] + (D() - 0.5) * 0.16;
        Qt[$e * 4] = 255 * clamp(0.45 * ve);
        Qt[$e * 4 + 1] = 255 * clamp(0.35 * ve);
        Qt[$e * 4 + 2] = 255 * clamp(0.252 * ve);
        Qt[$e * 4 + 3] = 225 * smoothstep(0.24, 0.72, mid + (ragged[$e] - 0.5) * 0.8 + (grain[$e] - 0.5) * 0.45) * smoothstep(0, 0.2, mid);
      }
    let Oe = makeDataTexture(Qt, px, true);
    let Se = new THREE.Mesh(
      ne,
      new THREE.MeshStandardMaterial({
        map: Oe,
        transparent: true,
        depthWrite: false,
        roughness: 1,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    );
    Se.receiveShadow = true;
    Se.renderOrder = 1;
    e.add(Se);
  }
  let ar = grassPatch({
    wide: bladeWide,
    cx: 150,
    cz: -720,
    w: 700,
    d: 120,
    count: Math.floor(26e3 * s.density),
    height: [3, 8],
    seed: 9,
    avoid: nearAntTrail,
  });
  e.add(ar.mesh);
  let ir = grassPatch({
    wide: bladeWide,
    cx: SPIDER_SITE.slab.x0 - 60,
    cz: -100,
    w: 120,
    d: 700,
    count: Math.floor(14e3 * s.density),
    height: [3, 8],
    seed: 13,
  });
  e.add(ir.mesh);
  /* Thick grass where the lens gets down into it: behind the tick, along the ant trail, and round
     the bucket. Lighter blades (half the triangles) because there are so many. */
  let gDense = [
    grassPatch({
      wide: bladeWide,
      cx: TICK.pos[0] + 16,
      cz: TICK.pos[2] - 22,
      w: 100,
      d: 100,
      count: Math.floor(9500 * s.density),
      height: [4, 11],
      seed: 31,
      segs: 3,
      avoid: (D, F) => Math.hypot(D - TICK.pos[0] + 2, F - TICK.pos[2] - 3) < 10.5,
    }),
    grassPatch({
      wide: bladeWide,
      cx: 80,
      cz: -735,
      w: 130,
      d: 210,
      count: Math.floor(26e3 * s.density),
      height: [3, 9],
      seed: 37,
      segs: 3,
      avoid: (D, F) => nearAntTrail(D, F, 3.1),
    }),
    grassPatch({
      wide: bladeWide,
      cx: Dt,
      cz: qt,
      w: 170,
      d: 170,
      count: Math.floor(15e3 * s.density),
      height: [4, 11],
      seed: 43,
      segs: 3,
      avoid: (D, F) => Math.hypot(D - Dt, F - qt) < YARD.bucketR + 1 || Math.hypot(D - Dt - 70, F - qt - 36) < 18,
    }),
  ];
  let tufts = [standingTufts(s, edgeTuftSpots(s.low ? 7 : s.mobile ? 4.6 : 3.4), s.low ? { blades: 5, wide: 0.3 } : {})];
  if (!s.low) {
    /* a square of turf that keeps in front of the lens in the wide shots */
    let rnd = seededRandom(101),
      near = s.tier === "high" && !s.mobile,
      side = near ? 1500 : 1200;
    tufts.push(
      standingTufts(
        s,
        Array.from({ length: near ? 20000 : 8000 }, () => [rnd() * side, rnd() * side, rnd() * 6.283, 4 + rnd() * 2.6 + (rnd() < 0.03 ? 4 : 0), rnd()]),
        { blades: near ? 6 : 5, wide: near ? 0.2 : 0.26, carpet: side, from: 110 },
      ),
    );
  }
  e.add(fallenLeaves(s.low ? 48 : 130));
  for (let D of [...gDense, ...tufts]) e.add(D.mesh);
  return {
    group: e,
    grass: [rr, ar, ir, ...gDense, ...tufts],
    bulbs: Z,
    bulbMat: N,
    nbWin: street.glass,
    streetLamp: street.strike,
    cellar: t,
  };
}
var BUCKET_R_BOTTOM = YARD.bucketR - 2.5,
  BUCKET_R_TOP = YARD.bucketR,
  WATER_LEVEL = YARD.bucketH - 6,
  bucketRadiusAt = (s) => BUCKET_R_BOTTOM + (BUCKET_R_TOP - BUCKET_R_BOTTOM) * (s / YARD.bucketH);
function larvaGeometry() {
  let s = [],
    t = new THREE.SphereGeometry(0.075, 10, 8);
  t.scale(1, 0.9, 0.85);
  t.translate(0, -0.7, 0);
  s.push(t);
  let e = new THREE.SphereGeometry(0.12, 12, 10);
  e.scale(1, 0.85, 0.9);
  e.translate(0, -0.56, 0);
  s.push(e);
  for (let a = 0; a < 8; a++) {
    let i = 0.075 - a * 0.004,
      h = new THREE.SphereGeometry(i, 8, 6);
    h.scale(1, 1.25, 1);
    h.translate(0, -0.43 + a * 0.052, 0);
    s.push(h);
  }
  let n = new THREE.CylinderGeometry(0.018, 0.028, 0.14, 6);
  n.translate(0.02, -0.03, 0);
  n.rotateZ(-0.35);
  s.push(n);
  let o = new THREE.ConeGeometry(0.02, 0.09, 5);
  o.rotateZ(2.4);
  o.translate(-0.05, -0.04, 0);
  s.push(o);
  let r = mergeGeometries(s.map((a) => (a.index ? a.toNonIndexed() : a)));
  r.computeVertexNormals();
  return r;
}
function buildBucket(s, t) {
  let e = new THREE.Group(),
    [n, , o] = YARD.bucket,
    r = seededRandom(23),
    a = new THREE.Mesh(
      new THREE.CircleGeometry(BUCKET_R_BOTTOM + 0.1, 40),
      new THREE.MeshStandardMaterial({
        color: 4866352,
        roughness: 0.95,
      }),
    );
  a.rotation.x = -Math.PI / 2;
  a.position.set(n, 0.6, o);
  e.add(a);
  let i = WATER_LEVEL + 0.35 - 0.6,
    h = new THREE.Mesh(
      new THREE.CylinderGeometry(bucketRadiusAt(WATER_LEVEL + 0.35) - 0.05, BUCKET_R_BOTTOM - 0.05, i, 96, 1, true),
      new THREE.MeshStandardMaterial({
        color: 8156254,
        roughness: 0.8,
        side: THREE.BackSide,
      }),
    );
  h.position.set(n, 0.6 + i / 2, o);
  e.add(h);
  let l = new THREE.Mesh(
    new THREE.CylinderGeometry(bucketRadiusAt(WATER_LEVEL + 0.4) - 0.06, bucketRadiusAt(WATER_LEVEL + 0.05) - 0.06, 0.35, 96, 1, true),
    new THREE.MeshStandardMaterial({
      color: 3879718,
      roughness: 0.6,
      side: THREE.BackSide,
    }),
  );
  l.position.set(n, WATER_LEVEL + 0.22, o);
  e.add(l);
  let c = new THREE.SphereGeometry(1, 8, 6),
    u = new THREE.MeshPhysicalMaterial({
      color: 328965,
      roughness: 0.35,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
    }),
    d = 240,
    p = new THREE.InstancedMesh(c, u, d),
    f = new THREE.Matrix4(),
    m = new THREE.Quaternion(),
    b = new THREE.Euler(),
    S = new THREE.Vector3(),
    M = new THREE.Vector3();
  for (let V = 0; V < d; V++) {
    let Z = (r() - 0.5) * (r() < 0.75 ? 1.6 : 4.5),
      st = WATER_LEVEL + 0.2 + Math.pow(r(), 1.6) * 2.3,
      at = bucketRadiusAt(st) * Math.cos(Math.PI / 96) - 0.012;
    M.set(n - Math.sin(Z) * at, st, o + Math.cos(Z) * at);
    b.set(0, Math.PI - Z, 0, "YXZ");
    m.setFromEuler(b);
    let Tt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), (r() - 0.5) * 1.6);
    m.multiply(Tt);
    let Ct = 0.042 + r() * 0.014;
    S.set(Ct, 0.02, 0.016);
    p.setMatrixAt(V, f.compose(M, m, S));
  }
  e.add(p);
  let g = new THREE.MeshStandardMaterial({
      color: 2827806,
      roughness: 0.45,
      metalness: 0,
    }),
    T = s.low ? 8 : 13,
    R = new THREE.InstancedMesh(larvaGeometry(), g, T);
  R.frustumCulled = false;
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
  let E = t.map(() => new THREE.Vector3()),
    w = {
      time: {
        value: 0,
      },
      bulbsV: {
        value: E,
      },
    },
    k = new THREE.MeshPhysicalMaterial({
      color: 3813922,
      roughness: 0.03,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.5,
      transparent: true,
      opacity: 0.5,
    }),
    A = t.length;
  k.onBeforeCompile = (V) => {
    V.uniforms.time = w.time;
    V.uniforms.bulbsV = w.bulbsV;
    V.fragmentShader = V.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float time; uniform vec3 bulbsV[${A}];
float bwH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`,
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
          // still water in a bucket: slow rings spreading from where the larvae hang at the surface,
          // and the meniscus, the film climbing the plastic all round the edge
          vec2 bc = q - vec2(${n.toFixed(1)}, ${o.toFixed(1)});
          float br = length(bc), bR = ${(bucketRadiusAt(WATER_LEVEL) - 0.05).toFixed(3)};
          for (int i = 0; i < 3; i++) {
            vec2 d = bc - (i == 0 ? vec2(-3., -6.) : i == 1 ? vec2(5., -9.) : vec2(-7., -2.5));
            float dl = length(d) + 0.05;
            rip.xz += d / dl * cos(dl * 2.1 - time * 1.5 + float(i) * 2.1) * exp(-dl * 0.16) * 0.02;
          }
          rip.xz -= bc / max(br, 0.01) * smoothstep(bR - 0.55, bR, br) * 0.8;
          vec3 nn = normalize(normal + (viewMatrix * vec4(rip, 0.)).xyz);
          vec3 R = reflect(normalize(pv), nn);
          float gl = 0.;
          for (int i = 0; i < ${A}; i++) gl += smoothstep(0.99978, 0.99997, dot(R, normalize(bulbsV[i] - pv)));
          totalEmissiveRadiance += vec3(1., 0.62, 0.32) * gl * 5.;
          // the water mirrors the pale wall above it: follow the reflected ray to the bucket wall, and
          // if it meets plastic before it clears the rim, that is what shows (the sky otherwise)
          vec3 Rw = normalize((inverse(viewMatrix) * vec4(R, 0.)).xyz);
          float qa = max(dot(Rw.xz, Rw.xz), 1e-5), qb = dot(bc, Rw.xz);
          float hit = (-qb + sqrt(max(qb * qb - qa * (br * br - bR * bR), 0.))) / qa * Rw.y;
          float fres = 0.03 + 0.97 * pow(1. - clamp(dot(normalize(-pv), nn), 0., 1.), 5.);
          vec3 sky = vec3(0.5);
          #if NUM_HEMI_LIGHTS > 0
          sky = hemisphereLights[0].skyColor;
          #endif
          float wallUp = step(0., hit) * (1. - smoothstep(${(YARD.bucketH - WATER_LEVEL - 1).toFixed(1)}, ${(YARD.bucketH - WATER_LEVEL + 0.6).toFixed(1)}, hit));
          totalEmissiveRadiance += vec3(0.62, 0.57, 0.48) * sky * 0.55 * fres * wallUp * (0.75 + 0.25 * smoothstep(0., 1.5, hit));
          // a dusty film with specks of pollen and grit riding on it, as on any water left standing
          vec2 fc = floor(q * 7.);
          float speck = step(0.93, bwH(fc)) * (1. - smoothstep(0.1, 0.3, length(fract(q * 7.) - 0.5 - (vec2(bwH(fc + 3.), bwH(fc + 7.)) - 0.5) * 0.5)));
          totalEmissiveRadiance += vec3(0.5, 0.46, 0.36) * sky * 0.05 * speck;
          diffuseColor.a = min(1., diffuseColor.a + 0.4 * fres + 0.25 * smoothstep(bR - 0.4, bR, br));
        }`,
      );
  };
  k.customProgramCacheKey = () => "bucket-water";
  let _ = new THREE.Mesh(new THREE.CircleGeometry(bucketRadiusAt(WATER_LEVEL) - 0.05, 64), k);
  _.rotation.x = -Math.PI / 2;
  _.position.set(n, WATER_LEVEL, o);
  _.renderOrder = 3;
  e.add(_);
  {
    /* One small elm leaf blown in and floating flat against the side, clear of the larvae. */
    let lg = new THREE.PlaneGeometry(5.2, 5.2),
      lu = lg.attributes.uv;
    for (let V = 0; V < lu.count; V++) lu.setXY(V, 0.5 + lu.getX(V) / 2, 0.5 + lu.getY(V) / 2);
    lg.rotateX(-Math.PI / 2);
    let lf = new THREE.Mesh(
      lg,
      new THREE.MeshStandardMaterial({
        map: deadLeafAtlas(),
        alphaTest: 0.5,
        roughness: 0.5,
        color: 9273426,
      }),
    );
    lf.position.set(n + 8.6, WATER_LEVEL + 0.04, o + 2.5);
    lf.rotation.y = 2.2;
    lf.renderOrder = 4;
    e.add(lf);
  }
  let q = new THREE.Matrix4(),
    L = new THREE.Quaternion(),
    z = new THREE.Quaternion(),
    G = new THREE.Vector3(),
    O = new THREE.Vector3(),
    U = new THREE.Vector3(0, 1, 0),
    N = new THREE.Vector3(0, 0, 1),
    j = new THREE.Vector3(1, 0, 0);
  function P(V, Z) {
    if (!reduceMotion) w.time.value = V;
    for (let st = 0; st < A; st++) E[st].copy(t[st]).applyMatrix4(Z.matrixWorldInverse);
    for (let st = 0; st < T; st++) {
      let at = v[st],
        Tt = ((V + at.seed) % at.period) / at.period,
        Ct = Tt < 0.08 ? Math.sin(((Tt / 0.08) * Math.PI) / 2) : Tt < 0.45 ? 1 - (Tt - 0.08) / 0.37 : 0,
        ht = Ct * (1.5 + (at.seed % 1.5)),
        At = Tt < 0.12 ? Math.sin(V * 28 + at.seed) * 0.9 * (1 - Tt / 0.12) : Math.sin(V * 1.3 + at.seed) * 0.06;
      O.set(at.x + Math.sin(V * 0.21 + at.seed) * 0.25, WATER_LEVEL - 0.01 - ht, at.z + Math.cos(V * 0.17 + at.seed) * 0.25);
      L.setFromAxisAngle(U, at.yaw + V * 0.03);
      z.setFromAxisAngle(N, at.lean * (1 - Ct * 0.6) + At);
      L.multiply(z);
      z.setFromAxisAngle(j, At * 0.4);
      L.multiply(z);
      G.setScalar(at.size);
      R.setMatrixAt(st, q.compose(O, L, G));
    }
    R.instanceMatrix.needsUpdate = true;
  }
  P(0, new THREE.PerspectiveCamera());
  return {
    group: e,
    update: P,
    water: _,
    eggs: p,
    larvae: R,
  };
}
function mosquitoLanding() {
  let [s, , t] = YARD.bucket,
    e = -0.12,
    n = WATER_LEVEL + 2.1,
    o = bucketRadiusAt(n),
    r = new THREE.Vector3(Math.sin(e), 0, -Math.cos(e)),
    a = new THREE.Vector3(s - Math.sin(e) * o, n, t + Math.cos(e) * o);
  return {
    wall: a,
    n: r,
    pos: a.clone().addScaledVector(r, 0.2),
  };
}
var reliefNoiseChunk = `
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
function addRelief(s, { mode: t = "grain", scale: e = 40, strength: n = 0.6, dir: o = [0, 0, -1] } = {}) {
  let r = s.onBeforeCompile,
    a = s.customProgramCacheKey?.() ?? "",
    i = new THREE.Vector3(...o).normalize();
  s.onBeforeCompile = (h, l) => {
    r?.call(s, h, l);
    h.vertexShader = h.vertexShader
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
      );
    let c;
    if (t === "hair")
      c = `vec3 q = vec3(vRelUV.x * ${e.toFixed(2)}, vRelUV.y * 46.0, 0.0);
           float h = rlN(vec3(q.x * 0.35, q.y, 1.3)) * 0.7 + rlN(vec3(q.x * 0.9, q.y * 2.1, 7.1)) * 0.3;
           vec3 fq = q * vec3(0.9, 2.1, 1.0);`;
    else if (t === "fur")
      c = `vec3 d = vec3(${i.x.toFixed(3)}, ${i.y.toFixed(3)}, ${i.z.toFixed(3)});
           vec3 p = vRelP * ${e.toFixed(2)};
           vec3 q = p - d * dot(p, d) * 0.82;
           float h = rlN(q) * 0.65 + rlN(q * 2.3 + 4.1) * 0.35;
           vec3 fq = q * 2.3;`;
    else
      c = `vec3 q = vRelP * ${e.toFixed(2)};
           float h = 1.0 - abs(rlN(q) * 2.0 - 1.0);
           h = h * 0.6 + rlN(q * 2.7 + 9.3) * 0.4;
           vec3 fq = q * 2.7;`;
    h.fragmentShader = h.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vRelP;
varying vec2 vRelUV;
${reliefNoiseChunk}`,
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
      );
  };
  s.customProgramCacheKey = () => `${a}|relief:${t}:${e}:${n}:${o}`;
  s.needsUpdate = true;
  return s;
}
var tmpV1 = new THREE.Vector3(),
  tmpV2 = new THREE.Vector3(),
  tmpV3 = new THREE.Vector3(),
  tmpV4 = new THREE.Vector3(),
  tmpV5 = new THREE.Vector3(),
  tmpV6 = new THREE.Vector3(),
  tmpColor = new THREE.Color();
function catmullPoint(s, t, e, n) {
  let o = s.length,
    r = s[t],
    a = s[Math.min(o - 1, t + 1)],
    i = t > 0 ? s[t - 1] : tmpV5.copy(r).multiplyScalar(2).sub(a),
    h = t + 2 < o ? s[t + 2] : tmpV6.copy(a).multiplyScalar(2).sub(r),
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
    S *= c;
    M *= c;
    n.setComponent(d, f + S * e + (-3 * f + 3 * m - 2 * S - M) * e * e + (2 * f - 2 * m + S + M) * e * e * e);
  }
  return n;
}
var LimbTubes = class {
  constructor(t, e, { radial: n = 10, uvScale: o = 1, spanUV = false } = {}) {
    this.radial = n;
    this.uvScale = o;
    this.spanUV = spanUV; // the length coordinate counts segments (1.5 = half way along the second), not distance
    this.layout = t.map((c) => ({
      spans: c.spans,
      rings: c.spans.reduce((u, d) => u + d, 0) + 1,
    }));
    let r = 0,
      a = 0;
    for (let c of this.layout) {
      c.v0 = r;
      r += c.rings * (n + 1) + 1;
      a += (c.rings - 1) * n * 2 + n;
    }
    let i = new THREE.BufferGeometry();
    this.pos = new Float32Array(r * 3);
    this.nrm = new Float32Array(r * 3);
    this.uv = new Float32Array(r * 2);
    this.col = new Float32Array(r * 3).fill(1);
    i.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    i.setAttribute("normal", new THREE.BufferAttribute(this.nrm, 3).setUsage(THREE.DynamicDrawUsage));
    i.setAttribute("uv", new THREE.BufferAttribute(this.uv, 2).setUsage(THREE.DynamicDrawUsage));
    i.setAttribute("color", new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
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
          h[l++] = b;
          h[l++] = S;
          h[l++] = M;
          h[l++] = S;
          h[l++] = g;
          h[l++] = M;
        }
      let d = c.v0 + c.rings * u,
        p = c.v0 + (c.rings - 1) * u;
      for (let f = 0; f < n; f++) {
        h[l++] = p + f;
        h[l++] = p + f + 1;
        h[l++] = d;
      }
    }
    i.setIndex(new THREE.BufferAttribute(h, 1));
    i.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    this.geometry = i;
    this.mesh = new THREE.Mesh(i, e);
    this.mesh.frustumCulled = false;
    this._li = 0;
    this._prevN = new THREE.Vector3();
    this._c = new THREE.Vector3();
    this._d = new THREE.Vector3();
    this._tmp = new THREE.Vector3();
    this._bone = new THREE.Vector3();
  }
  begin() {
    this._li = 0;
  }
  /* a point on the limb: the smooth curve through the joints, drawn in toward the straight line
     between them by `r` (0 a tentacle, 1 a stick figure) */
  _point(t, e, n, o, r) {
    catmullPoint(t, e, n, o);
    return r > 0 ? o.lerp(this._bone.lerpVectors(t[e], t[e + 1], n), r) : o;
  }
  /* `radiusFn(span, 0..1)`, times `size`, replaces the radii in `e` for limbs whose segments have
     shapes of their own; `crisp` straightens the segments so the joints read as joints; `uvFrom` is
     added to the length coordinate, to tell limbs apart in a shader. */
  limb(t, e, { swell: n = 0.1, pinch: o = 0.12, colors: r = null, colorFn: a = null, up: i = null, tipLen: h = 0, radiusFn = null, size = 1, crisp = 0, uvFrom = 0 } = {}) {
    let l = this.layout[this._li++],
      c = this.radial + 1,
      u = l.v0,
      p = 0,
      f = this._c,
      m = this._tmp,
      b = t.length - 1;
    catmullPoint(t, 0, 0, f);
    catmullPoint(t, 0, 0.02, tmpV1).sub(f).normalize();
    tmpV2.copy(i || THREE.Object3D.DEFAULT_UP).addScaledVector(tmpV1, -(i || THREE.Object3D.DEFAULT_UP).dot(tmpV1));
    if (tmpV2.lengthSq() < 1e-6) tmpV2.set(1, 0, 0).addScaledVector(tmpV1, -tmpV1.x);
    tmpV2.normalize();
    m.copy(f);
    let S = radiusFn ? radiusFn(0, 0) * size : e[0];
    for (let T = 0; T < b; T++) {
      let R = l.spans[T];
      for (let v = T === 0 ? 0 : 1; v <= R; v++) {
        let E = v / R;
        this._point(t, T, E, f, crisp);
        let w = Math.min(1, E + 0.02),
          k = Math.max(0, E - 0.02);
        this._point(t, T, w, tmpV4, crisp);
        this._point(t, T, k, tmpV3, crisp);
        tmpV1.subVectors(tmpV4, tmpV3);
        if (tmpV1.lengthSq() < 1e-12) tmpV1.subVectors(f, m);
        tmpV1.normalize();
        /* the ring at a joint faces halfway between the two segments that meet there */
        if (crisp > 0 && v === R && T + 1 < b) tmpV1.add(tmpV4.subVectors(t[T + 2], t[T + 1]).normalize()).normalize();
        tmpV2.addScaledVector(tmpV1, -tmpV2.dot(tmpV1));
        if (tmpV2.lengthSq() < 1e-8) tmpV2.set(0, 1, 0).addScaledVector(tmpV1, -tmpV1.y);
        tmpV2.normalize();
        tmpV3.crossVectors(tmpV1, tmpV2);
        let A = f.distanceTo(m);
        p += A;
        m.copy(f);
        let _ = radiusFn ? radiusFn(T, E) * size : e[T] + (e[T + 1] - e[T]) * E,
          q = radiusFn ? 1 : 1 + n * Math.sin(Math.PI * E),
          L = (T > 0 && E < 0.5 ? Math.exp(-((E / 0.07) ** 2)) : 0) + (T + 1 < b && E > 0.5 ? Math.exp(-(((1 - E) / 0.07) ** 2)) : 0),
          z = _ * q * (1 - o * L),
          G = A > 1e-6 ? Math.max(-2, Math.min(2, -(z - S) / A)) : 0;
        S = z;
        if (a) a(T, E, tmpColor);
        else if (r) tmpColor.copy(r[T]).lerp(r[T + 1], E);
        else tmpColor.setRGB(1, 1, 1);
        let O = 1 - 0.35 * L;
        for (let U = 0; U <= this.radial; U++) {
          let N = (U / this.radial) * Math.PI * 2,
            j = Math.cos(N),
            P = Math.sin(N),
            V = tmpV2.x * j + tmpV3.x * P,
            Z = tmpV2.y * j + tmpV3.y * P,
            st = tmpV2.z * j + tmpV3.z * P,
            at = (u + U) * 3;
          this.pos[at] = f.x + V * z;
          this.pos[at + 1] = f.y + Z * z;
          this.pos[at + 2] = f.z + st * z;
          let Tt = V + tmpV1.x * G,
            Ct = Z + tmpV1.y * G,
            ht = st + tmpV1.z * G,
            At = Math.hypot(Tt, Ct, ht) || 1;
          this.nrm[at] = Tt / At;
          this.nrm[at + 1] = Ct / At;
          this.nrm[at + 2] = ht / At;
          this.col[at] = tmpColor.r * O;
          this.col[at + 1] = tmpColor.g * O;
          this.col[at + 2] = tmpColor.b * O;
          let Yt = (u + U) * 2;
          this.uv[Yt] = this.spanUV ? uvFrom + T + E : p * this.uvScale;
          this.uv[Yt + 1] = U / this.radial;
        }
        u += c;
      }
    }
    let M = u * 3,
      g = this._d.copy(f).addScaledVector(tmpV1, h || S * 1.5);
    this.pos[M] = g.x;
    this.pos[M + 1] = g.y;
    this.pos[M + 2] = g.z;
    this.nrm[M] = tmpV1.x;
    this.nrm[M + 1] = tmpV1.y;
    this.nrm[M + 2] = tmpV1.z;
    this.col[M] = tmpColor.r * 0.6;
    this.col[M + 1] = tmpColor.g * 0.6;
    this.col[M + 2] = tmpColor.b * 0.6;
    this.uv[u * 2] = this.spanUV ? uvFrom + b : (p + S) * this.uvScale;
    this.uv[u * 2 + 1] = 0;
  }
  end() {
    let t = this.geometry.attributes;
    t.position.needsUpdate = t.normal.needsUpdate = t.uv.needsUpdate = t.color.needsUpdate = true;
  }
};
var ikTmpA = new THREE.Vector3(),
  ikTmpB = new THREE.Vector3();
function taperedCylinder(s, t, e = 10, n = 6, o = 0) {
  let r = new THREE.CylinderGeometry(t, s, 1, e, Math.max(n, o ? 10 : n), true);
  r.translate(0, 0.5, 0);
  let a = r.attributes.position;
  for (let h = 0; h < a.count; h++) {
    let l = a.getY(h),
      c = 1 + Math.sin(l * Math.PI) * 0.12;
    a.setX(h, a.getX(h) * c + Math.sin(l * Math.PI) * o);
    a.setZ(h, a.getZ(h) * c);
  }
  r.computeVertexNormals();
  let i = new Float32Array(a.count * 3);
  for (let h = 0; h < a.count; h++) {
    let l = a.getY(h),
      c = 1 - 0.45 * Math.max(0, (l - 0.82) / 0.18) - 0.15 * Math.max(0, (0.08 - l) / 0.08);
    i[h * 3] = i[h * 3 + 1] = i[h * 3 + 2] = Math.pow(c, 2.2);
  }
  r.setAttribute("color", new THREE.BufferAttribute(i, 3));
  return r;
}
function solveKnee(s, t, e, n, o, r) {
  ikTmpA.subVectors(e, t);
  let a = ikTmpA.length(),
    i = (n + o) * 0.999,
    h = Math.abs(n - o) * 1.001 + 1e-4;
  a = Math.min(i, Math.max(h, a));
  ikTmpA.normalize();
  let l = (n * n - o * o + a * a) / (2 * a),
    c = Math.sqrt(Math.max(0, n * n - l * l));
  ikTmpB.copy(r).addScaledVector(ikTmpA, -r.dot(ikTmpA));
  if (ikTmpB.lengthSq() < 1e-8) ikTmpB.set(0, 1, 0);
  ikTmpB.normalize();
  return s.copy(t).addScaledVector(ikTmpA, l).addScaledVector(ikTmpB, c);
}
/* Recomputed normals, with the ones that share a place averaged: a sphere or a lathe has two copies
   of every vertex down its back seam (and a fan of them at each end), and left alone they light as
   a crease. For shapes up to about 3 units across from the origin. */
function weldNormals(s) {
  s.computeVertexNormals();
  let t = s.attributes.position,
    e = s.attributes.normal,
    n = new Map(),
    o = (r) => Math.round(r * 1e4) + 32768;
  for (let r = 0; r < t.count; r++) {
    let a = (o(t.getX(r)) * 65536 + o(t.getY(r))) * 65536 + o(t.getZ(r)),
      i = n.get(a);
    i ? i.push(r) : n.set(a, [r]);
  }
  for (let r of n.values()) {
    if (r.length < 2) continue;
    let a = 0,
      i = 0,
      h = 0;
    for (let c of r) (a += e.getX(c)), (i += e.getY(c)), (h += e.getZ(c));
    let l = Math.hypot(a, i, h) || 1;
    for (let c of r) e.setXYZ(c, a / l, i / l, h / l);
  }
  return s;
}
function blob({ rx: s, ry: t, rz: e, w: n = 48, h: o = 32, noiseAmp: r = 0.04, noiseFreq: a = 2.2, seed: i = 1, deform: h }) {
  let l = new THREE.SphereGeometry(1, n, o),
    c = l.attributes.position,
    u = new THREE.Vector3();
  for (let d = 0; d < c.count; d++) {
    u.fromBufferAttribute(c, d);
    let f = 1 + fbm3(u.x * a + i, u.y * a, u.z * a, 3, i) * r;
    u.set(u.x * s * f, u.y * t * f, u.z * e * f);
    if (h) h(u);
    c.setXYZ(d, u.x, u.y, u.z);
  }
  return fixNormals(weldNormals(l), [0, 1, 0]);
}
function insectMaterial({
  color: s = 7031347,
  roughness: t = 0.45,
  clearcoat: e = 0.35,
  hair: n = 0,
  sheenColor: o = 13081202,
  vertexColors: r = false,
  normalScale: a = 0.6,
  relief: i = null,
  uvHair: h = false,
  clearcoatRoughness: l = 0.35,
  rim = 1,
} = {}) {
  let c = new THREE.MeshPhysicalMaterial({
    color: s,
    roughness: t,
    metalness: 0,
    clearcoat: e,
    clearcoatRoughness: l,
    sheen: n,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color(o),
    vertexColors: r,
  });
  if (h) {
    c.normalMap = hairMaps().normalMap;
    c.normalScale = new THREE.Vector2(a, a);
  }
  addRimLight(c, rim);
  if (i) addRelief(c, i);
  return c;
}
/* Cuticle. Up close an insect is not a smooth painted shell: the surface is finely wrinkled and
   pitted, and it catches the light unevenly. This adds that relief (as a bump worked out from a
   3-D pattern, so it needs no texture coordinates), with the gloss broken up to match, and fades
   it out once it would be finer than a pixel. `pit` scales the pits (a GLSL expression). */
function addCuticle(s, { scale: t = 60, bump: e = 0.004, tone: n = 0.3, pit = "1.", key: o = "" } = {}) {
  let r = s.onBeforeCompile,
    a = s.customProgramCacheKey?.() || "";
  s.onBeforeCompile = (i, h) => {
    r?.call(s, i, h);
    i.vertexShader = i.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vCuP;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvCuP = position;");
    i.fragmentShader = i.fragmentShader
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
    cuPit = smoothstep(0.66, 0.82, cuN(q * 4.3 + 17.)) * ${pit};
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
      );
  };
  s.customProgramCacheKey = () => `${a}|cu${t}${e}${n}${pit}${o}`;
  return s;
}
/* Short dense pile, combed along `dir`: what keeps a spider's abdomen from looking like a balloon.
   Streaks that follow the hair, in the colour as well as the relief, coarse ones that a phone can
   show and finer ones that fade in close up; and hair tips catching the light toward the edge,
   where they are seen side on. Costs the same as the `fur` relief it stands in for. */
function addPile(s, { scale: t = 30, dir: e = [0, 0, -1], relief: n = 0.8 } = {}) {
  let o = s.onBeforeCompile,
    r = s.customProgramCacheKey?.() || "",
    a = new THREE.Vector3(...e).normalize();
  s.onBeforeCompile = (i, h) => {
    o?.call(s, i, h);
    i.vertexShader = i.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vPile;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvPile = position;");
    i.fragmentShader = i.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vPile;
${reliefNoiseChunk}
float pileH = 0.5, pileK = 0.;`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
{ vec3 d = vec3(${a.x.toFixed(3)}, ${a.y.toFixed(3)}, ${a.z.toFixed(3)}), p = vPile * ${t.toFixed(1)};
  vec3 q = p - d * dot(p, d) * 0.84;
  float fw = length(fwidth(q));
  pileK = 1. - smoothstep(0.4, 1.1, fw);
  pileH = mix(0.5, rlN(q) * 0.6 + mix(0.5, rlN(q * 2.6 + 4.1), 1. - smoothstep(0.15, 0.4, fw)) * 0.4, pileK);
  float edge = 1. - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.);
  diffuseColor.rgb *= (0.5 + pileH) * (1. + 1.1 * edge * edge);
}`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
if (pileK > 0.001) normal = rlPerturb(-vViewPosition, normal, vec2(dFdx(pileH), dFdy(pileH)) * pileK * ${n.toFixed(2)}, faceDirection);`,
      );
  };
  s.customProgramCacheKey = () => `${r}|pile${t}${e}${n}`;
  return s;
}
function eyeMaterial(s = 328965) {
  return addRimLight(
    new THREE.MeshPhysicalMaterial({
      color: s,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      metalness: 0.1,
    }),
  );
}
var RIM_LIGHT = {
  color: {
    value: new THREE.Color(0.75, 0.03, 0.05),
  },
  strength: {
    value: 1,
  },
  power: {
    value: 3,
  },
};
function addRimLight(s, amount = 1) {
  s.onBeforeCompile = (t) => {
    t.uniforms.rimColor = RIM_LIGHT.color;
    t.uniforms.rimStrength = RIM_LIGHT.strength;
    t.uniforms.rimPower = RIM_LIGHT.power;
    t.fragmentShader = t.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform vec3 rimColor; uniform float rimStrength; uniform float rimPower;`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
{ float fr = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), rimPower); totalEmissiveRadiance += rimColor * fr * rimStrength * ${amount.toFixed(2)}; }`,
      );
  };
  s.customProgramCacheKey = () => "rim" + amount;
  return s;
}
/* What the animals can sense. `detail` is the device tier (0 low, 1 mid, 2 high) and gates every
   shader extra below. A pointer over the picture, or a short tap on it (phones have no hover),
   gives a ray the animals can react to; nothing reacts when reduced motion is on. */
var creatureSense = {
  tap: new THREE.Vector2(),
  tapAt: -1e9,
  taps: 0,
  down: null,
  ray: new THREE.Raycaster(),
  plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
  hit: new THREE.Vector3(),
  detail() {
    let s = engine?.quality;
    return !s || s.low ? 0 : s.tier === "high" ? 2 : 1;
  },
  motion() {
    return !reduceMotion;
  },
  tapFresh() {
    return performance.now() - this.tapAt < 450;
  },
  /* the pointer's ray, else a fresh tap's, else null */
  look() {
    if (!world || reduceMotion) return null;
    if (world._pointerActive && world._pnd) this.ray.setFromCamera(world._pnd, world.camera);
    else if (this.tapFresh()) this.ray.setFromCamera(this.tap, world.camera);
    else return null;
    return this.ray.ray;
  },
  /* where that ray meets the level ground at height y (a shared vector: use it at once) */
  onGround(s) {
    let t = this.look();
    if (!t) return null;
    this.plane.constant = -s;
    return t.intersectPlane(this.plane, this.hit);
  },
  /* how far that ray passes from a point (Infinity when there is none) */
  near(s) {
    let t = this.look();
    return t ? t.distanceToPoint(s) : 1 / 0;
  },
};
addEventListener(
  "pointerdown",
  (s) => {
    creatureSense.down = s.pointerType !== "mouse" && s.target?.id === "scene" ? [s.clientX, s.clientY, performance.now()] : null;
  },
  { passive: true },
);
addEventListener(
  "pointerup",
  (s) => {
    let t = creatureSense.down;
    creatureSense.down = null;
    if (!t || Math.hypot(s.clientX - t[0], s.clientY - t[1]) > 10 || performance.now() - t[2] > 350) return;
    creatureSense.tap.set((s.clientX / innerWidth) * 2 - 1, 1 - (s.clientY / innerHeight) * 2);
    creatureSense.tapAt = performance.now();
    creatureSense.taps++;
  },
  { passive: true },
);
/* Thin cuticle lets light through: a leg seen against the light glows amber instead of going
   black. Adds the key light arriving from behind the surface and the sky light from its far
   side, tinted. Mid and high tiers only (about a dozen operations, on leg pixels only). */
function addTranslucence(s, { tint: t = 0xffa860, amount: e = 0.6 } = {}) {
  if (creatureSense.detail() < 1) return s;
  let n = s.onBeforeCompile,
    o = s.customProgramCacheKey?.() || "",
    r = new THREE.Color(t).multiplyScalar(e);
  s.onBeforeCompile = (a, i) => {
    n?.call(s, a, i);
    a.fragmentShader = a.fragmentShader.replace(
      "#include <lights_fragment_begin>",
      `#include <lights_fragment_begin>
{ vec3 thruTint = vec3(${r.r.toFixed(4)}, ${r.g.toFixed(4)}, ${r.b.toFixed(4)}) * BRDF_Lambert(material.diffuseColor);
  #if NUM_SPOT_LIGHTS > 0
  { IncidentLight thruL; getSpotLightInfo(spotLights[0], geometryPosition, thruL);
    float thruK = saturate(dot(-geometryNormal, thruL.direction)) * 0.55 + pow(saturate(dot(geometryViewDir, -thruL.direction)), 4.) * 0.9;
    reflectedLight.directDiffuse += thruL.color * thruK * thruTint; }
  #endif
  #if NUM_HEMI_LIGHTS > 0
  reflectedLight.indirectDiffuse += getHemisphereLightIrradiance(hemisphereLights[0], -geometryNormal) * thruTint * 0.5;
  #endif
}`,
    );
  };
  s.customProgramCacheKey = () => `${o}|thru${t}:${e}`;
  s.needsUpdate = true;
  return s;
}
/* A soft dark patch on the ground under an animal: the shade its body throws at close range,
   which the shadow map is too coarse to hold. One flat quad (or one instanced set of them),
   blended, no texture. Free on every tier. */
function groundShade(s = 0.45, t = 0) {
  let e = new THREE.PlaneGeometry(1, 1);
  e.rotateX(-Math.PI / 2);
  let n = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      uniforms: { k: { value: s } },
      vertexShader: `varying vec2 vS;
void main() {
  vS = uv * 2. - 1.;
  vec4 p = vec4(position, 1.);
  #ifdef USE_INSTANCING
  p = instanceMatrix * p;
  #endif
  gl_Position = projectionMatrix * modelViewMatrix * p;
}`,
      fragmentShader: `uniform float k; varying vec2 vS;
void main() { float a = 1. - smoothstep(0., 1., length(vS)); gl_FragColor = vec4(0., 0., 0., a * a * k); }`,
    }),
    o = t ? new THREE.InstancedMesh(e, n, t) : new THREE.Mesh(e, n);
  if (t) o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  o.frustumCulled = false;
  o.renderOrder = 1;
  o.userData.noBake = true;
  return o;
}
/* One leg's place in a walking cycle. `s` is the cycle 0..1; the foot is on the ground for the
   first half, moving back at a steady rate (so it stays where it was planted while the body
   moves on), then lifts and swings forward. Writes [fore-aft -1..1, lift 0..1] into `t`. */
function gaitStep(s, t) {
  s -= Math.floor(s);
  if (s < 0.5) {
    t[0] = 1 - 4 * s;
    t[1] = 0;
  } else {
    let e = (s - 0.5) * 2;
    t[0] = -1 + 2 * e * e * (3 - 2 * e);
    t[1] = Math.sin(Math.PI * e);
  }
  return t;
}
var gaitOut = [0, 0];
function paintVerticesSrgb(s, t) {
  let e = s.attributes.position,
    n = new Float32Array(e.count * 3),
    o = new THREE.Vector3(),
    r = new THREE.Color();
  for (let a = 0; a < e.count; a++) {
    o.fromBufferAttribute(e, a);
    t(o, r);
    r.convertSRGBToLinear();
    n[a * 3] = r.r;
    n[a * 3 + 1] = r.g;
    n[a * 3 + 2] = r.b;
  }
  s.setAttribute("color", new THREE.BufferAttribute(n, 3));
  return s;
}
function tubeAlong(s, t, e, n = 24, o = 6) {
  let r = new THREE.CatmullRomCurve3(s),
    a = new THREE.TubeGeometry(r, n, 1, o, false),
    i = a.attributes.position,
    l = new THREE.Vector3(),
    c = new THREE.Vector3();
  for (let u = 0; u < i.count; u++) {
    let p = Math.floor(u / (o + 1)) / n;
    r.getPointAt(p, c);
    l.fromBufferAttribute(i, u).sub(c);
    let f = t + (e - t) * p;
    l.normalize().multiplyScalar(f);
    i.setXYZ(u, c.x + l.x, c.y + l.y, c.z + l.z);
  }
  a.computeVertexNormals();
  fixNormals(a, [0, 1, 0]);
  return a;
}
var Setae = class {
  constructor(t, e, { length: n = 0.12, thickness: o = 0.006, color: r = 2759956, seed: a = 1, tilt: i = [0.35, 0.8], material: h } = {}) {
    let l = new THREE.CylinderGeometry(0, o, 1, 3, 1, true);
    l.translate(0, 0.5, 0);
    let c =
      h ||
      new THREE.MeshStandardMaterial({
        color: r,
        roughness: 0.6,
      });
    this.mesh = new THREE.InstancedMesh(l, c, t * e);
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.perSeg = e;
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
          S = new THREE.Vector3(Math.cos(m) * Math.sin(b), Math.cos(b), Math.sin(m) * Math.sin(b));
        this.hairs.push({
          t: f,
          th: m,
          q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), S),
          len: n * (0.5 + u() * 0.8),
        });
      }
    this._i = 0;
    this._seg = 0;
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._p = new THREE.Vector3();
    this._s = new THREE.Vector3();
    this._d = new THREE.Vector3();
    this._b = new THREE.Vector3();
    this._c = new THREE.Quaternion();
  }
  begin() {
    this._seg = 0;
  }
  segment(t, e, n, o, r = 1) {
    let a = this._d.subVectors(e, t),
      i = a.length() || 1e-4;
    a.multiplyScalar(1 / i);
    let h = this._q.setFromUnitVectors(UP, a),
      l = this._seg * this.perSeg,
      c = this._c;
    for (let u = 0; u < this.perSeg; u++) {
      let d = this.hairs[l + u],
        p = (n + (o - n) * d.t) * r * 0.95;
      this._b
        .set(Math.cos(d.th) * p, d.t * i, Math.sin(d.th) * p)
        .applyQuaternion(h)
        .add(t);
      c.copy(h).multiply(d.q);
      this._s.set(r, d.len * r, r);
      this.mesh.setMatrixAt(l + u, this._m.compose(this._b, c, this._s));
    }
    this._seg++;
  }
  end() {
    this.mesh.instanceMatrix.needsUpdate = true;
  }
};
function furOver(
  s,
  t,
  { length: e = 0.08, thickness: n = 0.008, colors: o = [3811870, 3811870], seed: r = 3, combDir: a = new THREE.Vector3(0, 0, -1), comb: i = 0.6, material: h } = {},
) {
  let l = s.attributes.position,
    c = s.attributes.normal,
    u = new THREE.CylinderGeometry(0, n, 1, 3, 1, true);
  u.translate(0, 0.5, 0);
  let d = h || new THREE.MeshStandardMaterial({ roughness: 0.7 }),
    [dark, pale] = o.map((k) => new THREE.Color(k)),
    p = new THREE.InstancedMesh(u, d, t),
    f = r * 7919,
    m = () => ((f = (f * 16807) % 2147483647), f / 2147483647),
    b = new THREE.Matrix4(),
    S = new THREE.Quaternion(),
    M = new THREE.Vector3(),
    g = new THREE.Vector3(),
    T = new THREE.Vector3();
  /* Each hair sits at a random point inside a random triangle (not on a vertex), so the
     coat has no rows or grid in it. */
  let ix = s.index,
    tri = ix ? ix.count / 3 : l.count / 3,
    vi = (k) => (ix ? ix.getX(k) : k),
    P0 = new THREE.Vector3(),
    P1 = new THREE.Vector3(),
    N1 = new THREE.Vector3();
  for (let R = 0; R < t; R++) {
    let tr = Math.floor(m() * tri) * 3,
      a0 = vi(tr),
      a1 = vi(tr + 1),
      a2 = vi(tr + 2),
      w1 = m(),
      w2 = m();
    if (w1 + w2 > 1) (w1 = 1 - w1), (w2 = 1 - w2);
    M.fromBufferAttribute(l, a0).multiplyScalar(1 - w1 - w2).addScaledVector(P0.fromBufferAttribute(l, a1), w1).addScaledVector(P1.fromBufferAttribute(l, a2), w2);
    g.fromBufferAttribute(c, a0).multiplyScalar(1 - w1 - w2).addScaledVector(N1.fromBufferAttribute(c, a1), w1).addScaledVector(P0.fromBufferAttribute(c, a2), w2).normalize();
    let E = g
      .clone()
      .multiplyScalar(1 - i)
      .addScaledVector(a, i)
      .add(new THREE.Vector3(m() - 0.5, m() - 0.5, m() - 0.5).multiplyScalar(0.3))
      .normalize();
    S.setFromUnitVectors(UP, E);
    T.set(1, e * (0.5 + m()), 1);
    p.setMatrixAt(R, b.compose(M, S, T));
    p.setColorAt(R, tmpColor.copy(dark).lerp(pale, m() ** 2));
  }
  return p;
}
function fixNormals(s, t = [0, 0, 1]) {
  let e = s.attributes.normal;
  for (let n = 0; n < e.count; n++) {
    let o = e.getX(n),
      r = e.getY(n),
      a = e.getZ(n);
    if (!(Math.hypot(o, r, a) > 1e-6)) e.setXYZ(n, t[0], t[1], t[2]);
  }
  e.needsUpdate = true;
  return s;
}
function wingShape(s, t) {
  let e = new THREE.Shape();
  e.moveTo(0, 0);
  e.bezierCurveTo(s * 0.25, t * 0.55, s * 0.7, t * 0.6, s, t * 0.12);
  e.bezierCurveTo(s * 1.02, -t * 0.12, s * 0.75, -t * 0.42, s * 0.45, -t * 0.38);
  e.bezierCurveTo(s * 0.2, -t * 0.32, s * 0.05, -t * 0.12, 0, 0);
  let n = new THREE.ShapeGeometry(e, 24),
    o = n.attributes.position,
    r = n.attributes.uv;
  for (let a = 0; a < o.count; a++) r.setXY(a, o.getX(a) / s, 0.5 + o.getY(a) / t);
  for (let a = 0; a < o.count; a++) o.setZ(a, Math.sin((o.getX(a) / s) * Math.PI) * t * 0.04);
  n.computeVertexNormals();
  fixNormals(n);
  return n;
}
/* A paper wasp's fore wing, drawn to the real plan: a thick leading edge ending in the dark
   stigma, the long veins fanning from the base, cross veins closing the cells, and a bare outer
   margin. Smoky, darkest toward the tip, as on the ringed paper wasp. Wing space is x 0..1 along
   the wing and y from the trailing edge (-0.42) to the leading edge (0.5). */
function waspWingMaterial() {
  let s = cached("waspWing", () => {
      let t = document.createElement("canvas");
      t.width = 512;
      t.height = 256;
      let e = t.getContext("2d"),
        n = (h) => h * 512,
        o = (h) => (0.5 - h) * 256,
        r = e.createLinearGradient(0, 0, 512, 0);
      r.addColorStop(0, "rgba(150,96,56,0.5)");
      r.addColorStop(0.55, "rgba(112,70,50,0.58)");
      r.addColorStop(1, "rgba(62,44,58,0.72)");
      e.fillStyle = r;
      e.fillRect(0, 0, 512, 256);
      e.strokeStyle = "rgba(44,22,12,0.95)";
      e.lineCap = e.lineJoin = "round";
      let a = (h, l) => {
          e.lineWidth = h;
          e.beginPath();
          e.moveTo(n(l[0][0]), o(l[0][1]));
          for (let c = 1; c < l.length; c++) e.lineTo(n(l[c][0]), o(l[c][1]));
          e.stroke();
        },
        i = [];
      for (let h = 0; h <= 20; h++) {
        let l = h / 20,
          c = 1 - l;
        i.push([3 * c * l * l * 0.7 + l * l * l + 3 * c * c * l * 0.25, (3 * c * c * l * 0.55 + 3 * c * l * l * 0.6 + l * l * l * 0.12) * 0.93]);
      }
      a(6, i.slice(0, 15));
      a(3.2, [[0, 0.02], [0.2, 0.24], [0.42, 0.36], [0.62, 0.37], [0.78, 0.28], [0.93, 0.12]]);
      a(2.6, [[0, 0], [0.22, 0.05], [0.45, 0.02], [0.66, -0.08], [0.84, -0.17]]);
      a(2.2, [[0, -0.02], [0.2, -0.13], [0.42, -0.2], [0.6, -0.24]]);
      for (let h of [
        [[0.3, 0.3], [0.31, 0.04]],
        [[0.47, 0.365], [0.49, 0.01]],
        [[0.62, 0.37], [0.66, -0.08]],
        [[0.78, 0.28], [0.8, -0.15]],
        [[0.36, 0.03], [0.34, -0.18]],
        [[0.56, -0.03], [0.53, -0.225]],
      ])
        a(1.7, h);
      e.fillStyle = "rgba(34,16,8,0.96)";
      e.beginPath();
      e.ellipse(n(0.61), o(0.395), 26, 6, 0.04, 0, Math.PI * 2);
      e.fill();
      e.strokeStyle = "rgba(30,16,10,0.22)";
      a(1.2, [[0.05, -0.05], [0.5, -0.11], [0.95, -0.04]]);
      let d = new THREE.CanvasTexture(t);
      d.colorSpace = THREE.SRGBColorSpace;
      d.anisotropy = textureAnisotropy;
      return d;
    }),
    t = {
      map: s,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      roughness: 0.2,
      metalness: 0.1,
      opacity: 0.86,
    };
  /* the membrane is a thin film: on mid and high tiers its shine shifts colour with the angle */
  return creatureSense.detail() < 1
    ? new THREE.MeshStandardMaterial(t)
    : new THREE.MeshPhysicalMaterial({ ...t, iridescence: 0.85, iridescenceIOR: 1.33, iridescenceThicknessRange: [180, 420] });
}
/* A paper wasp's geometry and materials, made once and shared by every wasp. Vertex counts follow
   the device tier: on a phone's low tier a wasp has under a third of the triangles it has on a
   computer, and fewer draw calls. */
var waspPartsCache = null;
function waspParts() {
  if (waspPartsCache) return waspPartsCache;
  let detail = creatureSense.detail(),
    n = (low, mid, high) => [low, mid, high][detail],
    rust = new THREE.Color(0.36, 0.17, 0.09),
    dark = new THREE.Color(0.13, 0.05, 0.03),
    gold = new THREE.Color(0.86, 0.66, 0.24),
    cuticle = (options) =>
      insectMaterial({
        color: 16777215,
        vertexColors: true,
        roughness: 0.5,
        clearcoat: 0.32,
        clearcoatRoughness: 0.28,
        hair: 0.35,
        sheenColor: 14195296,
        ...options,
      }),
    /* head: a flat-faced triangle, yellow low on the face, with the jaws folded under it */
    face = blob({
      rx: 0.28,
      ry: 0.3,
      rz: 0.19,
      w: n(22, 32, 40),
      h: n(16, 22, 28),
      noiseAmp: 0.008,
      seed: 3,
      deform: (P) => {
        if (P.y < 0) P.x *= 1 + (P.y / 0.3) * 0.38;
        if (P.z > 0) P.z *= 0.82;
      },
    });
  paintVerticesSrgb(face, (P, V) => {
    V.copy(rust);
    if (P.y > 0.12) V.lerp(dark, 0.45);
    if (P.z > 0.06 && P.y < -0.04) V.lerp(gold, 0.7 * smoothstep(-0.04, -0.12, P.y));
    if (P.z > 0.1 && Math.abs(P.y) < 0.05) V.lerp(dark, 0.25);
  });
  let jaws = [-1, 1].map((P) => {
    let V = blob({ rx: 0.065, ry: 0.045, rz: 0.11, w: n(8, 12, 14), h: n(6, 8, 10), noiseAmp: 0 });
    V.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(0.065 * P, -0.27, 0.08),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0.2, 0.55 * P, 0)),
        new THREE.Vector3(1, 1, 1),
      ),
    );
    return paintVerticesSrgb(V, (Z, st) => st.copy(gold).lerp(dark, smoothstep(0.1, 0.2, Z.z)));
  });
  let eyes = [-1, 1].map((P) => {
    let V = blob({
      rx: 0.085,
      ry: 0.22,
      rz: 0.12,
      w: n(16, 22, 28),
      h: n(12, 16, 20),
      noiseAmp: 0,
      deform: (Z) => {
        Z.x -= 0.05 * (1 - (Z.y / 0.22) ** 2);
      },
    });
    return V.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(0.205 * P, 0.03, 0),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.25 * P, -0.12 * P)),
        new THREE.Vector3(P, 1, 1),
      ),
    );
  });
  for (let [P, V] of [
    [0, 0.05],
    [0.06, -0.02],
    [-0.06, -0.02],
  ])
    eyes.push(new THREE.SphereGeometry(0.024, n(6, 8, 10), n(4, 6, 8)).translate(P, 0.285, V));
  let antennae = [-1, 1].map((P) =>
    paintVerticesSrgb(
      tubeAlong(
        [
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0.04 * P, 0.2, 0.08),
          new THREE.Vector3(0.12 * P, 0.31, 0.36),
          new THREE.Vector3(0.28 * P, 0.29, 0.72),
          new THREE.Vector3(0.41 * P, 0.12, 0.97),
        ],
        0.024,
        0.02,
        n(16, 28, 40),
        n(4, 6, 7),
      ),
      (at, Tt) => Tt.setRGB(0.22, 0.09, 0.04).lerp(new THREE.Color(0.85, 0.45, 0.12), smoothstep(0.55, 0.92, at.z)),
    ),
  );
  /* thorax: humped, its rear face sloping away to the waist, which is no thicker than a leg */
  let thorax = blob({
    rx: 0.31,
    ry: 0.31,
    rz: 0.47,
    w: n(28, 40, 48),
    h: n(20, 26, 32),
    noiseAmp: 0.012,
    seed: 5,
    deform: (P) => {
      if ((P.y > 0 && (P.y *= 0.92 - 0.1 * smoothstep(0.1, -0.4, P.z)), P.z > 0.36)) {
        let V = 1 - (P.z - 0.36) * 0.9;
        P.x *= V;
        P.y *= V;
      }
      let slope = 1 - 0.42 * smoothstep(-0.16, -0.46, P.z);
      P.x *= slope;
      P.y = P.y * slope - 0.05 * (1 - slope);
      P.y -= 0.025 * Math.exp(-(((P.z + 0.14) / 0.025) ** 2)) * smoothstep(0.05, 0.2, P.y);
    },
  });
  paintVerticesSrgb(thorax, (P, V) => {
    V.copy(rust);
    if (P.z > 0.3) V.lerp(dark, 0.35 * smoothstep(0.3, 0.42, P.z));
    if (P.y > 0.1 && Math.abs(P.x) < 0.035 && P.z > -0.12) V.lerp(dark, 0.5);
    if (Math.abs(P.z + 0.14) < 0.025 && P.y > 0.05) V.lerp(dark, 0.7);
    if (P.y > 0.08 && P.z < -0.17 && P.z > -0.3) V.lerp(gold, 0.18);
    if (P.z < -0.3) V.lerp(dark, 0.3);
  });
  thorax.translate(0, 0.04, 0.5);
  let waist = blob({ rx: 0.038, ry: 0.042, rz: 0.17, w: n(10, 12, 16), h: n(6, 8, 10), noiseAmp: 0 });
  paintVerticesSrgb(waist, (P, V) => V.copy(rust).lerp(dark, 0.45));
  waist.translate(0, -0.025, 0);
  /* gaster: a spindle, thread-thin where it joins the waist, then the first ring flaring out with
     its yellow edge, the rest telescoping back to the sting */
  let profile = [new THREE.Vector2(0.001, 0.012)],
    length = 1.76,
    steps = n(34, 54, 72),
    flare = 0.3;
  for (let P = 0; P <= steps; P++) {
    let V = P / steps,
      Z = V < flare ? 0.036 + 0.324 * Math.sin(((V / flare) * Math.PI) / 2) ** 2.5 : 0.36 * Math.pow(Math.cos((((V - flare) / (1 - flare)) * Math.PI) / 2), 0.75),
      st = V < flare ? -1 : (V - flare) / 0.137;
    if (V >= flare && st < 5) Z *= 1 + 0.045 * ((st % 1) - 0.5);
    if (V > flare - 0.05 && V < flare + 0.02) Z *= 1 + 0.03 * Math.sin(((V - flare + 0.05) / 0.07) * Math.PI);
    profile.push(new THREE.Vector2(Math.max(0.004, Z), -V * length));
  }
  let gaster = new THREE.LatheGeometry(profile.reverse(), n(18, 28, 40)); // a profile has to climb for its skin to face outward
  gaster.rotateX(Math.PI / 2);
  gaster.translate(0, 0, 0.88);
  gaster.scale(1, 0.9, 1);
  fixNormals(weldNormals(gaster), [0, 0, -1]);
  paintVerticesSrgb(gaster, (P, V) => {
    let Z = (0.88 - P.z) / length,
      st = (Z - flare) / 0.137;
    V.copy(rust).lerp(dark, 0.15 + 0.62 * smoothstep(flare, flare + 0.1, Z));
    if (Z > flare - 0.06 && Z < flare) V.lerp(gold, smoothstep(flare - 0.06, flare - 0.045, Z) * (1 - smoothstep(flare - 0.015, flare, Z)) * 0.8);
    if (Z > flare && st < 5) V.lerp(dark, 0.55 * smoothstep(0.86, 0.98, st % 1));
    if (P.y < -0.05) V.multiplyScalar(0.85);
  });
  let sting = new THREE.ConeGeometry(0.014, 0.12, 6);
  sting.rotateX(-Math.PI / 2);
  sting.translate(0, 0, -0.9);
  paintVerticesSrgb(sting, (P, V) => V.copy(dark));
  let wing = waspWingMaterial(),
    ghost = wing.clone();
  ghost.opacity = 0.24;
  return (waspPartsCache = {
    detail,
    head: mergeGeometries([face, ...jaws]),
    eyes: mergeGeometries(eyes),
    antennae,
    thorax: mergeGeometries([thorax, waist]),
    gaster: mergeGeometries([gaster, sting]),
    wings: [
      [wingShape(1.75, 0.42), 0.62, 0],
      [wingShape(1.15, 0.3), 0.38, 0.35],
    ],
    skin: cuticle({ relief: { mode: "grain", scale: 55, strength: 0.45 } }),
    gasterSkin: cuticle({ hair: 0.4, relief: { mode: "fur", scale: 60, strength: 0.35, dir: [0, 0, -1] } }),
    eye: addRelief(eyeMaterial(2035464), { mode: "grain", scale: 260, strength: 0.35 }),
    antenna: cuticle({ clearcoat: 0.2, clearcoatRoughness: 0.35, hair: 0.3, relief: { mode: "grain", scale: 140, strength: 0.25 } }),
    leg: addTranslucence(
      cuticle({ roughness: 0.45, clearcoat: 0.3, clearcoatRoughness: 0.35, hair: 0.25, sheenColor: 14725232, relief: { mode: "hair", scale: 40, strength: 0.3 } }),
      { tint: 0xff9a4a, amount: 0.5 },
    ),
    wing,
    ghost,
  });
}
var Wasp = class {
  constructor({ scale: t = 1, shadows: e = true } = {}) {
    this.group = new THREE.Group();
    this.body = new THREE.Group();
    this.group.add(this.body);
    this.group.scale.setScalar(t);
    this.scale = t;
    this.vel = new THREE.Vector3();
    this.acc = new THREE.Vector3();
    this.target = new THREE.Vector3();
    this.home = new THREE.Vector3();
    this.face = null;
    this.wander = 1.6;
    this.yaw = 0;
    this.pitch = 0;
    this.roll = 0;
    this._build(e);
  }
  _build(t) {
    let e = new THREE.Color(0.36, 0.17, 0.09),
      parts = waspParts(),
      i = (this.head = new THREE.Mesh(parts.head, parts.skin));
    i.position.set(0, 0.06, 1.07);
    i.rotation.x = 0.35;
    i.add(new THREE.Mesh(parts.eyes, parts.eye));
    this.antennae = parts.antennae.map((P, V) => {
      let Z = new THREE.Mesh(P, parts.antenna);
      Z.position.set(V ? 0.065 : -0.065, 0.11, 0.16);
      i.add(Z);
      return Z;
    });
    this.gaster = new THREE.Mesh(parts.gaster, parts.gasterSkin);
    this.gaster.position.set(0, -0.04, -0.98);
    this.gaster.rotation.x = 0.16;
    this.body.add(i, new THREE.Mesh(parts.thorax, parts.skin), this.gaster);
    this.wings = [];
    for (let P of [-1, 1])
      for (let [V, Z, st] of parts.wings) {
        let at = new THREE.Group();
        at.position.set(0.24 * P, 0.24, Z);
        /* the blade, and the ghosts of where it was a moment ago while it beats */
        let Tt = [parts.wing, parts.ghost, parts.ghost].slice(0, parts.detail < 1 ? 2 : 3).map((ht) => new THREE.Mesh(V, ht));
        for (let ht of Tt) {
          ht.scale.x = P;
          ht.rotation.x = Math.PI / 2;
          ht.renderOrder = 2;
        }
        let Ct = Tt.map((ht) => {
          let At = new THREE.Group();
          At.add(ht);
          at.add(At);
          return At;
        });
        this.body.add(at);
        this.wings.push({
          sx: P,
          holders: Ct,
          phase: st,
        });
      }
    this.legTubes = new LimbTubes(
      Array(6).fill({
        spans: parts.detail < 1 ? [1, 3, 4, 2, 2] : [2, 4, 5, 3, 3],
      }),
      parts.leg,
      {
        radial: [5, 7, 8][parts.detail],
      },
    );
    this.legTubes.mesh.castShadow = t;
    this.body.add(this.legTubes.mesh);
    let G = e.clone().multiplyScalar(0.85),
      O = new THREE.Color(0.66, 0.38, 0.13),
      U = new THREE.Color(0.74, 0.52, 0.2);
    this.legColors = [G, G, G, O, U, new THREE.Color(0.35, 0.2, 0.08)];
    this.legPts = Array.from(
      {
        length: 6,
      },
      () =>
        Array.from(
          {
            length: 6,
          },
          () => new THREE.Vector3(),
        ),
    );
    this.legs = [];
    let N = [
        {
          z: 0.75,
          out: 0.55,
          down: 0.55,
          back: -0.1,
          len: [0.42, 0.42, 0.35],
          walk: [0.95, 0.7],
        },
        {
          z: 0.5,
          out: 0.7,
          down: 0.75,
          back: 0.35,
          len: [0.5, 0.5, 0.42],
          walk: [0.5, 0.95],
        },
        {
          z: 0.28,
          out: 0.6,
          down: 1.05,
          back: 0.9,
          len: [0.62, 0.66, 0.55],
          walk: [-0.35, 1.05],
        },
      ],
      j = 0;
    for (let P of [-1, 1])
      N.forEach((V, Z) =>
        this.legs.push({
          sx: P,
          d: V,
          i: j++,
          group: (Z + (P > 0 ? 1 : 0)) % 2,
          hip: new THREE.Vector3(0.18 * P, -0.18, V.z),
        }),
      );
    this.blend = 0;
    this.body.traverse((P) => {
      if (P.isMesh && !P.material.transparent) P.castShadow = t;
    });
  }
  addTo(t) {
    t.add(this.group);
  }
  setHome(t) {
    this.home.copy(t);
    this.group.position.copy(t);
    this.target.copy(t);
  }
  update(t, e, n = null, o = 1, r = null, a = 0) {
    t = Math.min(t, 1 / 20);
    this.blend = r ? a : 0;
    let i = this.scale,
      h = this.local || (this.local = new THREE.Vector3()),
      l = this.localVel || (this.localVel = new THREE.Vector3()),
      c = this.prevHome || (this.prevHome = this.home.clone()),
      u = this.homeVel || (this.homeVel = new THREE.Vector3()),
      d = this.homeAcc || (this.homeAcc = new THREE.Vector3()),
      p = this._tmp();
    if (t > 0) {
      p.subVectors(this.home, c).divideScalar(t);
      if (p.length() > 400 * i) p.setScalar(0);
      let z = 1 - Math.exp(-8 * t);
      d.lerp(p.clone().sub(u).divideScalar(Math.max(t, 0.001)), z);
      u.lerp(p, z);
    }
    c.copy(this.home);
    let f = this.wander * i;
    if (
      (this.target.set(
        noise1d(e * 0.13, 1) * f * 1.4 + Math.sin(e * 0.21) * f * 0.6,
        noise1d(e * 0.17, 2) * f * 0.45 - 0.4 * i,
        noise1d(e * 0.11, 3) * f + Math.cos(e * 0.17) * f * 0.5,
      ),
      n)
    ) {
      p.subVectors(this.group.position, n);
      let z = p.length(),
        G = smoothstep(4 * i, 1 * i, z);
      if (G > 0) this.target.addScaledVector(p.normalize(), G * 2 * i);
    }
    this.acc.subVectors(this.target, h).multiplyScalar(2.2).addScaledVector(l, -2.6);
    this.acc.x += noise1d(e * 2.3, 7) * 1.2 * i;
    this.acc.y += noise1d(e * 2.9, 8) * 0.9 * i;
    this.acc.z += noise1d(e * 2.1, 9) * 1.2 * i;
    l.addScaledVector(this.acc, t * o);
    h.addScaledVector(l, t * o);
    h.clampLength(0, f * 3);
    this.group.position.copy(this.home).add(h);
    this.vel.copy(l).add(u);
    this.acc.add(d.clone().clampLength(0, 60 * i));
    let S = Math.hypot(this.vel.x, this.vel.z),
      M = Math.atan2(this.vel.x, this.vel.z),
      g = n
        ? Math.atan2(n.x - this.group.position.x, n.z - this.group.position.z)
        : this.face
          ? Math.atan2(this.face.x - this.group.position.x, this.face.z - this.group.position.z)
          : Math.atan2(this.home.x - this.group.position.x, this.home.z - this.group.position.z),
      T = smoothstep(0.3 * i, 1.8 * i, S),
      R = g + Math.atan2(Math.sin(M - g), Math.cos(M - g)) * T - this.yaw;
    R = Math.atan2(Math.sin(R), Math.cos(R));
    this.yaw += R * (1 - Math.exp(-2.5 * t));
    let v = this.acc.x * Math.sin(this.yaw) + this.acc.z * Math.cos(this.yaw),
      E = this.acc.x * Math.cos(this.yaw) - this.acc.z * Math.sin(this.yaw);
    this.pitch = dampTo(this.pitch, clamp((v * 0.08) / i, -0.5, 0.5) + 0.12, 4, t);
    this.roll = dampTo(this.roll, clamp((-E * 0.1) / i, -0.6, 0.6), 4, t);
    this.group.rotation.set(0, 0, 0);
    this.group.rotateY(this.yaw);
    this.group.rotateX(this.pitch);
    this.group.rotateZ(this.roll);
    let w = this.blend;
    if (w > 0) {
      this.group.position.lerp(r.pos, w);
      this.group.quaternion.slerp(r.quat, w);
      if (w > 0.98) {
        h.set(0, 0, 0);
        l.set(0, 0, 0);
      }
    }
    let k = w * (r && r.pause ? 1 : 0),
      fan = w * ((r && r.fan) || 0),
      fold = w - fan,
      /* breathing: the gaster's segments telescope in and out, faster while it works its wings */
      pump = creatureSense.motion() ? 1 + 0.03 * Math.sin(e * (5.5 + 5 * fan)) * (0.4 + 0.6 * w) : 1;
    this.gaster.scale.z = pump;
    this.gaster.position.z = -0.98 + 0.88 * (1 - pump);
    this.gaster.rotation.x = 0.16 * (1 - w) + 0.05 * w + Math.sin(e * 3.1) * 0.05 + noise1d(e * 0.8, 4) * 0.06 - 0.1 * fan;
    this.head.rotation.y = noise1d(e * 0.6, 5) * 0.25;
    this.head.rotation.x = 0.35 + k * (0.35 + 0.2 * Math.max(0, Math.sin(e * 2.3)));
    this.antennae.forEach((z, G) => {
      z.rotation.x = noise1d(e * 1.7, 10 + G) * 0.25 * (1 - w) + w * (0.45 + 0.25 * Math.max(0, Math.sin(e * 7 + G * 1.7)));
      z.rotation.y = noise1d(e * 1.3, 20 + G) * 0.2;
    });
    let A = 26 * o + 0.4;
    for (let z of this.wings)
      z.holders.forEach((G, O) => {
        let U = e * A * Math.PI * 2 + z.phase - O * 0.55,
          N = Math.sin(U),
          j = Math.cos(U) * 0.4 + 0.12;
        G.rotation.set(0, 0, 0);
        G.rotateY(z.sx * ((0.45 + N * 0.8) * (1 - w) + (0.85 + N * 0.38) * fan + 1.64 * fold));
        G.rotateZ(z.sx * (j * (1 - w + 0.5 * fan) - 0.06 * fold));
        G.scale.set(1, 1, 1 - 0.45 * fold);
        G.visible = O === 0 || fold < 0.5;
      });
    let _ =
        this._kv || (this._kv = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]),
      L = (r && r.speed) || 0,
      /* a stride covers four times the foot's reach, so a planted foot stays put on the comb */
      stride = Math.min(1, L / 0.3);
    this._gait = (this._gait || 0) + (L * t * o) / (0.64 * i);
    this.legTubes.begin();
    for (let z of this.legs) {
      let G = z.d,
        O = z.sx,
        U = noise1d(e * 1.1 + G.z * 3, 30 + G.z * 10) * 0.12,
        N = _[0].set(O * (0.18 + G.out * 0.55), -0.18 - G.down * 0.25, G.z + G.back * 0.1 + 0.15),
        j = _[1].set(O * (0.2 + G.out * 0.75), -0.25 - G.down * 0.65 + U, G.z - G.back * 0.45),
        /* in the air the hind pair hang long and loose, swept back by the speed */
        hang = Math.max(0, G.back - 0.35) * (1 + 0.5 * T),
        P = _[2].set(O * (0.2 + G.out * 0.7), -0.35 - G.down * 0.95 + U - 0.45 * hang, G.z - G.back * 0.95 - 0.1 - 0.5 * hang);
      if (w > 0) {
        let Z = gaitStep(this._gait + z.group * 0.5, gaitOut),
          st = Z[0] * 0.16 * stride,
          at = Z[1] * 0.1 * stride,
          [Tt, Ct] = G.walk,
          ht = _[3].set(O * (0.3 + Ct * 0.32), 0.02 + at * 0.5, G.z + Tt * 0.4),
          At = _[5].set(O * (0.32 + Ct * 0.55), -0.58 + at, G.z + Tt + st),
          Yt = _[4].copy(ht).lerp(At, 0.6);
        Yt.x += O * 0.08;
        Yt.y -= 0.05;
        N.lerp(ht, w);
        j.lerp(Yt, w);
        P.lerp(At, w);
      }
      let V = this.legPts[z.i];
      V[0].copy(z.hip);
      V[1].copy(z.hip).lerp(N, 0.22).y -= 0.02;
      V[2].copy(N);
      V[3].copy(j);
      V[4].copy(j).lerp(P, 0.55);
      V[4].y -= 0.035 * (1 - w);
      V[5].copy(P);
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
    return this.__t || (this.__t = new THREE.Vector3());
  }
  get position() {
    return this.group.position;
  }
};
var NEST_R = 5.3,
  nestUnderside = (s, t) => -(1.1 + Math.max(0, 1 - Math.hypot(s * 0.9, t * 1.1) / NEST_R) * 1 + 0.08),
  NestWalker = class {
    constructor(t, e, n) {
      this.seed = t;
      this.r = seededRandom(t);
      this.x = e;
      this.z = n;
      this.h = this.r() * 6.28;
      this.walking = false;
      this.t = 0.5 + this.r();
      this.speed = 0;
      this.fan = 0;
      this.fanning = false;
    }
    place(t, e) {
      this.x = t;
      this.z = e;
      this.walking = false;
      this.fanning = false;
      this.t = 0.8;
    }
    update(t, e, n, o = []) {
      this.t -= t;
      for (let i of o) {
        if (i === this) continue;
        let h = this.x - i.x,
          l = this.z - i.z;
        if (Math.hypot(h, l) < 2.6) {
          let d = Math.atan2(h, l) - this.h;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          this.h += d * Math.min(1, t * 4);
          if (!this.walking) {
            this.walking = true;
            this.t = 0.8 + this.r();
          }
        }
      }
      if (this.t <= 0) {
        this.walking = !this.walking;
        this.t = this.walking ? 0.8 + this.r() * 1.8 : 0.7 + this.r() * 1.6;
        if (this.walking) this.h += (this.r() - 0.5) * 2.2;
        /* now and then a wasp that has stopped stands and fans the comb with its wings, the way
           paper wasps cool a nest on a warm evening */
        this.fanning = !this.walking && creatureSense.motion() && this.r() < 0.3;
        if (this.fanning) this.t = 2.4 + this.r() * 1.6;
      }
      this.fan = dampTo(this.fan, this.fanning && !this.walking && this.t > 0.35 ? 1 : 0, 6, t);
      let r = this.walking ? 0.9 : 0;
      if (((this.speed += (r - this.speed) * Math.min(1, t * 6)), (this.h += noise1d(e * 0.7, n) * t * 1.5), Math.hypot(this.x, this.z) > NEST_R * 0.72)) {
        let h = Math.atan2(-this.x, -this.z) - this.h;
        h = Math.atan2(Math.sin(h), Math.cos(h));
        this.h += h * Math.min(1, t * 3);
      }
      this.x += Math.sin(this.h) * this.speed * t;
      this.z += Math.cos(this.h) * this.speed * t;
    }
  },
  WaspColony = class {
    constructor(t, e, { mobile: n = false, scale: o = 0.72 } = {}) {
      this.nest = e;
      e.updateMatrixWorld(true);
      this.nq = new THREE.Quaternion();
      e.getWorldQuaternion(this.nq);
      let r = (a) => {
        let i = new Wasp({
          scale: o,
          shadows: false,
        });
        i.addTo(t);
        i.wander = a.wander ?? 0.5;
        i.face = e.position.clone();
        return {
          w: i,
          ...a,
        };
      };
      this.members = [
        r({
          kind: "walk",
          walker: new NestWalker(11, -2.6, 1.4),
        }),
        r({
          kind: "land",
          walker: new NestWalker(23, 3, 0.8),
          period: 13,
          off: 2.5,
          R: 9,
          dir: -1,
          y: -6,
        }),
      ];
      if (!n)
        this.members.push(
          r({
            kind: "walk",
            walker: new NestWalker(37, 1.2, -2.8),
          }),
          r({
            kind: "orbit",
            R: 12,
            dir: 1,
            y: -10,
            off: 0,
          }),
        );
      this.walkers = this.members.filter((a) => a.walker).map((a) => a.walker);
      this.center = e.position.clone().add(new THREE.Vector3(0, -8, -5));
      this._p = new THREE.Vector3();
      this._q = new THREE.Quaternion();
      this._m = new THREE.Matrix4();
      this._X = new THREE.Vector3();
      this._Y = new THREE.Vector3(0, -1, 0);
      this._Z = new THREE.Vector3();
      this._home = new THREE.Vector3();
      this._land = new THREE.Vector3();
      for (let a of this.members)
        if (a.kind === "orbit" || a.kind === "land") {
          this.orbitPoint(a, 0, this._home);
          a.w.setHome(this._home);
        } else {
          let i = this.walkPose(a.walker);
          a.w.setHome(i.pos);
        }
    }
    setVisible(t) {
      for (let e of this.members) {
        if (e.w.group.visible !== t) e.w.group.visible = t;
      }
    }
    orbitPoint(t, e, n) {
      let o = t.R + (t.off || 0) * 3.1,
        r = e * 0.85 * t.dir + (t.off || 0) + 0.45 * Math.sin(e * 0.47 + o) + 0.2 * Math.sin(e * 1.13 + o * 2.3),
        a = t.R * (1 + 0.24 * Math.sin(e * 0.61 + o * 1.7) + 0.09 * Math.sin(e * 2.3 + o)),
        i = t.y + 8 + Math.sin(e * 1.3 + t.R) * 2.2 + 1.4 * Math.sin(e * 0.37 + o) + 0.5 * Math.sin(e * 3.1 + o * 0.7);
      return n.set(this.center.x + Math.cos(r) * a, this.center.y + i, this.center.z + Math.sin(r) * a * 0.75);
    }
    walkPose(t) {
      let e = this._p.set(t.x, nestUnderside(t.x, t.z) - 0.42, t.z);
      this.nest.localToWorld(e);
      this._Z.set(Math.sin(t.h), 0, Math.cos(t.h));
      this._X.crossVectors(this._Y, this._Z);
      this._m.makeBasis(this._X, this._Y, this._Z);
      this._q.setFromRotationMatrix(this._m).premultiply(this.nq);
      return {
        pos: e,
        quat: this._q,
        speed: t.speed,
        pause: !t.walking,
        fan: t.fan,
      };
    }
    update(t, e, n = 1) {
      for (let o of this.members)
        if (o.kind === "walk") {
          o.walker.update(t * n, e, o.walker.seed, this.walkers);
          let r = this.walkPose(o.walker);
          o.w.home.copy(r.pos);
          o.w.update(t, e, null, n, r, 1);
        } else if (o.kind === "orbit") {
          this.orbitPoint(o, e, o.w.home);
          o.w.update(t, e + o.R, null, n);
        } else {
          let r = (e + o.off) % o.period,
            a = smoothstep(6, 6.9, r) * (1 - smoothstep(11, 11.7, r));
          if (r < 6 || r > 11.7) o.walker.place(3 + Math.sin(o.off) * 0.6, 0.8);
          if (a > 0.99) o.walker.update(t * n, e, o.walker.seed, this.walkers);
          let i = this.walkPose(o.walker);
          this.orbitPoint(o, e, this._home);
          o.w.home.copy(this._home).lerp(i.pos, smoothstep(5, 6.6, r) * (1 - smoothstep(11, 12.4, r)));
          o.w.update(t, e + 7, null, n, a > 0 ? i : null, a);
        }
    }
  };
function mergeStatic(s, { keep: t = new Set() } = {}) {
  s.updateMatrixWorld(true);
  let e = new THREE.Matrix4().copy(s.matrixWorld).invert(),
    n = new Map(),
    o = [];
  s.traverse((h) => {
    if (!h.isMesh || h.isInstancedMesh || h.isSkinnedMesh || t.has(h)) return;
    let l = h.material;
    if (!l || Array.isArray(l) || l.isShaderMaterial || l.transparent || l.onBeforeCompile?.toString().includes("time") || h.userData.dynamic) return;
    let c = `${l.uuid}|${h.castShadow}|${h.receiveShadow}|${h.renderOrder}`;
    if (!n.has(c))
      n.set(c, {
        material: l,
        cast: h.castShadow,
        receive: h.receiveShadow,
        order: h.renderOrder,
        items: [],
      });
    n.get(c).items.push(h);
  });
  let r = 0,
    a = 0,
    i = new THREE.Matrix4();
  for (let h of n.values()) {
    if (((r += h.items.length), h.items.length < 2)) {
      a += h.items.length;
      continue;
    }
    let l = [];
    for (let d of h.items) {
      let p = d.geometry.clone();
      p = p.index ? p.toNonIndexed() : p;
      for (let f of Object.keys(p.attributes)) {
        if (!["position", "normal", "uv"].includes(f)) p.deleteAttribute(f);
      }
      if (!p.attributes.normal) p.computeVertexNormals();
      if (!p.attributes.uv) p.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(p.attributes.position.count * 2), 2));
      p.morphAttributes = {};
      i.multiplyMatrices(e, d.matrixWorld);
      p.applyMatrix4(i);
      l.push(p);
      o.push(d);
    }
    let c = mergeGeometries(l, false);
    if (!c) {
      a += h.items.length;
      continue;
    }
    c.computeBoundingSphere();
    let u = new THREE.Mesh(c, h.material);
    u.castShadow = h.cast;
    u.receiveShadow = h.receive;
    u.renderOrder = h.order;
    u.name = `merged:${h.material.type}`;
    s.add(u);
    a += 1;
  }
  for (let h of o) h.parent?.remove(h);
  return {
    before: r,
    after: a,
  };
}
var SIDES = [1, -1],
  RECLUSE_LEGS = [
    [36, 2.75, 1],
    [74, 2.95, 1.1],
    [112, 2.45, 0.86],
    [150, 2.85, 1.05],
  ],
  LEG_SEGMENTS = {
    femur: 1.02,
    tibia: 1.1,
    meta: 0.92,
    tarsus: 0.36,
  },
  /* How thick a leg is along each of its spans: hip, femur (the thick one), the short patella and
     the tibia after it, the thin metatarsus, the thinner tarsus. */
  recluseLegRadius = (s, t) =>
    s === 0
      ? 0.042 - 0.008 * t
      : s === 1
        ? 0.031 + 0.015 * smoothstep(0, 0.3, t) - 0.014 * smoothstep(0.5, 1, t)
        : s === 2
          ? t < 0.2
            ? 0.03 + 0.005 * Math.sin((Math.PI * t) / 0.2)
            : 0.025 + 0.005 * smoothstep(0.2, 0.36, t) - 0.009 * smoothstep(0.5, 1, t)
          : s === 3
            ? 0.0185 - 0.005 * t
            : 0.0125 - 0.006 * t,
  Recluse = class {
    constructor({ scale: t = 1, shadows: e = true, seed: n = 4 } = {}) {
      this.rnd = seededRandom(n);
      this.group = new THREE.Group();
      this.body = new THREE.Group();
      this.group.add(this.body);
      this.group.scale.setScalar(t);
      this.scale = t;
      this.bodyH = 0.62;
      this.heading = 0;
      this.speed = 0;
      this.state = "pause";
      this.stateT = 1.2;
      this.target = new THREE.Vector2(0, 0);
      this.alert = 0;
      this.bounds = 2.4;
      this.center = new THREE.Vector2(0, 0);
      this.legsWorld = [];
      this.flinch = 0;
      this.dash = 0;
      this.groom = 0;
      this.groomW = 0;
      this.groomLeg = 0;
      this._near = false;
      this._taps = creatureSense.taps;
      this._build(e);
    }
    _build(t) {
      /* The carapace: pear-shaped, the head drawn in and set off by a groove either side, a deep
         slit down the middle of the back (the fovea) and furrows running out from it to the legs. */
      let detail = creatureSense.detail(),
        o = blob({
        rx: 0.5,
        ry: 0.23,
        rz: 0.62,
        w: [44, 64, 84][detail],
        h: [28, 40, 52][detail],
        noiseAmp: 0.012,
        seed: 2,
        deform: (z) => {
          let top = z.y > 0,
            away = Math.hypot(z.x, z.z + 0.12),
            around = Math.atan2(Math.abs(z.x), z.z + 0.12),
            furrow = 0;
          for (let G of [0.62, 1.22, 1.78, 2.35]) furrow += Math.exp(-(((around - G) / 0.13) ** 2));
          z.x *= 1 - 0.31 * smoothstep(0.04, 0.56, z.z);
          if (!top) return void (z.y *= 0.5);
          z.y *= 1 - 0.35 * smoothstep(0.25, 0.62, z.z) + 0.16 * smoothstep(0.1, 0.4, z.z) * (1 - smoothstep(0.4, 0.6, z.z));
          z.y -= 0.05 * Math.exp(-((z.x / 0.028) ** 2) - ((z.z + 0.13) / 0.12) ** 4);
          z.y -= 0.015 * furrow * smoothstep(0.07, 0.17, away) * smoothstep(0.46, 0.3, away);
        },
      });
      {
        let z = o.attributes.position,
          G = o.attributes.uv;
        for (let O = 0; O < z.count; O++) G.setXY(O, z.getX(O) / 1 + 0.5, z.getZ(O) / 1.24 + 0.5);
      }
      let r = recluseTexture(),
        a = insectMaterial({
          color: 0xcfc0ae,
          roughness: 0.62,
          clearcoat: 0.12,
          clearcoatRoughness: 0.55,
          hair: 0.3,
          sheenColor: 0xa08a70,
          rim: 0.4,
        });
      addPile(a, { scale: 34, dir: [0, 0.1, -1], relief: 0.35 });
      a.map = r.map;
      a.bumpMap = r.bump;
      a.bumpScale = 1.4;
      let i = new THREE.Mesh(o, a);
      i.position.set(0, 0, 0.32);
      this.body.add(i);
      this.carapace = i;
      let h = blob({
          rx: 0.3,
          ry: 0.06,
          rz: 0.4,
          w: 24,
          h: 12,
          noiseAmp: 0,
        }),
        l = new THREE.Mesh(
          h,
          insectMaterial({
            color: 6965806,
            roughness: 0.55,
            clearcoat: 0.15,
            relief: {
              mode: "grain",
              scale: 60,
              strength: 0.3,
            },
          }),
        );
      l.position.set(0, -0.11, 0.3);
      this.body.add(l);
      /* The abdomen: an oval, flattened a little, fullest behind the middle, with the small dents
         where muscles pull the skin in from inside. Drab brown, the heart showing through as a
         darker spearhead down the front half, faint paler flecks in rows behind it. */
      let c = blob({
        rx: 0.41,
        ry: 0.345,
        rz: 0.76,
        w: [40, 56, 72][detail],
        h: [28, 40, 56][detail],
        noiseAmp: 0.03,
        seed: 9,
        deform: (z) => {
          let G = z.z / 0.76;
          z.x *= 1 - 0.16 * smoothstep(-0.1, 1, G) - 0.12 * smoothstep(-0.55, -1, G);
          z.y *= (z.y < 0 ? 0.85 : 0.96) - 0.1 * smoothstep(0.2, 1, G) - 0.14 * smoothstep(-0.5, -1, G);
          if (z.y > 0) for (let O of [0.3, 0.02, -0.24]) z.y -= 0.02 * Math.exp(-(((Math.abs(z.x) - 0.115) / 0.03) ** 2) - ((z.z - O) / 0.035) ** 2);
        },
      });
      paintVerticesSrgb(c, (z, G) => {
        let O = z.z / 0.76,
          U = z.y > 0 ? 1 : 0,
          width = 0.06 * smoothstep(-0.12, 0.35, O) * smoothstep(1, 0.6, O) + 0.012,
          heart = U * smoothstep(-0.16, 0.02, O) * smoothstep(1.35, 0.75, Math.abs(z.x) / width),
          halo = U * smoothstep(-0.2, 0.1, O) * Math.exp(-(((Math.abs(z.x) - width * 1.7) / 0.05) ** 2)),
          rows = U * smoothstep(0.05, -0.15, O) * Math.exp(-(((Math.abs(z.x) - 0.1 - 0.05 * Math.sin(O * 26)) / 0.045) ** 2)) * Math.max(0, Math.sin(O * 26)),
          blotch = fbm3(z.x * 7, z.y * 7, z.z * 7, 3, 7);
        G.setRGB(0.37, 0.3, 0.235).multiplyScalar((0.74 + 0.26 * smoothstep(-0.3, 0.3, z.y)) * (1 + 0.2 * blotch) * (1 + 0.16 * halo + 0.18 * rows) * (1 - 0.3 * heart));
      });
      let u = addPile(
          insectMaterial({
            color: 16777215,
            vertexColors: true,
            roughness: 0.92,
            clearcoat: 0,
            hair: 0.35,
            sheenColor: 0xa89a86,
            rim: 0.3,
          }),
          { scale: 30, dir: [0, -0.15, -1], relief: 0.9 },
        ),
        d = new THREE.Mesh(c, u);
      d.position.set(0, 0.1, -0.76);
      d.rotation.x = -0.12;
      this.body.add(d);
      this.abdomen = d;
      d.add(
        furOver(c, [1600, 5200, 10000][detail], {
          length: [0.055, 0.045, 0.04][detail],
          thickness: [0.0034, 0.0022, 0.0016][detail],
          colors: [0x4c3d2f, 0xa8947a],
          comb: 0.8,
          combDir: new THREE.Vector3(0, -0.1, -1).normalize(),
        }),
      );
      let p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.3, 10), a);
      p.rotation.x = Math.PI / 2;
      p.position.set(0, 0.03, -0.28);
      this.body.add(p);
      let f = insectMaterial({
        color: 3877407,
        roughness: 0.5,
      });
      for (let z of [-0.05, 0.05]) {
        let G = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), f);
        G.position.set(z, 0.05, -1.46);
        this.body.add(G);
      }
      let m = eyeMaterial(854022),
        b = insectMaterial({
          color: 2759184,
          roughness: 0.45,
          clearcoat: 0.3,
        });
      i.updateMatrixWorld(true);
      let S = new THREE.Raycaster(),
        M = (z, G) => {
          S.set(new THREE.Vector3(z, 2, G), new THREE.Vector3(0, -1, 0));
          let O = S.intersectObject(i, false)[0];
          return O
            ? {
                p: O.point,
                n: O.face.normal.clone().transformDirection(i.matrixWorld),
              }
            : null;
        },
        g = 0.028,
        T = new THREE.SphereGeometry(g, 14, 10),
        R = new THREE.SphereGeometry(g * 1.7, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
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
          N = new THREE.Mesh(R, b);
        N.position.copy(O.p).addScaledVector(O.n, -g * 0.75);
        N.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), O.n);
        this.body.add(N);
        let j = new THREE.Mesh(T, m);
        j.position
          .copy(O.p)
          .addScaledVector(O.n, g * 0.05)
          .add(new THREE.Vector3(U * 0.005, 0, 0.006));
        this.body.add(j);
      }
      let E = insectMaterial({
        color: 0x543520,
        roughness: 0.5,
        clearcoat: 0.25,
      });
      for (let z of [-0.06, 0.06]) {
        let G = new THREE.Mesh(
          blob({
            rx: 0.055,
            ry: 0.12,
            rz: 0.055,
            w: 16,
            h: 12,
            noiseAmp: 0,
          }),
          E,
        );
        G.position.set(z, -0.09, 0.93);
        G.rotation.x = 0.35;
        this.body.add(G);
      }
      let w = addTranslucence(
          insectMaterial({
            color: 16777215,
            vertexColors: true,
            roughness: 0.66,
            clearcoat: 0.12,
            clearcoatRoughness: 0.45,
            hair: 0.55,
            sheenColor: 0xb59a78,
            relief: {
              mode: "hair",
              scale: 60,
              strength: 0.5,
            },
            rim: 0.6,
          }),
          { tint: 0xffb070, amount: 0.5 },
        ),
        k = {
          spans: detail < 1 ? [2, 6, 8, 4, 3] : [3, 8, 11, 6, 4],
        },
        A = {
          spans: [4, 4, 4],
        };
      this.limbs = new LimbTubes([...Array(8).fill(k), A, A], w, {
        radial: [8, 10, 12][detail],
      });
      this.limbs.mesh.castShadow = t;
      let _ = new THREE.Color(0x6e5741),
        q = new THREE.Color(0x7a624a),
        L = new THREE.Color(0x35261b);
      /* a little darker at every joint, and darkening toward the foot */
      this.legColor = (z, G, O) => {
        let U = z === 1 ? smoothstep(0.88, 1, G) : z === 2 ? Math.max(smoothstep(0.05, 0, G), Math.exp(-(((G - 0.2) / 0.035) ** 2)), smoothstep(0.93, 1, G)) : z === 3 ? smoothstep(0.92, 1, G) : 0;
        O.copy(q).lerp(_, Math.min(1, z * 0.5)).lerp(L, 0.62 * U + (z === 4 ? 0.45 + 0.4 * G : z === 3 ? 0.2 : z === 2 ? 0.06 : z ? 0 : 0.12));
      };
      this.palpColors = [q, _, _, _.clone().lerp(L, 0.35)];
      this.legs = [];
      for (let z of SIDES)
        for (let G = 0; G < 4; G++) {
          let [O, U, N] = RECLUSE_LEGS[G],
            j = THREE.MathUtils.degToRad(O),
            P = new THREE.Vector3(Math.sin(j) * 0.42 * z, -0.02, 0.32 + Math.cos(j) * 0.5),
            V = new THREE.Vector3(Math.sin(j) * U * N * z, 0, 0.32 + Math.cos(j) * U * N);
          this.legs.push({
            side: z,
            index: G,
            ls: N,
            hipLocal: P,
            restLocal: V,
            group: (G % 2 === 0) == (z === 1) ? 0 : 1,
            foot: new THREE.Vector3(),
            from: new THREE.Vector3(),
            to: new THREE.Vector3(),
            stepping: false,
            t: 0,
            dur: 0.16 + this.rnd() * 0.05,
            hipW: new THREE.Vector3(),
            coxa: new THREE.Vector3(),
            knee: new THREE.Vector3(),
            heel: new THREE.Vector3(),
            mid: new THREE.Vector3(),
            tip: new THREE.Vector3(),
            pts: null,
            phaseOff: this.rnd() * 10,
          });
        }
      for (let z of this.legs) z.pts = [z.hipW, z.coxa, z.knee, z.mid, z.heel, z.tip];
      this.palps = SIDES.map((z) => ({
        side: z,
        base: new THREE.Vector3(0.12 * z, -0.05, 0.9),
        b: new THREE.Vector3(),
        k: new THREE.Vector3(),
        m: new THREE.Vector3(),
        t: new THREE.Vector3(),
      }));
      this.setae = new Setae(38, [26, 48, 64][detail], {
        length: 0.06,
        thickness: 0.0028,
        seed: 11,
        tilt: [0.18, 0.45],
        /* fine hairs light up when the light is behind them */
        material: addTranslucence(new THREE.MeshStandardMaterial({ color: 0xa58d70, roughness: 0.6 }), { tint: 0xffd9a0, amount: 1.4 }),
      });
      this.setae.mesh.castShadow = false;
      this.shade = groundShade(0.4);
      this.limbRoot = new THREE.Group();
      this.limbRoot.add(this.shade);
      this.limbRoot.add(this.setae.mesh);
      this.limbRoot.add(this.limbs.mesh);
      this.body.traverse((z) => {
        if (z.isMesh) z.castShadow = t;
      });
    }
    /* Stop walking. Sometimes it uses the stop to clean a front leg, drawing the foot up to its
       mouthparts and working it there, as spiders do. */
    _pause(t) {
      this.state = "pause";
      this.stateT = t;
      if (creatureSense.motion() && this.rnd() < 0.4) {
        this.groom = 2.2 + this.rnd() * 1.2;
        this.groomLeg = this.rnd() < 0.5 ? 0 : 4;
        this.stateT = Math.max(t, this.groom + 0.5);
      }
    }
    addTo(t) {
      t.add(this.group);
      t.add(this.limbRoot);
      this.parent = t;
      this.group.updateMatrixWorld(true);
      this._plantAll();
    }
    _restWorld(t, e, n = 0) {
      e.copy(t.restLocal);
      e.z += n;
      return this.group.localToWorld(e).applyMatrix4(this._parentInv());
    }
    _parentInv() {
      if (!this._pinv) {
        this._pinv = new THREE.Matrix4();
        this.parent.updateWorldMatrix(true, false);
        this._pinv.copy(this.parent.matrixWorld).invert();
      }
      return this._pinv;
    }
    _plantAll() {
      for (let t of this.legs) {
        this._restWorld(t, t.foot);
        t.foot.y = 0;
      }
    }
    setPosition(t, e, n) {
      this.group.position.set(t, 0, e);
      this.heading = n;
      this.group.rotation.y = n;
      this.group.updateMatrixWorld(true);
      if (this.parent) this._plantAll();
    }
    update(t, e, n = null, o = 1) {
      t = Math.min(t, 1 / 20);
      let r = this.group,
        a = (this._pos2 || (this._pos2 = new THREE.Vector2())).set(r.position.x, r.position.z);
      this.stateT -= t;
      let i = this.heading,
        h = 0,
        l = n && Math.hypot(n.x - a.x, n.z - a.y) < 3.2 * this.scale,
        alive = creatureSense.motion();
      /* A recluse is shy. A pointer arriving close makes it start; a tap beside it makes it start,
         then bolt a short way off, staying on its own patch of the slab. */
      if (alive && l && !this._near) this.flinch = 1;
      this._near = l;
      if (creatureSense.taps !== this._taps) {
        this._taps = creatureSense.taps;
        let E = alive && creatureSense.tapFresh() ? creatureSense.onGround(this.parent.position.y) : null;
        if (E && Math.hypot(E.x - a.x, E.z - a.y) < 4.5 * this.scale) {
          let w = Math.atan2(a.x - E.x, a.y - E.z),
            k = a.x + Math.sin(w) * 2.4 * this.scale - this.center.x,
            A = a.y + Math.cos(w) * 2.4 * this.scale - this.center.y,
            _ = Math.min(1, (this.bounds * this.scale) / (Math.hypot(k, A) || 1));
          this.target.set(this.center.x + k * _, this.center.y + A * _);
          this.state = "walk";
          this.stateT = 1.2;
          this.flinch = 1;
          this.dash = 0.85;
          this.groom = 0;
        }
      }
      this.flinch = dampTo(this.flinch, 0, 3.5, t);
      this.dash = Math.max(0, this.dash - t);
      this.groom = l || this.flinch > 0.5 ? 0 : Math.max(0, this.groom - t);
      this.groomW = dampTo(this.groomW, this.groom > 0.3 ? 1 : 0, 6, t);
      let fast = this.dash > 0 ? 2.3 : 1;
      if (l) {
        i = Math.atan2(n.x - a.x, n.z - a.y);
        this.alert = dampTo(this.alert, 1, 4, t);
        h = 0;
      } else {
        if (((this.alert = dampTo(this.alert, 0, 2.5, t)), this.stateT <= 0))
          if (this.state === "pause") {
            this.state = "walk";
            this.stateT = 1.6 + this.rnd() * 2.4;
            let E = this.rnd() * Math.PI * 2,
              w = this.rnd() * this.bounds * this.scale;
            this.target.set(this.center.x + Math.cos(E) * w, this.center.y + Math.sin(E) * w);
          } else this._pause(0.9 + this.rnd() * 2.2);
        if (this.state === "walk") {
          let E = this.target.x - a.x,
            w = this.target.y - a.y;
          if (Math.hypot(E, w) < 0.3 * this.scale) {
            this._pause(0.8 + this.rnd() * 1.5);
            this.dash = 0;
          }
          i = Math.atan2(E, w);
          h = 0.75 * this.scale * (0.8 + 0.4 * noise1d(e * 0.7, 2)) * (this.flinch > 0.6 ? 0 : fast);
        }
      }
      h *= o;
      let c = i - this.heading;
      c = Math.atan2(Math.sin(c), Math.cos(c));
      let u = 2.2 * o * (fast > 1 ? 3 : 1);
      this.heading += clamp(c, -u * t, u * t);
      this.speed = dampTo(this.speed, Math.abs(c) > 0.9 ? h * 0.3 : h, 6, t);
      r.position.x += Math.sin(this.heading) * this.speed * t;
      r.position.z += Math.cos(this.heading) * this.speed * t;
      r.rotation.y = this.heading;
      let d = Math.sin(e * 1.3) * 0.012,
        /* standing still it shifts its weight from side to side over planted feet */
        sway = alive ? 1 - Math.min(1, this.speed / (0.2 * this.scale)) : 0;
      this.body.position.set(
        noise1d(e * 0.33, 21) * 0.05 * sway,
        this.bodyH + d + this.alert * 0.12 - this.flinch * 0.11,
        noise1d(e * 0.27, 23) * 0.04 * sway - this.flinch * 0.1,
      );
      this.body.rotation.x = -this.alert * 0.22 + noise1d(e * 0.5, 9) * 0.02;
      this.body.rotation.z = noise1d(e * 0.8, 5) * 0.02;
      this.abdomen.rotation.x = -0.12 + Math.sin(e * 1.3) * 0.015;
      /* the heart shows as a faint pulse along the abdomen */
      this.abdomen.scale.setScalar(alive ? 1 + 0.007 * Math.sin(e * 6.3) : 1);
      r.updateMatrixWorld(true);
      let p = this._parentInv(),
        f = (this.speed * 0.42) / this.scale,
        m = [0, 0];
      for (let E of this.legs) {
        if (E.stepping) m[E.group]++;
      }
      let b = this._tmp || (this._tmp = new THREE.Vector3());
      for (let E of this.legs) {
        this._restWorld(E, b, f);
        b.y = 0;
        let w = b.distanceTo(E.foot),
          k = (this.speed > 0.01 ? 0.55 : 0.32) * this.scale,
          A = Math.abs(c) > 0.2 && l;
        if (
          (!E.stepping &&
            (w > k || (A && w > 0.18 * this.scale)) &&
            m[1 - E.group] === 0 &&
            ((E.stepping = true), (E.t = 0), E.from.copy(E.foot), E.to.copy(b), m[E.group]++),
          E.stepping)
        ) {
          E.t += (t * fast) / (E.dur * (this.speed > 0.01 ? 1 : 1.4));
          let _ = Math.min(1, E.t),
            q = _ * _ * (3 - 2 * _);
          E.foot.lerpVectors(E.from, E.to, q);
          E.foot.y = Math.sin(_ * Math.PI) * 0.32 * this.scale;
          if (_ >= 1) {
            E.stepping = false;
            E.foot.y = 0;
          }
        }
      }
      this.setae.begin();
      this.limbs.begin();
      let S =
          this._sc ||
          (this._sc = {
            up: new THREE.Vector3(0, 1, 0),
            out: new THREE.Vector3(),
            pole: new THREE.Vector3(),
            foot: new THREE.Vector3(),
            base: new THREE.Vector3(),
            tip: new THREE.Vector3(),
            knee: new THREE.Vector3(),
            mid: new THREE.Vector3(),
          }),
        M = S.up,
        g = S.out,
        T = S.pole,
        R = S.foot,
        v = this.scale;
      for (let E of this.legs) {
        E.hipW.copy(E.hipLocal);
        this.body.localToWorld(E.hipW).applyMatrix4(p);
        R.copy(E.foot);
        if (this.groomW > 0.01 && E === this.legs[this.groomLeg]) {
          b.set(0.1 * E.side, -0.22 + 0.06 * Math.sin(e * 6.5), 1.7 + 0.12 * Math.sin(e * 3.2));
          this.body.localToWorld(b).applyMatrix4(p);
          R.lerp(b, this.groomW);
        }
        if (E.index === 0 && this.alert > 0.01) {
          let _ = this.alert * (0.9 + 0.15 * Math.sin(e * 6 + E.side));
          R.y += _ * v;
          b.copy(E.hipW)
            .sub(R)
            .setY(0)
            .multiplyScalar(0.25 * this.alert);
          R.add(b);
        }
        g.copy(R).sub(E.hipW).setY(0).normalize();
        E.heel
          .copy(R)
          .addScaledVector(M, LEG_SEGMENTS.tarsus * 0.55 * v * E.ls)
          .addScaledVector(g, LEG_SEGMENTS.tarsus * 0.8 * v * E.ls);
        T.copy(M).multiplyScalar(1).addScaledVector(g, 0.55);
        let w = LEG_SEGMENTS.femur * v * E.ls,
          k = (LEG_SEGMENTS.tibia + LEG_SEGMENTS.meta) * v * E.ls * 0.97;
        solveKnee(E.knee, E.hipW, E.heel, w, k, T);
        let A = LEG_SEGMENTS.tibia / (LEG_SEGMENTS.tibia + LEG_SEGMENTS.meta);
        E.mid
          .lerpVectors(E.knee, E.heel, A)
          .addScaledVector(M, 0.16 * v * E.ls)
          .addScaledVector(g, 0.06 * v * E.ls);
        E.coxa
          .copy(E.hipW)
          .addScaledVector(g, 0.16 * v)
          .addScaledVector(M, 0.06 * v);
        E.tip.copy(R);
        this.limbs.limb(E.pts, null, {
          radiusFn: recluseLegRadius,
          size: v,
          crisp: 0.62,
          pinch: 0.16,
          colorFn: this.legColor,
          tipLen: 0.012 * v,
        });
        this.setae.segment(E.coxa, E.knee, 0.044, 0.034, v);
        this.setae.segment(E.knee, E.mid, 0.032, 0.023, v);
        this.setae.segment(E.mid, E.heel, 0.019, 0.014, v);
        this.setae.segment(E.heel, R, 0.012, 0.007, v);
      }
      for (let E of this.palps) {
        let w = S.base.copy(E.base);
        this.body.localToWorld(w).applyMatrix4(p);
        let k = Math.max(0, Math.sin(e * (this.speed > 0.01 ? 9 : 3.2) + E.side * 1.7)),
          A = S.tip.set(0.22 * E.side, 0.03 + k * 0.12, 1.45);
        this.group.localToWorld(A).applyMatrix4(p);
        let _ = S.knee;
        solveKnee(_, w, A, 0.42 * v, 0.4 * v, M);
        let q = S.mid.copy(_).lerp(A, 0.55);
        q.y += 0.04 * v;
        E.b.copy(w);
        E.k.copy(_);
        E.m.copy(q);
        E.t.copy(A);
        this.limbs.limb([E.b, E.k, E.m, E.t], [0.034 * v, 0.028 * v, 0.021 * v, 0.014 * v], {
          swell: 0.08,
          pinch: 0.14,
          colors: this.palpColors,
          tipLen: 0.02 * v,
        });
        this.setae.segment(w, _, 0.034, 0.026, v);
        this.setae.segment(_, q, 0.024, 0.018, v);
        this.setae.segment(q, A, 0.018, 0.008, v);
      }
      this.setae.end();
      this.limbs.end();
      this.shade.position.set(r.position.x - Math.sin(this.heading) * 0.25 * v, 0.012, r.position.z - Math.cos(this.heading) * 0.25 * v);
      this.shade.rotation.y = this.heading;
      this.shade.scale.set(1.7 * v, 1, 2.9 * v);
    }
    get position() {
      return this.group.position;
    }
  },
  recluseTextureCache = null;
function recluseTexture() {
  if (recluseTextureCache) return recluseTextureCache;
  let s = 512,
    t = document.createElement("canvas");
  t.width = t.height = s;
  let e = t.getContext("2d"),
    n = seededRandom(77),
    o = (u) => (u * 0.5 + 0.5) * s,
    r = (u) => (1 - (u * 0.5 + 0.5)) * s,
    a = e.createRadialGradient(s / 2, s / 2, s * 0.05, s / 2, s / 2, s * 0.5);
  a.addColorStop(0, "#9a7f60");
  a.addColorStop(0.5, "#86694a");
  a.addColorStop(0.76, "#664a33");
  a.addColorStop(1, "#3d291b");
  e.fillStyle = a;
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
        M.addColorStop(0, "rgba(70,42,20,0.0)");
        M.addColorStop(0.25, "rgba(58,34,17,0.55)");
        M.addColorStop(1, "rgba(70,42,20,0)");
        d.strokeStyle = M;
        d.lineWidth = 10;
        d.beginPath();
        d.moveTo(m, b);
        d.lineTo(m + f * Math.sin(p) * S, b - Math.cos(p) * S);
        d.stroke();
      }
    e.filter = "blur(5px)";
    e.drawImage(u, 0, 0);
    e.filter = "none";
  }
  {
    let u = document.createElement("canvas");
    u.width = u.height = s;
    let d = u.getContext("2d");
    d.fillStyle = "#24140a";
    d.beginPath();
    d.moveTo(o(0), r(0.9));
    d.bezierCurveTo(o(0.3), r(0.9), o(0.36), r(0.62), o(0.2), r(0.44));
    d.bezierCurveTo(o(0.08), r(0.32), o(0.05), r(0.12), o(0.04), r(-0.32));
    d.lineTo(o(-0.04), r(-0.32));
    d.bezierCurveTo(o(-0.05), r(0.12), o(-0.08), r(0.32), o(-0.2), r(0.44));
    d.bezierCurveTo(o(-0.36), r(0.62), o(-0.3), r(0.9), o(0), r(0.9));
    d.fill();
    for (let p = 0; p < 160; p++) {
      d.fillStyle = `rgba(120,80,45,${0.15 + n() * 0.2})`;
      d.beginPath();
      d.arc(o((n() - 0.5) * 0.5), r(0.45 + n() * 0.4), 1 + n() * 2.5, 0, Math.PI * 2);
      d.fill();
    }
    e.filter = "blur(0.5px)";
    e.drawImage(u, 0, 0);
    e.filter = "none";
  }
  e.fillStyle = "#21130a";
  e.beginPath();
  e.ellipse(o(0), r(-0.2), s * 0.012, s * 0.07, 0, 0, Math.PI * 2);
  e.fill();
  for (let u = 0; u < 2600; u++) {
    let d = n() * s,
      p = n() * s,
      f = 3 + n() * 5;
    e.strokeStyle = n() < 0.5 ? "rgba(60,38,18,0.35)" : "rgba(205,165,115,0.22)";
    e.lineWidth = 0.8;
    e.beginPath();
    e.moveTo(d, p);
    e.lineTo(d + (n() - 0.5) * 2, p - f);
    e.stroke();
  }
  let i = new THREE.CanvasTexture(t);
  i.colorSpace = THREE.SRGBColorSpace;
  i.anisotropy = 8;
  let h = document.createElement("canvas");
  h.width = h.height = s;
  let l = h.getContext("2d");
  l.drawImage(t, 0, 0);
  l.globalCompositeOperation = "saturation";
  l.fillStyle = "#808080";
  l.fillRect(0, 0, s, s);
  let c = new THREE.CanvasTexture(h);
  c.colorSpace = THREE.NoColorSpace;
  recluseTextureCache = {
    map: i,
    bump: c,
  };
  return recluseTextureCache;
}
/* The white bands of a tiger mosquito's legs, cut in the shader from the leg's own length
   coordinate, so they are sharp however few rings the leg is made of: a spot at the knee, then a
   band at the foot of each tarsal joint. The hind legs (coordinate from 8 up) have wider bands and
   an all-white last joint. */
function addTigerBands(s) {
  let t = s.onBeforeCompile,
    e = s.customProgramCacheKey?.() || "";
  s.onBeforeCompile = (n, o) => {
    t?.call(s, n, o);
    n.fragmentShader = n.fragmentShader.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
{ float hind = step(7.5, vRelUV.x), at = vRelUV.x - 8. * hind, foot = (at - 2.) * 0.5, soft = fwidth(at) * 0.5 + 0.004;
  float wide = mix(0.075, 0.12, hind), white = 1. - smoothstep(0.07 - soft, 0.07 + soft, abs(at - 1.02));
  for (int i = 0; i < 4; i++) {
    float from = float(i) * 0.26;
    white = max(white, smoothstep(from - soft, from + soft, foot) * (1. - smoothstep(from + wide - soft, from + wide + soft, foot)));
  }
  white = max(white, hind * smoothstep(0.9 - soft, 0.9 + soft, foot));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.74, 0.7), white); }`,
    );
  };
  s.customProgramCacheKey = () => `${e}|tiger`;
  return s;
}
var DARK = new THREE.Color(0.035, 0.035, 0.04),
  PALE = new THREE.Color(0.9, 0.9, 0.87),
  prepGeometry = (s) => {
    s = s.index ? s.toNonIndexed() : s;
    for (let t of Object.keys(s.attributes)) {
      if (!["position", "normal", "uv", "color"].includes(t)) s.deleteAttribute(t);
    }
    if (
      (s.attributes.uv || s.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(s.attributes.position.count * 2), 2)), !s.attributes.color)
    ) {
      let t = new Float32Array(s.attributes.position.count * 3).fill(1);
      s.setAttribute("color", new THREE.BufferAttribute(t, 3));
    }
    return s;
  },
  transformGeometry = (s, t, e = [0, 0, 0]) =>
    s.applyMatrix4(
      new THREE.Matrix4().compose(new THREE.Vector3(...t), new THREE.Quaternion().setFromEuler(new THREE.Euler(...e)), new THREE.Vector3(1, 1, 1)),
    ),
  mosquitoGeometryCache = null;
function mosquitoGeometry() {
  if (mosquitoGeometryCache) return mosquitoGeometryCache;
  let detail = creatureSense.detail(),
    pick = (low, mid, high) => [low, mid, high][detail],
    s = insectMaterial({
      color: 16777215,
      vertexColors: true,
      roughness: 0.5,
      clearcoat: 0.25,
      clearcoatRoughness: 0.4,
      hair: 0.5,
      sheenColor: 10132128,
      relief: {
        mode: "grain",
        scale: 160,
        strength: 0.4,
      },
    }),
    t = blob({
      rx: 0.11,
      ry: 0.11,
      rz: 0.1,
      w: pick(16, 20, 24),
      h: pick(12, 14, 16),
      noiseAmp: 0,
    });
  /* the single silver stripe that names the tiger mosquito: from between the eyes right down the
     middle of the back, on velvet black, with white scale patches low on the sides */
  paintVerticesSrgb(t, (g, T) => T.copy(DARK).lerp(PALE, (1 - smoothstep(0.018, 0.028, Math.abs(g.x))) * smoothstep(0, 0.04, g.y)));
  let e = blob({
    rx: 0.11,
    ry: 0.14,
    rz: 0.19,
    w: pick(28, 36, 44),
    h: pick(20, 26, 30),
    noiseAmp: 0.015,
    seed: 4,
  });
  paintVerticesSrgb(e, (g, T) =>
    T.copy(DARK).lerp(
      PALE,
      Math.min(1, (g.y > 0.03 ? 1 - smoothstep(0.013, 0.023, Math.abs(g.x)) : 0) * smoothstep(-0.18, -0.08, g.z) + (g.y < 0 && g.y > -0.09 ? 0.85 * smoothstep(0.62, 0.72, Math.sin(g.z * 38 + 1.2)) : 0)),
    ),
  );
  let n = mergeGeometries([prepGeometry(e), prepGeometry(transformGeometry(t, [0, -0.06, 0.23]))]),
    /* abdomen: seven plates, each with a white band across its front edge, wider on the sides. Two
       rings of vertices sit at every colour change, so the edges are clean at any detail. */
    rows = [new THREE.Vector2(0.001, 0.5)],
    bands = [1];
  for (let g = 0; g < 7; g++)
    for (let [T, R] of [
      [0.01, 1],
      [0.2, 1],
      [0.23, 0],
      [0.6, 0],
      [0.98, 0],
    ]) {
      let v = (g + T) / 7,
        E = 0.03 + 0.036 * Math.sin(Math.PI * Math.min(1, 0.18 + v * 0.72)) ** 0.8;
      rows.push(new THREE.Vector2(E * (0.95 + 0.07 * Math.sin(Math.PI * T)), 0.49 - 0.96 * v));
      bands.push(R);
    }
  rows.push(new THREE.Vector2(0.001, -0.5));
  bands.push(0);
  bands.reverse();
  let o = new THREE.LatheGeometry(rows.reverse(), pick(10, 14, 20));
  o.rotateX(Math.PI / 2);
  o.scale(1, 1.12, 1);
  fixNormals(weldNormals(o), [0, 0, 1]);
  {
    let g = 0;
    paintVerticesSrgb(o, (T, R) => {
      let v = g++ % rows.length;
      R.copy(DARK).lerp(PALE, bands[v] ? 1 : v % 5 === 4 ? 0.85 * smoothstep(0.035, 0.055, Math.abs(T.x)) : 0);
    });
  }
  let r = new THREE.MeshPhysicalMaterial({
    color: 723208,
    roughness: 0.35,
    clearcoat: 0.5,
    clearcoatRoughness: 0.25,
  });
  addRelief(r, {
    mode: "grain",
    scale: 900,
    strength: 0.45,
  });
  let a = mergeGeometries(
      [-1, 1].map((g) =>
        prepGeometry(
          transformGeometry(
            blob({
              rx: 0.07,
              ry: 0.1,
              rz: 0.08,
              w: pick(12, 16, 20),
              h: pick(8, 12, 14),
              noiseAmp: 0,
            }),
            [0.05 * g, -0.06, 0.26],
          ),
        ),
      ),
    ),
    i = tubeAlong(
      [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.06, 0.18), new THREE.Vector3(0, -0.14, 0.42), new THREE.Vector3(0, -0.2, 0.56)],
      0.012,
      0.006,
      pick(8, 14, 20),
      pick(4, 5, 6),
    ),
    h = [prepGeometry(transformGeometry(i, [0, -0.12, 0.3]))];
  for (let g of [-1, 1]) {
    let T = tubeAlong([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.02, 0.06), new THREE.Vector3(0, -0.05, 0.12)], 0.013, 0.009, pick(6, 8, 10), pick(4, 5, 6));
    paintVerticesSrgb(T, (v, E) => E.copy(DARK).lerp(PALE, v.z > 0.08 ? 1 : 0));
    h.push(prepGeometry(transformGeometry(T, [0.02 * g, -0.12, 0.3], [0, 0.15 * g, 0])));
    let R = tubeAlong(
      [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.06, 0.12), new THREE.Vector3(0, 0.08, 0.26), new THREE.Vector3(0, 0.05, 0.38)],
      0.008,
      0.003,
      pick(8, 12, 18),
      pick(3, 4, 5),
    );
    h.push(prepGeometry(transformGeometry(R, [0.03 * g, -0.02, 0.31], [0, 0.35 * g, 0])));
  }
  for (let g of h) {
    if (!g.attributes.color || g.attributes.color.array.every((T) => T === 1)) paintVerticesSrgb(g, (T, R) => R.copy(DARK));
  }
  let l = mergeGeometries(h),
    c = insectMaterial({
      color: 16777215,
      vertexColors: true,
      roughness: 0.45,
      clearcoat: 0.2,
      hair: 0.4,
      sheenColor: 7368824,
    }),
    u = addTigerBands(
      insectMaterial({
        color: DARK,
        vertexColors: true,
        roughness: 0.48,
        clearcoat: 0.2,
        hair: 0.4,
        sheenColor: 9079442,
        relief: {
          mode: "hair",
          scale: 45,
          strength: 0.3,
        },
      }),
    ),
    d = new THREE.Shape();
  d.moveTo(0, 0);
  d.bezierCurveTo(0.25, 0.06, 0.6, 0.09, 0.82, 0.03);
  d.bezierCurveTo(0.86, -0.02, 0.6, -0.08, 0.3, -0.06);
  d.bezierCurveTo(0.12, -0.05, 0.03, -0.02, 0, 0);
  let p = new THREE.ShapeGeometry(d, 16),
    f = p.attributes.position,
    m = p.attributes.uv;
  for (let g = 0; g < f.count; g++) m.setXY(g, f.getX(g) / 0.85, 0.5 + f.getY(g) / 0.18);
  p.computeVertexNormals();
  fixNormals(p);
  let b = wingTexture({
      tint: "rgba(225,228,240,0.42)",
      vein: "rgba(40,40,46,0.9)",
      seed: 41,
      cells: 3,
    }),
    S = new THREE.MeshStandardMaterial({
      map: b,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      roughness: 0.2,
      opacity: 0.8,
    }),
    M = S.clone();
  M.opacity = 0.28;
  addCuticle(s, {
    scale: 40,
    bump: 0.0014,
    tone: 0.24,
    key: "mq",
  });
  addCuticle(u, {
    scale: 70,
    bump: 0.0008,
    tone: 0.2,
    key: "mql",
  });
  mosquitoGeometryCache = {
    body: s,
    bodyGeo: n,
    abGeo: o,
    eyeGeo: a,
    eyeMat: r,
    mouthGeo: l,
    dark: c,
    legMat: u,
    wingGeo: p,
    wingMat: S,
    ghostMat: M,
  };
  return mosquitoGeometryCache;
}
var Mosquito = class {
  constructor({ scale: t = 1, shadows: e = false, seed: n = 1 } = {}) {
    let o = mosquitoGeometry();
    this.seed = n;
    this.group = new THREE.Group();
    this.body = new THREE.Group();
    this.group.add(this.body);
    this.group.scale.setScalar(t);
    this.scale = t;
    let r = (i, h, l, c) => {
      let u = new THREE.Mesh(i, h);
      if (l) u.position.set(...l);
      if (c) u.rotation.set(...c);
      this.body.add(u);
      return u;
    };
    r(o.bodyGeo, o.body);
    r(o.eyeGeo, o.eyeMat);
    r(o.mouthGeo, o.dark);
    this.abdomen = r(o.abGeo, o.body, [0, -0.1, -0.6], [0.32, 0, 0]);
    this.wings = [];
    for (let i of [-1, 1]) {
      let h = new THREE.Group();
      h.position.set(0.1 * i, 0.12, 0.08);
      this.body.add(h);
      let l = [o.wingMat, o.ghostMat, o.ghostMat].map((c) => {
        let u = new THREE.Group(),
          d = new THREE.Mesh(o.wingGeo, c);
        d.scale.x = i;
        d.rotation.x = Math.PI / 2;
        d.renderOrder = 2;
        u.add(d);
        h.add(u);
        return u;
      });
      this.wings.push({
        sx: i,
        holders: l,
      });
    }
    this.legs = [];
    this.legTubes = new LimbTubes(
      Array(6).fill({
        spans: creatureSense.detail() < 1 ? [2, 3, 3, 3] : [4, 5, 4, 4],
      }),
      o.legMat,
      {
        radial: creatureSense.detail() < 1 ? 4 : 6,
        spanUV: true,
      },
    );
    this.legTubes.mesh.castShadow = e;
    this.body.add(this.legTubes.mesh);
    let a = [
      {
        z: 0.12,
        len: [0.45, 0.5, 0.65],
        f: 0.4,
      },
      {
        z: 0.02,
        len: [0.5, 0.55, 0.7],
        f: 0.05,
      },
      {
        z: -0.08,
        len: [0.55, 0.62, 0.85],
        f: -0.4,
      },
    ];
    for (let i of [-1, 1])
      for (let h of a)
        this.legs.push({
          sx: i,
          d: h,
          hip: new THREE.Vector3(0.06 * i, -0.12, h.z),
          pts: [0, 1, 2, 3, 4].map(() => new THREE.Vector3()),
        });
    this.yaw = 0;
    this.vel = new THREE.Vector3();
    this.prev = new THREE.Vector3();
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
      d = Math.atan2(Math.sin(d), Math.cos(d));
      this.yaw += d * (1 - Math.exp(-2 * t));
    }
    a.rotation.set(0, 0, 0);
    a.rotateY(this.yaw);
    a.rotateX(-0.25 + noise1d(e * 0.9, this.seed) * 0.12);
    a.rotateZ(noise1d(e * 1.3, this.seed + 5) * 0.15);
    if (o > 0 && r) a.quaternion.slerp(r, o);
    /* settled on the bucket wall, its abdomen pumps and the raised hind legs sweep slowly, the
       way a resting Aedes holds and waves them */
    let rest = creatureSense.motion() ? o : 0;
    this.abdomen.rotation.x = 0.32 + Math.sin(e * 2.2 + this.seed) * 0.04 + Math.sin(e * 7.5) * 0.02 * rest;
    let h = 31 * n + 0.3,
      l = 1 - o;
    for (let u of this.wings)
      u.holders.forEach((d, p) => {
        let f = e * h * Math.PI * 2 - p * 0.7 + this.seed;
        d.rotation.set(0, 0, 0);
        d.rotateY(u.sx * ((0.35 + Math.sin(f) * 0.9) * l + 1.5 * o));
        d.rotateZ(u.sx * ((0.2 + Math.cos(f) * 0.5) * l + 0.06 * o));
        d.visible = p === 0 || o < 0.5;
      });
    let c = this._kv || (this._kv = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);
    this.legTubes.begin();
    for (let u of this.legs) {
      let { sx: d, d: p } = u,
        f = noise1d(e * 1.4 + p.z * 5, this.seed + 20 + p.z * 7) * 0.08,
        m = c[0].set(d * (0.22 + Math.abs(p.f) * 0.1), -0.12 - 0.35, p.z + p.f * 0.35),
        b = c[1].set(d * 0.3, -0.55 - 0.25 + f, p.z + p.f * 0.6 - 0.25),
        S = c[2].set(d * 0.28, -0.65 - 0.6 + f * 2, p.z + p.f * 0.5 - 0.75);
      if ((p.f < 0 && ((S.y = -0.2 + f), (S.z = p.z - 1.25), (b.y = -0.5), (b.z = p.z - 0.55)), o > 0)) {
        let g = p.f < 0,
          T = c[3],
          sweep = g ? Math.sin(e * 0.9 + d * 1.1) * rest : 0;
        m.lerp(g ? T.set(d * 0.3, 0.12, p.z - 0.3) : T.set(d * 0.3, -0.05, p.z + p.f * 0.45), o);
        b.lerp(g ? T.set(d * (0.42 + 0.03 * sweep), 0.28 + 0.04 * sweep, p.z - 0.75) : T.set(d * 0.52, -0.3, p.z + p.f * 0.9), o);
        S.lerp(g ? T.set(d * (0.36 + 0.1 * sweep), 0.42 + 0.12 * sweep, p.z - 1.2) : T.set(d * 0.62, -0.42, p.z + p.f * 1.35 + 0.05), o);
      }
      let M = u.pts;
      M[0].copy(u.hip);
      M[1].copy(m);
      M[2].copy(b);
      M[3].copy(b).lerp(S, 0.45);
      M[3].y += 0.03 * (1 - o);
      M[4].copy(S);
      this.legTubes.limb(M, [0.017, 0.013, 0.009, 0.006, 0.0035], {
        swell: 0.06,
        pinch: 0.12,
        uvFrom: p.f < 0 ? 8 : 0,
        tipLen: 0.01,
      });
    }
    this.legTubes.end();
  }
};
/* Lone star tick (Amblyomma americanum), adult female, unfed. Built to match close-up photos:
   - a flat, broad teardrop, widest behind the middle, with no waist and no separate head;
   - the scutum, the hard dark shield over the front, raised as its own plate, glossy and finely
     pitted, with a pale eye at each side, two faint grooves, and at its rear tip the single pale
     spot the species is named for;
   - behind it the leathery back: fine wrinkles, a groove just inside the margin, three grooves
     running back, and eleven festoons (the scalloped panels along the rear edge);
   - in front a small dark mouthpart base with club-shaped palps either side of the hypostome;
   - eight stout legs, all from under the front half of the body, each a thick femur, a patella,
     a tibia and a tapering tarsus with pale bands at the joints, two claws and a pad.
   Units: body length 0.38, +z forward, +y up; the Tick class scales it. Colours are sRGB hex. */
var TICK_COLORS = {
  body: 0x7d4a2e,
  bodyDark: 0x39200f,
  scutum: 0x35190c,
  scutumLight: 0x6a3a1f,
  spot: 0xf3e6c8,
  eye: 0xd8bd92,
  belly: 0x8a644a,
  coxa: 0x55321f,
  leg: 0x55301c,
  legDark: 0x2f190e,
  legJoint: 0xc39a72,
  mouth: 0x351b0f,
  claw: 0x1a0f08,
};
var TICK_LENGTH = 0.38,
  TICK_WIDTH = 0.31,
  /* the ground, in the tick's own frame, and how high it carries its body over it */
  TICK_GROUND = -0.085,
  TICK_RIDE = 0.064,
  /* half the distance a planted foot travels under the body in one step */
  TICK_STEP = 0.055,
  TICK_FESTOONS = 0.94;
/* The legs, front to back on each side: where each leaves the body, where its foot rests, and
   the lengths of femur, patella, tibia and tarsus. */
var TICK_LEGS = [];
for (let side of [-1, 1])
  [
    { hip: [0.07, 0.126], foot: [0.2, 0.32], length: 0.315 },
    { hip: [0.096, 0.086], foot: [0.318, 0.168], length: 0.29 },
    { hip: [0.11, 0.04], foot: [0.334, -0.042], length: 0.295 },
    { hip: [0.112, -0.006], foot: [0.276, -0.236], length: 0.34 },
  ].forEach(({ hip, foot, length }, index) =>
    TICK_LEGS.push({
      hip: new THREE.Vector3(side * hip[0], -0.024, hip[1]),
      foot: new THREE.Vector3(side * foot[0], TICK_GROUND, foot[1]),
      lengths: [0.34, 0.205, 0.225, 0.23].map((part) => part * length),
      radii: [0.0175, 0.0155, 0.0135, 0.0105],
      side,
      index,
      bone: 1 + (side < 0 ? 0 : 16) + index * 4,
    }),
  );
/* Per-vertex gloss (0 = the material's own roughness, 1 = much shinier, 2 = the pearly spot):
   the scutum and the joints of a tick catch the light, the leathery body doesn't. */
function setGloss(geometry, gloss) {
  let position = geometry.attributes.position,
    values = new Float32Array(position.count);
  for (let i = 0; i < position.count; i++)
    values[i] = typeof gloss == "function" ? gloss(position.getX(i), position.getY(i), position.getZ(i)) : gloss;
  geometry.setAttribute("aGloss", new THREE.BufferAttribute(values, 1));
  return geometry;
}
function addGlossAttribute(material) {
  let previous = material.onBeforeCompile,
    key = material.customProgramCacheKey?.() || "",
    pearl = creatureSense.detail() > 0;
  material.onBeforeCompile = (shader, renderer) => {
    previous?.call(material, shader, renderer);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float aGloss;\nvarying float vGloss;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGloss = aGloss;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vGloss;")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, roughnessFactor * 0.62, min(vGloss, 1.));");
    /* the spot is not paint but structure: its white slides from gold to rose with the angle */
    if (pearl)
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
{ float pearl = clamp(vGloss - 1., 0., 1.);
  if (pearl > 0.01) {
    float facing = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (0.9 + 0.13 * cos(6.2832 * (facing * 1.4 + vec3(0., 0.14, 0.36)))), pearl);
  } }`,
      );
  };
  material.customProgramCacheKey = () => key + "|gloss" + pearl;
  return material;
}
/* Ties every vertex of a geometry to one bone. */
function setBone(geometry, bone) {
  let count = geometry.attributes.position.count,
    weights = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) weights[i * 4] = 1;
  geometry.setAttribute("skinIndex", new THREE.BufferAttribute(new Uint16Array(count * 4).fill(bone), 4));
  geometry.setAttribute("skinWeight", new THREE.BufferAttribute(weights, 4));
  return geometry;
}
/* A rounded box: a sphere pushed out toward its bounding box (squareness < 1 is boxier). */
function roundedBlob(halfX, halfY, halfZ, squareness = 0.55, widthSegments = 16, heightSegments = 12) {
  let geometry = new THREE.SphereGeometry(1, widthSegments, heightSegments),
    position = geometry.attributes.position,
    shape = (v) => Math.sign(v) * Math.abs(v) ** squareness;
  for (let i = 0; i < position.count; i++)
    position.setXYZ(i, shape(position.getX(i)) * halfX, shape(position.getY(i)) * halfY, shape(position.getZ(i)) * halfZ);
  geometry.deleteAttribute("uv");
  return weldNormals(geometry);
}
/* One leg segment along +Y from the origin: a narrow neck that sits in the socket of the segment
   before it, a full middle, and a flared collar with a pale band where the next one hangs. The
   tarsus tapers to a tip instead. Flattened a little from side to side, like the real thing. */
function tickSegment(length, radius, endRadius, isTarsus, detail) {
  let steps = [6, 8, 11][detail],
    radial = [7, 8, 11][detail],
    profile = [new THREE.Vector2(1e-4, -radius * 0.4), new THREE.Vector2(radius * 0.5, -radius * 0.25)],
    dark = new THREE.Color(TICK_COLORS.legDark),
    brown = new THREE.Color(TICK_COLORS.leg),
    pale = new THREE.Color(TICK_COLORS.legJoint);
  for (let i = 0; i <= steps; i++) {
    let t = i / steps,
      full = radius + (endRadius - radius) * t,
      neck = 0.6 + 0.4 * smoothstep(0, 0.2, t),
      shape = isTarsus ? 1 + 0.1 * Math.exp(-(((t - 0.52) / 0.12) ** 2)) - 0.45 * smoothstep(0.58, 1, t) : 1 + 0.1 * Math.sin(Math.PI * Math.min(1, t * 1.15)) + 0.07 * smoothstep(0.82, 0.94, t) - 0.12 * smoothstep(0.95, 1, t);
    profile.push(new THREE.Vector2(full * neck * shape, t * length));
  }
  profile.push(new THREE.Vector2(1e-4, length + endRadius * (isTarsus ? 0.2 : 0.35)));
  let geometry = new THREE.LatheGeometry(profile, radial);
  geometry.deleteAttribute("uv");
  geometry.scale(0.84, 1, 1.08);
  weldNormals(geometry);
  paintVertices(geometry, (color, x, y, z) => {
    let t = y / length;
    color.copy(brown).lerp(dark, 0.55 * smoothstep(0.45, 0, t) + 0.3 * Math.max(0, valueNoise3(x * 160, y * 90, z * 160, 5)));
    if (!isTarsus) color.lerp(pale, 0.7 * smoothstep(0.86, 0.95, t));
    else color.lerp(dark, 0.6 * smoothstep(0.7, 1, t));
  });
  return setGloss(geometry, (x, y) => (y > length * 0.86 && !isTarsus ? 0.35 : 0.75));
}
/* One leg: its segments, each on its own bone, the claws and pad at the tip and (mid and high
   tiers) short pale bristles that catch the light along the edge. */
function tickLegParts({ lengths, radii, bone, index, side }, detail) {
  let parts = [],
    random = seededRandom(31 + index * 7 + side),
    bristle = detail > 0 && new THREE.ConeGeometry(0.0009, 0.017, 3, 1, true),
    turn = new THREE.Matrix4(),
    toward = new THREE.Vector3(),
    spin = new THREE.Quaternion();
  bristle && bristle.deleteAttribute("uv") && bristle.translate(0, 0.0085, 0);
  lengths.forEach((length, i) => {
    let isTarsus = i === 3,
      endRadius = isTarsus ? radii[3] * 0.8 : radii[i + 1] * 1.02;
    parts.push(setBone(tickSegment(length, radii[i], endRadius, isTarsus, detail), bone + i));
    if (!bristle) return;
    for (let n = 0, count = detail > 1 ? 16 : 7; n < count; n++) {
      let hair = bristle.clone(),
        along = 0.12 + 0.8 * random(),
        around = random() * Math.PI * 2,
        radius = (radii[i] + (endRadius - radii[i]) * along) * 0.95;
      toward.set(Math.cos(around) * 0.8, 0.75, Math.sin(around) * 0.8).normalize();
      turn.compose(new THREE.Vector3(Math.cos(around) * radius * 0.84, along * length, Math.sin(around) * radius), spin.setFromUnitVectors(UP, toward), new THREE.Vector3(1, 0.6 + 0.7 * random(), 1));
      hair.applyMatrix4(turn);
      parts.push(setBone(setGloss(paintVertices(hair, (color) => color.set(0xc9a27a)), 0), bone + i));
    }
  });
  let tip = lengths[3];
  for (let way of [-1, 1]) {
    let claw = new THREE.ConeGeometry(0.0022, 0.016, 5);
    claw.deleteAttribute("uv");
    claw.translate(0, 0.008, 0);
    claw.rotateX(0.75);
    claw.rotateZ(-way * 0.35);
    claw.translate(way * 0.0025, tip - 0.001, 0);
    parts.push(setBone(setGloss(paintVertices(claw, (color) => color.set(TICK_COLORS.claw)), 1), bone + 3));
  }
  let pad = new THREE.SphereGeometry(0.0042, 8, 6);
  pad.deleteAttribute("uv");
  pad.translate(0, tip + 0.002, 0.002);
  parts.push(setBone(setGloss(paintVertices(pad, (color) => color.set(TICK_COLORS.legJoint)), 0.6), bone + 3));
  return parts;
}
/* The body: a grid of rings running from the centre of the back out to the rim and round to the
   centre of the belly, with extra columns at the rear so the festoons are cut cleanly. `spread` is
   0 at a centre and 1 at the rim, `heading` 0 straight forward; `nx` (-1..1 across) and `nz` (rear
   -1 .. front 1) are the body coordinates that place every feature. */
function tickBodyGeometry(detail) {
  let halfLength = TICK_LENGTH / 2,
    halfWidth = TICK_WIDTH / 2,
    festoonWidth = TICK_FESTOONS / 5.5,
    headings = [],
    perFestoon = [4, 6, 8][detail],
    ahead = [36, 52, 72][detail],
    topRings = [20, 30, 40][detail],
    rings = topRings + [4, 6, 8][detail];
  for (let i = 0; i < 11 * perFestoon; i++) headings.push(Math.PI - TICK_FESTOONS + (i / perFestoon) * festoonWidth);
  for (let i = 0; i < ahead; i++) headings.push(Math.PI + TICK_FESTOONS + (i / ahead) * 2 * (Math.PI - TICK_FESTOONS));
  let columns = headings.length,
    count = 2 + (rings - 1) * columns,
    positions = new Float32Array(count * 3),
    colors = new Float32Array(count * 3),
    gloss = new Float32Array(count),
    index = [],
    color = new THREE.Color(),
    c = Object.fromEntries(Object.entries(TICK_COLORS).map(([name, hex]) => [name, new THREE.Color(hex)]));
  let vertex = (at, angle, heading) => {
    let spread = Math.sin(angle),
      y = Math.cos(angle),
      top = angle < Math.PI / 2 + 1e-4,
      fromRear = Math.PI - Math.abs(Math.atan2(Math.sin(heading), Math.cos(heading))),
      phase = fromRear / festoonWidth + 0.5,
      toSeam = Math.min(phase - Math.floor(phase), 1 - (phase - Math.floor(phase))),
      inFestoons = smoothstep(TICK_FESTOONS, TICK_FESTOONS - 0.1, fromRear),
      seam = Math.exp(-((toSeam / 0.13) ** 2)) * inFestoons,
      sin = Math.sin(heading),
      cos = Math.cos(heading),
      ahead = Math.exp(-((Math.atan2(sin, cos) / 0.3) ** 2)),
      rim = (1 - 0.09 * ahead) * (1 - 0.05 * seam * smoothstep(0.8, 1, spread)),
      nx = sin * spread,
      nz = cos * spread,
      px = halfWidth * sin * (0.97 - 0.2 * cos - 0.05 * cos * cos) * rim * spread,
      pz = halfLength * cos * rim * spread,
      height = top ? 0.031 * Math.max(0, y) ** 0.72 * (1 - 0.14 * nz) : -0.021 * Math.max(0, -y) ** 0.8,
      scutum = top ? smoothstep(-0.025, 0.025, nz - (0.03 + 0.8 * Math.abs(nx) ** 1.9)) : 0,
      inside = smoothstep(1, 0.9, spread),
      spot = Math.exp(-(((nx / 0.15) ** 2 + ((nz - 0.13) / 0.095) ** 2) ** 2)),
      eye = Math.exp(-(((Math.abs(nx) - 0.6) / 0.05) ** 2 + ((nz - 0.42) / 0.05) ** 2)),
      cervical = Math.exp(-(((Math.abs(nx) - (0.2 + 0.18 * (0.8 - nz))) / 0.045) ** 2)) * smoothstep(0.9, 0.65, nz) * smoothstep(0.15, 0.4, nz),
      relief = 0,
      groove = 0;
    if (top) {
      relief += scutum * inside * (0.0052 - 0.0022 * cervical + 0.0028 * eye + 0.0012 * spot);
      let leather = 1 - scutum,
        back =
          Math.exp(-((nx / 0.045) ** 2)) * smoothstep(-0.2, -0.35, nz) * smoothstep(-0.88, -0.72, nz) +
          Math.exp(-(((Math.abs(nx) - (0.3 + 0.14 * (-nz - 0.35))) / 0.045) ** 2)) * smoothstep(-0.15, -0.32, nz) * smoothstep(-0.86, -0.7, nz),
        marginal = Math.exp(-(((spread - 0.87) / 0.028) ** 2)) * smoothstep(0.45, 0.1, cos),
        seams = seam * smoothstep(0.86, 0.92, spread);
      groove = leather * Math.min(1, back + marginal + seams);
      relief -= leather * inside * 0.0034 * Math.min(1, back);
      relief -= leather * (0.0034 * marginal + 0.0036 * seams);
      relief += leather * inside * (fbm3(px * 60, 3.1, pz * 95, 3, 41) * 0.0016 + 0.0006 * Math.sin(pz * 330 + 9 * Math.abs(px) + 4 * fbm3(px * 30, 1.7, pz * 30, 2, 61)) * smoothstep(0.1, 0.5, spread));
    }
    positions.set([px, height + relief, pz], at * 3);
    if (top) {
      let blotch = smoothstep(-0.1, 0.5, fbm3(px * 38, 5.3, pz * 38, 3, 53));
      color
        .copy(c.body)
        .lerp(c.bodyDark, 0.1 + 0.3 * blotch)
        .lerp(c.bodyDark, 0.8 * groove)
        .lerp(c.eye, 0.22 * inFestoons * smoothstep(0.88, 0.96, spread) * (1 - seam));
      let shield = c.scutum.clone().lerp(c.scutumLight, 0.6 * smoothstep(0, 0.5, fbm3(px * 46, 1.3, pz * 46, 3, 47)) + 0.25 * smoothstep(0.75, 0.95, spread));
      shield.lerp(c.bodyDark, 0.6 * cervical).lerp(c.eye, smoothstep(0.35, 0.8, eye)).lerp(c.spot, smoothstep(0.35, 0.65, spot));
      color.lerp(shield, scutum);
      gloss[at] = 0.12 * (1 - scutum) + scutum * (1 + smoothstep(0.4, 0.7, spot));
    } else {
      color
        .copy(c.belly)
        .lerp(c.body, 0.5 * smoothstep(0.7, 1, spread))
        .lerp(c.scutum, smoothstep(0.6, 0.95, spread) * smoothstep(0.55, 0.85, cos));
      gloss[at] = 0.1;
    }
    colors.set([color.r, color.g, color.b], at * 3);
  };
  vertex(0, 0, 0);
  for (let ring = 1; ring < rings; ring++) {
    let angle = ring <= topRings ? (ring / topRings) * (Math.PI / 2) : Math.PI / 2 + ((ring - topRings) / (rings - topRings)) * (Math.PI / 2);
    for (let i = 0; i < columns; i++) vertex(1 + (ring - 1) * columns + i, angle, headings[i]);
  }
  vertex(count - 1, Math.PI, 0);
  for (let i = 0; i < columns; i++) {
    let j = (i + 1) % columns,
      last = 1 + (rings - 2) * columns;
    index.push(0, 1 + i, 1 + j, last + i, count - 1, last + j);
    for (let ring = 0; ring < rings - 2; ring++) {
      let a = 1 + ring * columns,
        b = a + columns;
      index.push(a + i, b + i, a + j, a + j, b + i, b + j);
    }
  }
  let geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("aGloss", new THREE.BufferAttribute(gloss, 1));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}
/* The whole animal as one skinned mesh, one draw call. Bone 0 is the body, bone 33 the mouthparts,
   and each leg has four, one to a segment; each part is built in its own bone's frame. */
var TICK_MOUTH_BONE = 33;
function tickGeometry(detail) {
  let parts = [setBone(tickBodyGeometry(detail), 0)],
    painted = (geometry, hex, gloss, bone) => parts.push(setBone(setGloss(paintVertices(geometry, (color) => color.set(hex)), gloss), bone)),
    fine = [0.6, 0.8, 1][detail],
    n = (segments) => Math.round(segments * fine);
  for (let { hip, side } of TICK_LEGS) {
    let coxa = roundedBlob(0.026, 0.009, 0.021, 0.65, n(12), n(8));
    coxa.rotateY(side * 0.5);
    coxa.translate(hip.x * 0.9, hip.y, hip.z);
    painted(coxa, TICK_COLORS.coxa, 0.6, 0);
  }
  let base = roundedBlob(0.03, 0.0125, 0.021, 0.5, n(16), n(12));
  base.translate(0, 0.002, 0.004);
  painted(base, TICK_COLORS.mouth, 0.9, TICK_MOUTH_BONE);
  /* the palps: club-shaped, widening to a rounded tip, splaying a little, with faint rings where
     their segments meet */
  for (let side of [-1, 1]) {
    let length = 0.082,
      profile = [],
      steps = n(16);
    for (let i = 0; i <= steps; i++) {
      let t = i / steps,
        radius = (0.0072 + 0.0052 * smoothstep(0, 0.65, t)) * Math.sqrt(Math.max(0, 1 - Math.max(0, (t - 0.06) / 0.94) ** 8)) * (1 - 0.14 * Math.exp(-(((t - 0.17) / 0.04) ** 2)) - 0.14 * Math.exp(-(((t - 0.66) / 0.04) ** 2)));
      profile.push(new THREE.Vector2(i === 0 ? 1e-4 : Math.max(radius, 1e-4), t * length));
    }
    let palp = new THREE.LatheGeometry(profile, n(12));
    palp.deleteAttribute("uv");
    palp.scale(1, 1, 0.8);
    palp.rotateX(Math.PI / 2);
    palp.rotateY(side * 0.05);
    palp.translate(side * 0.0155, 0.003, 0.017);
    weldNormals(palp);
    paintVertices(palp, (color, x, y, z) => {
      let t = (z - 0.017) / length,
        ring = Math.exp(-(((t - 0.17) / 0.04) ** 2)) + Math.exp(-(((t - 0.66) / 0.04) ** 2));
      color.set(TICK_COLORS.scutumLight).lerp(new THREE.Color(TICK_COLORS.legJoint), Math.min(1, 0.55 * ring + 0.3 * smoothstep(0.85, 1, t)));
    });
    parts.push(setBone(setGloss(palp, 0.6), TICK_MOUTH_BONE));
  }
  /* the hypostome, the barbed straw between them, with rows of backward teeth */
  let hypostome = roundedBlob(0.0085, 0.0036, 0.036, 0.7, n(12), n(8)),
    hp = hypostome.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    let z = hp.getZ(i);
    hp.setX(i, hp.getX(i) * (1 - 0.45 * smoothstep(-0.036, 0.036, z)));
    if (hp.getY(i) < 0) hp.setY(i, hp.getY(i) - 0.0012 * Math.max(0, Math.sin(z * 900)));
  }
  weldNormals(hypostome);
  hypostome.translate(0, -0.003, 0.048);
  painted(hypostome, 0x8a5c3c, 0.5, TICK_MOUTH_BONE);
  for (let leg of TICK_LEGS) parts.push(...tickLegParts(leg, detail));
  return mergeGeometries(parts);
}
var Tick = class {
  constructor({ center, radius = 3.5, speed = 0.45, scale = 1.35 } = {}) {
    this.center = new THREE.Vector3(...center);
    this.radius = radius;
    this.speed = speed;
    this.scale = scale;
    this.group = new THREE.Group();
    let material = addGlossAttribute(
      addCuticle(
        new THREE.MeshPhysicalMaterial({
          vertexColors: true,
          roughness: 0.52,
          clearcoat: 0.22,
          clearcoatRoughness: 0.34,
          sheen: 0.12,
          sheenRoughness: 0.6,
          sheenColor: new THREE.Color(0xcc8463),
        }),
        { scale: 66, bump: 0.0007, tone: 0.3, pit: creatureSense.detail() > 0 ? "min(vGloss * vGloss, 1.)" : "0.", key: "tick" },
      ),
    );
    /* The bones are not in the scene: `pose` writes each one's matrix straight in the mesh's own
       frame, which is what a detached skinned mesh reads. */
    this.bones = Array.from({ length: 34 }, () => new THREE.Bone());
    this.mesh = new THREE.SkinnedMesh(tickGeometry(creatureSense.detail()), material);
    this.mesh.bindMode = THREE.DetachedBindMode;
    this.mesh.bind(new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4())), new THREE.Matrix4());
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 0.6);
    this.mesh.userData.noOcclude = true;
    this.mesh.castShadow = true;
    this.root = new THREE.Group();
    this.root.scale.setScalar(scale);
    this.root.position.y = -TICK_GROUND * scale;
    this.root.add(this.mesh);
    this.group.add(this.root);
    this.legs = TICK_LEGS.map((leg) => ({
      ...leg,
      // alternate legs step together, like a walking spider's
      phase: (leg.index % 2 === 0) === leg.side < 0 ? 0 : 0.5,
      planted: Array.from({ length: 5 }, () => new THREE.Vector3()),
      joints: Array.from({ length: 5 }, () => new THREE.Vector3()),
    }));
    this.shade = groundShade(0.62);
    this.shade.scale.set(0.58 * scale, 1, 0.66 * scale);
    this.shade.position.y = 0.004;
    this.group.add(this.shade);
    this.travel = 0;
    this.clock = 0;
    this.last = null;
    this.walk = 1;
    this.quest = 0;
    this.host = 0;
    this.spot = new THREE.Vector3();
    this.up = new THREE.Vector3();
    this.out = new THREE.Vector3();
    this.across = new THREE.Vector3();
    this.along = new THREE.Vector3();
    this.over = new THREE.Vector3();
    this.turn = new THREE.Quaternion();
    this.pitch = new THREE.Quaternion();
  }
  /* It walks a few steps, then stops and quests: hind legs holding on, front of the body raised,
     front legs up, spread and slowly waving, feeling for a host with the sense organs on their
     tips. Anything coming close (the pointer, a tap) is a host: it stops and reaches for it. */
  update(time) {
    let dt = this.last === null ? 0 : Math.min(0.05, Math.max(0, time - this.last)),
      alive = creatureSense.motion();
    this.walk = 1;
    /* coming back into the picture it starts on the near side of its round, about to stop and
       quest, so the film arrives on it mid-frame with its legs up */
    if (alive && (this.last === null || time - this.last > 1)) {
      this.travel = 1.85 * this.radius;
      this.clock = 3.6;
    }
    this.last = time;
    if (alive) {
      this.clock = (this.clock + dt) % 9.5;
      this.host = dampTo(this.host, creatureSense.near(this.root.getWorldPosition(this.spot)) < 2.2 * this.scale ? 1 : 0, 3, dt);
      let resting = smoothstep(5.4, 6, this.clock) * (1 - smoothstep(8.9, 9.5, this.clock));
      this.quest = Math.max(resting, this.host);
      this.walk = (1 - resting) * (1 - smoothstep(0.1, 0.6, this.host));
    } else this.quest = 0;
    this.travel += this.speed * this.walk * dt;
    let angle = this.travel / this.radius;
    this.group.position.set(this.center.x + Math.cos(angle) * this.radius, this.center.y, this.center.z + Math.sin(angle) * this.radius);
    this.group.rotation.y = -angle;
    this.pose(time, angle);
  }
  /* Sets every bone. The body leans with the lie of the ground (which falls toward the lens, so
     its back shows) while each foot stays where it was planted: a foot on the ground moves back
     round the same circle the body is walking, and the leg bends to reach it. */
  pose(time, angle) {
    let { up, turn, pitch, out, over } = this,
      q = this.quest,
      cos = Math.cos(angle),
      sin = Math.sin(angle),
      stride = this.travel / (4 * TICK_STEP * this.scale),
      round = this.radius / this.scale,
      sway = Math.sin(time * 0.9) * 0.02 * q;
    up.set(cos * TICK_LEAN[0] + sin * TICK_LEAN[1], 1, cos * TICK_LEAN[1] - sin * TICK_LEAN[0]).normalize();
    turn.setFromUnitVectors(UP, up).multiply(pitch.setFromAxisAngle(this.across.set(1, 0, 0), -0.05 - 0.2 * q + Math.sin(time * 1.3) * 0.012 * q));
    turn.multiply(pitch.setFromAxisAngle(UP, sway));
    let body = this.bones[0].matrixWorld;
    this.spot.set(0, TICK_GROUND + TICK_RIDE + 0.016 * q + Math.sin(stride * Math.PI * 4) * 0.0014 * this.walk, 0);
    body.compose(this.spot, turn, UNIT);
    this.bones[TICK_MOUTH_BONE].matrixWorld.makeRotationX(0.1 - 0.16 * q).setPosition(0, 0.002, TICK_LENGTH * 0.455).premultiply(body);
    for (let leg of this.legs) {
      let [hip, knee, middle, heel, foot] = leg.planted,
        [femur, patella, tibia, tarsus] = leg.lengths,
        step = gaitStep(stride + leg.phase, gaitOut),
        ahead = (step[0] * TICK_STEP) / round,
        x = leg.foot.x + round;
      hip.copy(leg.hip).applyMatrix4(body);
      foot.set(x * Math.cos(ahead) - leg.foot.z * Math.sin(ahead) - round, TICK_GROUND + 0.006 + step[1] * 0.045 * this.walk, x * Math.sin(ahead) + leg.foot.z * Math.cos(ahead));
      out.set(foot.x - hip.x, 0, foot.z - hip.z).normalize();
      heel.copy(foot).addScaledVector(out, -0.62 * tarsus);
      heel.y += 0.78 * tarsus;
      solveKnee(knee, hip, heel, femur, (patella + tibia) * 0.97, over.copy(out).multiplyScalar(0.25).add(UP));
      solveKnee(middle, knee, heel, patella, tibia, over);
      let raise = leg.index ? 0 : smoothstep(leg.side < 0 ? 0 : 0.12, leg.side < 0 ? 0.88 : 1, q);
      this.across.crossVectors(UP, out);
      if (raise > 0) {
        let pace = 1 + 0.9 * this.host,
          wave = Math.sin(time * 1.25 * pace + leg.side * 0.9),
          azimuth = leg.side * (0.66 - 0.1 * this.host + 0.17 * wave),
          climb = 0.98 + 0.13 * Math.sin(time * 0.83 * pace + leg.side * 2),
          at = this.along.copy(hip);
        for (let i = 0; i < 4; i++) {
          let e = climb - TICK_QUEST[i] - (i === 3 ? 0.18 * wave * leg.side : 0),
            flat = Math.cos(e) * leg.lengths[i],
            a = azimuth * (1 - 0.12 * i);
          at.x += Math.sin(a) * flat;
          at.y += Math.sin(e) * leg.lengths[i];
          at.z += Math.cos(a) * flat;
          leg.planted[i + 1].lerp(at, raise);
        }
        this.across.lerp(over.set(Math.cos(azimuth), 0, -Math.sin(azimuth)), raise);
      }
      /* lay each segment from joint to joint at its true length */
      leg.joints[0].copy(hip);
      for (let i = 0; i < 4; i++) {
        let from = leg.joints[i],
          along = this.along.subVectors(leg.planted[i + 1], from).normalize(),
          side = over.copy(this.across).addScaledVector(along, -this.across.dot(along)).normalize();
        leg.joints[i + 1].copy(from).addScaledVector(along, leg.lengths[i]);
        this.bones[leg.bone + i].matrixWorld.makeBasis(side, along, up.crossVectors(side, along)).setPosition(from);
      }
    }
  }
};
/* How far the ground tips under the tick, as a slope along world x and z (toward the lens), and
   how much lower each segment of a raised front leg points than the femur (radians). */
var TICK_LEAN = [-0.13, 0.165],
  TICK_QUEST = [0, 0.28, 0.6, 0.9],
  UNIT = new THREE.Vector3(1, 1, 1);
function antGeometry(s = 1) {
  let parts = [],
    e = (c) => Math.max(5, Math.round(c * s)),
    red = new THREE.Color(0.36, 0.155, 0.075),
    dark = new THREE.Color(0.12, 0.062, 0.045),
    add = (geometry, paint) => {
      for (let name of Object.keys(geometry.attributes)) if (!["position", "normal", "uv"].includes(name)) geometry.deleteAttribute(name);
      paintVerticesSrgb(geometry, paint);
      parts.push(geometry);
    },
    ball = (rx, ry, rz, w, h, x, y, z, paint, deform) => add(blob({ rx, ry, rz, w, h, noiseAmp: 0, deform }).translate(x, y, z), paint);
  ball(0.066, 0.044, 0.07, e(18), e(12), 0, 0.004, 0.194, (u, d) => d.copy(red).lerp(dark, 0.35 * smoothstep(0.22, 0.26, u.z)), (c) => {
    c.x *= 1.08 - 0.34 * smoothstep(-0.03, 0.07, c.z);
    if (c.z < -0.03) c.z += 0.016 * Math.exp(-((c.x / 0.02) ** 2));
  });
  for (let side of [-1, 1]) {
    ball(0.011, 0.014, 0.016, e(7), e(6), 0.06 * side, 0.014, 0.196, (u, d) => d.setRGB(0.04, 0.03, 0.03));
    let jaw = blob({
      rx: 0.02,
      ry: 0.008,
      rz: 0.03,
      w: e(7),
      h: e(5),
      noiseAmp: 0,
      deform: (c) => {
        c.x *= 1 - 0.6 * smoothstep(0, 0.03, c.z);
      },
    });
    jaw.rotateY(-0.65 * side);
    jaw.translate(0.022 * side, -0.012, 0.266);
    add(jaw, (u, d) => d.setRGB(0.2, 0.085, 0.04));
  }
  ball(0.035, 0.036, 0.086, e(16), e(12), 0, 0.012, 0.046, (u, d) => d.copy(red).multiplyScalar(u.y < 0 ? 0.75 : 1), (c) => {
    let dip = Math.exp(-(((c.z + 0.012) / 0.014) ** 2));
    c.x *= (1 + 0.2 * smoothstep(0.01, 0.05, c.z)) * (1 - 0.2 * dip);
    if (c.y > 0) c.y *= 1 + 0.42 * Math.exp(-(((c.z - 0.034) / 0.03) ** 2)) - 0.45 * dip - 0.1 * smoothstep(-0.02, -0.08, c.z);
  });
  let stalk = new THREE.CylinderGeometry(0.0085, 0.0085, 0.07, 5, 1, true);
  stalk.rotateX(Math.PI / 2);
  stalk.translate(0, 0.003, -0.056);
  add(stalk, (u, d) => d.copy(red).multiplyScalar(0.7));
  ball(0.021, 0.032, 0.0125, e(10), e(8), 0, 0.02, -0.054, (u, d) => d.copy(red), (c) => {
    if (c.y > 0) c.z *= 1 - 0.4 * (c.y / 0.032);
  });
  ball(0.071, 0.06, 0.098, e(20), e(14), 0, 0.018, -0.174, (u, d) => {
    let ring = ((0.1 - (u.z + 0.174)) / 0.05) % 1;
    d.copy(dark).lerp(red, 0.3 * smoothstep(0.75, 0.9, ring) + 0.25 * smoothstep(-0.12, -0.08, u.z)).multiplyScalar(ring > 0.92 ? 0.5 : 1);
  }, (c) => {
    let ring = (0.1 - c.z) / 0.05;
    let p = (1 - 0.28 * smoothstep(-0.02, -0.1, c.z)) * (ring > 0.4 && ring < 3.6 ? 1 + 0.035 * ((ring % 1) - 0.5) : 1);
    c.x *= p;
    c.y *= p;
  });
  return mergeGeometries(parts, false);
}
var AntColony = class {
  constructor({ count: t = 60, trail: e, seed: n = 3, shadows: o = true, scale: r = 1, scouts: a = 6, scoutArea: i = null, detail: h = 1, nest: ns = null } = {}) {
    this.rnd = seededRandom(n);
    this.trail = e;
    this.scale = r;
    let l = insectMaterial({
        color: 0xc8c4c0,
        vertexColors: true,
        roughness: 0.46,
        clearcoat: 0.32,
        clearcoatRoughness: 0.24,
        hair: 0.3,
        sheenColor: 9071184,
        relief: {
          mode: "grain",
          scale: 420,
          strength: 0.5,
        },
      }),
      c = addTranslucence(
        insectMaterial({
          color: 0x44230f,
          roughness: 0.42,
          clearcoat: 0.25,
          hair: 0.3,
          sheenColor: 9071184,
        }),
        { tint: 0xff7a3a, amount: 0.35 },
      );
    this.bodies = new THREE.InstancedMesh(antGeometry(h), l, t);
    this.legs = new THREE.InstancedMesh(taperedCylinder(0.009, 0.0065, 5, 1), c, t * 24);
    for (let d of [this.bodies, this.legs]) {
      d.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      d.frustumCulled = false;
      d.castShadow = o;
    }
    this.shades = groundShade(0.36, t);
    this.group = new THREE.Group();
    this.group.add(this.bodies, this.legs, this.shades);
    this.ants = [];
    let u = e.curve.getLength();
    this.trailLen = u;
    /* Nest ants stay near the entrance: they come up out of the hole, wander a short way down
       the mound and the start of the trail, then turn back and go in again. */
    let nr = ns ? Math.min(1, ns.length / u) : 0,
      nc = ns ? ns.count : 0;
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
          pos: new THREE.Vector3(),
          heading: this.rnd() * Math.PI * 2,
          dist: 0,
          fwd: new THREE.Vector3(0, 0, 1),
          up: new THREE.Vector3(0, 1, 0),
          meet: 0,
          cool: this.rnd() * 5,
          mate: -1,
          turn: 0,
          crumb: -1,
        }),
        !p && d < a + nc && nr > 0 && ((this.ants[d].range = nr * (0.45 + this.rnd() * 0.55)), (this.ants[d].s = this.rnd() * this.ants[d].range)),
        p)
      ) {
        let f = this.ants[d];
        f.pos.set(i.x + (this.rnd() - 0.5) * i.w, i.y || 0, i.z + (this.rnd() - 0.5) * i.d);
        f.area = i;
      }
    }
    /* Some of the ants heading back to the nest carry a crumb in their jaws. */
    let carriers = this.ants.filter((d) => !d.scout && !d.range && d.dir < 0 && this.rnd() < 0.28).slice(0, 48),
      crumb = new THREE.IcosahedronGeometry(0.032, 0),
      cp = crumb.attributes.position;
    for (let d = 0; d < cp.count; d++) {
      let p = 0.75 + 0.5 * hash3(Math.round(cp.getX(d) * 1e3), Math.round(cp.getY(d) * 1e3), Math.round(cp.getZ(d) * 1e3));
      cp.setXYZ(d, cp.getX(d) * p, cp.getY(d) * p * 0.8, cp.getZ(d) * p);
    }
    crumb.computeVertexNormals();
    this.crumbs = new THREE.InstancedMesh(crumb, new THREE.MeshStandardMaterial({ color: 0xd8c79c, roughness: 0.9, flatShading: true }), Math.max(1, carriers.length));
    this.crumbs.count = carriers.length;
    this.crumbs.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.crumbs.frustumCulled = false;
    this.group.add(this.crumbs);
    carriers.forEach((d, p) => (d.crumb = p));
    /* who is where along the trail this frame, by direction, so ants going opposite ways can meet */
    this.slots = [new Int16Array(512), new Int16Array(512)];
    this._m = new THREE.Matrix4();
    this._mb = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._p = new THREE.Vector3();
    this._t = new THREE.Vector3();
    this._n = new THREE.Vector3();
    this._side = new THREE.Vector3();
    this._basis = new THREE.Matrix4();
    this._k = new THREE.Vector3();
    this._f = new THREE.Vector3();
    this._a = new THREE.Vector3();
    this._d = new THREE.Vector3();
    this._s3 = new THREE.Vector3();
  }
  update(t, e, n = null, o = 1) {
    t = Math.min(t, 1 / 20) * o;
    let { curve: r, normalAt: a } = this.trail,
      i = this.scale,
      h = 0,
      alive = creatureSense.motion(),
      slots = this.slots;
    slots[0].fill(-1);
    slots[1].fill(-1);
    for (let l = 0; l < this.ants.length; l++) {
      let c = this.ants[l];
      if (c.pause > 0) c.pause -= t;
      else if (this.rnd() < t * 0.08) c.pause = 0.3 + this.rnd() * 0.9;
      if (c.meet > 0) c.meet -= t;
      c.cool -= t;
      c.turn = dampTo(c.turn, c.meet > 0.12 ? 1 : 0, 9, t);
      if (n && c.pos.distanceToSquared(n) < (3 * i) ** 2) c.meet = 0;
      let u = c.pause > 0 || c.meet > 0 ? 0 : c.speed * (0.85 + 0.3 * noise1d(e * 0.6 + c.seed, 3));
      if ((n && c.pos.distanceToSquared(n) < (3 * i) ** 2 && ((u *= 1.8), (c.pause = 0)), (c.dist += u * t), c.scout)) {
        c.heading += noise1d(e * 0.8 + c.seed, 7) * t * 2.4;
        let m = c.area,
          b = m.x - c.pos.x,
          S = m.z - c.pos.z;
        if (Math.abs(b) > m.w * 0.5 || Math.abs(S) > m.d * 0.5) {
          let g = Math.atan2(b, S) - c.heading;
          g = Math.atan2(Math.sin(g), Math.cos(g));
          c.heading += g * t * 2;
        }
        c.fwd.set(Math.sin(c.heading), 0, Math.cos(c.heading));
        c.pos.addScaledVector(c.fwd, u * t);
        c.up.set(0, 1, 0);
      } else {
        c.s += (c.dir * u * t) / this.trailLen;
        if (c.range) {
          if (c.s > c.range) (c.s = c.range), (c.dir = -1), (c.pause = 0.2 + this.rnd() * 0.6);
          if (c.s < 0) (c.s = 0), (c.dir = 1), (c.pause = 0.5 + this.rnd() * 1.5);
        }
        if (c.s > 1) c.s -= 1;
        if (c.s < 0) c.s += 1;
        r.getPointAt(c.s, this._p);
        r.getTangentAt(c.s, this._t).multiplyScalar(c.dir);
        a(this._p, this._n);
        this._side.crossVectors(this._t, this._n).normalize();
        let m = c.lane + noise1d(e * 0.5 + c.seed, 11) * 0.35 * i + (c.dir < 0 ? 0.25 * i : -0.25 * i);
        c.pos.copy(this._p).addScaledVector(this._side, m);
        if (this.trail.surface) this.trail.surface(c.pos, this._n);
        c.fwd.copy(this._t).addScaledVector(this._n, -this._t.dot(this._n)).normalize();
        c.fwd.addScaledVector(this._side, noise1d(e * 1.5 + c.seed, 13) * 0.25).normalize();
        c.up.copy(this._n);
        /* Two ants meeting head-on stop for a moment, turn to each other and touch antennae:
           how a trail passes on where the food is. */
        if (alive) {
          let m = Math.min(511, (c.s * 512) | 0),
            b = c.dir > 0 ? 0 : 1;
          if (c.meet <= 0 && c.cool <= 0)
            for (let S = -1; S <= 1; S++) {
              let M = slots[1 - b][(m + S + 512) & 511],
                g = M < 0 ? null : this.ants[M];
              if (g && g.meet <= 0 && g.cool <= 0 && g.pos.distanceToSquared(c.pos) < (1.5 * i) ** 2) {
                c.meet = g.meet = 0.5 + this.rnd() * 0.7;
                c.cool = g.cool = c.meet + 4 + this.rnd() * 7;
                c.mate = M;
                g.mate = l;
                break;
              }
            }
          slots[b][m] = l;
          if (c.turn > 0.01 && c.mate >= 0) {
            this._k.subVectors(this.ants[c.mate].pos, c.pos);
            this._k.addScaledVector(c.up, -this._k.dot(c.up));
            if (this._k.lengthSq() > 1e-6 && this._k.normalize().dot(c.fwd) > -0.2) c.fwd.lerp(this._k, 0.85 * c.turn).normalize();
          }
        }
      }
      this._side.crossVectors(c.up, c.fwd).normalize();
      let d = this._n.crossVectors(c.fwd, this._side).normalize();
      this._basis.makeBasis(this._side, d, c.fwd);
      /* one stride covers four times the foot's reach (0.07), so planted feet don't slide */
      let f = c.dist / (0.28 * i),
        p = Math.abs(Math.sin(f * Math.PI * 2)) * 0.004 * i;
      this._p.copy(c.pos).addScaledVector(d, 0.012 * i);
      this.shades.setMatrixAt(l, this._m.copy(this._basis).setPosition(this._p).scale(this._t.set(0.38 * i, 1, 0.66 * i)));
      this._p.copy(c.pos).addScaledVector(d, 0.085 * i + p);
      this._basis.setPosition(this._p);
      this._mb.copy(this._basis).scale(this._t.set(i, i, i));
      this.bodies.setMatrixAt(l, this._mb);
      if (c.crumb >= 0) this.crumbs.setMatrixAt(c.crumb, this._m.copy(this._mb).setPosition(this._k.set(0, -0.004, 0.292).applyMatrix4(this._mb)));
      for (let m = 0; m < 6; m++) {
        let b = m < 3 ? 1 : -1,
          S = m % 3,
          M = (S + (b > 0 ? 0 : 1)) % 2,
          g = gaitStep(f + M * 0.5, gaitOut),
          T = g[0] * 0.07,
          R = g[1] * 0.03,
          v = [0.075, 0.05, 0.025][S],
          E = [0.13, 0, -0.15][S],
          w = this._t.set(0.03 * b, -0.012, v),
          k = this._k.set(0.12 * b, 0.055 + R, v + E * 0.45 + T * 0.5),
          A = this._a.set(0.19 * b, -0.07 + R * 0.8, v + E * 0.85 + T * 0.9),
          _ = this._f.set(0.235 * b, -0.085 + R * 0.5, v + E * 1.15 + T + (S === 2 ? -0.03 : S === 0 ? 0.02 : 0));
        w.applyMatrix4(this._mb);
        k.applyMatrix4(this._mb);
        A.applyMatrix4(this._mb);
        _.applyMatrix4(this._mb);
        this._setSeg(h++, w, k, 1.05);
        this._setSeg(h++, k, A, 0.85);
        this._setSeg(h++, A, _, 0.6);
      }
      for (let m of [-1, 1]) {
        /* antennae: always feeling about; reaching forward and flickering fast while two ants meet */
        let b = noise1d(e * 3 + c.seed + m, 17) * 0.05,
          tap = c.turn * Math.sin(e * 26 + m * 1.3 + c.seed) * 0.028,
          /* the long scape out to the elbow, then the whip forward, thickening to its tip */
          S = this._t.set(0.018 * m, 0.024, 0.236),
          M = this._k.set(0.108 * m, 0.07, 0.226),
          g = this._a.set(0.122 * m * (1 - 0.3 * c.turn) + b * 0.5, 0.07, 0.305 + b * 0.5 + 0.02 * c.turn),
          T = this._f.set(0.115 * m * (1 - 0.55 * c.turn) + b + tap, 0.035 + 0.02 * c.turn + tap * 0.5, 0.37 + b + 0.05 * c.turn);
        S.applyMatrix4(this._mb);
        M.applyMatrix4(this._mb);
        g.applyMatrix4(this._mb);
        T.applyMatrix4(this._mb);
        this._setSeg(h++, S, M, 0.72);
        this._setSeg(h++, M, g, 0.62);
        this._setSeg(h++, g, T, 0.82);
      }
    }
    this.bodies.instanceMatrix.needsUpdate = true;
    this.legs.instanceMatrix.needsUpdate = true;
    this.shades.instanceMatrix.needsUpdate = true;
    this.crumbs.instanceMatrix.needsUpdate = true;
  }
  _setSeg(t, e, n, o = 1) {
    let r = this._d.subVectors(n, e),
      a = r.length() || 1e-4;
    r.multiplyScalar(1 / a);
    this._q.setFromUnitVectors(UP, r);
    let i = this.scale * o,
      h = 0.004 * this.scale;
    this.legs.setMatrixAt(t, this._m.compose(this._s3.copy(e).addScaledVector(r, -h), this._q, this._d.set(i, a + h * 2, i)));
  }
};
/* Where in the film each creature can be tagged. At 0.112 the recluse is far off, and on a phone it
   is a few dots: there the tag goes to the cellar spider in the web above it instead. The mosquito
   is tagged where it lands; at the ticks (0.458) it flies out of the picture straight away. */
var CREATURE_STOPS = {
  recluse: [0.08, 0.112],
  cellar: [0.112, 0.14],
  funnel: [0.192],
  wasps: [0.262, 0.315],
  mosquito: [0.537],
  tick: [0.458],
  larvae: [0.537],
  ants: [0.612, 0.632, 0.672, 0.684],
};
/* About how far each creature's body reaches from its middle, in centimetres. */
var CREATURE_REACH = { recluse: 1.6, cellar: 4, funnel: 3, wasps: 1, mosquito: 0.6, tick: 0.6, larvae: 1.8, ants: 0.5 };
/* Can the visitor really see the animal the ring is on? The picture's own depth says: a few spots on
   the animal are compared with what was drawn there, so a blade of grass, a log or the bucket's wall
   in front of it counts, whatever it is. One draw of 16 by 1 pixels, five times a second and only
   while the film rests on a creature, read back later so the page never waits for the graphics chip.
   The last pixel checks the reading itself: if nothing at all seems far away, it isn't trusted. */
var SIGHT_SLOTS = 16;
var SightCheck = class {
  constructor(engine) {
    this.engine = engine;
    this.busy = false;
    this.count = 0;
    this.shares = new Float32Array(SIGHT_SLOTS);
    this.pixels = new Uint8Array(SIGHT_SLOTS * 4);
    this.spots = Array.from({ length: SIGHT_SLOTS }, () => new THREE.Vector4());
    this.target = new THREE.WebGLRenderTarget(SIGHT_SLOTS, 1, { depthBuffer: false });
    this.quad = new FullScreenQuad(
      new THREE.ShaderMaterial({
        uniforms: {
          tDepth: { value: null },
          spots: { value: this.spots },
          near: { value: 1 },
          far: { value: 2 },
          aspect: { value: 1 },
        },
        vertexShader: "void main() { gl_Position = vec4(position.xy, 0., 1.); }",
        fragmentShader: `uniform sampler2D tDepth; uniform vec4 spots[${SIGHT_SLOTS}]; uniform float near, far, aspect;
          float clear(vec2 uv, float dist) {
            float d = texture2D(tDepth, uv).x;
            return step(dist, near * far / max(far - d * (far - near), 1e-6));
          }
          void main() {
            vec4 s = spots[int(gl_FragCoord.x)];
            vec2 r = vec2(s.w / aspect, s.w);
            float seen = clear(s.xy, s.z) * 2. + clear(s.xy + r * vec2(1., 0.), s.z) + clear(s.xy - r * vec2(1., 0.), s.z)
              + clear(s.xy + r * vec2(0., 1.), s.z) + clear(s.xy - r * vec2(0., 1.), s.z);
            gl_FragColor = vec4(seen / 6., 0., 0., 1.);
          }`,
        depthTest: false,
        depthWrite: false,
      }),
    );
  }
  begin() {
    this.count = 0;
  }
  /* a spot on the screen (0 to 1, y up), how far off anything there has to be, and how wide to look */
  add(x, y, dist, spread) {
    if (this.count >= SIGHT_SLOTS - 1) return -1;
    this.spots[this.count].set(x, y, dist, spread);
    return this.count++;
  }
  ask(done) {
    let e = this.engine,
      r = e.renderer,
      u = this.quad.material.uniforms,
      finish = (ok) => {
        let trust = ok && this.pixels[(SIGHT_SLOTS - 1) * 4] > 0;
        for (let i = 0; i < this.count; i++) this.shares[i] = trust ? this.pixels[i * 4] / 255 : 1;
        this.busy = false;
        done();
      };
    this.busy = true;
    this.spots[SIGHT_SLOTS - 1].set(0.5, 0.5, e.camera.near * 1.2, 0.25);
    u.tDepth.value = e.mainTarget.depthTexture;
    u.near.value = e.camera.near;
    u.far.value = e.camera.far;
    u.aspect.value = e.width / e.height;
    r.setRenderTarget(this.target);
    this.quad.render(r);
    /* stepped by hand (testing) there is no later: read it at once */
    if (!e.raf) r.readRenderTargetPixels(this.target, 0, 0, SIGHT_SLOTS, 1, this.pixels);
    r.setRenderTarget(null);
    if (!e.raf) finish(true);
    else
      r.readRenderTargetPixelsAsync(this.target, 0, 0, SIGHT_SLOTS, 1, this.pixels).then(
        () => finish(true),
        () => finish(false),
      );
  }
};
/* The ring and the animal it is on. Alone, a creature is its own mark. In a colony (wasps, ants,
   larvae) the ring takes one animal that is in clear view near the middle of the picture and stays
   with it; it moves to another only when that one has left the picture or has been out of sight for
   more than a moment, in one short glide. With nothing in view it waits. */
var MARK_PICKS = 6,
  MARK_LOOK = 0.2,
  MARK_PATIENCE = 0.7,
  MARK_GLIDE = 0.55;
var creatureMark = () => ({
  at: -1,
  spot: new THREE.Vector3(),
  from: new THREE.Vector3(),
  glide: 1,
  shown: false,
  live: false,
  hidden: 0,
  out: 0,
  rest: 0,
  picks: Array.from({ length: MARK_PICKS }, () => ({ i: -1, score: 0, slot: -1, seen: 0 })),
  fresh: false,
});
function crackStrip(s, t, e, n) {
  let o = [],
    r = [],
    a = new THREE.Vector3(),
    i = new THREE.Vector3(),
    h = new THREE.Vector3();
  for (let c = 0; c <= e; c++) {
    let u = c / e;
    s.getPointAt(u, a);
    s.getTangentAt(u, i);
    h.set(-i.z, 0, i.x).normalize();
    let d = t * (0.4 + n() * 0.9) * Math.sin((Math.min(1, u * 8, (1 - u) * 8) * Math.PI) / 2 + 0.2),
      p = (n() - 0.5) * t * 0.8;
    if (
      (o.push(a.x + h.x * (d / 2 + p), PATIO.top + 0.01, a.z + h.z * (d / 2 + p), a.x - h.x * (d / 2 - p), PATIO.top + 0.01, a.z - h.z * (d / 2 - p)), c < e)
    ) {
      let f = c * 2;
      r.push(f, f + 1, f + 2, f + 1, f + 3, f + 2);
    }
  }
  let l = new THREE.BufferGeometry();
  l.setAttribute("position", new THREE.Float32BufferAttribute(o, 3));
  l.setIndex(r);
  l.computeVertexNormals();
  return l;
}
var nextFrame = () => new Promise((s) => requestAnimationFrame(() => s()));
function portraitFov(s, t) {
  if (t >= 0.72) return s;
  let e = Math.min(1.4, 0.72 / t);
  return (2 * Math.atan(Math.tan((s * Math.PI) / 360) * e) * 180) / Math.PI;
}
function portraitPull(s, t) {
  if (s === 1 || t >= 0.72) return 1;
  let e = Math.min(1, (0.72 - t) / 0.26);
  return 1 + (s - 1) * e;
}
/* Things spread over the whole yard and drawn as one (the lawn's blades, the trees' leaves, the
   ridge caps) are in view if any one of them is, so all of them were drawn, every time. This cuts
   such a set into neighbourhoods that can be left out one by one. Nothing about the picture changes. */
function splitInstances(set) {
  let shape = set.geometry,
    attributes = Object.values(shape.attributes),
    triangles = (shape.index ? shape.index.count : shape.attributes.position.count) / 3;
  if (!set.isInstancedMesh || !set.frustumCulled || set.children.length || set.userData.dynamic || attributes.some((a) => a.isInstancedBufferAttribute)) return [set];
  let at = set.instanceMatrix.array,
    parts = [],
    cut = (list) => {
      let low = [1 / 0, 1 / 0, 1 / 0],
        high = [-1 / 0, -1 / 0, -1 / 0];
      for (let i of list)
        for (let k = 0; k < 3; k++) {
          let v = at[i * 16 + 12 + k];
          if (v < low[k]) low[k] = v;
          if (v > high[k]) high[k] = v;
        }
      let span = high.map((v, k) => v - low[k]),
        size = Math.max(...span),
        axis = span.indexOf(size),
        load = list.length * triangles;
      if (load <= 2500 || size <= 120 || (load <= 12e3 && size <= 800)) {
        parts.push(list);
        return;
      }
      let middle = low[axis] + size / 2;
      cut(list.filter((i) => at[i * 16 + 12 + axis] <= middle));
      cut(list.filter((i) => at[i * 16 + 12 + axis] > middle));
    };
  cut(Array.from({ length: set.count }, (v, i) => i));
  if (parts.length < 2) return [set];
  let meshes = parts.map((list) => {
    let mesh = new THREE.InstancedMesh(shape, set.material, list.length),
      copy = (from, to, n) => list.forEach((i, k) => to.set(from.subarray(i * n, i * n + n), k * n));
    copy(at, mesh.instanceMatrix.array, 16);
    if (set.instanceColor) {
      mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3);
      copy(set.instanceColor.array, mesh.instanceColor.array, 3);
    }
    for (let k of ["name", "visible", "castShadow", "receiveShadow", "renderOrder", "customDepthMaterial"]) mesh[k] = set[k];
    mesh.position.copy(set.position);
    mesh.quaternion.copy(set.quaternion);
    mesh.scale.copy(set.scale);
    Object.assign(mesh.userData, set.userData);
    return mesh;
  });
  set.parent.add(...meshes);
  set.removeFromParent();
  return meshes;
}
/* What stands still in the scene but can't be seen from where the camera is right now: outside the
   frame, hidden behind the house (most of the back yard from the street, and the other way round),
   or so far off that it is much smaller than a pixel (the litter by the woodpile, seen from the road).
   Those are left out of the picture as it is drawn and put straight back, so nothing else needs to
   know. All three tests err on the side of drawing, so nothing can pop in or out. */
var Unseen = class {
  constructor(groups, key) {
    this.key = key;
    this.lamp = new THREE.PerspectiveCamera();
    this.items = [];
    this.out = [];
    this.frustum = new THREE.Frustum();
    this.lit = new THREE.Frustum();
    this.matrix = new THREE.Matrix4();
    this.box = new THREE.Box3();
    /* What blocks the view: the four walls, and a sheet standing lengthwise inside the house up to
       the ridge (to see across it, a line of sight must have come in through a wall or the roof).
       Corners counted round each one, with the way each faces; the sheet counts from both sides. */
    let { x0, x1, z0, z1, wallTop, ridge } = HOUSE,
      wall = (ax, az, bx, bz, nx, nz, top) => ({ nx, nz, x: ax, z: az, corners: [[ax, 0, az], [bx, 0, bz], [bx, top, bz], [ax, top, az]].map((c) => new THREE.Vector3(...c)) });
    this.walls = [
      wall(x0, z1, x1, z1, 0, 1, wallTop),
      wall(x1, z0, x0, z0, 0, -1, wallTop),
      wall(x0, z0, x0, z1, -1, 0, wallTop),
      wall(x1, z1, x1, z0, 1, 0, wallTop),
      wall(x0, 0, x1, 0, 0, 1, ridge - 4),
      wall(x0, 0, x1, 0, 0, -1, ridge - 4),
    ];
    this.planes = this.walls.map(() => [0, 1, 2, 3, 4].map(() => new THREE.Plane()));
    this.facing = [];
    for (let group of groups) {
      group.updateMatrixWorld(true);
      group.traverse((o) => this.add(o));
    }
  }
  add(mesh) {
    let shape = mesh.geometry,
      /* sets placed by their own attributes, not by a matrix each, can't be measured from here */
      still = (o) =>
        o.isMesh && !o.isSkinnedMesh && o.frustumCulled && !o.userData.dynamic && !o.geometry.isInstancedBufferGeometry && !Object.values(o.geometry.attributes).some((a) => a.isInstancedBufferAttribute);
    if (!still(mesh) || !mesh.children.every((o) => still(o) && !o.children.length)) return;
    /* a hand-written shader may draw outside its shape; the web threads only widen to a hair */
    let radius = shape.attributes.aRad;
    if (mesh.material.isShaderMaterial && !radius) return;
    let box = new THREE.Box3();
    for (let o of [mesh, ...mesh.children]) {
      let from = o.isInstancedMesh ? o : o.geometry;
      if (!from.boundingBox) from.computeBoundingBox();
      box.union(this.box.copy(from.boundingBox).applyMatrix4(o.matrixWorld)); // the dew on a web goes with it
    }
    /* room for blades leaning in the wind */
    box.expandByScalar(mesh.isInstancedMesh ? 8 : 1);
    this.items.push({
      mesh,
      box,
      at: mesh.matrixWorld.clone(),
      center: box.getCenter(new THREE.Vector3()),
      size: box.min.distanceTo(box.max),
      thread: radius ? radius.array.reduce((a, b) => Math.max(a, b), 0) : 0,
      piece: mesh.isInstancedMesh ? this.pieceSize(mesh) : 0,
    });
  }
  /* how big the biggest single piece of a scattered set is */
  pieceSize(mesh) {
    let m = mesh.instanceMatrix.array,
      most = 0;
    for (let i = 0; i < mesh.count * 16; i += 16) for (let k = 0; k < 12; k += 4) most = Math.max(most, m[i + k] ** 2 + m[i + k + 1] ** 2 + m[i + k + 2] ** 2);
    if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
    return 2 * mesh.geometry.boundingSphere.radius * Math.sqrt(most);
  }
  behindHouse(box) {
    for (let planes of this.facing) {
      let inside = true;
      for (let k = 0; inside && k < 5; k++) {
        let { normal: n, constant: c } = planes[k];
        inside = n.x * (n.x > 0 ? box.min.x : box.max.x) + n.y * (n.y > 0 ? box.min.y : box.max.y) + n.z * (n.z > 0 ? box.min.z : box.max.z) + c > 0;
      }
      if (inside) return true;
    }
    return false;
  }
  hide(camera, height) {
    camera.updateMatrixWorld();
    this.frustum.setFromProjectionMatrix(this.matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    let eye = camera.position,
      zoom = camera.projectionMatrix.elements[5] * height * 0.5; // pixels per unit, one unit away
    this.facing.length = 0;
    this.walls.forEach((w, i) => {
      if ((eye.x - w.x) * w.nx + (eye.z - w.z) * w.nz < 4) return;
      let planes = this.planes[i],
        c = w.corners;
      for (let k = 0; k < 4; k++) {
        planes[k].setFromCoplanarPoints(eye, c[k], c[(k + 1) % 4]);
        if (planes[k].distanceToPoint(c[(k + 2) % 4]) < 0) planes[k].negate();
      }
      planes[4].normal.set(-w.nx, 0, -w.nz);
      planes[4].constant = w.x * w.nx + w.z * w.nz - 40; // the panes, frames and curtains just inside a window do show
      this.facing.push(planes);
    });
    /* what throws a shadow into the picture has to stay, seen or not */
    let { key, lamp, lit } = this;
    lamp.fov = (key.angle * 360) / Math.PI;
    lamp.near = key.shadow.camera.near;
    lamp.far = key.shadow.camera.far;
    lamp.updateProjectionMatrix();
    lamp.position.copy(key.position);
    lamp.lookAt(key.target.position);
    lamp.updateMatrixWorld();
    lit.setFromProjectionMatrix(this.matrix.multiplyMatrices(lamp.projectionMatrix, lamp.matrixWorldInverse));
    for (let i of this.items) {
      let mesh = i.mesh;
      if (!mesh.visible || i.moved || (mesh.castShadow && lit.intersectsBox(i.box))) continue;
      if (!mesh.matrixWorld.equals(i.at)) {
        i.moved = true; // it doesn't stand still after all
        continue;
      }
      let away = Math.max(1, eye.distanceTo(i.center) - i.size / 2);
      if (
        (i.size * zoom) / away < 0.5 ||
        (i.piece && (i.piece * zoom) / away < 0.1) ||
        (i.thread && (i.thread * zoom) / away < 4e-4) || // thinner than this, the web shader draws nothing
        !this.frustum.intersectsBox(i.box) ||
        this.behindHouse(i.box)
      ) {
        mesh.visible = false;
        this.out.push(mesh);
      }
    }
  }
  restore() {
    for (let mesh of this.out) mesh.visible = true;
    this.out.length = 0;
  }
};
var World = class {
  constructor(t) {
    this.engine = t;
    this.scene = t.scene;
    this.camera = t.camera;
    this.path = new CameraFilm(CAMERA_KEYS, PARAM_CHANNELS);
    this.sample = {
      pos: [0, 0, 0],
      look: [0, 0, 0],
      fov: 32,
      r: 1,
      params: {},
    };
    this.pointer = new THREE.Vector2();
    this.shift = {
      x: 0,
      y: 0,
    };
    this.hoverGroup = null;
    this.ray = new THREE.Raycaster();
    this._v = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._v3 = new THREE.Vector3();
    this._look = new THREE.Vector3();
    this._mk = new THREE.Matrix4();
    this.marks = Object.fromEntries(Object.keys(CREATURE_STOPS).map((e) => [e, creatureMark()]));
    this.sight = new SightCheck(t);
    this._r = new THREE.Vector3();
    this._u = new THREE.Vector3();
    this._f = new THREE.Vector3();
    this._plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this._att = new THREE.Vector3();
  }
  async build(t = () => {}) {
    let e = this.engine.quality,
      n = this.scene,
      o = this.engine.renderer,
      r = 7,
      a = 0,
      i = async (w) => {
        t(++a / r, w);
        await nextFrame();
      };
    n.background = new THREE.Color(329226);
    n.fog = new THREE.FogExp2(fogColor(), 75e-6);
    this.sky = makeSky();
    n.add(this.sky);
    this.sky.renderOrder = 50; // after everything solid: the sky is costly, so only what shows of it is worked out
    this.skyEnv = new SkyEnvironment(o, this.sky.material.uniforms, e.tier === "high" ? 128 : 64);
    n.environment = this.skyEnv.update(0, {
      force: true,
    });
    n.environmentIntensity = 0.6;
    this.light = skyState(0);
    await i("Sky");
    this.house = buildHouse(e);
    n.add(this.house.group);
    this.mergeStats = {
      house: mergeStatic(this.house.group),
    };
    await i("House");
    this.grounds = buildGrounds(e);
    n.add(this.grounds.group);
    this.mergeStats.grounds = mergeStatic(this.grounds.group);
    this.delta = buildDelta(e);
    n.add(this.delta.group);
    this.mergeStats.delta = mergeStatic(this.delta.group);
    {
      let w = HOUSE,
        k = {
          center: [0, 0],
          half: [w.x1 + 5, w.z1 + 5],
          radius: 4,
        };
      this.contacts = new THREE.Group();
      n.add(this.contacts);
      this.contacts.add(
        contactShadow({
          ...k,
          falloff: 38,
          strength: 0.5,
          y: 0.2,
        }),
        contactShadow({
          ...k,
          falloff: 26,
          strength: 0.42,
          y: PATIO.top + 0.05,
          area: [PATIO.x0, PATIO.x1, PATIO.z0, w.z0],
        }),
        contactShadow({
          ...k,
          falloff: 20,
          strength: 0.45,
          y: SPIDER_SITE.slab.top + 0.05,
          area: [SPIDER_SITE.slab.x0, w.x0, SPIDER_SITE.slab.z0, SPIDER_SITE.slab.z1],
        }),
        contactShadow({
          center: [FRONT_DOOR.x, w.z1 + 77],
          half: [90, 77],
          radius: 3,
          falloff: 16,
          strength: 0.45,
        }),
        contactShadow({
          center: [w.x1 + 90, -220],
          half: [45, 45],
          radius: 3,
          falloff: 14,
          strength: 0.5,
        }),
        contactShadow({
          center: [YARD.bucket[0], YARD.bucket[2]],
          half: [YARD.bucketR - 2.5, YARD.bucketR - 2.5],
          radius: YARD.bucketR - 2.5,
          falloff: 7,
          strength: 0.55,
        }),
      );
      this.contacts.children[5].userData.keep = true;
    }
    this.bucket = buildBucket(e, this.grounds.bulbs);
    n.add(this.bucket.group);
    this.landing = mosquitoLanding();
    this.landQuat = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(this.landing.n, new THREE.Vector3(0, 1, 0)), this.landing.n, new THREE.Vector3(0, 1, 0)),
    );
    await i("Grounds");
    this.hemi = new THREE.HemisphereLight(11055826, 4864556, 1.7);
    n.add(this.hemi);
    this.glow = new THREE.DirectionalLight(16752752, 1.3);
    this.glow.position.copy(this.light.sunDir).multiplyScalar(5e3);
    n.add(this.glow);
    let h = this.house.lights;
    this.practicals = [];
    let l = (w, k, A) => {
      let _ = new THREE.PointLight(16756848, k, A, 2);
      _.position.copy(w);
      n.add(_);
      this.practicals.push({
        l: _,
        base: k,
      });
      return _;
    };
    l(h.front, 9e4, 1100);
    l(h.back, 9e4, 1100);
    l(new THREE.Vector3(-310, 140, HOUSE.z1 + 60), 35e3, 600);
    l(new THREE.Vector3(-330, 140, HOUSE.z0 - 60), 35e3, 600);
    l(new THREE.Vector3(-560, 250, YARD.fenceZ + 80), 12e4, 1400);
    l(new THREE.Vector3(100, 250, YARD.fenceZ + 80), 12e4, 1400);
    this.key = new THREE.SpotLight(16773344, 4, 0, 0.45, 0.7, 0);
    this.key.castShadow = e.shadows;
    this.key.shadow.mapSize.setScalar(e.shadowSize);
    this.key.shadow.radius = 3;
    n.add(this.key, this.key.target);
    this.nest = buildNest();
    this.nest.position.set(NEST.pos[0], NEST.pos[1] - 1.7, NEST.pos[2]);
    this.nest.rotation.set(0.45, 0.5, -0.06);
    n.add(this.nest);
    this.nestFill = new THREE.PointLight(16757370, 5e3, 320, 2);
    this.nestFill.position.set(NEST.pos[0] + 120, NEST.pos[1] - 95, NEST.pos[2] - 60);
    n.add(this.nestFill);
    await i("Nest");
    this.spiderRoot = new THREE.Group();
    this.spiderRoot.position.set(0, SPIDER_SITE.slab.top, 0);
    n.add(this.spiderRoot);
    this.spider = new Recluse({
      scale: 0.8,
      shadows: e.shadows,
      seed: 4,
    });
    this.spider.addTo(this.spiderRoot);
    let c = SPIDER_SITE.anchor;
    this.spider.center.set(c[0], c[2]);
    this.spider.bounds = 4.5;
    this.spider.setPosition(c[0] - 2, c[2] + 1.5, 2.3);
    this.wasp = new Wasp({
      scale: 0.72,
      shadows: e.shadows,
    });
    this.wasp.addTo(n);
    this.wasp.wander = 0.7;
    this.wasp.face = new THREE.Vector3(...NEST.pos);
    this.waspHome = new THREE.Vector3();
    this.waspAnchor(0.2, this.waspHome);
    this.wasp.setHome(this.waspHome);
    this.colony3 = new WaspColony(n, this.nest, {
      mobile: e.light || e.low,
      scale: 0.72,
    });
    this.hero = new Mosquito({
      scale: 0.72,
      seed: 1,
      shadows: e.shadows,
    });
    this.hero.addTo(n);
    this.tick = new Tick({
      center: [TICK.pos[0], 0, TICK.pos[2]],
      radius: 0.6,
      speed: 0.2,
      scale: 1.35,
    });
    this.tick.update(0);
    n.add(this.tick.group);
    this.swarm = [];
    let u = seededRandom(17),
      [d, , p] = YARD.bucket,
      f = e.low ? 5 : e.mobile ? 7 : 9;
    for (let w = 0; w < f; w++) {
      let k = new Mosquito({
        scale: 0.55,
        seed: 10 + w,
      });
      k.addTo(n);
      let A = w < 6,
        _ = A
          ? new THREE.Vector3(d + (u() - 0.5) * 50, YARD.bucketH + 10 + u() * 30, p + (u() - 0.5) * 50)
          : new THREE.Vector3(-260 + u() * 220, 30 + u() * 50, -1150 - u() * 250);
      this.swarm.push({
        mq: k,
        base: _,
        seed: w * 3.7 + 1,
        amp: A ? 14 : 40,
      });
    }
    await i("Insects");
    this.engine.onDegrade((w) => {
      if (!(w < 3)) {
        for (let k of this.grounds.grass) k.mesh.count = Math.floor(k.mesh.count * 0.5);
        for (let k of this.swarm.splice(3)) k.mq.group.visible = false;
      }
    });
    let m = HOUSE.z0,
      b = PATIO.z0,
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
      /* The ants come up out of the entrance on top of the mound and walk down its side: the
         start of their path follows the mound's own surface (anthillHeight), from down in the
         throat, over the rim and down to the trail through the grass. */
      moundPath = (() => {
        let [w, , k] = ANTHILL_POS,
          [A, , _] = ANT_TRAIL[0],
          [q, , L] = ANT_TRAIL[1],
          G = Math.hypot(A - w, _ - k),
          on = (x, z) => [x, Math.max(0.15, anthillHeight(x, z, true)), z],
          O = [];
        for (let U of [0.2, 0.75, 1.15, 1.6, 2.2, 3, 4.2, 5.6, 7.2, 9, 11, 13]) O.push(on(w + ((A - w) * U) / G, k + ((_ - k) * U) / G));
        if (G > 15.5) O.push(on(A, _));
        let N = Math.hypot(q - A, L - _);
        for (let U of [3, 5.5]) O.push(on(A + ((q - A) * U) / N, _ + ((L - _) * U) / N));
        return O;
      })(),
      M = [
        ...moundPath,
        ...ANT_TRAIL.slice(1),
        [104.6, 1, b - 0.08],
        [104.8, 3, b - 0.05],
        [105.2, 4, b + 0.8],
        ...S,
        [172, 4.2, m - 0.6],
        [172.5, 6, m - 0.06],
        [173.2, 16, m - 0.06],
        [172.2, 28, m - 0.06],
        [173, 40, m - 0.06],
        [173.4, HOUSE.floor + 0.8, m - 0.06],
      ].map((w) => new THREE.Vector3(...w)),
      g = new THREE.CatmullRomCurve3(M, false, "centripetal"),
      T = (w, k) => {
        let A = THREE.MathUtils.clamp((w.z - (m - 1.5)) / 1.5, 0, 1) * THREE.MathUtils.clamp((w.y - 4) / 0.8 + 0.3, 0, 1),
          _ =
            THREE.MathUtils.clamp(1 - Math.abs(w.z - b) / 0.8, 0, 1) *
            THREE.MathUtils.clamp((w.y - 0.25) / 0.5, 0, 1) *
            THREE.MathUtils.clamp((4.1 - w.y) / 0.4, 0, 1),
          q = Math.max(A, _);
        return k.set(0, 1 - q, -q).normalize();
      };
    this.colony = new AntColony({
      scale: 1.6,
      count: Math.floor(280 * Math.max(0.55, e.density)),
      trail: {
        curve: g,
        normalAt: T,
        /* On the mound, stand each ant on the soil itself (after its sideways lane offset)
           and tilt it to the slope, so it climbs the throat and the dome instead of cutting
           through them. */
        surface: (w, k) => {
          let A = anthillHeight(w.x, w.z);
          if (A === null) return false;
          let _ = 0.12,
            q = anthillHeight(w.x + _, w.z, true),
            L = anthillHeight(w.x - _, w.z, true),
            z = anthillHeight(w.x, w.z + _, true),
            G = anthillHeight(w.x, w.z - _, true);
          w.y = Math.max(0.1, A);
          k.set(-(q - L) / (2 * _), 1, -(z - G) / (2 * _)).normalize();
          return true;
        },
      },
      shadows: e.shadows && !e.low,
      detail: e.low ? 0.6 : e.mobile ? 0.5 : 1,
      scouts: 10,
      nest: {
        length: 26,
        count: e.low ? 14 : 30,
      },
      scoutArea: {
        x: 120,
        z: -520,
        w: 50,
        d: 60,
        y: PATIO.top,
      },
    });
    n.add(this.colony.group);
    this._antShadows = this.colony.bodies.castShadow;
    let R = S.map((w) => new THREE.Vector3(...w).setY(PATIO.top + 0.01)),
      v = new THREE.CatmullRomCurve3(R, false, "centripetal"),
      E = new THREE.MeshStandardMaterial({
        color: 723208,
        roughness: 1,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
    this.cracks = new THREE.Group();
    n.add(this.cracks);
    this.cracks.add(new THREE.Mesh(crackStrip(v, 0.22, 400, u), E));
    for (let w = 0; w < 7; w++) {
      let k = v.getPointAt(0.08 + u() * 0.84),
        A = new THREE.CatmullRomCurve3([
          k,
          k.clone().add(new THREE.Vector3((u() - 0.5) * 6, 0, (u() - 0.5) * 6)),
          k.clone().add(new THREE.Vector3((u() - 0.5) * 16, 0, (u() - 0.5) * 16)),
        ]);
      this.cracks.add(new THREE.Mesh(crackStrip(A, 0.08, 60, u), E));
    }
    await i("Ants");
    this.motes = [
      new DustMotes({
        count: Math.floor(160 * e.density),
        box: [60, 30, 60],
        center: [c[0] - 10, 18, c[2]],
        color: 15260876,
        size: 0.05,
        opacity: 0.35,
        drift: 0.4,
      }),
      new DustMotes({
        count: Math.floor(160 * e.density),
        box: [120, 60, 120],
        center: [NEST.pos[0], NEST.pos[1] - 40, NEST.pos[2] - 40],
        color: 16763296,
        size: 0.12,
        opacity: 0.35,
        drift: 0.8,
      }),
      new DustMotes({
        count: Math.floor(260 * e.density),
        box: [400, 120, 400],
        center: [-150, 60, -1e3],
        color: 16767146,
        size: 0.35,
        opacity: 0.3,
        drift: 1.5,
      }),
      new DustMotes({
        count: 28,
        box: [220, 110, 420],
        center: [-860, 75, -230],
        color: 14086778,
        size: 1.5,
        opacity: 0.75,
        drift: 0.7,
        seed: 5,
      }),
      new DustMotes({
        count: Math.floor(90 * Math.max(0.6, e.density)),
        box: [3400, 140, 1700],
        center: [100, 80, 1350],
        color: 14086778,
        size: 3.2,
        opacity: 0.75,
        drift: 1.6,
        seed: 8,
      }),
    ];
    for (let w of this.motes) n.add(w.points);
    await this.bake; // its download runs alongside the build
    if (getLightBake()) {
      this.bakeStrength = {
        world: {
          value: 1,
        },
        bugs: {
          value: 0.7,
        },
      };
      let w = new Set(this.grounds.grass.map((k) => k.mesh));
      this.bakedMaterials =
        applyBakeToScene([this.house.group, this.grounds.group, this.nest, this.bucket.group, this.cracks], this.bakeStrength.world, {
          vertex: (k) => w.has(k),
        }) +
        applyBakeToScene(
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
          {
            vertex: () => true,
          },
        );
      for (let k of this.contacts.children) {
        if (!k.userData.keep) k.visible = false;
      }
    }
    this.windows = [];
    this.emissives = [];
    n.traverse((w) => {
      for (let k of Array.isArray(w.material) ? w.material : w.material ? [w.material] : []) {
        if (k.isShaderMaterial && k.uniforms?.lit && k.uniforms?.dusk) {
          if (!this.windows.some((A) => A.m === k))
            this.windows.push({
              m: k,
              lit: k.uniforms.lit.value > 0.5,
            });
        } else if (
          k.isMeshStandardMaterial &&
          k.emissiveIntensity > 1 &&
          k.emissive &&
          k.emissive.r + k.emissive.g + k.emissive.b > 0.5 &&
          !this.emissives.some((A) => A.m === k)
        )
          this.emissives.push({
            m: k,
            base: k.emissiveIntensity,
          });
      }
    });
    this.bulbBase = this.grounds.bulbMat.color.clone();
    this.nbBase = this.grounds.nbWin.color.clone();
    this.fireflies = [this.motes[3], this.motes[4]];
    this.air = new DuskAir(this, e);
    this.life = buildYardLife(this);
    this.settle();
    this.ready = true;
    await i("Done");
  }
  /* The last step of the build: the same scene, arranged so that a frame costs less to draw. */
  settle() {
    let { house, grounds, delta, bucket, nest, contacts, cracks, key } = this,
      named = new Set([house, grounds].flatMap((o) => Object.values(o)));
    for (let group of [house.group, grounds.group]) {
      let sets = [];
      group.traverse((o) => {
        if (o.isInstancedMesh && !named.has(o)) sets.push(o);
      });
      for (let set of sets) {
        let parts = splitInstances(set),
          i = grounds.grass.findIndex((k) => k.mesh === set);
        if (i >= 0) grounds.grass.splice(i, 1, ...parts.map((mesh) => ({ ...grounds.grass[i], mesh })));
      }
    }
    /* Webs and wings are single sheets. Seen-from-both-sides see-through materials are drawn twice
       by default (the backs, then the fronts) and set up again both times; once gives the same. */
    this.scene.traverse((o) => {
      for (let m of [].concat(o.material || [])) if (m.transparent && m.side === THREE.DoubleSide) m.forceSinglePass = true;
    });
    this.engine.unseen = new Unseen([house.group, grounds.group, delta.group, bucket.group, nest, contacts, cracks], key);
  }
  /* Whether any part of a ball around a point is in the picture, and more than a few pixels of it. */
  sees(x, y, z, radius) {
    let s = this._ball || (this._ball = new THREE.Sphere()),
      e = this.camera;
    s.center.set(x, y, z);
    s.radius = radius;
    return radius * e.projectionMatrix.elements[5] * this.engine.height > 16 * e.position.distanceTo(s.center) && this._view.intersectsSphere(s);
  }
  waspAnchor(t, e) {
    let n = NEST.pos,
      o = n[1] - 4,
      r = smoothstep(0.17, 0.225, t),
      a = smoothstep(0.33, 0.41, t),
      i = -2.6 + 2.1 * smoothstep(0.215, 0.33, t),
      h = 7.5,
      l = [n[0] - 30, n[1] - 50, n[2] - 140],
      c = [n[0] + h * Math.cos(i), o - 2.5 + Math.sin(t * 90) * 0.8, n[2] + h * Math.sin(i)],
      u = [n[0] + 120, n[1] - 140, n[2] - 420];
    for (let d = 0; d < 3; d++) e.setComponent(d, l[d] + (c[d] - l[d]) * r + (u[d] - c[d]) * a);
    return e;
  }
  setShift(t, e) {
    if (t !== this.shift.x || e !== this.shift.y) {
      this.shift.x = t;
      this.shift.y = e;
      this._shiftDirty = true;
    }
  }
  update(t, e, n, o, r = 1) {
    let a = this.engine;
    this._dt = t;
    let i = this.camera,
      h = this.path.sample(n, this.sample),
      l = h.params;
    {
      let U = portraitPull(l.pull ?? 1, a.width / a.height);
      if (U !== 1) {
        for (let N = 0; N < 3; N++) h.pos[N] = h.look[N] + (h.pos[N] - h.look[N]) * U;
        h.r *= U;
      }
      let N = l.tilt ? (portraitPull(2, a.width / a.height) - 1) * l.tilt : 0;
      if (N) {
        let j = h.look[0] - h.pos[0],
          P = h.look[1] - h.pos[1],
          V = h.look[2] - h.pos[2],
          Z = Math.hypot(j, V),
          st = Math.atan2(P, Z) + (N * Math.PI) / 180,
          ot = Math.hypot(j, P, V);
        h.look[1] = h.pos[1] + Math.sin(st) * ot;
        let at = (Math.cos(st) * ot) / (Z || 1);
        h.look[0] = h.pos[0] + j * at;
        h.look[2] = h.pos[2] + V * at;
      }
      let pn = l.pan ? (portraitPull(2, a.width / a.height) - 1) * l.pan : 0;
      if (pn) {
        let ang = (-pn * Math.PI) / 180,
          dx = h.look[0] - h.pos[0],
          dz = h.look[2] - h.pos[2];
        h.look[0] = h.pos[0] + dx * Math.cos(ang) + dz * Math.sin(ang);
        h.look[2] = h.pos[2] - dx * Math.sin(ang) + dz * Math.cos(ang);
      }
    }
    this.pointer.x = dampTo(this.pointer.x, o.x * r, 3, t);
    this.pointer.y = dampTo(this.pointer.y, o.y * r, 3, t);
    let c = loopWindow(n, 0.03, 0.065, 0.086, 0.106),
      u = this._track || (this._track = new THREE.Vector3());
    if (this.spider) {
      let U = SPIDER_SITE.anchor,
        N = a.width < a.height,
        j = N ? 1 : 0.8,
        P = N ? 3 : 1.6,
        V = (this.spider.position.x - U[0]) * j,
        Z = (this.spider.position.z - U[2]) * j;
      u.x = dampTo(u.x, V, P, t);
      u.z = dampTo(u.z, Z, P, t);
    }
    let d = this._look.fromArray(h.look);
    d.x += u.x * c;
    d.z += u.z * c;
    let p =
      this.inspect ||
      (this.inspect = {
        id: null,
        amt: 0,
        sx: 0,
        sy: 0,
        p: new THREE.Vector3(),
      });
    p.amt = dampTo(p.amt, p.id ? 1 : 0, 2.2, t);
    if (p.amt > 0.001) {
      if (p.id) this.bugPosition(p.id, n, p.p);
      d.lerp(p.p, 0.55 * p.amt);
    }
    i.position.fromArray(h.pos);
    i.position.x += u.x * c;
    i.position.z += u.z * c;
    i.up.set(0, 1, 0);
    i.lookAt(d);
    i.updateMatrix();
    this._r.setFromMatrixColumn(i.matrix, 0);
    this._u.setFromMatrixColumn(i.matrix, 1);
    cameraFeel.aim(i, d, h.r, t, o, r, this._r, this._u, a.quality.mobile, p.amt);
    let m = Math.min(40, Math.max(0.18, h.r * 0.035)),
      b = Math.min(0.3, this.shift.x * (l.shift ?? 1)) * (1 - p.amt) + p.sx * p.amt,
      S = this.shift.y * (1 - p.amt) + p.sy * p.amt,
      M = portraitFov(h.fov, a.width / a.height) * (1 - 0.14 * p.amt);
    if (
      Math.abs(i.fov - M) > 1e-4 ||
      Math.abs(i.near - m) > 1e-4 ||
      this._shiftDirty ||
      Math.abs(b - (this._shx ?? -1)) > 1e-4 ||
      Math.abs(S - (this._shy ?? -1)) > 1e-4
    ) {
      i.fov = M;
      i.near = m;
      i.far = 16e4;
      let U = a.width,
        N = a.height;
      this._shx = b;
      this._shy = S;
      if (b || S) i.setViewOffset(U, N, -b * U, S * N, U, N);
      else i.clearViewOffset();
      i.updateProjectionMatrix();
      this._shiftDirty = false;
    }
    i.updateMatrixWorld();
    (this._view || (this._view = new THREE.Frustum())).setFromProjectionMatrix((this._pv || (this._pv = new THREE.Matrix4())).multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse));
    lawnSnap.value.set(Math.round(i.position.x / 110) * 110, Math.round(i.position.z / 110) * 110);
    let g = h.r;
    if (c > 0 && this.spider) g += (i.position.distanceTo(this.spider.group.getWorldPosition(this._v2)) - g) * c;
    if (p.amt > 0.001) g += (i.position.distanceTo(p.p) - g) * p.amt;
    a.dof.focus = Math.max(g * 0.3, g - cameraFeel.pull * h.r * l.aperture);
    a.ao.radius = Math.min(60, Math.max(0.6, h.r * 0.06));
    this._moving = dampTo(this._moving ?? 0, this.moving ? 1 : 0, this.moving ? 6 : 1.6, t);
    a.dof.range = Math.max(0.05, h.r * l.aperture * (1 + 1.4 * this._moving) * cameraFeel.rangeMul);
    a.dof.maxBlur = a.quality.mobile ? 4 : 6.5;
    this._f.setFromMatrixColumn(i.matrixWorld, 2);
    this._r.setFromMatrixColumn(i.matrixWorld, 0);
    let T = this._v
        .set(0, 0, 0)
        .addScaledVector(this._r, -0.6)
        .add(this._v2.set(0, l.keyY ?? 0.85, 0))
        .addScaledVector(this._f, 0.45)
        .normalize(),
      R = h.r * 2.4;
    this.key.position.copy(d).addScaledVector(T, R);
    this.key.target.position.copy(d);
    this.key.target.updateMatrixWorld();
    webLighting.keyDir.value.subVectors(this.key.position, d).normalize();
    webLighting.glowDir.value.copy(this.glow.position).sub(this.glow.target.position).normalize();
    webLighting.viewH.value = this.engine.height * this.engine.pixelRatio;
    this.key.intensity = 3.6 * l.key;
    let v = skyState(l.tod ?? 1, this.light);
    this.applyTimeOfDay(v, i);
    let E = this.bakedMaterials && bakeUniforms.bakeOn.value > 0.5 ? (l.amb ?? 1) : 1;
    this.hemi.intensity = v.hemiI * E;
    this.scene.environmentIntensity = v.envI * E;
    a.renderer.toneMappingExposure = l.exposure * v.exposure * (1 + 0.5 * (E - 1)) * (window.__tmExposure || a.exposureScale || 1);
    let w = this.key.shadow.camera;
    w.near = R * 0.4;
    w.far = R * 3.5;
    this.key.shadow.bias = -4e-4;
    this.key.shadow.normalBias = h.r * 0.004;
    RIM_LIGHT.strength.value = l.rim;
    RIM_LIGHT.power.value = 3.2;
    let k = Math.min(t, 1 / 20) * (r ? 1 : 0.15),
      A = e,
      _ = (U, N) => {
        if (U.visible !== N) U.visible = N;
      },
      q = loopWindow(n, 0.9, 0.93, 0.2, 0.24) > 0;
    _(this.spider.group, q);
    _(this.spider.limbRoot, q);
    _(this.wasp.group, loopWindow(n, 0.14, 0.16, 0.42, 0.44) > 0);
    this.colony3.setVisible(loopWindow(n, 0.14, 0.16, 0.36, 0.38) > 0);
    let L = loopWindow(n, 0.33, 0.35, 0.6, 0.62) > 0;
    _(this.hero.group, L);
    for (let U of this.swarm) _(U.mq.group, L);
    let z = loopWindow(n, 0.36, 0.38, 0.52, 0.54) > 0;
    if (
      (_(this.tick.group, z),
      z && this.tick.update(A),
      _(this.colony.group, loopWindow(n, 0.55, 0.57, 0.76, 0.78) > 0),
      this.engine.quality.mobile && this._antShadows)
    ) {
      let U = h.r < 150 && n > 0.6 && n < 0.7;
      if (U !== this.colony.bodies.castShadow) this.colony.bodies.castShadow = this.colony.legs.castShadow = U;
    }
    /* the spider and the wasps on the comb live on the spot, so they only move while in the picture */
    if (q && (c > 0 || this.sees(SPIDER_SITE.anchor[0], SPIDER_SITE.slab.top, SPIDER_SITE.anchor[2], 24))) {
      let U = r && this._pointerActive ? this.pointerOn(SPIDER_SITE.slab.top) : null;
      this.spider.update(k, A, U, 1);
    }
    if (loopWindow(n, 0.14, 0.16, 0.42, 0.44) > 0) {
      this.waspAnchor(n, this.waspHome);
      this.wasp.home.copy(this.waspHome);
      if (e - (this._waspSeen ?? -10) > 0.5) {
        this.wasp.prevHome?.copy(this.waspHome);
        this.wasp.homeVel?.set(0, 0, 0);
      }
      this._waspSeen = e;
      let U = null;
      if (r && this._pointerActive) {
        this.ray.setFromCamera(this._pnd || this.pointer, i);
        let N = i.position.distanceTo(this.wasp.position);
        U = this._att.copy(this.ray.ray.direction).multiplyScalar(N).add(this.ray.ray.origin);
      }
      this.wasp.update(k, A, U, 1);
      if (loopWindow(n, 0.14, 0.16, 0.36, 0.38) > 0 && this.sees(...NEST.pos, 60)) this.colony3.update(k, A, r ? 1 : 0.15);
    }
    if (
      (r && this.grounds.cellar && loopWindow(n, 0.1, 0.115, 0.175, 0.2) > 0 && animateCellarSpider(this.grounds.cellar, A),
      loopWindow(n, 0.33, 0.35, 0.6, 0.62) > 0)
    ) {
      /* At the tick stop the mosquito does not hang in the frame: after a beat it flies on along
         its route and out of the picture, and waits ahead until the film catches it up. */
      let mqp = n;
      if (n > 0.44 && n < 0.5) {
        if (!this.moving && n > 0.452 && n < 0.466) {
          this._mqIdle = (this._mqIdle || 0) + k;
          if (this._mqIdle > 0.7) {
            this._mqV = Math.min(0.017, (this._mqV || 0) + 0.011 * k);
            this._mqA = Math.min(0.497, Math.max(this._mqA || n, n) + this._mqV * k);
          }
        } else this._mqIdle = 0;
        if (this._mqA > n) mqp = n + (this._mqA - n) * smoothstep(0.44, 0.452, n);
      } else {
        this._mqA = 0;
        this._mqV = 0;
        this._mqIdle = 0;
      }
      let U = mosquitoAt(mqp, this._mq || (this._mq = [0, 0, 0])),
        N = smoothstep(0.524, 0.536, n),
        j = smoothstep(0.512, 0.533, n),
        P = 1 - j * 0.9;
      this.hero.group.position.set(
        U[0] + (noise1d(A * 0.8, 3) * 0.5 + this.pointer.x * 0.5) * P,
        U[1] + (noise1d(A * 1.1, 4) * 0.35 + Math.sin(A * 2.4) * 0.08 + this.pointer.y * 0.3) * P,
        U[2] + noise1d(A * 0.7, 5) * 0.5 * P,
      );
      if (N > 0) this.hero.group.position.lerp(this.landing.pos, N);
      this.hero.update(k, A, 1, N, this.landQuat);
      i.updateMatrixWorld();
      i.matrixWorldInverse.copy(i.matrixWorld).invert();
      this.bucket.update(A, i);
      for (let V of this.swarm) {
        V.mq.group.position.set(
          V.base.x + noise1d(A * 0.35 + V.seed, 40 + V.seed) * V.amp,
          V.base.y + noise1d(A * 0.45 + V.seed, 50 + V.seed) * V.amp * 0.4,
          V.base.z + noise1d(A * 0.3 + V.seed, 60 + V.seed) * V.amp,
        );
        V.mq.update(k, A + V.seed, 1);
      }
    }
    if (loopWindow(n, 0.55, 0.57, 0.76, 0.78) > 0) {
      let U = r && this._pointerActive ? this.pointerOn(PATIO.top) : null;
      this.colony.update(k, A, U, 1);
    }
    for (let U of this.grounds.grass) U.uniforms.time.value = A;
    this.sky.material.uniforms.time.value = A;
    this.air.update(t * r, v);
    for (let U of this.motes) U.update(A, a.pixelRatio);
    this.delta.update(n, A);
    this.life.update(A, t, v, r);
    let G = l.trace,
      O = {
        foundation: [0, 0.45],
        openings: [0.25, 0.7],
        eaves: [0.45, 0.85],
        utility: [0.6, 1],
      };
    for (let [U, N] of Object.entries(this.house.traces)) {
      let [j, P] = O[U],
        V = smoothstep(j, P, G) * 1.05,
        Z = this.hoverGroup === U ? 1 : 0;
      for (let st of N) {
        let at = st.material.uniforms;
        at.reveal.value = V;
        at.time.value = A;
        at.hover.value += (Z - at.hover.value) * Math.min(1, t * 6);
        st.visible = V > 0.001;
      }
    }
    this.house.band.material.uniforms.reveal.value = smoothstep(0.1, 0.6, G);
    this.house.band.visible = G > 0.01;
    this.traceLevel = G;
  }
  applyTimeOfDay(t, e) {
    let n = this.engine,
      o = this.sky.material.uniforms;
    o.sunDir.value.copy(t.sunDir);
    o.tod.value = t.tod;
    o.stars.value = t.stars;
    let r = this.skyEnv.last;
    if ((this._envAge ?? 1) > 0.35 || Math.abs(t.tod - r) > 0.25)
      this.scene.environment = this.skyEnv.update(t.tod, {
        step: 0.03,
      });
    this._envAge = this.skyEnv.last !== r ? 0 : (this._envAge ?? 1) + (this._dt ?? 0.016);
    this.hemi.color.copy(t.hemiSky);
    this.hemi.groundColor.copy(t.hemiGround);
    this.glow.color.copy(t.sunCol);
    this.glow.intensity = t.sunI;
    this.glow.position.copy(t.sunDir).multiplyScalar(5e3);
    this.scene.fog.color.copy(t.fogCol);
    atmosphere.sun.x = t.sunDir.x;
    atmosphere.sun.y = t.sunDir.y;
    atmosphere.sun.z = t.sunDir.z;
    atmosphere.sunCol.x = t.hazeSunCol.r;
    atmosphere.sunCol.y = t.hazeSunCol.g;
    atmosphere.sunCol.z = t.hazeSunCol.b;
    atmosphere.params.x = t.hazeDensity;
    atmosphere.params.y = t.hazeFalloff;
    atmosphere.params.z = t.hazeLobe;
    atmosphere.params.w = 1;
    this.key.color.copy(t.keyCol);
    let a = t.lights;
    for (let u of this.practicals) u.l.intensity = u.base * a;
    for (let u of this.windows) {
      let d = u.m.uniforms;
      d.lit.value = u.lit ? 0.06 + 0.94 * a : 0.06;
      d.dusk.value = 1 + (1 - a) * 2.2;
    }
    for (let u of this.emissives) u.m.emissiveIntensity = u.base * (0.04 + 0.96 * a);
    this.grounds.bulbMat.color
      .copy(this.bulbBase)
      .multiplyScalar(0.06 + 0.94 * a)
      .add(this._glass || (this._glass = new THREE.Color(0.28, 0.27, 0.25)));
    this.grounds.nbWin.color.copy(this.nbBase).multiplyScalar(0.05 + 0.95 * a);
    this.grounds.streetLamp.value = smoothstep(0.85, 0.955, t.tod);
    for (let u of this.fireflies || []) u.uniforms.opacity.value = 0.75 * Math.max(0, (t.tod - 0.7) / 0.3);
    let i = this._sunW || (this._sunW = new THREE.Vector3()),
      h = this._v.setFromMatrixColumn(e.matrixWorld, 2).negate(),
      l = h.dot(t.sunDir);
    i.copy(t.sunDir).multiplyScalar(2e4).add(e.position).project(e);
    let c = Math.min(1, Math.max(0, (l - 0.15) / 0.45));
    n.shafts.x = i.x * 0.5 + 0.5;
    n.shafts.y = i.y * 0.5 + 0.5;
    n.shafts.strength = t.shafts * c * c * (3 - 2 * c);
    this.brightView = t.shafts * smoothstep(0.62, 0.9, l) * smoothstep(-0.4, -0.08, h.y);
    n.shafts.color.copy(t.sunCol).multiplyScalar(0.22);
    n.grade.warm = t.gradeWarm;
  }
  setPointer(t, e, n) {
    this._pnd = (this._pnd || new THREE.Vector2()).set(t, e);
    this._pointerActive = n;
  }
  pointerOn(t) {
    this.ray.setFromCamera(this._pnd || this.pointer, this.camera);
    this._plane.constant = -t;
    return this.ray.ray.intersectPlane(this._plane, this._att);
  }
  /* Where a creature is, for the camera to lean toward while its page is open. A colony gives the
     animal the ring was on, held where it was; the wasps give their nest. */
  bugPosition(t, e, n) {
    switch (t) {
      case "wasps":
        return n.set(NEST.pos[0], NEST.pos[1] - 4, NEST.pos[2]);
      case "larvae":
      case "ants":
        return n.copy(this.marks[t].spot);
    }
    return this.animalAt(t, 0, n);
  }
  animalCount(t) {
    if (t === "ants") return this.colony.ants.length;
    if (t === "wasps") return this.colony3.members.length + 1;
    if (t === "larvae") return this.bucket.larvae.count;
    return 1;
  }
  /* the middle of one animal's body, where it stands in this very frame */
  animalAt(t, e, n) {
    switch (t) {
      case "recluse":
        this.spider.group.getWorldPosition(n);
        n.y += 0.6;
        return n;
      case "cellar":
        return n.set(-611, 40.5, -338);
      case "funnel":
        return n.set(HOUSE.x0 + 11, 268.5, -414.3);
      case "mosquito":
        return this.hero.group.getWorldPosition(n);
      case "tick":
        return this.tick.root.getWorldPosition(n);
      case "wasps":
        return n.copy((this.colony3.members[e]?.w ?? this.wasp).position);
      case "larvae":
        this.bucket.larvae.getMatrixAt(e, this._mk);
        return n.set(0, -0.4, 0).applyMatrix4(this._mk);
      case "ants": {
        let o = this.colony.ants[e];
        return n.copy(o.pos).addScaledVector(o.up, 0.085 * this.colony.scale);
      }
    }
    return n;
  }
  /* How good a mark one animal of a colony is, lower is better, Infinity for no: it has to be in the
     clear part of the picture, and the closer to its middle the better, now and in two seconds. */
  markScore(t, e, n, o, r) {
    let a = this.animalAt(t, e, this._v2),
      i = 0;
    /* at the top of the wall an ant goes into the black gap under the siding */
    if (t === "ants" && a.y > HOUSE.floor - 3) return 1 / 0;
    if (t === "wasps") {
      let l = this.colony3.members[e]?.kind;
      if (l && !this.colony3.members[e].w.group.visible) return 1 / 0;
      /* the ones walking on the comb first; one in the air only if there is no other */
      i = l === "walk" ? 0 : l === "land" ? 1.5 : 3;
    }
    let h = a.distanceTo(this.camera.position),
      low = n > 760 ? o - 56 : r.bottom - 32,
      where = (l) => {
        l.project(this.camera);
        let c = (l.x * 0.5 + 0.5) * n,
          u = (-l.y * 0.5 + 0.5) * o;
        if (l.z > 1 || c < r.left + 32 || c > r.right - 32 || u < r.top + 8 || u > low) return 1 / 0;
        return Math.hypot((c * 2 - r.left - r.right) / (r.right - r.left), (u * 2 - r.top - r.bottom) / (r.bottom - r.top));
      },
      b = this.engine.dof;
    i += Math.min(1, Math.max(0, Math.abs(h - b.focus) / b.range - 0.6));
    if (t === "ants") {
      let l = this.colony.ants[e];
      if (l.range) i += 0.3;
      let c = this._v3.copy(l.pos).addScaledVector(l.fwd, l.speed * 2);
      i += Math.min(1.5, where(c));
    }
    return i + where(a);
  }
  /* One creature's mark, once a frame while the film rests on it. */
  follow(t, e, n, o, r, a) {
    let i = this.marks[t],
      h = this._v,
      c = false;
    if (i.at >= 0) {
      this.animalAt(t, i.at, h);
      this._v2.copy(h).project(this.camera);
      let u = (this._v2.x * 0.5 + 0.5) * n,
        d = (-this._v2.y * 0.5 + 0.5) * o;
      c = this._v2.z < 1 && inPicture(u, d, r) && !(t === "ants" && h.y > HOUSE.floor - 3);
      /* an ant at the end of the trail starts over at the other end: the ring doesn't go with it */
      if (i.shown && i.glide === 1 && h.distanceToSquared(i.spot) > 400) {
        h.copy(i.spot);
        c = false;
      }
    }
    if (i.fresh) {
      i.fresh = false;
      let u = false,
        d = null;
      for (let p of i.picks) {
        if (p.i < 0) continue;
        if (p.i === i.at) u = p.seen > 0.3;
        else if (p.seen > 0.6 && (!d || p.score < d.score)) d = p;
      }
      i.hidden = u ? 0 : i.hidden + MARK_LOOK;
      if (i.at < 0 || !c || i.hidden > MARK_PATIENCE) {
        if (d) {
          /* from one animal to the next: a glide, or with reduced motion a fade out and in */
          i.from.copy(i.spot);
          i.glide = i.shown && !reduceMotion ? 0 : 1;
          i.rest = i.shown && reduceMotion ? 0.6 : 0;
          i.at = d.i;
          i.hidden = 0;
          c = true;
          this.animalAt(t, i.at, h);
        } else i.at = -1;
      }
    }
    /* gone from the picture: a ring that is showing holds on for the moment it takes to find the next one */
    i.out = c ? 0 : i.out + e;
    i.shown = i.at >= 0 && (c || i.glide < 1 || (i.shown && i.out < MARK_LOOK * 1.5));
    if (i.rest > 0) {
      i.rest -= e;
      i.shown = false;
    }
    if (i.shown) {
      if (i.glide < 1) {
        i.glide = Math.min(1, i.glide + e / MARK_GLIDE);
        i.spot.lerpVectors(i.from, h, smoothstep(0, 1, i.glide));
      } else i.spot.copy(h);
      h.copy(i.spot).project(this.camera);
      a.x = (h.x * 0.5 + 0.5) * n;
      a.y = (-h.y * 0.5 + 0.5) * o;
    }
    a.moving = i.glide < 1;
    a.on = i.shown;
  }
  /* The animals worth asking about: the one the ring is on, and the best few others. */
  shortlist(t, e, n, o) {
    let r = this.marks[t].picks,
      a = this.marks[t].at,
      i = this.animalCount(t);
    for (let h of r) (h.i = -1), (h.score = 1 / 0);
    if (i === 1) {
      this._v2.copy(this.animalAt(t, 0, this._v2)).project(this.camera);
      if (this._v2.z < 1 && inPicture((this._v2.x * 0.5 + 0.5) * e, (-this._v2.y * 0.5 + 0.5) * n, o)) (r[0].i = 0), (r[0].score = 0);
    } else {
      if (a >= 0) (r[0].i = a), (r[0].score = -1);
      for (let h = 0; h < i; h++) {
        if (h === a) continue;
        let l = this.markScore(t, h, e, n, o),
          c = r.length;
        while (c > 0 && l < r[c - 1].score) c--;
        if (c === r.length || l === 1 / 0) continue;
        let u = r.pop();
        u.i = h;
        u.score = l;
        r.splice(c, 0, u);
      }
    }
    let h = CREATURE_REACH[t],
      l = Math.tan((this.camera.fov * Math.PI) / 360) * 2;
    for (let c of r) {
      if (c.i < 0) continue;
      let u = this.animalAt(t, c.i, this._v2),
        d = -this._v3.copy(u).applyMatrix4(this.camera.matrixWorldInverse).z;
      u.project(this.camera);
      c.slot = this.sight.add(u.x * 0.5 + 0.5, u.y * 0.5 + 0.5, d - h, (h * 0.3) / (l * d));
    }
  }
  projectBugs(t, e, n, o, r, a, i) {
    let h = false;
    if (!this.marks.recluse.live && !this.marks.cellar.live) this._recluseFar = !this.recluseClear(t, e);
    for (let l in CREATURE_STOPS) {
      let c = r[l] || (r[l] = { x: 0, y: 0, on: false, moving: false }),
        u = this.marks[l],
        d = CREATURE_STOPS[l].some((p) => Math.abs(n - p) < 0.004);
      if (d && Math.abs(n - 0.112) < 0.004) d = (l === "cellar") === this._recluseFar;
      c.on = false;
      u.live = d && o;
      if (!d) u.at = -1;
      if (!u.live) {
        u.shown = u.fresh = false;
        continue;
      }
      h = true;
      this.follow(l, i, t, e, a, c);
    }
    this._looked = (this._looked ?? 0) + i;
    if (h && this._looked >= MARK_LOOK && !this.sight.busy) {
      this._looked = 0;
      this.sight.begin();
      for (let l in this.marks) if (this.marks[l].live) this.shortlist(l, t, e, a);
      this.sight.ask(() => {
        for (let l in this.marks) {
          let c = this.marks[l];
          for (let u of c.picks) u.seen = u.i >= 0 && u.slot >= 0 ? this.sight.shares[u.slot] : 0;
          c.fresh = c.live;
        }
      });
    }
    return r;
  }
  /* the recluse, 6 cm from leg tip to leg tip: under 24 px it reads as grit on the slab, and on an
     upright phone it is down in the shade of the story text as well */
  recluseClear(t, e) {
    let n = this.animalAt("recluse", 0, this._v2).distanceTo(this.camera.position);
    return t > 760 && (6 * e) / (2 * Math.tan((this.camera.fov * Math.PI) / 360) * n) >= 24;
  }
  projectHotspots(t, e, n = []) {
    let o = this._v,
      r = this._v2;
    this.house.hotspots.forEach((a, i) => {
      let h = r.subVectors(this.camera.position, a.pos).dot(a.normal) > 0;
      o.copy(a.pos).project(this.camera);
      let l = n[i] || (n[i] = {});
      l.id = a.id;
      l.group = a.group;
      l.x = Math.min(t - 24, Math.max(24, (o.x * 0.5 + 0.5) * t));
      l.y = (-o.y * 0.5 + 0.5) * e;
      l.visible = h && o.z < 1 && Math.abs(o.x) < 0.95 && Math.abs(o.y) < 0.9;
    });
    return n;
  }
};
var wrap01 = (s) => s - Math.floor(s),
  loopDelta = (s, t) => {
    let e = wrap01(t - s);
    return e > 0.5 ? e - 1 : e;
  },
  ScrollJourney = class {
    constructor({ loopPx: t = 1e4, smoothTime: e = 0.2, maxLead: n = 0.045 } = {}) {
      this.loopPx = t;
      this.smoothTime = e;
      this.maxLead = n;
      this.target = 0;
      this.current = 0;
      this.velocity = 0;
      this.inertia = 0;
      this.tween = null;
      this.locked = false;
      this.mode = "smooth";
      this.stations = [];
      this.onCut = null;
      this.onDip = null;
      this._wheelAcc = 0;
      this.speedLimit = null;
      this.queueSeconds = 1.6;
      this.chase = 0;
      this.chaseVel = 0;
      this.stops = [];
      this.at = 0;
      this.durFor = null;
      this.moveFor = null;
      this.peek = 0.35;
      this._gate = false;
      this.tVel = 0;
      this._tPrev = 0;
      this.lean = 0;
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
        if (i < r) {
          r = i;
          o = a;
        }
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
      if (o && o.map && e === void 0 && Math.sign(n - o.target0) === Math.sign(o.to - o.target0) && Math.abs(n - o.target0) > Math.abs(o.to - o.target0)) {
        let u = this.moveFor(o.target0, n),
          d = u.map,
          p = this.target,
          f = 0,
          m = d.length - 1,
          b = d[m] > d[0];
        for (; m - f > 1; ) {
          let w = (f + m) >> 1;
          if (d[w] < p === b) f = w;
          else m = w;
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
        this.tween = {
          from: o.target0,
          target0: o.target0,
          to: n,
          t: M,
          dur: E,
          v0: 0,
          hermite: true,
          map: d,
        };
        return;
      }
      let r = this.target,
        a = this.moveFor && r !== n ? this.moveFor(r, n) : null,
        i = e ?? (a ? a.dur : this.durFor ? this.durFor(r, n) : 1.4),
        h = a ? 0 : o ? this._tweenVel() : this._touching ? 0 : this.velocity,
        l = Math.max(0.25, i),
        c = n - r;
      h = Math.sign(h) !== Math.sign(c) ? 0 : (Math.sign(c) * Math.min(Math.abs(h * l), Math.abs(c))) / l;
      /* Carry: the speed the picture has right now (a finger just let go, or a move turned back
         on itself) is kept and fades out while the new move eases in, so a fast flick is already
         travelling and a reversal brakes instead of hitting a wall. From rest it is zero. */
      let x = a ? this.tVel * FEEL.kickTau * (1 - Math.exp(-l / FEEL.kickTau)) : 0,
        y = FEEL.kickMax * Math.abs(c);
      x = Math.max(-y, Math.min(y, x));
      this.tween = {
        from: r,
        target0: r,
        to: n,
        t: 0,
        dur: l,
        v0: h * l,
        hermite: true,
        map: a?.map,
        carry: x,
        gain: c ? 1 - x / c : 1,
      };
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
      this.target = this.current = this.chase = this._tPrev = t;
      this.velocity = this.chaseVel = this.tVel = 0;
      this.tween = null;
      this.inertia = 0;
      if (this.stops.length) this.at = this.nearestStop(t);
    }
    get phase() {
      return wrap01(this.current);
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
        this.target += t / this.loopPx;
        this._clampLead();
      }
    }
    step(t) {
      if (this.stops.length) {
        if (this.locked || (this.tween && Math.sign(this.stopU(this.at) - this.current) === t)) return;
        this.goToStop(this.at + t);
        return;
      }
      if (!this.stations.length) return;
      let e = wrap01(this.mode === "stations" ? this.current : this.target),
        n = this.stations,
        o = null;
      for (let a of n) {
        let i = wrap01(a - e);
        if (t < 0) i = wrap01(e - a);
        if (!(i < 0.004) && (o === null || i < o)) o = i;
      }
      if (o === null) return;
      let r = (this.mode === "stations" ? this.current : this.target) + t * o;
      if (this.mode === "stations") this.cutTo(r);
      else this.travelTo(r, Math.min(1.6, 0.6 + o * 6));
    }
    travelTo(t, e = 1.6) {
      if (this.mode === "stations") {
        this.cutTo(t);
        return;
      }
      this.inertia = 0;
      this.tween = {
        from: this.target,
        to: t,
        t: 0,
        dur: e,
      };
    }
    goToPhase(t) {
      let e = this.target + loopDelta(this.target, t),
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
      this.tween = null;
      this.inertia = 0;
      this.target = this.current = this.chase = this._tPrev = t;
      this.velocity = this.chaseVel = this.tVel = 0;
      this.onCut?.();
    }
    touchStart() {
      if (((this.inertia = 0), (this._touching = true), this.stops.length)) {
        this._drag = {
          px: 0,
          base: this.at,
          moving: !!this.tween,
        };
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
            (e.dir !== o && ((e.dir = o), (e.mv = this.moveFor ? this.moveFor(this.stopU(e.base), this.stopU(e.base + o)) : null)), (this.tween = null), e.mv)
          ) {
            let i = e.mv.map,
              l = Math.min(0.35, 0.45 / Math.max(1, e.mv.dur)) * a * (i.length - 1),
              c = Math.min(i.length - 2, Math.floor(l));
            this.target = i[c] + (i[c + 1] - i[c]) * (l - c);
          } else this.target = this.stopU(e.base) + (this.stopU(e.base + o) - this.stopU(e.base)) * this.peek * a;
          return;
        }
        this.target += t / this.loopPx;
        this._clampLead();
      }
    }
    touchEnd(t) {
      if (((this._touching = false), this.stops.length && this._drag)) {
        let n = this._drag;
        if (((this._drag = null), this.locked)) return;
        let o = t,
          r = this.viewH || 800,
          a = Math.abs(n.px) > r * 0.08 ? Math.sign(n.px) : Math.abs(o) > 220 && (n.px === 0 || Math.sign(o) === Math.sign(n.px)) ? Math.sign(o) : 0;
        if (a) this.step(a);
        else if (!n.moving) this.goToStop(n.base, 0.5);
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
      if (n > 180 || (r && r !== this._wDir)) {
        this._gate = false;
        this._wAcc = 0;
        this._wPeak = 0;
      } else if (this._gate && o > 12 && o > (this._wMin ?? 0) * 2.5 && e - (this._wFired ?? 0) > 280) {
        this._gate = false;
        this._wAcc = 0;
      }
      this._wLast = e;
      if (r) this._wDir = r;
      this._wMin = this._gate ? Math.min(this._wMin ?? o, o) : o;
      if (!this._gate) {
        this._wAcc = (this._wAcc || 0) + t;
        if (Math.abs(this._wAcc) >= 24) {
          this._gate = true;
          this._wFired = e;
          this._wMin = o;
          this.step(Math.sign(this._wAcc));
        }
      }
    }
    _stationWheel(t) {
      if (((this._wheelAcc += t), Math.abs(this._wheelAcc) > 60)) {
        let e = Math.sign(this._wheelAcc);
        this._wheelAcc = 0;
        this.step(e);
      }
    }
    _clampLead() {
      if (this.speedLimit) {
        let e = Math.min(this.maxLead, Math.max(0.004, this.speedLimit(this.chase) * this.queueSeconds)),
          n = this.target - this.chase;
        if (n > e) this.target = this.chase + e;
        if (n < -e) this.target = this.chase - e;
        return;
      }
      let t = this.target - this.current;
      if (t > this.maxLead) this.target = this.current + this.maxLead;
      if (t < -this.maxLead) this.target = this.current - this.maxLead;
    }
    _advanceChase(t) {
      if (!this.speedLimit || this.tween || this.mode === "stations" || this.stops.length) {
        this.chase = this.target;
        this.chaseVel = 0;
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
        if ((this.target - i) * n <= 0) {
          this.chase = this.target;
          this.chaseVel = 0;
        } else this.chase = i;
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
            if (l.carry && c < 1) p = l.from + (p - l.from) * l.gain + (l.carry * (1 - Math.exp((-c * l.dur) / FEEL.kickTau))) / (1 - Math.exp(-l.dur / FEEL.kickTau));
          }
          this.target = p + l.v0 * u;
        } else {
          let u = c < 0.5 ? 4 * c ** 3 : 1 - (-2 * c + 2) ** 3 / 2;
          this.target = l.from + (l.to - l.from) * u;
        }
        if (l.t >= 1) this.tween = null;
      }
      if (t > 0) this.tVel += ((this.target - this._tPrev) / t - this.tVel) * (1 - Math.exp(-t / 0.05));
      this._tPrev = this.target;
      if (
        (this.inertia &&
          ((this.target += this.inertia * t), (this.inertia *= Math.exp(-t / 0.33)), Math.abs(this.inertia) < 1e-5 && (this.inertia = 0), this._clampLead()),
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
        this._tPrev -= l;
        if (((this.current -= l), (this.target -= l), (this.chase -= l), this.tween)) {
          let c = this.tween;
          c.from -= l;
          c.to -= l;
          if (c.target0 !== void 0) c.target0 -= l;
          if (c.map) c.map = c.map.map((u) => u - l);
        }
        this.at -= l * this.stops.length;
      }
      return this.phase;
    }
    attach(t, { isBlocked: e = () => false } = {}) {
      let o = (c) => {
        // a pinch on a trackpad (or Ctrl + wheel) is the browser's zoom, not film travel
        if (e(c) || c.ctrlKey) return;
        c.preventDefault();
        let u = c.deltaY;
        if (c.deltaMode === 1) u *= 16;
        else if (c.deltaMode === 2) u *= window.innerHeight;
        if (Math.abs(c.deltaX) > Math.abs(u) * 1.5) u = c.deltaX;
        this.scrollBy(u);
      };
      window.addEventListener("wheel", o, {
        passive: false,
      });
      let r = 0,
        a = 0,
        i = 0,
        h = false,
        x = 0;
      t.addEventListener("pointerdown", (c) => {
        if (!(c.pointerType === "mouse" || e(c))) {
          h = true;
          x = c.clientX;
          r = c.clientY;
          a = performance.now();
          i = 0;
          this.touchStart();
        }
      });
      window.addEventListener(
        "pointermove",
        (c) => {
          if (!h || c.pointerType === "mouse") return;
          let u = performance.now(),
            d = (r - c.clientY) * 1.6,
            p = Math.max(1, u - a);
          i = 0.75 * i + 0.25 * (d / p) * 1e3;
          r = c.clientY;
          a = u;
          this.lean = Math.max(-1, Math.min(1, (c.clientX - x) / (window.innerWidth * FEEL.touchSpan)));
          this.touchMove(d);
        },
        {
          passive: true,
        },
      );
      let l = () => {
        if (h) {
          h = false;
          this.lean = 0;
          this.touchEnd(performance.now() - a > 80 ? 0 : i);
        }
      };
      window.addEventListener("pointerup", l);
      window.addEventListener("pointercancel", l);
      window.addEventListener("keydown", (c) => {
        if (e(c) || c.altKey || c.ctrlKey || c.metaKey) return;
        let u = (c.target && c.target.tagName) || "";
        if (/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(u) && (c.key === " " || c.key === "Enter")) return;
        let d = c.key;
        if (d === "ArrowDown" || d === "PageDown" || (d === " " && !c.shiftKey)) {
          c.preventDefault();
          this.step(1);
        } else if (d === "ArrowUp" || d === "PageUp" || (d === " " && c.shiftKey)) {
          c.preventDefault();
          this.step(-1);
        } else if (d === "Home" || d === "End") {
          c.preventDefault();
          let p = this.stops.length ? this.stops : this.stations;
          this.goToPhase(p[d === "End" ? p.length - 1 : 0] ?? 0);
        }
      });
    }
  };
var FIELD_GUIDE = {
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
  FIELD_IDS = Object.keys(FIELD_GUIDE),
  FIELD_KEY = "asp-fieldguide";
function loadFound() {
  try {
    return new Set(JSON.parse(localStorage.getItem(FIELD_KEY) || "[]").filter((s) => FIELD_GUIDE[s]));
  } catch {
    return new Set();
  }
}
function saveFound(s) {
  try {
    localStorage.setItem(FIELD_KEY, JSON.stringify([...s]));
  } catch {}
}
/* The bug buttons. Each creature gets a small ring on it and a tag ("What's this?", or its name
   once found) that sits in the clear middle of the screen, away from the header, the story text
   and the scene list, with a hairline back to the creature when the tag has to move off it.
   With a mouse, pointing at it shows the hover card and moving away hides it; with a finger, a
   tap opens the field guide sheet. */
var lastPointer = "mouse";
document.addEventListener("pointerdown", (s) => (lastPointer = s.pointerType || "mouse"), { capture: true, passive: true });
function setupFieldGuide({ open: s }) {
  let t = selectOne("#glints"),
    e = selectOne("#fieldCount"),
    n = loadFound(),
    o = {};
  for (let i of FIELD_IDS) {
    let h = document.createElement("button");
    h.type = "button";
    h.className = "glint";
    h.dataset.bug = i;
    h.tabIndex = -1;
    h.setAttribute("aria-hidden", "true");
    h.innerHTML = `<span class="glint-lead" aria-hidden="true"></span><span class="glint-ring" aria-hidden="true"><i></i></span><span class="glint-tag" aria-hidden="true"><span class="glint-q">What’s this?</span><span class="glint-name">${FIELD_GUIDE[i][0]}</span></span><span class="sr">Identify: ${FIELD_GUIDE[i][0]}</span>`;
    h.addEventListener("pointerenter", (l) => {
      if (l.pointerType === "mouse") showPeek("bug", i, h.querySelector(".glint-tag"), h, mark(i));
    });
    h.addEventListener("pointerleave", (l) => {
      if (l.pointerType === "mouse") hidePeekSoon(h);
    });
    h.addEventListener("focus", () => {
      if (document.documentElement.classList.contains("kbd")) showPeek("bug", i, h.querySelector(".glint-tag"), h, mark(i));
    });
    h.addEventListener("blur", () => hidePeekSoon(h));
    /* the one-time confirmation ring is cleared once it has played */
    h.addEventListener("animationend", (l) => {
      if (l.animationName === "glintPing") h.classList.remove("ping");
    });
    h.addEventListener("click", (l) => {
      /* a mouse only ever hovers; a tap (or Enter on the keyboard) opens the field guide */
      if (l.detail > 0 && lastPointer === "mouse") return;
      hidePeek();
      a(i);
    });
    t.appendChild(h);
    o[i] = h;
  }
  /* the scene list carries the count too: a small ring by each scene for every creature that can be
     tagged there, filled in once it is found, so the list also says where the missing ones are */
  let pips = {};
  for (let i of FIELD_IDS) {
    let h = hudButtons[chapterAt(CREATURE_STOPS[i][CREATURE_STOPS[i].length - 1])],
      l = h.querySelector(".pips");
    if (!l) {
      l = document.createElement("span");
      l.className = "pips";
      l.setAttribute("aria-hidden", "true");
      h.appendChild(l);
    }
    pips[i] = l.appendChild(document.createElement("i"));
  }
  let r = () => {
    e.querySelector("b").textContent = String(n.size);
    e.setAttribute("aria-label", `Pests found: ${n.size} of ${FIELD_IDS.length}. Tap the tag on a creature to identify it.`);
    e.classList.toggle("done", n.size === FIELD_IDS.length);
    e.hidden = false;
    for (let i of FIELD_IDS) {
      o[i].classList.toggle("found", n.has(i));
      pips[i].classList.toggle("got", n.has(i));
    }
  };
  r();
  function mark(i) {
    let h = !n.has(i);
    n.add(i);
    saveFound(n);
    r();
    if (h) {
      /* a first find: one ring opens out from the creature and the count rolls to its new number */
      o[i].classList.add("ping");
      e.classList.remove("tick");
      void e.offsetWidth;
      e.classList.add("tick");
      openHud(3200);
    }
    return h && n.size === FIELD_IDS.length;
  }
  function a(i) {
    let h = mark(i);
    s(i, {
      all: h || n.size === FIELD_IDS.length,
    });
  }
  e.addEventListener("click", () =>
    s(null, {
      all: n.size === FIELD_IDS.length,
      list: true,
    }),
  );
  return {
    found: n,
    update(dt, i, safe) {
      let ease = 1 - Math.exp(-dt * 9),
        before = null;
      for (let h of FIELD_IDS) {
        let l = o[h],
          c = i[h],
          u = !!(c && c.on);
        if (u !== l._on) {
          l._on = u;
          l.classList.toggle("on", u);
          l.tabIndex = u ? 0 : -1;
          l.setAttribute("aria-hidden", String(!u));
          if (!u && peekOwner === l) hidePeek();
        }
        if (!u) {
          l._seen = false;
          continue;
        }
        let first = !l._seen;
        if (first) {
          l._seen = true;
          l._sure = 0;
          l._side = 0;
        }
        /* the ring is where the animal is in this very frame; only the tag beside it eases along */
        l._x = c.x;
        l._y = c.y;
        /* the reticle closes in once it has been on one animal for a moment, and opens to move on */
        l._sure = c.moving ? 0 : l._sure + dt;
        if (l._sure > 0.3 !== !!l._lock) l.classList.toggle("lock", (l._lock = l._sure > 0.3));
        /* where the tag goes: beside the creature on the side facing the middle of the clear
           area, then pulled inside that area; it changes sides only when the creature is well past
           the middle, and keeps out of the way of another tag in the same picture */
        let tag = l._tagSize || (l._tagSize = [l.querySelector(".glint-tag").offsetWidth || 120, 32]),
          hw = tag[0] / 2 + 8,
          hh = tag[1] / 2 + 8,
          mid = (safe.left + safe.right) / 2 - l._x;
        if (!l._side || mid * l._side < -48) l._side = mid > 0 ? 1 : -1;
        let place = (side) => Math.min(Math.max(l._x + side * (56 + tag[0] / 2), safe.left + hw), Math.max(safe.left + hw, safe.right - hw)),
          tx = place(l._side),
          ty = Math.min(Math.max(l._y - 64 + ((safe.top + safe.bottom) / 2 - l._y) * 0.25, safe.top + hh), Math.max(safe.top + hh, safe.bottom - hh));
        if (before && l._side === before._side && Math.abs(ty - before._ty) < 96) tx = place((l._side = -l._side));
        if (before && Math.abs(tx - before._x) < hw + 28 && Math.abs(ty - before._y) < 52) ty = before._y + 52;
        before = l;
        if (first) {
          l._tx = tx;
          l._ty = ty;
        } else if (peekOwner !== l) {
          /* under the pointer the tag stays put, so it can't walk out from under it */
          l._tx += (tx - l._tx) * ease;
          l._ty += (ty - l._ty) * ease;
        }
        let dx = l._tx - l._x,
          dy = l._ty - l._y,
          d = Math.hypot(dx, dy),
          lead = Math.max(0, d - Math.min(tag[0] / 2, Math.abs(dx) > 1 ? (tag[0] / 2) * (d / Math.abs(dx)) : 1e3, Math.abs(dy) > 1 ? (tag[1] / 2) * (d / Math.abs(dy)) : 1e3) - 26);
        l.style.transform = `translate3d(${l._x.toFixed(1)}px, ${l._y.toFixed(1)}px, 0)`;
        l.style.setProperty("--tx", `${dx.toFixed(1)}px`);
        l.style.setProperty("--ty", `${dy.toFixed(1)}px`);
        l.style.setProperty("--lead", `${lead.toFixed(1)}px`);
        l.style.setProperty("--ang", `${Math.atan2(dy, dx).toFixed(4)}rad`);
      }
    },
    refreshSizes() {
      for (let h of FIELD_IDS) o[h]._tagSize = null;
    },
  };
}
/* The hover card (computers): one card shared by the bug tags and the red spots on the house.
   It sits beside whatever it describes, on whichever side has room, kept inside the screen
   below the header; it stays while the pointer is on the tag or on the card itself. */
var peekEl = null,
  peekOwner = null,
  peekAnchor = null,
  peekHideTimer = 0,
  peekKey = "";
function fillPeek(kind, id, finale) {
  let e = peekEl,
    body = e.querySelector(".peek-body");
  body.textContent = "";
  let add = (tag, cls, text) => {
    let n = document.createElement(tag);
    if (cls) n.className = cls;
    n.textContent = text;
    body.appendChild(n);
  };
  if (kind === "bug") {
    let [name, sci, why, where, what] = FIELD_GUIDE[id];
    e.querySelector(".peek-label").textContent = `Field guide · ${(fieldGuide?.found?.size ?? 0)} of ${FIELD_IDS.length} found`;
    e.querySelector(".peek-h").textContent = name;
    e.querySelector(".peek-sci").textContent = sci;
    e.querySelector(".peek-sci").hidden = false;
    add("h3", "peek-sub", "Why it matters");
    add("p", null, why);
    add("h3", "peek-sub", "Where it hides");
    add("p", null, where);
    add("h3", "peek-sub", id === "mosquito" || id === "larvae" ? "What helps" : "What we do");
    add("p", null, what);
    if (finale) {
      add("p", "peek-finale-h", "You found them all.");
      add("p", "peek-finale", "We find them for a living.");
    }
  } else {
    let [title, why, how] = HOTSPOT_INFO[id];
    e.querySelector(".peek-label").textContent = "Where we treat";
    e.querySelector(".peek-h").textContent = title;
    e.querySelector(".peek-sci").hidden = true;
    add("h3", "peek-sub", "Why it matters");
    add("p", null, why);
    if (how) {
      add("h3", "peek-sub", "What we do");
      add("p", null, how);
    }
  }
}
function showPeek(kind, id, anchor, owner, finale = false) {
  peekEl ||= selectOne("#peek");
  if (!peekEl) return;
  clearTimeout(peekHideTimer);
  let key = kind + ":" + id;
  if (key !== peekKey) {
    fillPeek(kind, id, finale);
    peekKey = key;
  }
  peekOwner = owner;
  peekAnchor = anchor;
  peekEl.hidden = false;
  peekEl._box = null;
  placePeek(true);
  document.documentElement.classList.add("peek-open");
  requestAnimationFrame(() => peekEl.classList.add("on"));
}
function hidePeek() {
  clearTimeout(peekHideTimer);
  if (!peekEl || peekEl.hidden) return;
  let was = peekOwner;
  peekEl.classList.remove("on");
  document.documentElement.classList.remove("peek-open");
  peekOwner = peekAnchor = null;
  peekKey = "";
  peekEl.hidden = true;
  if (was && was.classList.contains("hs")) setActiveHotspot(null);
}
function hidePeekSoon(owner) {
  if (owner && owner !== peekOwner) return;
  clearTimeout(peekHideTimer);
  peekHideTimer = setTimeout(() => {
    if (peekEl && (peekEl.matches(":hover") || peekEl.contains(document.activeElement))) return;
    if (peekOwner && (peekOwner.matches(":hover") || peekOwner === document.activeElement)) return;
    hidePeek();
  }, 160);
}
function placePeek(force = false) {
  if (!peekEl || peekEl.hidden || !peekAnchor) return;
  let r = peekAnchor.getBoundingClientRect();
  if (!r.width && !r.height) return hidePeek();
  let key = `${Math.round(r.left)},${Math.round(r.top)}`;
  if (!force && key === peekEl._at) return;
  peekEl._at = key;
  let W = window.innerWidth,
    H = window.innerHeight,
    box = peekEl._box || (peekEl._box = [peekEl.offsetWidth, peekEl.offsetHeight]),
    top = navHpx + 16,
    gap = 16,
    x = r.right + gap,
    side = "right";
  if (x + box[0] > W - 16) {
    x = r.left - gap - box[0];
    side = "left";
  }
  if (x < 16) {
    x = Math.min(Math.max(16, r.left + r.width / 2 - box[0] / 2), W - 16 - box[0]);
    side = "below";
  }
  let y = side === "below" ? r.bottom + gap : r.top + r.height / 2 - box[1] / 2;
  if (side === "below" && y + box[1] > H - 16) y = r.top - gap - box[1];
  y = Math.min(Math.max(top, y), Math.max(top, H - 16 - box[1]));
  peekEl.dataset.side = side;
  peekEl.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
}
function fillBugCard(s, t, { all: e = false, found: n = new Set() } = {}) {
  let o = s.querySelector(".bug-h"),
    r = s.querySelector(".bug-sci"),
    a = s.querySelector(".bug-body"),
    i = s.querySelector(".bug-req");
  a.textContent = "";
  let h = (c, u, d) => {
    let p = document.createElement(c);
    if (u) p.className = u;
    p.textContent = d;
    a.appendChild(p);
    return p;
  };
  if (t) {
    let [c, u, d, p, f, m] = FIELD_GUIDE[t];
    o.textContent = c;
    r.textContent = u;
    r.hidden = false;
    h("h3", "panel-sub", "Why it matters");
    h("p", null, d);
    h("h3", "panel-sub", "Where it hides");
    h("p", null, p);
    h("h3", "panel-sub", t === "mosquito" || t === "larvae" ? "What helps" : "What we do");
    h("p", null, f);
    i.dataset.service = m;
  } else {
    o.textContent = "Field guide";
    r.hidden = true;
    h("p", "panel-lede", "Everything living around this house can be identified. Look for the \u201CWhat\u2019s this?\u201D tag when the camera settles on a shot.");
    i.dataset.service = "Not sure";
  }
  if (e) {
    let c = h("div", "bug-finale", ""),
      u = document.createElement("p");
    u.className = "bug-finale-h";
    u.textContent = "You found them all.";
    let d = document.createElement("p");
    d.textContent = "We find them for a living.";
    c.append(u, d);
  }
  let l = h("ol", "bug-list", "");
  for (let c of FIELD_IDS) {
    let u = document.createElement("li");
    u.className = n.has(c) ? "got" : "";
    u.textContent = n.has(c) ? FIELD_GUIDE[c][0] : "Not found yet";
    if (c === t) u.classList.add("here");
    l.appendChild(u);
  }
}
var selectOne = (s, t = document) => t.querySelector(s),
  selectAll = (s, t = document) => Array.from(t.querySelectorAll(s)),
  HOTSPOT_INFO = {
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
  drawerOpen = false,
  lastFocus = null,
  onDrawer = () => {},
  isDrawerOpen = () => drawerOpen;
function setupUi({ onMotionChange: s, onDrawer: t } = {}) {
  onDrawer = t || onDrawer;
  setupLogo();
  setupPanelLinks();
  setupPeek();
  setupSheetDrag();
  setupMotionToggle(s);
}
function showFallback() {
  document.documentElement.classList.add("no-webgl");
  let s = selectOne("#drawer");
  s.hidden = false;
  s.removeAttribute("role");
  s.removeAttribute("aria-modal");
  selectAll(".beat").forEach((t) => t.removeAttribute("inert"));
  selectOne("#loader").classList.add("done");
}
function setupLogo() {}
function openDrawer() {
  let s = selectOne("#drawer"),
    t = selectOne("#drawerBackdrop");
  if (!drawerOpen) {
    lastFocus = document.activeElement;
    s.hidden = false;
    t.hidden = false;
    for (let e of [selectOne("#top"), selectOne("#hud"), selectOne("#hotspots"), selectOne("#glints"), selectOne(".site-header"), selectOne(".skip")])
      e?.setAttribute("inert", "");
    requestAnimationFrame(() => {
      s.classList.add("on");
      t.classList.add("on");
    });
    drawerOpen = true;
    onDrawer(true);
  }
}
var onBug = () => {};
function setOnBug(s) {
  onBug = s;
}
function openBug(s, { all: t = false, found: e } = {}) {
  openDrawer();
  let n = selectOne("#bug");
  fillBugCard(n, s, {
    all: t,
    found: e,
  });
  n.hidden = false;
  selectOne("#drawerBody").scrollTop = 0;
  selectOne("#drawer").scrollTop = 0;
  setBugMode(s);
  requestAnimationFrame(() =>
    n.focus({
      preventScroll: true,
    }),
  );
}
function openSpot(id) {
  openDrawer();
  let n = selectOne("#spot"),
    [title, why, how] = HOTSPOT_INFO[id];
  selectOne("#bug").hidden = true;
  selectOne("#drawerTitle").textContent = "Where we treat";
  document.documentElement.classList.add("spot-open");
  n.querySelector(".panel-h").textContent = title;
  n.querySelector(".spot-why").textContent = why;
  n.querySelector(".spot-how").textContent = how || "";
  n.hidden = false;
  selectOne("#drawerBody").scrollTop = 0;
  setSheetShort(false);
  selectOne("#drawer").classList.add("bug-mode");
  selectOne("#drawerBackdrop").classList.add("bug-mode");
  requestAnimationFrame(() => n.focus({ preventScroll: true }));
}
function setBugMode(s) {
  selectOne("#spot").hidden = true;
  selectOne("#drawerTitle").textContent = "Field guide";
  document.documentElement.classList.remove("spot-open");
  setSheetShort(false);
  let t = s != null;
  selectOne("#drawer").classList.toggle("bug-mode", t);
  selectOne("#drawerBackdrop").classList.toggle("bug-mode", t);
  if (!t) selectOne("#bug").hidden = true;
  onBug(t ? s : null);
}
function closeDrawer() {
  if (!drawerOpen) return;
  let s = selectOne("#drawer"),
    t = selectOne("#drawerBackdrop");
  s.classList.remove("on");
  t.classList.remove("on");
  for (let e of [selectOne("#top"), selectOne("#hud"), selectOne("#hotspots"), selectOne("#glints"), selectOne(".site-header"), selectOne(".skip")])
    e?.removeAttribute("inert");
  onBug(null);
  if (activeHotspot) setActiveHotspot(null);
  document.documentElement.classList.remove("spot-open");
  drawerOpen = false;
  onDrawer(false);
  setTimeout(() => {
    if (!drawerOpen) {
      selectOne("#spot").hidden = true;
      setSheetShort(false);
    }
  }, 450);
  setTimeout(() => {
    if (!drawerOpen) {
      s.hidden = true;
      t.hidden = true;
    }
  }, 450);
  try {
    history.replaceState(null, "", location.pathname + location.search);
  } catch {}
  (lastFocus && document.contains(lastFocus) ? lastFocus : null)?.focus({
    preventScroll: true,
  });
}
/* Phones: the field guide sheet has two heights. It opens full; a swipe down on its top edge
   (the grab bar, the title row or the heading) folds it to a short view with just the name and
   its buttons, a swipe up opens it again, and a swipe down from the short view closes it. */
var sheetShort = false;
function sheetMode() {
  let d = selectOne("#drawer");
  return d && d.classList.contains("bug-mode") && window.innerWidth <= 760 && window.innerHeight > window.innerWidth * 0.9;
}
function setSheetShort(v) {
  sheetShort = !!v;
  let d = selectOne("#drawer");
  if (!d) return;
  if (sheetShort) {
    selectOne("#drawerBody").scrollTop = 0;
    let p = d.querySelector(".panel:not([hidden])"),
      h = p && ([...p.querySelectorAll(".bug-sci, .panel-h")].filter((e) => !e.hidden).pop() || null);
    d.style.setProperty("--peek-h", `${h ? Math.round(h.getBoundingClientRect().bottom - d.getBoundingClientRect().top + 24) : 160}px`);
  }
  d.classList.toggle("short", sheetShort);
  selectOne("#drawerBackdrop")?.classList.toggle("short", sheetShort);
  if (world?.inspect && sheetMode()) world.inspect.sy = sheetShort ? 0.12 : 0.3;
}
function setupSheetDrag() {
  let d = selectOne("#drawer"),
    y0 = 0,
    t0 = 0,
    dy = 0,
    id = null,
    peekH = () => {
      let h = d.querySelector(".panel:not([hidden]) .panel-h");
      return h ? Math.round(h.getBoundingClientRect().bottom - d.getBoundingClientRect().top + 16) : 160;
    };
  d.addEventListener("pointerdown", (e) => {
    if (!sheetMode() || e.pointerType === "mouse" || id !== null) return;
    if (e.target.closest("a, button")) return;
    let top = d.getBoundingClientRect().top,
      head = d.querySelector(".panel:not([hidden]) .panel-h");
    if (e.clientY - top > (head ? head.getBoundingClientRect().bottom - top + 8 : 120)) return;
    id = e.pointerId;
    y0 = e.clientY;
    t0 = performance.now();
    dy = 0;
    d.setPointerCapture(id);
    d.classList.add("dragging");
  });
  d.addEventListener("pointermove", (e) => {
    if (e.pointerId !== id) return;
    dy = e.clientY - y0;
    let base = sheetShort ? d.offsetHeight - peekH() : 0,
      y = Math.max(0, base + dy);
    if (base + dy < 0) y = (base + dy) * 0.25;
    d.style.transform = `translateY(${y.toFixed(1)}px)`;
  });
  let end = (e) => {
    if (e.pointerId !== id) return;
    id = null;
    d.classList.remove("dragging");
    d.style.transform = "";
    let v = dy / Math.max(1, performance.now() - t0),
      down = dy > 56 || v > 0.6,
      up = dy < -56 || v < -0.6;
    if (!sheetShort && down) setSheetShort(true);
    else if (sheetShort && down) closeDrawer();
    else if (sheetShort && up) setSheetShort(false);
  };
  d.addEventListener("pointerup", end);
  d.addEventListener("pointercancel", end);
}
function setupPeek() {
  peekEl = selectOne("#peek");
  if (!peekEl) return;
  peekEl.addEventListener("pointerenter", () => clearTimeout(peekHideTimer));
  peekEl.addEventListener("pointerleave", () => hidePeekSoon());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && peekEl && !peekEl.hidden) hidePeek();
  });
}
function setupPanelLinks() {
  selectOne("#drawerClose").addEventListener("click", closeDrawer);
  selectOne("#drawerBackdrop").addEventListener("click", closeDrawer);
  document.addEventListener(
    "keydown",
    (s) => {
      if (s.key === "Tab") document.documentElement.classList.add("kbd");
    },
    {
      capture: true,
    },
  );
  document.addEventListener("pointerdown", () => document.documentElement.classList.remove("kbd"), {
    capture: true,
    passive: true,
  });
  document.addEventListener("keydown", (s) => {
    if (!drawerOpen) return;
    if (s.key === "Escape") {
      s.preventDefault();
      closeDrawer();
      return;
    }
    if (s.key !== "Tab") return;
    let t = selectAll('#drawer a[href], #drawer button:not([disabled]), #drawer input, #drawer select, #drawer textarea, #drawer [tabindex="0"]').filter(
      (o) => o.offsetParent !== null && !o.closest("[hidden]"),
    );
    if (!t.length) return;
    let e = t[0],
      n = t[t.length - 1];
    if (s.shiftKey && document.activeElement === e) {
      s.preventDefault();
      n.focus();
    } else if (!s.shiftKey && document.activeElement === n) {
      s.preventDefault();
      e.focus();
    }
  });
}
/* The demo used to carry its own services, about, area and request tabs; those live on the
   main site now, so an old link to one of them goes straight to that page. */
function openFromHash() {
  let t = { request: "/request", contact: "/contact", services: "/services", about: "/about", areas: "/#areas" }[(location.hash || "").slice(1)];
  if (t) location.replace(t);
}
function readReducedMotion() {
  try {
    let s = localStorage.getItem("asp-reduce-motion");
    if (s !== null) return s === "1";
  } catch {}
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function setupMotionToggle(s) {
  let t = selectOne("#motionToggle"),
    e = (n) => {
      t.setAttribute("aria-pressed", String(n));
      t.textContent = n ? "Motion reduced" : "Reduce motion";
      document.documentElement.classList.toggle("calm", n);
      s?.(n);
    };
  e(readReducedMotion());
  t.addEventListener("click", () => {
    let n = t.getAttribute("aria-pressed") !== "true";
    try {
      localStorage.setItem("asp-reduce-motion", n ? "1" : "0");
    } catch {}
    e(n);
  });
}
var TAU = Math.PI * 2,
  sceneEl = selectOne("#scene"),
  loaderEl = selectOne("#loader"),
  loaderBar = selectOne("#loaderBar"),
  loaderText = selectOne("#loaderText"),
  scrollHint = selectOne("#scrollHint"),
  hotspotEls = selectAll(".hs"),
  hudEl = selectOne("#hud"),
  hudButtons = selectAll("#hud [data-scene]"),
  hudPos = selectOne("#hudPos"),
  hudArc = selectOne("#hudArc"),
  hudTicks = selectOne("#hudTicks"),
  hudCurrent = selectOne("#hudCurrent"),
  hudProgress = selectAll("#hud .pr"),
  reelFill = selectOne("#reelFill"),
  slateEl = selectOne("#slate"),
  hotspotsEl = selectOne("#hotspots"),
  cardWin = cardWindows(),
  storyCards = selectAll(".beat").map((s) => {
    let t = STOPS.findIndex((e) => e[1] === s.dataset.stop);
    return {
      el: s,
      w: cardWin[t],
      station: STOPS[t][0],
      o: 0,
      on: false,
    };
  }),
  reduceMotion = readReducedMotion(),
  engine = null,
  world = null,
  journey = null,
  pacing = null,
  pointer = {
    x: 0,
    y: 0,
  },
  activeHotspot = null,
  hasScrolled = false,
  fieldGuide = null,
  bugScratch = {},
  brightBg = false;
var startScroll = 0;
document.documentElement.classList.add("js");
setupUi({
  onMotionChange: (s) => {
    reduceMotion = s;
    if (journey) journey.mode = s ? "stations" : "smooth";
  },
  onDrawer: (s) => {
    if (journey) journey.locked = s;
    if (s) scrollHint.classList.add("gone");
  },
});
openFromHash();
if (window.matchMedia("(pointer: coarse)").matches) selectOne("#scrollHintText").textContent = "Swipe up or down";
function hasWebgl() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}
/* Story cards. Each card makes one entrance as the camera comes to rest: the label, then the
   headline a line at a time, then the text, then the button (the order and the timing are in
   demo.css; here a card is only switched in or out). Leaving is one quick fade. After a cut (a
   jump across the film, or opening at a stop) the card is simply there. Nothing is written to
   the page while the camera travels. */
var cardsLive = false,
  cardFilm = -1;
function updateCards(s) {
  let cut = cardFilm < 0 || Math.abs(loopDelta(cardFilm, s)) > 0.03;
  cardFilm = s;
  for (let t of storyCards) {
    let [e, n, o, r] = t.w,
      a = cardsLive ? loopWindow(s, e, n, o, r) : 0,
      i = a > (t.on ? 0.4 : 0.6);
    t.o = a;
    if (i !== t.on) {
      t.on = i;
      t.el.classList.toggle("snap", cut);
      t.el.classList.toggle("on", i);
      t.el.toggleAttribute("inert", !i);
      if (i) slateEl.classList.remove("on");
    }
  }
}
/* Headlines are set as one block per line, so the lines can come in one after another. The
   browser still chooses the breaks: the words are measured where it put them, then each line is
   written back as its own block carrying its slice of the silver, so the headline looks exactly
   as it did. Runs again whenever the width or the fonts change. */
function layoutHeadlines() {
  let heads = [];
  for (let t of storyCards) {
    let h = t.el.querySelector(".h2, .tagline-hero");
    if (!h) continue;
    h._text ??= h.textContent;
    h.classList.remove("split");
    h.textContent = "";
    let words = h._text.split(" ").map((w, i, all) => {
      let span = document.createElement("span");
      span.textContent = i < all.length - 1 ? w + " " : w;
      return h.appendChild(span);
    });
    heads.push([t, h, words]);
  }
  let found = heads.map(([, h, words]) => {
    let lines = [],
      top = null;
    for (let w of words) {
      if (w.offsetTop !== top) {
        top = w.offsetTop;
        lines.push("");
      }
      lines[lines.length - 1] += w.textContent;
    }
    return [lines, parseFloat(getComputedStyle(h).lineHeight) || 0, h.offsetHeight];
  });
  heads.forEach(([t, h], k) => {
    let [lines, lineH, boxH] = found[k];
    h.textContent = "";
    h.style.setProperty("--lh", `${lineH}px`);
    h.style.setProperty("--bh", `${boxH}px`);
    lines.forEach((text, i) => {
      let span = document.createElement("span");
      span.className = "ln";
      span.style.setProperty("--i", i);
      span.textContent = text;
      h.appendChild(span);
    });
    h.classList.add("split");
    let step = 0;
    for (let c of t.el.children) {
      if (c.classList.contains("sr")) continue;
      if (c === h) for (let line of h.children) line.style.setProperty("--d", `${step++ * 70}ms`);
      else c.style.setProperty("--d", `${step++ * 70}ms`);
    }
  });
}
/* Computers: at rest the scene list is five numbers and the name of the scene you are in, so it
   never sits on the picture. It opens under the pointer and with the keyboard (demo.css), and here:
   while the film travels from one scene to the next, and when a creature is found. */
var hudOpenTimer = 0;
function openHud(ms) {
  hudEl.classList.add("open");
  clearTimeout(hudOpenTimer);
  hudOpenTimer = setTimeout(() => hudEl.classList.remove("open"), ms);
}
var lastChapter = -1;
function chapterAt(s) {
  let t = 0,
    e = 1 / 0;
  CHAPTERS.forEach((n, o) => {
    let r = wrap01(s - n.start);
    if (r < e) {
      e = r;
      t = o;
    }
  });
  return t;
}
/* The dial: a long tick where each scene begins, a short one at every stop, and a fine arc that
   runs from the start of the scene you are in to where you are now. */
var hudStarts = [],
  hudSpans = [],
  hudSceneTicks = [],
  hudAt = -1,
  slateTimer = 0;
function drawHudTicks() {
  let s = "http://www.w3.org/2000/svg",
    line = (pos, r0, r1, cls) => {
      let n = pos * TAU,
        o = document.createElementNS(s, "line");
      o.setAttribute("x1", (Math.sin(n) * r0).toFixed(2));
      o.setAttribute("y1", (-Math.cos(n) * r0).toFixed(2));
      o.setAttribute("x2", (Math.sin(n) * r1).toFixed(2));
      o.setAttribute("y2", (-Math.cos(n) * r1).toFixed(2));
      o.setAttribute("class", cls);
      return hudTicks.appendChild(o);
    };
  for (let t of journey.stops) line(t, 20, 24, "tick stop");
  hudStarts = CHAPTERS.map((t) => wrap01(pacing.toScroll(t.start)));
  hudSpans = hudStarts.map((t, e) => wrap01(hudStarts[(e + 1) % hudStarts.length] - t) || 1);
  hudSceneTicks = hudStarts.map((t) => line(t, 17, 27, "tick"));
}
function updateHud(s, t) {
  let e = wrap01(t);
  if (e === hudAt) return;
  hudAt = e;
  hudPos.setAttribute("cx", (Math.sin(e * TAU) * 22).toFixed(2));
  hudPos.setAttribute("cy", (-Math.cos(e * TAU) * 22).toFixed(2));
  let n = chapterAt(s),
    done = wrap01(e - hudStarts[n]);
  hudArc.setAttribute("stroke-dasharray", `${done.toFixed(4)} 1`);
  hudProgress[n].style.transform = `scaleX(${Math.min(1, done / hudSpans[n]).toFixed(3)})`;
  /* the hairline across the top of the screen: how far through the film, counted from the opening */
  reelFill.style.transform = `scaleX(${wrap01(e - journey.stops[0]).toFixed(4)})`;
  if (n !== lastChapter) {
    let first = lastChapter < 0,
      number = String(n + 1).padStart(2, "0");
    lastChapter = n;
    hudArc.setAttribute("transform", `rotate(${(hudStarts[n] * 360 - 90).toFixed(2)})`);
    hudButtons.forEach((o, r) => o.setAttribute("aria-current", String(r === n)));
    hudSceneTicks.forEach((o, r) => o.classList.toggle("on", r === n));
    hudCurrent.textContent = `${number} ${CHAPTERS[n].label}`;
    if (!first) openHud(2000);
    if (first || reduceMotion) return;
    /* phones: the scene name in the header rolls over, and while the camera is still travelling
       with no story card up, the new scene is named where the cards sit */
    hudCurrent.classList.remove("roll");
    void hudCurrent.offsetWidth;
    hudCurrent.classList.add("roll");
    if (storyCards.some((o) => o.on)) return;
    slateEl.firstElementChild.textContent = number;
    slateEl.lastElementChild.textContent = CHAPTERS[n].label;
    slateEl.classList.add("on");
    clearTimeout(slateTimer);
    slateTimer = setTimeout(() => slateEl.classList.remove("on"), 2400);
  }
}
var hotspotScreen = [],
  hudObstacles = [],
  hudNames = [],
  hotspotObstacles = [];
function updateHotspots(s) {
  let t = !isDrawerOpen() && loopWindow(s, 0.79, 0.805, 0.905, 0.92) > 0.5;
  if (t) world.projectHotspots(engine.width, engine.height, hotspotScreen);
  let e = [];
  for (let i of storyCards) {
    if (i.o > 0.3 && i.rects) e.push(...i.rects);
  }
  e.push(...hudObstacles);
  if (hudNames[lastChapter]) e.push(hudNames[lastChapter]);
  hotspotObstacles = e;
  let n = null,
    o = 14,
    r = hotspotEls.map((i, h) =>
      t && hotspotScreen[h]?.visible
        ? {
            left: hotspotScreen[h].x - o,
            right: hotspotScreen[h].x + o,
            top: hotspotScreen[h].y - o,
            bottom: hotspotScreen[h].y + o,
          }
        : null,
    ),
    a = [];
  hotspotEls.forEach((i, h) => {
    let l = hotspotScreen[h],
      c = t && l && l.visible;
    if (c) {
      if (!i._off) measureHotspot(i);
      let u = engine.width,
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
      if (p(m, 4)) c = false;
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
        a.push({
          left: v[0],
          top: v[1],
          right: v[2],
          bottom: v[3],
        });
      }
      let R = l.y > engine.height * 0.52;
      if (c && R !== i._up) {
        i._up = R;
        i.classList.toggle("up", R);
      }
      if (c && n && i.dataset.id !== activeHotspot && m[0] < n.right && m[2] > n.left && m[1] < n.bottom && m[3] > n.top) c = false;
    }
    if (
      (c !== i._on &&
        ((i._on = c),
        i.classList.toggle("on", c),
        (i.tabIndex = c ? 0 : -1),
        i.setAttribute("aria-hidden", String(!c)),
        !c && activeHotspot === i.dataset.id && !isDrawerOpen() && setActiveHotspot(null),
        !c && peekOwner === i && hidePeek()),
      c)
    ) {
      let u = i._place === "left" ? (i._w || (i._w = i.offsetWidth)) - i._off : i._off;
      i.style.transform = `translate3d(${(l.x - u).toFixed(1)}px, ${(l.y - i._off).toFixed(1)}px, 0)`;
    }
  });
  if (!t && activeHotspot && !isDrawerOpen()) setActiveHotspot(null);
}
function measureHotspot(s) {
  s._off = s.offsetHeight / 2 || 13;
  let t = s.querySelector(".hs-label"),
    e = s.classList.contains("bare");
  if (e) s.classList.remove("bare");
  s._tw = t ? t.offsetWidth : 0;
  s._lw = 14 + (s._tw ? 10 + s._tw + 8 : 0);
  if (e) s.classList.add("bare");
  s._w = 0;
}
/* The red spots on the house: with a mouse, pointing at one lights that part of the house and
   shows the hover card; with a finger, a tap opens the same sheet the bugs use. */
function setActiveHotspot(s) {
  if (s === activeHotspot) return;
  activeHotspot = s;
  hotspotEls.forEach((t) => t.classList.toggle("active", t.dataset.id === s));
  hotspotsEl.classList.toggle("has-active", !!s);
  if (world) world.hoverGroup = s ? world.house.hotspots.find((t) => t.id === s)?.group : null;
}
var touchOnly = !!window.matchMedia?.("(hover: none) and (pointer: coarse)").matches;
if (touchOnly) document.documentElement.classList.add("touch");
document.addEventListener(
  "pointerdown",
  (s) => {
    if (s.pointerType !== "mouse" && !touchOnly) {
      touchOnly = true;
      document.documentElement.classList.add("touch");
      if (world) onResize();
    }
    if (activeHotspot && s.pointerType !== "mouse" && !isDrawerOpen() && !(s.target.closest && s.target.closest(".hs"))) setActiveHotspot(null);
  },
  {
    capture: true,
  },
);
hotspotEls.forEach((s) => {
  let id = s.dataset.id;
  s.addEventListener("pointerenter", (r) => {
    if (r.pointerType !== "mouse") return;
    setActiveHotspot(id);
    showPeek("spot", id, s.querySelector(".hs-dot"), s);
  });
  s.addEventListener("pointerleave", (r) => {
    if (r.pointerType === "mouse") hidePeekSoon(s);
  });
  s.addEventListener("focus", () => {
    if (!document.documentElement.classList.contains("kbd")) return;
    setActiveHotspot(id);
    showPeek("spot", id, s.querySelector(".hs-dot"), s);
  });
  s.addEventListener("blur", () => hidePeekSoon(s));
  s.addEventListener("click", (r) => {
    r.preventDefault();
    if (r.detail > 0 && lastPointer === "mouse") return;
    hidePeek();
    setActiveHotspot(id);
    openSpot(id);
  });
});
var filmPos = 0;
function onFrame(s, t) {
  let e = journey.current;
  journey.update(s);
  let n = journey.current;
  filmPos = wrap01(pacing.toFilm(n));
  cameraFeel.live = !!engine.raf;
  cameraFeel.moving = !!journey.tween || Math.abs(journey.velocity) > FEEL.still;
  cameraFeel.touch = journey.lean;
  world.update(s, t, filmPos, pointer, reduceMotion ? 0 : 1);
  updateCards(filmPos);
  updateHud(filmPos, n);
  updateHotspots(filmPos);
  if (!hasScrolled && Math.abs(n - startScroll) > 0.004) {
    hasScrolled = true;
    scrollHint.classList.add("gone");
  }
  world.moving = Math.abs(n - e) > 1e-6;
  {
    let o = (world.brightView || 0) > (brightBg ? 0.12 : 0.25);
    if (o !== brightBg) {
      brightBg = o;
      document.documentElement.classList.toggle("bright-bg", o);
    }
  }
  if (warmList && !world.moving) warmStep();
  if (!warmList && !world.moving) drawNextAhead();
  engine.adaptHold = (!!warmList || !aheadQueue || aheadQueue.length > 0) && !world.moving;
  if (statsEl) updateStats(s);
  if (fieldGuide) {
    let safe = clearArea(),
      resting = !isDrawerOpen() && Math.abs(n - e) < 1e-6 && !document.body.classList.contains("dip");
    fieldGuide.update(s, world.projectBugs(engine.width, engine.height, filmPos, resting, bugScratch, safe, s), safe);
  }
  placePeek();
}
/* The clear middle of the screen for the bug tags: below the header, clear of the story text
   (the left column on a computer, the bottom of a phone), the scene list and the scroll cue. */
var clearScratch = { left: 0, top: 0, right: 0, bottom: 0 },
  navHpx = 80;
function clearArea() {
  let W = engine.width,
    H = engine.height,
    navH = navHpx,
    c = clearScratch,
    phone = W <= 760 && H > W * 0.9;
  c.left = 24;
  c.right = W - 24;
  c.top = navH + 24;
  c.bottom = H - (phone ? 24 : 88);
  for (let i of storyCards) {
    if (!(i.o > 0.3) || !i.rects) continue;
    for (let r of i.rects) {
      if (phone) c.bottom = Math.min(c.bottom, r.top - 16);
      else if (r.left < W / 2) c.left = Math.max(c.left, r.right + 32);
    }
  }
  for (let r of hudObstacles) {
    if (r.top < navH * 0.6) continue;
    if (phone) c.top = Math.max(c.top, Math.min(r.bottom + 16, H * 0.4));
    else if (r.left > W / 2) c.right = Math.min(c.right, r.left - 24);
  }
  if (c.right - c.left < 220) (c.left = 24), (c.right = W - 24);
  if (c.bottom - c.top < 120) (c.top = navH + 24), (c.bottom = H - 24);
  return c;
}
/* is a ring at this spot whole and in the open: inside the picture, below the header, off the text */
function inPicture(x, y, safe) {
  if (x < 24 || x > engine.width - 24 || y < navHpx + 24 || y > engine.height - 24) return false;
  if (engine.width <= 760 && y > safe.bottom - 16) return false;
  for (let i of storyCards) {
    if (!(i.o > 0.3) || !i.rects) continue;
    for (let r of i.rects) if (x > r.left - 32 && x < r.right + 32 && y > r.top - 32 && y < r.bottom + 32) return false;
  }
  return true;
}
function cardRects(s) {
  let t = [],
    n = (r) => {
      if (r && r.width > 0 && r.height > 0)
        t.push({
          left: r.left,
          right: r.right,
          top: r.top,
          bottom: r.bottom,
        });
    },
    o = document.createRange();
  /* measured where the pieces come to rest, not where a waiting card holds them */
  s.el.classList.add("measure");
  for (let r of s.el.children) {
    if (getComputedStyle(r).display === "none") continue;
    if (r.querySelector("a, button, li")) {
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
  s.el.classList.remove("measure");
  return t;
}
function onResize() {
  if (journey) journey.viewH = window.innerHeight;
  navHpx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 80;
  fieldGuide?.refreshSizes();
  if (peekEl) peekEl._box = null;
  let s = window.matchMedia("(max-width: 760px) and (orientation: portrait), (max-width: 760px) and (min-height: 541px)").matches;
  layoutHeadlines();
  for (let a of storyCards) {
    a.rects = cardRects(a);
    /* how far the card's text really reaches, for the shade behind it (demo.css) */
    let i = a.el.getBoundingClientRect().left;
    a.el.style.setProperty("--text-w", `${Math.ceil(a.rects.reduce((h, l) => Math.max(h, l.right - i), 0))}px`);
  }
  for (let a of hotspotEls) {
    a._off = 0;
    a._w = 0;
  }
  let t = (a) => {
      let i = a?.getBoundingClientRect();
      return i && i.width && i.height ? i : null;
    },
    e = hudButtons.map((a) => t(a.querySelector(".n")));
  /* what the scene list takes up at rest: its column of numbers and the name of the open scene
     (phones and short screens have no list, there it is the whole bar) */
  hudNames = hudButtons.map((a) => t(a.querySelector(".l")));
  hudObstacles = [
    t(document.querySelector(".site-header .header-inner")),
    e[0] ? { left: e[0].left, right: t(hudEl).right, top: e[0].top, bottom: t(hudEl).bottom } : t(hudEl),
  ].filter(Boolean);
  if (s) world.setShift(0, 0.2);
  else world.setShift(window.innerWidth < 1150 ? 0.21 : 0.15, 0);
}
var fallbackShown = false,
  warmList = null,
  lastWarm = 0,
  statsEl = null,
  statTime = 0,
  statFrames = 0,
  statSlow = 0;
function updateStats(s) {
  statTime += s;
  statFrames++;
  if (s > 1 / 40) statSlow++;
  if (!(statTime < 0.5)) {
    statsEl.textContent = `${Math.round(statFrames / statTime)} fps \xB7 slow ${statSlow} \xB7 res ${engine.pixelRatio.toFixed(2)} \xB7 q${engine.degradeLevel} \xB7 prep ${warmList ? warmList.length : 0} \xB7 ${engine.quality.tier}`;
    statTime = 0;
    statFrames = 0;
    statSlow = 0;
  }
}
function listDrawables() {
  let s = [];
  engine.scene.traverse((t) => {
    if ((t.isMesh || t.isPoints || t.isLine) && t.material) s.push(t);
  });
  return s;
}
var TEXTURE_SLOTS = ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap", "alphaMap", "bumpMap"];
/* Scenes ahead, drawn before they are reached. Compiling shaders is not enough on a phone: the
   first real draw of a scene still has to upload its meshes and build its pipelines, which is the
   stutter on a first pass that is gone on the second. So while the picture is still (and during
   loading, for the first few), each stop and the stretch between is drawn once, unseen, from its
   own camera, nearest ahead first. */
var aheadQueue = null,
  aheadCamera = null,
  aheadLast = 0,
  aheadCount = 0;
function drawAhead(s) {
  let t = engine.renderer,
    e = world.path.sample(wrap01(s), {
      pos: [0, 0, 0],
      look: [0, 0, 0],
      params: {},
    });
  if (!aheadCamera) aheadCamera = engine.camera.clone();
  aheadCamera.copy(engine.camera);
  aheadCamera.position.fromArray(e.pos);
  aheadCamera.up.set(0, 1, 0);
  aheadCamera.lookAt(e.look[0], e.look[1], e.look[2]);
  aheadCamera.fov = Math.min(75, e.fov * 1.7);
  aheadCamera.clearViewOffset();
  aheadCamera.updateProjectionMatrix();
  aheadCamera.updateMatrixWorld();
  let n = t.shadowMap.autoUpdate;
  t.shadowMap.autoUpdate = false;
  try {
    t.setRenderTarget(engine.mainTarget || null);
    t.render(engine.scene, aheadCamera);
  } catch {}
  t.shadowMap.autoUpdate = n;
  t.setRenderTarget(null);
}
function drawNextAhead() {
  if (!aheadQueue) {
    aheadQueue = [];
    for (let e = 0; e < STOPS.length; e++) {
      let n = STOPS[e][0],
        o = wrap01(STOPS[(e + 1) % STOPS.length][0] - n);
      aheadQueue.push(n, wrap01(n + o / 3), wrap01(n + (2 * o) / 3));
    }
  }
  let s = performance.now();
  if (!aheadQueue.length || s - aheadLast < 140 || document.body.classList.contains("dip")) return;
  aheadLast = s;
  let t = 0,
    e = 9,
    n = aheadCount++ % 4 === 3;
  for (let o = 0; o < aheadQueue.length; o++) {
    let r = n ? wrap01(filmPos - aheadQueue[o]) : wrap01(aheadQueue[o] - filmPos);
    if (r < e) {
      e = r;
      t = o;
    }
  }
  drawAhead(aheadQueue.splice(t, 1)[0]);
}
function warmStep() {
  let s = engine.renderer,
    t = performance.now();
  if (t - lastWarm < 70 || document.body.classList.contains("dip")) return;
  lastWarm = t;
  let e = s.extensions.has("KHR_parallel_shader_compile"),
    n = engine.mainTarget;
  s.setRenderTarget(n || null);
  try {
    if (e) {
      s.compile(engine.scene, engine.camera);
      for (let o of warmList)
        for (let r of [].concat(o.material))
          for (let a of TEXTURE_SLOTS) {
            if (r[a]?.isTexture) s.initTexture(r[a]);
          }
      warmList = null;
    } else {
      for (; warmList.length; ) {
        let o = warmList.shift(),
          r = [].concat(o.material),
          a = r.some((i) => !s.properties.get(i).currentProgram);
        for (let i of r)
          for (let h of TEXTURE_SLOTS) {
            if (i[h]?.isTexture) s.initTexture(i[h]);
          }
        if (a) {
          s.compile(o, engine.camera, engine.scene);
          break;
        }
      }
      if (!warmList.length) warmList = null;
    }
  } catch {
    warmList = null;
  }
  s.setRenderTarget(null);
}
/* The hand-off from loading to the film: the backdrop clears onto the opening shot while the logo
   glides up into the header, and the first story card makes its entrance as the picture arrives. */
function logoHandoff() {
  let s = loaderEl.querySelector(".logo-loader"),
    t = document.querySelector(".site-header .brand img"),
    e = s?.getBoundingClientRect(),
    n = t?.getBoundingClientRect();
  let live = () => {
    cardsLive = true;
    updateCards(cardFilm);
  };
  if (reduceMotion || !e?.width || !n?.width) {
    loaderEl.classList.add("done");
    live();
    return;
  }
  let o = n.left + n.width / 2 - (e.left + e.width / 2),
    r = n.top + n.height / 2 - (e.top + e.height / 2);
  document.documentElement.classList.add("handoff");
  loaderEl.classList.add("leaving");
  s.style.transform = `translate(${o}px, ${r}px) scale(${n.width / e.width})`;
  setTimeout(live, 480);
  setTimeout(() => {
    document.documentElement.classList.remove("handoff");
    loaderEl.classList.add("done");
  }, 1250);
}
async function main() {
  if (!hasWebgl()) {
    showFallback();
    return;
  }
  let s = new URLSearchParams(location.search).get("tier");
  loaderText.textContent = "Tuning for this device";
  await new Promise((l) => requestAnimationFrame(l));
  let t = chooseQuality({
    tier: ["high", "mid", "low"].includes(s) ? s : null,
    gpu: s ? null : measureGpu(),
  });
  try {
    engine = new Engine(sceneEl, {
      quality: t,
    });
  } catch (l) {
    console.warn("WebGL unavailable, showing the static page.", l);
    showFallback();
    return;
  }
  document.documentElement.classList.add("film");
  let e = (l, c) => {
      loaderBar.style.transform = `scaleX(${Math.min(1, l).toFixed(3)})`;
      document.getElementById("loaderPct").textContent = `${Math.round(Math.min(1, l) * 100)}%`;
      if (c) loaderText.textContent = c;
    },
    n = new URLSearchParams(location.search),
    o = n.get("bake") === "0" ? null : loadLightBake();
  if (t.tier !== "low" && n.get("photos") !== "0")
    await loadTextures({
      aniso: Math.min(8, engine.renderer.capabilities.getMaxAnisotropy()),
      onProgress: (l) => e(l * 0.25, "Materials"),
    });
  world = new World(engine);
  world.bake = o;
  let r = (l, c) => {
    loaderBar.style.transform = `scaleX(${Math.min(1, l).toFixed(3)})`;
    document.getElementById("loaderPct").textContent = `${Math.round(Math.min(1, l) * 100)}%`;
    if (c) loaderText.textContent = c;
  };
  try {
    await world.build((l, c) => r(0.25 + l * 0.5, c === "Done" ? "Lighting" : c));
  } catch (l) {
    console.error(l);
    showFallback();
    return;
  }
  let a = storyCards.map((l) => [l.w[0], l.w[3], PACING.hold]);
  pacing = new Pacing(world.path, {
    holds: a,
    floor: PACING.floor,
    blur: PACING.blur,
    regions: PACING.regions,
    plateaus: storyCards.map((l) => [l.w[1], l.w[2]]),
  });
  journey = new ScrollJourney({
    loopPx: PACING.loopPx,
  });
  journey.stops = STOPS.map(([l]) => wrap01(pacing.toScroll(l)));
  journey.durFor = makeDurFor(
    world.path,
    pacing,
    makeShotRate(world.path, pacing, {
      shotsPerSec: PACING.shotsPerSec,
    }),
  );
  journey.moveFor = makeMoveFor(world.path, pacing, MOVE);
  journey.stations = journey.stops.slice();
  journey.mode = reduceMotion ? "stations" : "smooth";
  /* `?at=` opens the demo at a stop, so other pages can link straight to a pest: a stop's own
     name (spider, nest, ticks, bucket, anthill ...) or a plain word for it. */
  let startStop = (() => {
    let wanted = (new URLSearchParams(location.search).get("at") || "").toLowerCase(),
      aliases = { spiders: "spider", recluse: "spider", wasps: "nest", wasp: "nest", tick: "ticks", fleas: "ticks", mosquito: "bucket", mosquitoes: "bucket", ant: "anthill", ants: "anthill", house: "home" },
      id = aliases[wanted] || wanted,
      index = STOPS.findIndex((l) => l[1] === id);
    return index >= 0 ? index : STOPS.findIndex((l) => l[1] === "landing");
  })();
  startScroll = journey.stops[startStop];
  journey.reset(startScroll);
  let i = false;
  journey.onDip = (l) => {
    if (!i) {
      i = true;
      document.body.classList.add("dip");
      setTimeout(() => {
        journey.at = l;
        journey.cutTo(journey.stopU(l));
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            document.body.classList.remove("dip");
            i = false;
          }),
        );
      }, 420);
    }
  };
  journey.attach(document.body, {
    isBlocked: (l) => {
      if (fallbackShown || !!(l.target && l.target.closest && l.target.closest(".drawer"))) return true;
      // phones: with the field guide folded to its short view, a swipe on the picture moves the film on as usual
      // and the sheet gets out of the way
      if (isDrawerOpen() && sheetShort && sheetMode() && l.type !== "keydown") closeDrawer();
      return isDrawerOpen();
    },
  });
  drawHudTicks();
  onResize();
  window.addEventListener("resize", onResize);
  (() => {
    let l = document.getElementById("scene"),
      c = 0,
      u = screen.orientation?.type ?? window.orientation;
    let d = () => {
      let p = screen.orientation?.type ?? window.orientation;
      if (p !== u) {
        u = p;
        l.classList.add("cut");
        clearTimeout(c);
        c = setTimeout(() => l.classList.remove("cut"), 380);
      }
    };
    window.addEventListener("orientationchange", d);
    window.addEventListener("resize", d);
  })();
  document.fonts?.ready.then(onResize);
  window.addEventListener(
    "pointermove",
    (l) => {
      if (l.pointerType === "mouse") {
        if (!activeHotspot) {
          pointer.x = (l.clientX / window.innerWidth) * 2 - 1;
          pointer.y = -((l.clientY / window.innerHeight) * 2 - 1);
          world.setPointer(pointer.x, pointer.y, true);
        }
      }
    },
    {
      passive: true,
    },
  );
  document.addEventListener("pointerleave", () => {
    pointer.x = pointer.y = 0;
    world.setPointer(0, 0, false);
  });
  fieldGuide = setupFieldGuide({
    open: (l, c) =>
      openBug(l, {
        ...c,
        found: fieldGuide.found,
      }),
  });
  setOnBug((l) => {
    let c =
      world.inspect ||
      (world.inspect = {
        id: null,
        amt: 0,
        sx: 0,
        sy: 0,
        p: new THREE.Vector3(),
      });
    if (((c.id = l), document.documentElement.classList.toggle("bug-open", !!l), !l)) return;
    let u = window.innerWidth,
      d = u <= 760 && window.innerHeight > u * 0.9;
    c.sx = d ? 0 : -Math.min(600, u) / 2 / u;
    c.sy = d ? 0.3 : 0;
  });
  hudButtons.forEach((l, c) => l.addEventListener("click", () => journey.goToPhase(wrap01(pacing.toScroll(CHAPTERS[c].land)))));
  /* The logo leaves the demo for the main site, like the logo on every other page. */
  r(0.78, "Lighting");
  await new Promise((l) => requestAnimationFrame(l));
  let h = wrap01(pacing.toFilm(startScroll));
  for (let l = 0; l < 2; l++) {
    world.update(1 / 60, l / 60, h, pointer, 1);
    if (l === 0) engine.shafts.strength = Math.max(engine.shafts.strength, 0.5);
    engine.composer.render(1 / 60);
    r(0.8 + 0.03 * (l + 1), "Lighting");
    await new Promise((c) => requestAnimationFrame(c));
  }
  {
    // the scenes either side of where the visitor starts (the opening, unless a link chose a stop)
    let here = STOPS[startStop][0],
      l = [0.016, 0.032, 0.046, 0.06, 0.073, 0.112, -0.157, -0.114].map((c) => wrap01(here + c));
    for (let c = 0; c < l.length; c++) {
      drawAhead(l[c]);
      r(0.86 + (0.14 * (c + 1)) / l.length, "Getting the first scenes ready");
      await new Promise((u) => requestAnimationFrame(u));
    }
  }
  if (
    ((warmList = listDrawables()),
    (engine.dof.enabled = false),
    engine.composer.render(1 / 60),
    (engine.dof.enabled = true),
    updateCards(wrap01(pacing.toFilm(startScroll))),
    updateHud(wrap01(pacing.toFilm(startScroll)), startScroll),
    engine.onLost(() => {
      fallbackShown = true;
      document.documentElement.classList.remove("film");
      showFallback();
      let l = document.getElementById("lostNote");
      if (l) l.hidden = false;
    }),
    new URLSearchParams(location.search).has("stats") &&
      ((statsEl = document.createElement("div")),
      statsEl.setAttribute("aria-hidden", "true"),
      (statsEl.style.cssText =
        "position:fixed;left:8px;bottom:calc(6px + env(safe-area-inset-bottom));z-index:99;font:10px/1 ui-monospace,Menlo,monospace;color:#fff;opacity:.55;pointer-events:none;text-shadow:0 0 3px #000"),
      document.body.appendChild(statsEl)),
    engine.onFrame(onFrame),
    (engine.adaptiveDelay = 3),
    engine.start(),
    (loaderText.textContent = "Ready"),
    requestAnimationFrame(logoHandoff),
    (window.__THREE = THREE),
    (window.__engine = engine),
    (window.__world = world),
    (window.__journey = journey),
    (window.__pacing = pacing),
    (window.__phase = () => filmPos),
    (window.__stops = STOPS),
    (window.__hsObstacles = () => hotspotObstacles),
    (window.__stats = () => engine.summary()),
    (window.__warmLeft = (l) => (l && (warmList = null), warmList ? warmList.length : 0)),
    (window.__viewsLeft = () => (aheadQueue ? aheadQueue.length : -1)),
    (window.__manual = () => engine.stop()),
    (window.__place = (l, c = 12, u = 1 / 30) => {
      journey.reset(l);
      for (let d = 0; d < c; d++) engine.frame(u);
      return filmPos;
    }),
    (window.__scroll = (l, c = 1, u = 1 / 60) => {
      journey.scrollBy(l);
      let d = Math.round(c / u);
      for (let p = 0; p < d; p++) engine.frame(u);
      return filmPos;
    }),
    (window.__ready = true),
    location.hash === "#perf")
  ) {
    let l = document.createElement("div");
    l.style.cssText =
      "position:fixed;left:8px;bottom:8px;z-index:200;font:12px/1.4 ui-monospace,monospace;background:rgba(0,0,0,.75);color:#fff;padding:6px 8px;pointer-events:none;white-space:pre";
    document.body.appendChild(l);
    setInterval(() => {
      let c = engine.summary();
      l.textContent = `tier ${c.tier} (${c.device})  gpu test ${c.gpuTestMs ?? "-"} ms
${c.fpsMean.toFixed(0)} fps  p95 ${c.frameMs.p95.toFixed(1)} ms  res ${c.pixelRatio.toFixed(2)}x  step-down ${c.degradeLevel}
${c.drawCalls} draws  ${(c.triangles / 1e3).toFixed(0)}k tris  baked light ${world.bakedMaterials ? "on" : "off"}`;
    }, 1e3);
  }
}
main();
