import { useCallback, useEffect, useRef, useState } from "react";
import Matrix from "./Matrix";
import { N, pairCells } from "../lib/glyphs";
import { KEY, MODULUS, decrypt, encrypt } from "../lib/hillCipher";

const INITIALS = "IM";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (t) => Math.max(0, Math.min(1, t));
const column = (values) => values.map((v) => [v]);

/** Pairs up the cells of two letter pairs, so every square has somewhere to go. */
function pairUp(from, to) {
  const count = Math.max(from.length, to.length);
  return Array.from({ length: count }, (_, i) => [
    from[Math.floor((i * from.length) / count)],
    to[Math.floor((i * to.length) / count)],
    i / count,
  ]);
}

function Working({ block }) {
  const [[a, b], [c, d]] = KEY;
  const [x, y] = block.values;
  const [p, q] = block.product;
  const [r, s] = block.reduced;
  const spoken = `${a} times ${x} plus ${b} times ${y} is ${p}, which leaves ${r} modulo ${MODULUS}. ${c} times ${x} plus ${d} times ${y} is ${q}, which leaves ${s}.`;
  return (
    <span className="working" role="img" aria-label={spoken}>
      <Matrix rows={KEY} />
      <Matrix rows={column(block.values)} />
      <span>=</span>
      <Matrix rows={column(block.product)} />
      <span>mod {MODULUS} =</span>
      <Matrix rows={column(block.reduced)} />
    </span>
  );
}

/**
 * The IM mark, and a working Hill cipher. The squares always spell the letters
 * being worked on: a pair goes in, KEY multiplies it, and the squares move to
 * the pair that comes out. The arithmetic is in lib/hillCipher.js.
 */
export default function CipherMark() {
  const canvas = useRef(null);
  const live = useRef({ pair: null, cells: [], raf: 0, run: 0, pointer: null });
  const [ready, setReady] = useState(false);
  const [text, setText] = useState(INITIALS);
  const [phase, setPhase] = useState("idle"); // idle, running, done, error
  const [block, setBlock] = useState(null);
  const [cipher, setCipher] = useState("");
  const [result, setResult] = useState(null);

  const draw = useCallback(() => {
    const el = canvas.current;
    if (!el) return;
    const { cells, pointer } = live.current;
    const g = el.getContext("2d");
    const unit = el.width / N;
    g.clearRect(0, 0, el.width, el.height);
    g.fillStyle = getComputedStyle(el).color;
    for (const [x, y] of cells) {
      const d = pointer ? Math.hypot(x + 0.5 - pointer[0], y + 0.5 - pointer[1]) : 7;
      const w = unit * 0.84 * (d < 7 ? 0.28 + 0.72 * (d / 7) : 1);
      const o = (unit - w) / 2;
      g.fillRect(x * unit + o, y * unit + o, w, w);
    }
  }, []);

  const show = useCallback((pair, ms = 0) => new Promise((done) => {
    const s = live.current;
    cancelAnimationFrame(s.raf);
    const to = pairCells(pair);
    const settle = () => { s.pair = pair; s.cells = to; draw(); done(); };
    if (!ms || !s.pair || s.pair === pair) { settle(); return; }
    const moves = pairUp(pairCells(s.pair), to);
    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) / ms;
      if (t >= 1) { settle(); return; }
      // Across the row first, then down the column, with a slight wave.
      s.cells = moves.map(([[ax, ay], [bx, by], wave]) => {
        const local = clamp(t * 1.3 - wave * 0.3);
        return [ax + (bx - ax) * ease(clamp(local * 1.8)), ay + (by - ay) * ease(clamp(local * 1.8 - 0.8))];
      });
      draw();
      s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  }), [draw]);

  useEffect(() => {
    const s = live.current;
    const el = canvas.current;
    let alive = true;
    const fit = () => {
      const size = Math.round(el.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
      if (size && el.width !== size) el.width = el.height = size;
      draw();
    };
    const ro = new ResizeObserver(fit);
    const mo = new MutationObserver(draw);
    ro.observe(el);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // Arrive encrypted, then decrypt with the inverse key.
    (async () => {
      const run = ++s.run;
      const secret = encrypt(INITIALS).output;
      if (!reduced()) await document.fonts.load("800 30px Manrope").catch(() => {});
      if (!alive || run !== s.run) return;
      fit();
      await show(reduced() ? INITIALS : secret);
      setReady(true);
      if (reduced()) return;
      await wait(900);
      if (alive && run === s.run) await show(decrypt(secret).output, 1100);
    })();
    return () => { alive = false; s.run++; cancelAnimationFrame(s.raf); ro.disconnect(); mo.disconnect(); };
  }, [draw, show]);

  const clear = (next) => {
    live.current.run++;
    setText(next);
    setPhase("idle");
    setBlock(null);
    setCipher("");
    setResult(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (phase === "done" || phase === "running") {
      clear(INITIALS);
      show(INITIALS, reduced() ? 0 : 800);
      return;
    }
    const message = encrypt(text);
    if (!message.blocks.length) { setPhase("error"); return; }

    const s = live.current;
    const run = ++s.run;
    const still = reduced();
    await document.fonts.load("800 30px Manrope").catch(() => {});
    setPhase("running");
    setCipher("");
    for (const step of message.blocks) {
      if (run !== s.run) return;
      setBlock(step);
      if (!still) {
        await show(step.input, 420);
        await wait(message.blocks.length > 1 ? 260 : 420);
        if (run !== s.run) return;
      }
      await show(step.output, still ? 0 : 800);
      if (run !== s.run) return;
      setCipher((before) => before + step.output);
      if (!still) await wait(280);
    }
    if (run !== s.run) return;
    setResult(message);
    setPhase("done");
  };

  const move = (event) => {
    if (event.pointerType !== "mouse") return;
    const box = canvas.current.getBoundingClientRect();
    live.current.pointer = [((event.clientX - box.left) / box.width) * N, ((event.clientY - box.top) / box.height) * N];
    draw();
  };
  const leave = () => { live.current.pointer = null; draw(); };
  const working = phase === "running" || phase === "done";

  return (
    <div className="cipher-wrap">
      <div className="cipher">
        <div className="cipher-stage" onPointerMove={move} onPointerLeave={leave}>
          <div className="cipher-grid" aria-hidden="true" />
          <div className="cipher-ring cipher-ring--a" aria-hidden="true" />
          <div className="cipher-ring cipher-ring--b" aria-hidden="true" />
          <canvas ref={canvas} className={ready ? "is-ready" : undefined} role="img" aria-label="The letters IM, for Isaac Makinde, drawn in small squares. They change to show each step of the cipher." />
        </div>
        <div className="cipher-read">
          {phase === "idle" && <p id="cipher-help">This mark runs a Hill cipher. Encrypt my initials, or type a word of your own.</p>}
          {phase === "error" && <p id="cipher-help" role="alert">Type at least one letter, A to Z.</p>}
          {working && block && (
            <>
              <Working block={block} />
              <p className="cipher-text"><span>{block.input} to {block.output}</span><b>{cipher}</b></p>
            </>
          )}
        </div>
        <form onSubmit={submit} noValidate>
          <label className="sr-only" htmlFor="cipher-message">Message to encrypt</label>
          <input id="cipher-message" value={text} maxLength={16} autoComplete="off" autoCapitalize="characters" spellCheck="false" enterKeyHint="go"
            aria-invalid={phase === "error"} aria-describedby={working ? undefined : "cipher-help"} onChange={(event) => clear(event.target.value)} />
          <button type="submit">{working ? "Reset" : "Encrypt"}</button>
        </form>
        <p className="sr-only" role="status">
          {result && `${result.input} encrypts to ${result.output}.${result.padded ? " An X was added to fill the last pair." : ""}`}
        </p>
      </div>
      <p className="cipher-note">{result?.padded ? "An X fills the last pair. A demo, not secure encryption." : "A demo of a classical cipher, not secure encryption."}</p>
    </div>
  );
}
