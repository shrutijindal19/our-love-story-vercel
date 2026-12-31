import { useEffect, useRef } from "react";

type Level = "soft" | "grand";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string };
type Confetto = {
  x: number;
  y: number;
  w: number;
  h: number;
  vy: number;
  sway: number;
  swaySpeed: number;
  rot: number;
  vr: number;
  flip: number;
  vflip: number;
  color: string;
  round: boolean;
};
type Twinkle = { x: number; y: number; size: number; phase: number; speed: number };
type Orb = { x: number; y: number; r: number; vy: number; phase: number };

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = (list: readonly string[], fallback: string) =>
  list[Math.floor(Math.random() * list.length)] ?? fallback;

/**
 * New Year celebration: small fireworks, golden sparkles and glowing particles behind the page,
 * and a light fall of confetti in front of it. Purely decorative, never catches taps.
 */
export function Celebration({ level = "soft", delayMs = 0 }: { level?: Level; delayMs?: number }) {
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const back = backRef.current;
    const front = frontRef.current;
    if (!back || !front) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bctx = back.getContext("2d");
    const fctx = front.getContext("2d");
    if (!bctx || !fctx) return;

    const css = getComputedStyle(document.documentElement);
    const token = (name: string) => css.getPropertyValue(name).trim();
    const gold = token("--gold");
    const champagne = token("--champagne");
    const ivory = token("--ivory");
    const rose = token("--rose");
    const red = token("--love-red");
    const blush = token("--blush");
    const fireworkColors = [gold, champagne, ivory, rose, blush];
    const confettiColors = [gold, champagne, champagne, ivory, rose, red];

    const grand = level === "grand";
    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      for (const [canvas, ctx] of [
        [back, bctx],
        [front, fctx],
      ] as const) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const small = width < 640;
    const confettiCount = Math.round((grand ? 70 : 42) * (small ? 0.6 : 1));
    const twinkleCount = Math.round((grand ? 46 : 34) * (small ? 0.7 : 1));
    const orbCount = grand ? (small ? 10 : 18) : small ? 5 : 8;

    const newConfetto = (fromTop: boolean): Confetto => ({
      x: rand(0, width),
      y: fromTop ? rand(-40, -10) : rand(-height * 0.9, height * 0.35),
      w: rand(5, 10),
      h: rand(8, 15),
      vy: rand(38, 85),
      sway: rand(0, Math.PI * 2),
      swaySpeed: rand(0.8, 1.8),
      rot: rand(0, Math.PI * 2),
      vr: rand(-1.6, 1.6),
      flip: rand(0, Math.PI * 2),
      vflip: rand(1.5, 4),
      color: pick(confettiColors, gold),
      round: Math.random() < 0.22,
    });
    const confetti: Confetto[] = Array.from({ length: confettiCount }, () => newConfetto(false));
    const twinkles: Twinkle[] = Array.from({ length: twinkleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: rand(1.6, 4.2),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.9, 2.2),
    }));
    const orbs: Orb[] = Array.from({ length: orbCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: rand(2, 5),
      vy: rand(6, 16),
      phase: rand(0, Math.PI * 2),
    }));
    const sparks: Spark[] = [];

    const burst = () => {
      // mostly towards the edges, so the photos and heading stay clear
      const side = Math.random() < 0.65;
      const fx = side ? (Math.random() < 0.5 ? rand(0.05, 0.24) : rand(0.76, 0.95)) : rand(0.2, 0.8);
      const x = fx * width;
      const y = rand(0.08, 0.6) * height;
      const color = pick(fireworkColors, gold);
      const count = Math.round(rand(small ? 26 : 36, small ? 38 : 58));
      const power = rand(70, small ? 130 : 180);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + rand(-0.08, 0.08);
        const speed = power * rand(0.55, 1);
        const life = rand(0.9, 1.5);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          max: life,
          size: rand(1, 2.2),
          color: Math.random() < 0.2 ? ivory : color,
        });
      }
    };

    const star = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - size);
      ctx.quadraticCurveTo(x, y, x + size, y);
      ctx.quadraticCurveTo(x, y, x, y + size);
      ctx.quadraticCurveTo(x, y, x - size, y);
      ctx.quadraticCurveTo(x, y, x, y - size);
      ctx.fill();
    };

    const startAt = performance.now() + delayMs;
    let last = performance.now();
    let nextBurst = startAt + 300;
    let raf = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (now < startAt) return;
      const time = (now - startAt) / 1000;
      const fadeIn = Math.min(1, time / 1.2);

      // --- behind the page: fireworks (with soft trails), sparkles, glowing particles
      bctx.globalCompositeOperation = "destination-out";
      bctx.globalAlpha = 0.24;
      bctx.fillRect(0, 0, width, height);
      bctx.globalCompositeOperation = "lighter";

      if (now >= nextBurst) {
        burst();
        if (grand && Math.random() < 0.45) burst();
        nextBurst = now + rand(grand ? 650 : 1000, grand ? 1500 : 2300);
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        if (!s) continue;
        s.life -= dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const drag = 1 - 1.7 * dt;
        s.vx *= drag;
        s.vy = s.vy * drag + 70 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        bctx.globalAlpha = Math.pow(s.life / s.max, 1.4);
        bctx.fillStyle = s.color;
        bctx.beginPath();
        bctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        bctx.fill();
      }

      bctx.fillStyle = gold;
      for (const t of twinkles) {
        const glow = Math.max(0, Math.sin(time * t.speed + t.phase));
        bctx.globalAlpha = 0.2 * glow * glow * fadeIn;
        star(bctx, t.x * width, t.y * height, t.size * (0.6 + glow * 0.8));
      }

      bctx.fillStyle = champagne;
      for (const o of orbs) {
        o.y -= (o.vy * dt) / height;
        if (o.y < -0.05) {
          o.y = 1.05;
          o.x = Math.random();
        }
        const x = o.x * width + Math.sin(time * 0.6 + o.phase) * 14;
        bctx.globalAlpha = 0.05 * fadeIn;
        bctx.beginPath();
        bctx.arc(x, o.y * height, o.r * 3, 0, Math.PI * 2);
        bctx.fill();
        bctx.globalAlpha = 0.1 * fadeIn;
        bctx.beginPath();
        bctx.arc(x, o.y * height, o.r, 0, Math.PI * 2);
        bctx.fill();
      }

      // --- in front of the page: a light fall of confetti
      fctx.clearRect(0, 0, width, height);
      for (let i = 0; i < confetti.length; i++) {
        const c = confetti[i];
        if (!c) continue;
        c.y += c.vy * dt;
        c.sway += c.swaySpeed * dt;
        c.x += Math.sin(c.sway) * 26 * dt;
        c.rot += c.vr * dt;
        c.flip += c.vflip * dt;
        if (c.y > height + 20) {
          confetti[i] = newConfetto(true);
          continue;
        }
        if (c.y < -20) continue;
        fctx.save();
        fctx.translate(c.x, c.y);
        fctx.rotate(c.rot);
        fctx.scale(1, Math.cos(c.flip));
        fctx.globalAlpha = 0.9;
        fctx.fillStyle = c.color;
        if (c.round) {
          fctx.beginPath();
          fctx.arc(0, 0, c.w / 2, 0, Math.PI * 2);
          fctx.fill();
        } else {
          fctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        }
        fctx.restore();
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [level, delayMs]);

  return (
    <>
      <canvas
        ref={backRef}
        data-testid="celebration-fireworks"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
      <canvas
        ref={frontRef}
        data-testid="celebration-confetti"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      />
    </>
  );
}
