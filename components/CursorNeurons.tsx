"use client";

import { useEffect, useRef } from "react";

// মাউসের চারপাশে নীল-বেগুনি "নিউরন নেটওয়ার্ক": ছোট নোডগুলো মাউসকে ঘিরে ঘোরে,
// কাছাকাছি নোডগুলো সূক্ষ্ম রেখায় জুড়ে যায়, মাউস থামলে ধীরে ধীরে মিলিয়ে যায়।
// টাচ ডিভাইসে এবং "reduce motion" চালু থাকলে কিছুই চলে না।

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number; // মিলিসেকেন্ডে বয়স
  life: number; // মোট আয়ু
  size: number;
  tone: number; // 0 = নীল, 1 = বেগুনি
};

type Pulse = { x: number; y: number; age: number };

const MAX_NODES = 46;
const BLUE = [59, 130, 246];
const PURPLE = [139, 92, 246];

function mix(tone: number) {
  return [
    Math.round(BLUE[0] + (PURPLE[0] - BLUE[0]) * tone),
    Math.round(BLUE[1] + (PURPLE[1] - BLUE[1]) * tone),
    Math.round(BLUE[2] + (PURPLE[2] - BLUE[2]) * tone),
  ];
}

// নোডের আলোর বলয় একবারই আগে থেকে আঁকা হয় (দ্রুত চালানোর জন্য)
function makeSprite(tone: number) {
  const size = 48;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const c = canvas.getContext("2d");
  if (!c) return canvas;
  const [r, g, b] = mix(tone);
  const grad = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,0.95)");
  grad.addColorStop(0.18, `rgba(${r},${g},${b},0.95)`);
  grad.addColorStop(0.45, `rgba(${r},${g},${b},0.28)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  c.fillStyle = grad;
  c.fillRect(0, 0, size, size);
  return canvas;
}

export default function CursorNeurons() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!fine.matches || reduce.matches || !canvas || !ctx) return;

    const sprites = [0, 0.25, 0.5, 0.75, 1].map(makeSprite);
    const nodes: Node[] = [];
    const pulses: Pulse[] = [];

    let width = 0;
    let height = 0;
    let mx = 0; // আসল মাউস
    let my = 0;
    let cx = 0; // নরমভাবে অনুসরণ করা বিন্দু
    let cy = 0;
    let inside = false;
    let seen = false;
    let boost = 0; // বাটন/লিংকের উপর গেলে ১ এর দিকে যায়
    let boostTarget = 0;
    let glow = 0; // কেন্দ্রের আলোর উজ্জ্বলতা
    let lastMove = 0;
    let carry = 0;
    let running = false;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const addNode = (x: number, y: number, speed: number, angle?: number) => {
      if (nodes.length >= MAX_NODES) return;
      const a = angle ?? Math.random() * Math.PI * 2;
      const s = speed * (0.5 + Math.random() * 0.8);
      nodes.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        age: 0,
        life: 1900 + Math.random() * 1400,
        size: 7 + Math.random() * 9,
        tone: Math.random(),
      });
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 40);
      last = now;
      const k = dt / 16.67;

      ctx.clearRect(0, 0, width, height);

      // কেন্দ্র বিন্দু মাউসকে নরমভাবে অনুসরণ করে
      cx += (mx - cx) * Math.min(1, 0.22 * k);
      cy += (my - cy) * Math.min(1, 0.22 * k);
      boost += (boostTarget - boost) * Math.min(1, 0.12 * k);

      const idle = now - lastMove;
      const glowTarget = inside && idle < 1400 ? 1 : 0;
      glow += (glowTarget - glow) * Math.min(1, 0.1 * k);

      // নোড আপডেট: মাউসকে ঘিরে পাক খায়, বেশি দূরে গেলে ফিরে আসে
      for (let i = nodes.length - 1; i >= 0; i -= 1) {
        const n = nodes[i];
        n.age += dt;
        if (n.age >= n.life) {
          nodes[i] = nodes[nodes.length - 1];
          nodes.pop();
          continue;
        }
        const dx = cx - n.x;
        const dy = cy - n.y;
        const d = Math.hypot(dx, dy) || 1;
        const swirl = 0.05 * k;
        n.vx += (-dy / d) * swirl;
        n.vy += (dx / d) * swirl;
        if (d > 95) {
          n.vx += (dx / d) * 0.07 * k;
          n.vy += (dy / d) * 0.07 * k;
        } else if (d < 26) {
          n.vx -= (dx / d) * 0.1 * k;
          n.vy -= (dy / d) * 0.1 * k;
        }
        const damp = Math.pow(0.975, k);
        n.vx *= damp;
        n.vy *= damp;
        n.x += n.vx * k;
        n.y += n.vy * k;
      }

      const alphaOf = (n: Node) => Math.min(1, n.age / 260, (n.life - n.age) / 520);
      const linkDist = 118 + boost * 36;
      const cursorDist = 150 + boost * 40;

      ctx.lineWidth = 1;

      // নোড থেকে নোডে রেখা
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        const aa = alphaOf(a);
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > linkDist) continue;
          const alpha = (1 - dist / linkDist) * Math.min(aa, alphaOf(b)) * 0.55;
          if (alpha < 0.02) continue;
          const [r, g, bl] = mix((a.tone + b.tone) / 2);
          ctx.strokeStyle = `rgba(${r},${g},${bl},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // মাউস থেকে কাছের নোডে রেখা (একটু উজ্জ্বল)
      if (glow > 0.02) {
        for (const n of nodes) {
          const dist = Math.hypot(n.x - cx, n.y - cy);
          if (dist > cursorDist) continue;
          const alpha = (1 - dist / cursorDist) * alphaOf(n) * 0.75 * glow;
          if (alpha < 0.02) continue;
          const [r, g, bl] = mix(n.tone);
          ctx.strokeStyle = `rgba(${r},${g},${bl},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        }
      }

      // নোডের আলোকিত বিন্দু
      for (const n of nodes) {
        const a = alphaOf(n);
        if (a <= 0.02) continue;
        const sprite = sprites[Math.round(n.tone * (sprites.length - 1))];
        const s = n.size * (1 + boost * 0.25);
        ctx.globalAlpha = a;
        ctx.drawImage(sprite, n.x - s, n.y - s, s * 2, s * 2);
      }

      // ক্লিক করলে ছড়িয়ে পড়া তরঙ্গ
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        p.age += dt;
        const t = p.age / 650;
        if (t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = (1 - t) * 0.55;
        ctx.strokeStyle = "rgb(124,92,246)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 10 + t * 70, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 1;
      }

      // মাউসের কেন্দ্রের উজ্জ্বল বিন্দু ও বলয়
      if (glow > 0.02) {
        const s = 22 + boost * 10;
        ctx.globalAlpha = glow * 0.9;
        ctx.drawImage(sprites[2], cx - s, cy - s, s * 2, s * 2);
        ctx.globalAlpha = glow * 0.55;
        ctx.strokeStyle = "rgb(99,102,241)";
        ctx.beginPath();
        ctx.arc(cx, cy, 11 + boost * 6, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // আঁকার মতো কিছু না থাকলে লুপ বন্ধ (ব্যাটারি/CPU বাঁচাতে)
      if (nodes.length === 0 && pulses.length === 0 && glow < 0.02 && !(inside && idle < 1400)) {
        running = false;
        ctx.clearRect(0, 0, width, height);
        return;
      }
      requestAnimationFrame(frame);
    };

    const start = () => {
      if (!running) {
        running = true;
        last = performance.now();
        requestAnimationFrame(frame);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const px = mx;
      const py = my;
      mx = event.clientX;
      my = event.clientY;
      inside = true;
      lastMove = performance.now();
      if (!seen) {
        seen = true;
        cx = mx;
        cy = my;
      } else {
        // যতটা সরেছে সেই অনুযায়ী নতুন নোড তৈরি
        carry += Math.hypot(mx - px, my - py);
        let guard = 0;
        while (carry > 16 && guard < 3) {
          carry -= 16;
          guard += 1;
          const ang = Math.random() * Math.PI * 2;
          const rad = 8 + Math.random() * 30;
          addNode(mx + Math.cos(ang) * rad, my + Math.sin(ang) * rad, 0.9);
        }
      }
      const target = event.target as Element | null;
      boostTarget = target?.closest?.("a, button, select, input, textarea, label") ? 1 : 0;
      start();
    };

    // ক্লিক: সিন্যাপসের মতো নোড ছিটকে বেরোয় ও তরঙ্গ ছড়ায়
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const count = 10;
      for (let i = 0; i < count; i += 1) {
        addNode(event.clientX, event.clientY, 3.4, (Math.PI * 2 * i) / count + Math.random() * 0.4);
      }
      pulses.push({ x: event.clientX, y: event.clientY, age: 0 });
      lastMove = performance.now();
      start();
    };

    const onLeave = () => {
      inside = false;
    };
    const onEnter = () => {
      if (seen) inside = true;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      running = false;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none" }}
    />
  );
}
