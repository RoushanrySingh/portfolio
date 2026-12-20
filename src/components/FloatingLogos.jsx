import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { floatingIds } from '../data/skills';
import { logos } from '../data/logos';
import { Logo } from './Logo';

const SIZES = [84, 70, 92, 64, 76, 68, 74, 62, 80, 66, 72, 78]; // bubble diameters in px (desktop)
const POINTER_R = 30;   // radius of the invisible "ball" under the cursor
const REACH = 90;       // distance at which bubbles start to feel the cursor
const BOUNCE = 0.9;     // 1 = perfectly elastic

const rand = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Logos as glass bubbles with simple physics: they drift, bounce off the walls and each other,
// and the cursor (or a finger) knocks them around. DOM transforms in one rAF loop, no React
// re-renders, and the loop only runs while the stage is on screen.
export function FloatingLogos() {
  const stageRef = useRef(null);
  const cursorRef = useRef(null);
  const nodes = useRef([]);
  const reduced = useReducedMotion();
  const ids = floatingIds.slice(0, SIZES.length);

  useEffect(() => {
    const stage = stageRef.current;
    const cursor = cursorRef.current;
    let w = stage.clientWidth;
    let h = stage.clientHeight;
    const balls = ids.map((_, i) => ({ s: SIZES[i], r: 0, x: 0, y: 0, vx: 0, vy: 0 }));
    const pointer = { x: 0, y: 0, vx: 0, vy: 0, t: 0, active: false };
    let raf = 0;
    let last = 0;

    const layout = (initial) => {
      const k = clamp(w / 820, 0.6, 1);
      const cols = Math.ceil(Math.sqrt((balls.length * w) / h));
      const rows = Math.ceil(balls.length / cols);
      balls.forEach((b, i) => {
        b.r = (b.s * k) / 2;
        nodes.current[i].style.width = `${b.r * 2}px`;
        nodes.current[i].style.height = `${b.r * 2}px`;
        if (initial) {
          b.x = ((i % cols) + 0.5 + (rand(i) - 0.5) * 0.4) * (w / cols);
          b.y = (Math.floor(i / cols) + 0.5 + (rand(i + 20) - 0.5) * 0.4) * (h / rows);
          const a = rand(i + 50) * Math.PI * 2;
          const sp = 24 + rand(i + 90) * 26;
          b.vx = Math.cos(a) * sp;
          b.vy = Math.sin(a) * sp;
        }
        b.x = clamp(b.x, b.r, w - b.r);
        b.y = clamp(b.y, b.r, h - b.r);
      });
    };

    const draw = () => {
      balls.forEach((b, i) => {
        const el = nodes.current[i];
        el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0)`;
        // lean into the direction of travel for a little depth
        el.firstElementChild.style.transform = `rotateY(${clamp(b.vx * 0.06, -30, 30).toFixed(1)}deg) rotateX(${clamp(-b.vy * 0.06, -30, 30).toFixed(1)}deg)`;
      });
    };

    const step = (dt) => {
      const drag = Math.pow(0.4, dt);
      pointer.vx *= Math.exp(-8 * dt);
      pointer.vy *= Math.exp(-8 * dt);

      balls.forEach((b, i) => {
        const speed = Math.hypot(b.vx, b.vy);
        if (speed < 22) { // keep drifting gently
          const a = speed > 0.01 ? Math.atan2(b.vy, b.vx) : rand(i + 7) * 6.28;
          b.vx += Math.cos(a) * 40 * dt;
          b.vy += Math.sin(a) * 40 * dt;
        }
        b.vx *= drag; b.vy *= drag;

        if (pointer.active) {
          const dx = b.x - pointer.x;
          const dy = b.y - pointer.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const nx = dx / dist; const ny = dy / dist;
          const contact = b.r + POINTER_R;
          if (dist < contact + REACH) { // soft push as the cursor approaches
            const f = clamp(1 - (dist - contact) / REACH, 0, 1);
            b.vx += nx * f * f * 900 * dt;
            b.vy += ny * f * f * 900 * dt;
          }
          if (dist < contact) { // hard collision with the cursor ball
            b.x = pointer.x + nx * contact;
            b.y = pointer.y + ny * contact;
            const vn = (b.vx - pointer.vx) * nx + (b.vy - pointer.vy) * ny;
            if (vn < 0) { b.vx -= (1 + BOUNCE) * vn * nx; b.vy -= (1 + BOUNCE) * vn * ny; }
          }
        }

        const v = Math.hypot(b.vx, b.vy);
        if (v > 800) { b.vx *= 800 / v; b.vy *= 800 / v; }
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * BOUNCE; }
        if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * BOUNCE; }
        if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * BOUNCE; }
        if (b.y > h - b.r) { b.y = h - b.r; b.vy = -Math.abs(b.vy) * BOUNCE; }
      });

      for (let i = 0; i < balls.length; i += 1) { // bubble against bubble
        for (let j = i + 1; j < balls.length; j += 1) {
          const a = balls[i]; const c = balls[j];
          const dx = c.x - a.x; const dy = c.y - a.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const min = a.r + c.r;
          if (d >= min) continue;
          const nx = dx / d; const ny = dy / d;
          const ma = a.r * a.r; const mc = c.r * c.r; const total = ma + mc;
          const overlap = min - d;
          a.x -= nx * overlap * (mc / total); a.y -= ny * overlap * (mc / total);
          c.x += nx * overlap * (ma / total); c.y += ny * overlap * (ma / total);
          const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
          if (rv < 0) {
            const imp = (-(1 + BOUNCE) * rv) / (1 / ma + 1 / mc);
            a.vx -= (imp * nx) / ma; a.vy -= (imp * ny) / ma;
            c.vx += (imp * nx) / mc; c.vy += (imp * ny) / mc;
          }
        }
      }
    };

    const frame = (t) => {
      const dt = Math.min(0.032, (t - last) / 1000 || 0.016);
      last = t;
      step(dt / 2); step(dt / 2); // two sub-steps keep fast hits from tunnelling
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    layout(true);
    draw();

    const ro = new ResizeObserver(() => {
      w = stage.clientWidth; h = stage.clientHeight;
      layout(false); draw();
    });
    ro.observe(stage);
    if (reduced) return () => ro.disconnect();

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: '80px' });
    io.observe(stage);

    const move = (e) => {
      const r = stage.getBoundingClientRect();
      const x = e.clientX - r.left; const y = e.clientY - r.top;
      const now = performance.now();
      if (pointer.active) {
        const dtm = Math.max(0.008, (now - pointer.t) / 1000);
        pointer.vx = clamp(((x - pointer.x) / dtm) * 0.5 + pointer.vx * 0.5, -1200, 1200);
        pointer.vy = clamp(((y - pointer.y) / dtm) * 0.5 + pointer.vy * 0.5, -1200, 1200);
      }
      pointer.x = x; pointer.y = y; pointer.t = now; pointer.active = true;
      cursor.style.transform = `translate3d(${x - POINTER_R}px, ${y - POINTER_R}px, 0)`;
      cursor.style.opacity = 1;
    };
    const leave = () => { pointer.active = false; cursor.style.opacity = 0; };
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);
    stage.addEventListener('pointercancel', leave);

    return () => {
      stop(); io.disconnect(); ro.disconnect();
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
      stage.removeEventListener('pointercancel', leave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <div ref={stageRef} aria-hidden="true" className="stage card">
      <div className="orbit orbit-a" />
      {ids.map((id, i) => (
        <div key={id} ref={(el) => { nodes.current[i] = el; }} className="fl" title={logos[id].name}>
          <div className="fl-disc"><span className="fl-logo"><Logo id={id} size="100%" /></span></div>
        </div>
      ))}
      <div ref={cursorRef} className="stage-cursor" />
      <p className="stage-hint">Move through the logos to bump them.</p>
    </div>
  );
}
