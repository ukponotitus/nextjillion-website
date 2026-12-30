import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/*
 * A field of light points that fly together into a shape.
 * The canvas fills its section; the shape forms inside `.dots-spot`.
 */
export type DotShape =
  | "logo"
  | "horizon"
  | "code"
  | "play"
  | "cap"
  | "chat"
  | "house"
  | "window"
  | "loop"
  | "shield";

const outlines: Record<Exclude<DotShape, "logo" | "horizon">, string> = {
  code: "M7.5 6 2 12l5.5 6M16.5 6 22 12l-5.5 6M13.8 4l-3.6 16",
  play: "M3 5h18v14H3zM10 8.7l5.6 3.3-5.6 3.3z",
  window: "M2 4h20v16H2zM2 8.5h20M5 13h7M5 16.5h4M15 12.5h4v4h-4z",
  loop: "M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5",
  shield: "M12 2.5 20 5.5v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6zM8.3 12l2.6 2.6 4.9-5",
  cap: "M1.5 9.5 12 4.5l10.5 5L12 14.5zM6 11.8v4.7c3.5 3 8.5 3 12 0v-4.7M22.5 9.5v6",
  chat: "M3.5 4.5h17v12H11.5L7 20.5v-4H3.5zM8 9h8M8 12.3h5.5",
  house: "M2 11.5 12 3.5l10 8M5 9.5V20.5h14V9.5M9.8 20.5v-6.5h4.4v6.5",
};

const vertex = `
attribute vec3 home; attribute vec4 away; attribute vec4 tint;
uniform vec2 size, spot, turn, pointer; uniform float scale, gather, time, dpr;
varying vec4 vTint;
void main() {
  float seed = away.z, star = away.w;
  float g = clamp(gather * 1.7 - seed * .7, 0., 1.); g = g * g * (3. - 2. * g);
  vec3 p = home;
  p.xy += .006 * vec2(sin(time * .9 + seed * 40.), cos(time * .8 + seed * 57.));
  float c = cos(turn.x), s = sin(turn.x); p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s);
  c = cos(turn.y); s = sin(turn.y); p.yz = vec2(p.y * c - p.z * s, p.y * s + p.z * c);
  float near = 1. / (1. - p.z * .55);
  vec2 formed = spot + p.xy * near * scale;
  vec2 loose = away.xy * size + 14. * vec2(sin(time * .17 + seed * 30.), cos(time * .13 + seed * 50.));
  vec2 bend = vec2(sin(g * 3.1416) * 90. * (seed - .5), 0.);
  vec2 at = mix(loose, formed, g * (1. - star)) + bend * (1. - star);
  vec2 off = at - pointer; float far = length(off);
  at += normalize(off + .001) * 26. * smoothstep(110., 0., far) * (1. - star);
  gl_Position = vec4(at.x / size.x * 2. - 1., 1. - at.y / size.y * 2., 0., 1.);
  float twinkle = .65 + .35 * sin(time * 1.6 + seed * 90.);
  gl_PointSize = dpr * mix(mix(1.6, 2.3 * near, g), 1.6, star);
  vTint = vec4(tint.rgb, mix(mix(.22, tint.a, g), .5 * twinkle, star));
}`;
const fragment = `
precision mediump float; varying vec4 vTint;
void main() {
  float a = smoothstep(.5, .18, length(gl_PointCoord - .5)) * vTint.a;
  gl_FragColor = vec4(vTint.rgb * a, a);
}`;

type Point = [x: number, y: number, z: number, r: number, g: number, b: number, a: number];

/* Every filled pixel of a drawing becomes a place a point can land. */
async function sample(shape: DotShape, count: number): Promise<Point[]> {
  const points: Point[] = [];
  if (shape === "horizon") {
    for (let i = 0; i < count; i++) {
      const x = Math.random() * 2 - 1;
      const depth = Math.pow(Math.random(), 3) * 0.42;
      const light = 1 - depth * 1.9;
      points.push([
        x,
        0.34 * x * x + depth + (Math.random() - 0.5) * 0.012,
        (Math.random() - 0.5) * 0.1,
        0.12 + light * 0.3,
        0.45 + light * 0.4,
        1,
        0.2 + light * 0.7,
      ]);
    }
    return points;
  }
  const canvas = document.createElement("canvas");
  let w = 480;
  let h = 480;
  const image = new Image();
  if (shape === "logo") {
    image.src = "/brand/nextjillion-icon.png";
    await image.decode();
    h = Math.round((w * image.height) / image.width);
  }
  canvas.width = w;
  canvas.height = h;
  const pen = canvas.getContext("2d", { willReadFrequently: true })!;
  if (shape === "logo") pen.drawImage(image, 0, 0, w, h);
  else {
    pen.scale(w / 24, h / 24);
    pen.lineWidth = 1.35;
    pen.lineJoin = pen.lineCap = "round";
    pen.stroke(new Path2D(outlines[shape]));
  }
  const { data } = pen.getImageData(0, 0, w, h);
  const filled: number[] = [];
  for (let i = 0; i < w * h; i++) if (data[i * 4 + 3] > 140) filled.push(i);
  for (let i = 0; i < count; i++) {
    const at = filled[(Math.random() * filled.length) | 0];
    const px = (at % w) + Math.random();
    const py = Math.floor(at / w) + Math.random();
    const x = (px / w) * 2 - 1;
    const y = ((py / h) * 2 - 1) * (h / w);
    const back = Math.random() < 0.35;
    let rgb: [number, number, number];
    if (shape === "logo") {
      // The logo's own colours, with its dark navy lifted so it shows on black.
      const lift = (v: number, add: number) => Math.min(1, (v / 255) * 0.95 + add);
      rgb = [lift(data[at * 4], 0.05), lift(data[at * 4 + 1], 0.16), lift(data[at * 4 + 2], 0.3)];
    } else {
      const mix = (x + 1) / 2;
      rgb = [0.08 + mix * 0.12, 0.4 + mix * 0.42, 1 - mix * 0.03];
    }
    points.push([x, y, back ? -0.1 : 0.1 - Math.random() * 0.03, ...rgb, back ? 0.35 : 0.95]);
  }
  return points;
}

export function Dots({ shape, amount = 26000 }: { shape: DotShape; amount?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    const section = canvas.parentElement!;
    const spot = section.querySelector<HTMLElement>(".dots-spot")!;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) {
      setFailed(true);
      return;
    }
    let frame = 0;
    let gone = false;
    let visible = true;
    const clean: (() => void)[] = [];
    const count = window.innerWidth < 700 ? Math.round(amount * 0.45) : amount;
    const stars = shape === "horizon" ? 60 : 260;

    sample(shape, count).then(
      (points) => {
        if (gone) return;
        const program = gl.createProgram()!;
        for (const [type, code] of [
          [gl.VERTEX_SHADER, vertex],
          [gl.FRAGMENT_SHADER, fragment],
        ] as const) {
          const shader = gl.createShader(type)!;
          gl.shaderSource(shader, code);
          gl.compileShader(shader);
          gl.attachShader(program, shader);
        }
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          setFailed(true);
          return;
        }
        gl.useProgram(program);
        const data = new Float32Array(count * 11);
        points.forEach(([x, y, z, r, g, b, a], i) =>
          data.set(
            [x, y, z, Math.random(), Math.random(), Math.random(), i < stars ? 1 : 0, r, g, b, a],
            i * 11,
          ),
        );
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        [
          ["home", 3, 0],
          ["away", 4, 3],
          ["tint", 4, 7],
        ].forEach(([name, length, offset]) => {
          const at = gl.getAttribLocation(program, name as string);
          gl.enableVertexAttribArray(at);
          gl.vertexAttribPointer(at, length as number, gl.FLOAT, false, 44, (offset as number) * 4);
        });
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        const u = (name: string) => gl.getUniformLocation(program, name);
        const at = {
          size: u("size"),
          spot: u("spot"),
          turn: u("turn"),
          pointer: u("pointer"),
          scale: u("scale"),
          gather: u("gather"),
          time: u("time"),
          dpr: u("dpr"),
        };
        const pointer = { x: -999, y: -999, tx: 0, ty: 0 };
        const turn = { x: 0, y: 0 };
        let seenAt = 0;

        const draw = (now: number) => {
          frame = 0;
          const box = section.getBoundingClientRect();
          const place = spot.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.round(box.width * dpr);
          const h = Math.round(box.height * dpr);
          if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
            gl.viewport(0, 0, w, h);
          }
          seenAt ||= now;
          const arrive = still ? 1 : Math.min(1, (now - seenAt) / 2600);
          const leave = still ? 0 : Math.max(0, Math.min(1, (-box.top / box.height - 0.2) * 1.8));
          const sway = still ? 0 : Math.sin(now / 2600) * 0.22;
          turn.x += (pointer.tx * 0.55 + sway - turn.x) * 0.06;
          turn.y += (pointer.ty * 0.3 - turn.y) * 0.06;
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.uniform2f(at.size, box.width, box.height);
          gl.uniform2f(
            at.spot,
            place.left - box.left + place.width / 2,
            place.top - box.top + (shape === "horizon" ? 0 : place.height / 2),
          );
          gl.uniform2f(at.turn, shape === "horizon" ? 0 : turn.x, shape === "horizon" ? 0 : turn.y);
          gl.uniform2f(at.pointer, pointer.x, pointer.y);
          gl.uniform1f(at.scale, place.width / 2);
          gl.uniform1f(at.gather, arrive * (1 - leave));
          gl.uniform1f(at.time, still ? 0 : now / 1000);
          gl.uniform1f(at.dpr, dpr);
          gl.drawArrays(gl.POINTS, 0, count);
          if (visible && !still) frame = requestAnimationFrame(draw);
        };
        const wake = () => {
          if (!frame) frame = requestAnimationFrame(draw);
        };
        const watch = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible) wake();
        });
        watch.observe(section);
        const resize = new ResizeObserver(wake);
        resize.observe(section);
        const move = (event: PointerEvent) => {
          if (event.pointerType === "touch") return;
          const box = section.getBoundingClientRect();
          pointer.x = event.clientX - box.left;
          pointer.y = event.clientY - box.top;
          pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
          pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
        };
        const out = () => {
          pointer.x = pointer.y = -999;
          pointer.tx = pointer.ty = 0;
        };
        if (!still) {
          section.addEventListener("pointermove", move);
          section.addEventListener("pointerleave", out);
        }
        clean.push(() => {
          watch.disconnect();
          resize.disconnect();
          section.removeEventListener("pointermove", move);
          section.removeEventListener("pointerleave", out);
        });
      },
      () => setFailed(true),
    );

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      clean.forEach((stop) => stop());
    };
  }, [shape, amount, still]);

  return (
    <>
      <canvas ref={ref} className="dots" aria-hidden="true" />
      {failed && shape === "logo" && (
        <img className="dots-fallback" src="/brand/nextjillion-icon.png" alt="" />
      )}
    </>
  );
}
