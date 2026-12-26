import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The IM monogram, encrypted and decrypted with a Hill cipher.
 *
 * Each cell sits at (x, y) on an N by N grid. The key K = [1 1; 1 2] has
 * determinant 1, so it is invertible mod N: encrypting moves every cell to
 * K(x, y) mod N, no two cells collide, and the inverse brings them all home.
 * K factors into two shears, which is what you see: rows slide, then columns.
 */
const N = 48;
const ROUNDS = 2;
const mod = (v) => ((v % N) + N) % N;

function monogram() {
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#000";
  g.fillRect(7, 13, 7, 22);
  g.beginPath();
  [[17, 13], [24, 13], [29.5, 25], [35, 13], [42, 13], [42, 35], [35.5, 35], [35.5, 22.5], [31.4, 32], [27.6, 32], [23.5, 22.5], [23.5, 35], [17, 35]]
    .forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
  const { data } = g.getImageData(0, 0, N, N);
  const cells = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (data[(y * N + x) * 4 + 3] > 120) cells.push([x, y]);
  return cells;
}

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const encryptOnce = ([x, y]) => { const u = mod(x + y); return [u, mod(u + y)]; };

export default function CipherMark() {
  const canvas = useRef(null);
  const state = useRef({ cells: null, raf: 0, pointer: null, frame: null });
  const [locked, setLocked] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  const draw = useCallback((axis = null, shift = 0) => {
    const el = canvas.current;
    const s = state.current;
    if (!el || !s.cells) return;
    s.frame = [axis, shift];
    const g = el.getContext("2d");
    const size = el.width;
    const unit = size / N;
    g.clearRect(0, 0, size, size);
    g.fillStyle = getComputedStyle(el).color;
    for (const [x, y] of s.cells) {
      let px = x, py = y;
      if (axis === "x") px = mod(x + shift * y);
      if (axis === "y") py = mod(y + shift * x);
      let k = 0.84;
      if (s.pointer) {
        const d = Math.hypot(px + 0.5 - s.pointer[0], py + 0.5 - s.pointer[1]);
        if (d < 7) k *= 0.28 + 0.72 * (d / 7);
      }
      const w = unit * k, o = (unit - w) / 2;
      g.fillRect(px * unit + o, py * unit + o, w, w);
      // A cell crossing the edge is drawn on both sides, as the maths says.
      if (px > N - 1) g.fillRect((px - N) * unit + o, py * unit + o, w, w);
      if (py > N - 1) g.fillRect(px * unit + o, (py - N) * unit + o, w, w);
    }
  }, []);

  const shear = useCallback((axis, dir, ms) => new Promise((done) => {
    const s = state.current;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms);
      if (t < 1) {
        draw(axis, dir * ease(t));
        s.raf = requestAnimationFrame(tick);
        return;
      }
      s.cells = s.cells.map(([x, y]) => (axis === "x" ? [mod(x + dir * y), y] : [x, mod(y + dir * x)]));
      draw();
      done();
    };
    s.raf = requestAnimationFrame(tick);
  }), [draw]);

  const run = useCallback(async (encrypt, ms = 620) => {
    setBusy(true);
    for (let i = 0; i < ROUNDS; i++) {
      if (encrypt) { await shear("x", 1, ms); await shear("y", 1, ms); }
      else { await shear("y", -1, ms); await shear("x", -1, ms); }
    }
    setLocked(encrypt);
    setBusy(false);
  }, [shear]);

  useEffect(() => {
    const s = state.current;
    const el = canvas.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const plain = monogram();
    let timer;

    const fit = () => {
      const size = Math.round(el.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
      if (size && el.width !== size) el.width = el.height = size;
      draw(...(s.frame || []));
    };

    s.cells = plain;
    if (!still) {
      for (let i = 0; i < ROUNDS; i++) s.cells = s.cells.map(encryptOnce);
      setLocked(true);
      timer = setTimeout(() => run(false, 560), 650);
    }
    fit();
    setReady(true);

    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const mo = new MutationObserver(() => draw(...(s.frame || [])));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { clearTimeout(timer); cancelAnimationFrame(s.raf); ro.disconnect(); mo.disconnect(); };
  }, [draw, run]);

  const toggle = () => {
    if (busy) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const s = state.current;
      s.cells = monogram();
      if (!locked) for (let i = 0; i < ROUNDS; i++) s.cells = s.cells.map(encryptOnce);
      draw();
      setLocked(!locked);
      return;
    }
    run(!locked);
  };

  const move = (event) => {
    if (event.pointerType !== "mouse") return;
    const box = canvas.current.getBoundingClientRect();
    state.current.pointer = [((event.clientX - box.left) / box.width) * N, ((event.clientY - box.top) / box.height) * N];
    if (!busy) draw();
  };
  const leave = () => { state.current.pointer = null; if (!busy) draw(); };

  return (
    <div className={ready ? "cipher is-ready" : "cipher"} onPointerMove={move} onPointerLeave={leave}>
      <div className="cipher-grid" aria-hidden="true" />
      <div className="cipher-ring cipher-ring--a" aria-hidden="true" />
      <div className="cipher-ring cipher-ring--b" aria-hidden="true" />
      <canvas ref={canvas} className="cipher-canvas" role="img" aria-label="Isaac Makinde's IM monogram, drawn as a grid of small squares" />
      <div className="cipher-bar">
        <span className="cipher-key" role="img" aria-label="Key matrix 1 1, 1 2, mod 48">
          <span className="matrix" aria-hidden="true"><i>1</i><i>1</i><i>1</i><i>2</i></span>
          <span aria-hidden="true">mod {N}</span>
        </span>
        <button type="button" onClick={toggle} aria-disabled={busy}>{locked ? "Decrypt" : "Encrypt"}</button>
      </div>
    </div>
  );
}
