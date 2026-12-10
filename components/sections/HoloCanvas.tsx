"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
uniform float uProgress;

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(dot(hash(i), f), dot(hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)), dot(hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

vec3 holo(float t) {
  return 0.58 + 0.42 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.05;

  vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 - t + 3.1));
  float n = fbm(p * 2.1 + q * 1.9 + t * 0.6);

  vec3 paper = vec3(0.957, 0.941, 0.973);
  vec3 violet = vec3(0.353, 0.176, 0.949);
  vec3 deep = vec3(0.247, 0.090, 0.788);

  vec3 iri = holo(n * 1.8 + q.x * 1.2 + uv.x * 0.5 + uTime * 0.04);

  vec2 m = vec2(uMouse.x * aspect, uMouse.y);
  float glow = smoothstep(0.45, 0.0, length(p - m) + n * 0.3) * uHover;

  vec3 base = mix(paper, iri, 0.05 + glow * 0.6);

  float field = n * 0.9 + (1.0 - uv.y) * 0.55 + q.y * 0.35;
  float threshold = mix(1.35, -0.95, uProgress);
  float d = field - threshold;
  float cover = smoothstep(-0.012, 0.012, d);
  float active = step(0.001, uProgress) * (1.0 - step(0.999, uProgress));
  float rim = exp(-abs(d) * 16.0) * active;

  vec3 vio = mix(violet, deep, clamp(n * 0.9 + 0.35, 0.0, 1.0) * 0.45);
  vio = mix(vio, iri, glow * 0.18);

  vec3 col = mix(base, vio, cover);
  col = mix(col, iri, rim * 0.9);
  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function HoloCanvas({
  progress,
  className = "",
}: {
  progress: MotionValue<number>;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = {
      res: gl.getUniformLocation(program, "uRes"),
      time: gl.getUniformLocation(program, "uTime"),
      mouse: gl.getUniformLocation(program, "uMouse"),
      hover: gl.getUniformLocation(program, "uHover"),
      progress: gl.getUniformLocation(program, "uProgress"),
    };

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let hover = 0;
    let hoverTarget = 0;
    let visible = true;
    let frame = 0;
    const start = performance.now();

    const resize = () => {
      const isCoarse =
        window.matchMedia("(pointer: coarse)").matches ||
        window.innerWidth < 860;
      const dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 0.85 : 1.5);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom;
      hoverTarget = inside && e.pointerType === "mouse" ? 1 : 0;
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };

    const render = () => {
      frame = 0;
      if (!visible) return;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      hover += (hoverTarget - hover) * 0.05;
      const time = reduced ? 0 : (performance.now() - start) / 1000;
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.time, time);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.uniform1f(u.hover, hover);
      gl.uniform1f(u.progress, progress.get());
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced) frame = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(render);
    });
    io.observe(canvas);

    const unsubscribe = progress.on("change", () => {
      if (reduced && !frame) frame = requestAnimationFrame(render);
    });

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(render);
    canvas.dataset.ready = "true";

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      unsubscribe();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [progress]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
